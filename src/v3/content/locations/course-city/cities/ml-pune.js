import { FDE_CENTRES } from "../../pilot/fde-centres";
import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Pune (existing live URL, kept indexed). Sells the Generative AI and Machine Learning
 * Program for Tech Professionals (course-ml.ts; client, 9 Dec 2026). Built on the page's own live data (stories,
 * support, fee block, lab id "pune", domain electives, project cards).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 280/month): machine learning course in pune, machine
 * learning training in pune. AI terms stay with the AI Pune page (linked once as "AI Course in Pune"); data science
 * terms with the DS Pune page (linked once as "Data Science Course in Pune").
 *
 * Centre: Learnbay Pune, Viman Nagar (FDE_CENTRES.pune: address, geo, Google listing, metro and hours as verified there).
 *
 * Live page claims (datascience__pune__machine-learning-course-training-in-pune.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - IBM certified program, Microsoft certificate (course certificates: IBM, Microsoft, capstone)
 *  - machine learning with tech-domain specialisation; the live electives list (kit domain block)
 *  - for professionals from technical and non-technical domains (who cards; 1 year of IT or non-IT experience)
 *  - access to multiple batches and instructors (Flexi Pass, 2 years per the program FAQ)
 *  - easy EMI (no-cost EMI); interest-free loan on Aadhaar, PAN and 3 months' salary slips (local fee FAQ)
 *  - special coding classes for non-programmers (Python bootcamp)
 *  - webinars and hackathons; assignments and projects kept current by faculty (why intro)
 *  - big data analytics, NLP, time series (syllabus intro)
 *  - end-to-end job assistance: resume and project portfolio, mock interviews with AI and ML experts, job referrals,
 *    interview tips (placement bullets, with the program's 8-10 interview calls)
 *  - 350+ recruiter channels (350+ hiring partners)
 *  - real-time projects and 2 capstone projects (projects intro)
 *  - 1000+ Learnbay students recruited by MNCs and startups (placement lead, labelled as Learnbay's figure)
 *  - career counselling with industry experts (join steps)
 *  - GenAI modules (genai section); IBM certification (certificates)
 *  - ₹1,59,000 + 18% GST (fee block), up to 25% scholarship; group discount, refund and job assistance terms (program
 *    page FAQ, linked as the hub)
 *  - alumni reviews and the Samsung, IBM, Amazon and BMW project cards (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "13 months", "300 hrs", "18+ modules": the program is 9 months and six modules (course-ml.ts)
 *  - "3-year Flexi pass": the program FAQ gives 2 years
 *  - "6 globally recognized certifications by IBM" and "4 separate certifications": counts not on the program page
 *  - "15 real-time projects": the program page gives 12; the page names the projects without a count
 *  - "almost 100% placement success", "secured career", "best institute": absolute or superlative claims
 *  - ML salaries "around 8 LPA" rising to "12-22 Lakhs": unsourced; replaced by Taggd's sourced Pune band
 *  - "Artificial Intelligence Course/Training in ..." locations lines: AI keywords belong to the AI Pune page; replaced
 *    by a localities list (PINs checked for the FDE Pune page)
 */
// Sources, each read on 9 Dec 2026
// Analytics India Magazine, 19 Jun 2026, citing Zinnov: ~306,800 GCC professionals in Pune, ~13% of India's installed
// GCC talent; 20,000+ automotive professionals; employers incl. Mercedes-Benz R&D India, Bosch, Cummins, BNY Mellon, John Deere
const ZINNOV = "https://analyticsindiamag.com/gcc/why-indias-automotive-talent-capital-still-lives-in-bengalurus-shadow";
// Autocar Professional, 24 Apr 2026: JSW Motors and Tata Elxsi Pune technology centre; ML analytics for vehicle
// diagnostics, performance optimisation and predictive maintenance
const JSW = "https://www.autocarpro.in/news/jsw-motors-and-tata-elxsi-establish-pune-technology-center-132237";
// KPMG in India, 3 Jun 2026: Maharashtra GCC Policy 2025, 400 new GCCs and 4 lakh high-skilled jobs; ~90,000 STEM graduates a year in Pune
const KPMG = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
// Indeed India, live count read 9 Dec 2026: about 1,000 machine learning vacancies in Pune; Deutsche Bank, Accenture listed
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 21 Apr 2026: city table, Pune mid-level AI engineers ₹10-22 LPA
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// JLL, 17 Feb 2026: Pune 15-20% of national GCC activity over four years; BFSI, automotive, IT/ITeS, manufacturing, engineering services
const JLL = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
// Business Today, 1 Jul 2026 (foundit): Pune ~12% of GCC hiring in 2026
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// People Matters, 1 May 2026: Accenture GCC, Phoenix Millennium Towers, Baner; 6 lakh+ sq ft, 15+ years, ~₹325 crore; AI and data science hiring
const ACN = "https://www.peoplematters.in/news/business/accenture-signs-indian-rupee325-crore-pune-office-deal-to-set-up-global-capability-centre-49508";
// Autocar Professional, Oct 2026: Hyundai Talegaon plant opened 14 Oct 2026; up to ₹11,000 crore; 170,000 vehicles/yr to
// 320,000 by 2030; AI-based quality inspection; predictive maintenance
const HYUNDAI = "https://www.autocarpro.in/news/hyundai-motor-india-opens-pune-plant-marking-expansion-beyond-chennai-base-135235";
// Audit fix (10 Dec 2026): ZINNOV, JSW, HYUNDAI and ACN above were re-read on 10 Dec 2026 for the "projects in demand" table
// Zinnov, 16 Jun 2026 (read 10 Dec 2026): 333 BFSI GCC units in India; Pune 36
const ZINNOV_BFSI = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
const CENTRE = FDE_CENTRES.pune;
const AI_PUNE = "/datascience/pune/artificial-intelligence-ai-course-training-pune";
const DS_PUNE = "/datascience/pune/data-science-course-training-in-pune";
export const ML_PUNE_CITY = {
    course: "ml",
    place: "pune",
    slug: "machine-learning-course-training-in-pune",
    city: "Pune",
    key: "pune",
    locality: "Pune",
    region: "Maharashtra",
    centre: { ...CENTRE },
    title: "Machine Learning Course in Pune with Placement - Learnbay",
    description: "Machine learning course in Pune: 9-month live classes, Viman Nagar lab projects, IBM and Microsoft certificates, interview calls. ₹1,59,000, no-cost EMI.",
    ogDescription: "Live machine learning training for Pune professionals: statistics, regression to XGBoost, deep learning and cloud model deployment, with hybrid project sessions at Viman Nagar.",
    keywords: ["machine learning course in Pune", "machine learning training in Pune"],
    updated: "2026-12-09",
    h1: "Machine Learning Course in Pune",
    h1Span: "from Statistics to Deployed Models",
    // a subset of the FDE Pune page's localities (PINs checked for that page)
    areas: [
        "Viman Nagar [411014]", "Vadgaon Sheri [411014]", "Yerwada [411006]", "Dhanori [411015]", "Lohegaon [411047]", "Wagholi [412207]", "Mundhwa [411036]",
        "Hadapsar [411028]", "Hadapsar Industrial Estate [411013]", "Wanowrie [411040]", "Kondhwa Budruk [411048]", "Shivajinagar [411005]", "Deccan Gymkhana [411004]",
        "Model Colony [411016]", "Swargate [411042]", "Bibwewadi [411037]", "Aundh [411007]", "Baner [411045]", "Bavdhan [411021]", "Sus [411021]", "Pimple Gurav [411061]",
        "Khadki [411003]", "Hinjewadi [411057]", "Wakad [411057]", "Tathawade [411033]", "Chinchwad [411033]", "Pimpri Colony [411017]", "Akurdi [411035]",
        "Bhosari [411026]", "Moshi [412105]", "Ravet [412101]", "Chakan [410501]", "Talegaon Dabhade [410506]", "Kothrud [411038]", "Karve Nagar [411052]",
        "Warje [411058]", "Dhayari [411041]", "Katraj [411046]",
    ],
    reviewShuffle: 75,
};
const C = ML_PUNE_CITY;
// Second uniqueness round (9 Dec 2026): extra local parts. Market facts reuse the sources above (ZINNOV, KPMG, JLL,
// FOUNDIT, TAGGD, HYUNDAI, ACN); everything else is course guidance or clearly labelled fiction.
const MORE = [
    { k: "h3", t: "Three Employer Clusters, Three Kinds of ML" },
    {
        k: "p",
        r: [
            "Pune's GCC workforce of about 3,06,800 leans on software and internet firms, BFSI and automotive, which together hold 65% of it (",
            src("Analytics India Magazine, Jun 2026", ZINNOV),
            "). However, each cluster wants a different flavour of machine learning.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Software and internet, Hinjewadi and Kharadi:"), " recommendation, search ranking and forecasting, with heavy use of Python, SQL and cloud."],
            [k("BFSI, across Kharadi, Yerwada and Baner:"), " credit risk, fraud and customer models, where explainable metrics matter."],
            [k("Automotive, Chakan to Talegaon:"), " sensor data, quality images and maintenance forecasts, often close to the plant."],
        ],
    },
    { k: "p", r: ["The sector labels come from Zinnov's figures, but the typical problems in each are our summary, not company statements."] },
    { k: "h3", t: "Matching Your Pune Job to an ML Target" },
    {
        k: "table",
        caption: "Examples for planning only. Learnbay does not promise any title or employer.",
        head: ["Your Pune job today", "ML target that fits", "What to add", "Where in the course"],
        rows: [
            ["Quality or maintenance engineer", "Predictive maintenance analyst", "Python, time series, tree models", "Python Bootcamp; Data Visualization and Analysis"],
            ["Manual or automation tester", "ML quality engineer", "Metrics, data validation, model testing", "Statistics and Machine Learning"],
            ["Java or .NET developer", "ML engineer", "Statistics, model selection, deployment", "Statistics and ML; AI Tools and Deployment"],
            ["Credit or finance analyst", "Risk modelling analyst", "Logistic regression, boosting, calibration", "Statistics and Machine Learning"],
            ["SAP or ERP consultant", "Demand forecasting specialist", "SQL, ARIMA, Power BI", "Data Visualization and Analysis"],
            ["Design engineer (CAE)", "Vision or simulation ML engineer", "TensorFlow, image models", "AI Tools and Deployment"],
        ],
    },
    { k: "h3", t: "Month-by-Month Plan" },
    { k: "p", r: ["Every batch moves at its own pace, so treat these bands as rough. The checkpoint column, in short, is what you should be able to show by the end of each band."] },
    {
        k: "table",
        caption: "Approximate month bands for the 9-month program.",
        head: ["Months (approx.)", "Module focus", "Checkpoint"],
        rows: [
            ["1-2", "Python Bootcamp and Python for Data Science", "A cleaned sensor or sales file with three useful charts"],
            ["2-4", "Statistics and Machine Learning", "A classifier compared against a baseline, with recall reported"],
            ["4-5", "Generative AI and Agentic AI", "A small agent that answers questions over your project notes"],
            ["5-6", "Data Visualization and Analysis", "A Spark job and an ARIMA forecast on monthly orders"],
            ["6-8", "AI Tools and Deployment", "An image or text model trained on AWS or Azure"],
            ["8-9", "Capstones and interview preparation", "Two end-to-end projects and a rehearsed walkthrough"],
        ],
    },
    { k: "h3", t: "Decoding a Pune Automotive ML Ad" },
    { k: "p", r: ["Read this job ad as practice in reading one."] },
    {
        k: "note",
        r: [
            k("Practice ad:"),
            " Data Scientist, Predictive Maintenance, Chakan. 2-5 years in engineering or analytics. Model failure risk from machine sensors. Python, pandas, scikit-learn, time series. Exposure to edge devices or Azure a plus. Shop-floor visits required.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("\"Model failure risk\":"), " failures are rare, so expect questions on imbalanced classes and lead time, not plain accuracy."],
            [k("\"Time series\":"), " first revise lag features, rolling windows and ARIMA from module five."],
            [k("\"Azure a plus\":"), " so a capstone served from Azure Machine Learning speaks directly to this line."],
            [k("\"Shop-floor visits\":"), " the role pairs data work with plant engineers, so domain vocabulary helps."],
        ],
    },
    { k: "h3", t: "Getting Ready for Pune Engineering Interviews" },
    {
        k: "ul",
        items: [
            [k("Expect a data story round:"), " you are handed a plant or sales table and asked what you would model first, and why."],
            [k("Know your validation:"), " time-based splits matter, especially when the data comes from machines or monthly sales."],
            [k("Prepare one cost argument:"), " a missed failure and a false alarm cost different amounts, so say which you would trade."],
            [k("Rehearse with mentors:"), " mock rounds in the program let you practise these answers before the real loop."],
        ],
    },
    { k: "h3", t: "A Hybrid Afternoon in Viman Nagar" },
    { k: "p", r: ["Lab visits are a choice, not a requirement. A useful first session in Viman Nagar might go like this:"] },
    {
        k: "ol",
        items: [
            [k("Agree an agenda"), " with your mentor beforehand: one model, one problem."],
            [k("Arrive with data loaded"), " and the notebook running, so time goes to review."],
            [k("Debug together"), ": leakage, odd features, a metric that refuses to move."],
            [k("Plan the week"), " and then continue online the same evening."],
        ],
    },
    { k: "p", r: ["The centre opens weekdays 9 AM to 8 PM and Saturdays 10 AM to 8 PM, about 1.4 km from Ramwadi metro."] },
    { k: "h3", t: "Which Batch for Which Part of Pune" },
    {
        k: "table",
        caption: "Planning suggestions by area; actual travel time depends on the day.",
        head: ["Home or office area", "Typical constraint", "Batch we would suggest"],
        rows: [
            ["Hinjewadi, Wakad, Tathawade", "Late exits from the IT park", "Weekend batch, online"],
            ["Kharadi, Viman Nagar, Yerwada", "Close to the centre", "Either batch, with lab sessions"],
            ["Baner, Aundh, Balewadi", "Mixed office hours", "Weekday batch from home"],
            ["Chakan, Talegaon, Bhosari", "Plant shifts and long drives", "Weekend batch, fully online"],
            ["Hadapsar, Magarpatta, Kondhwa", "Shorter evening travel", "Weekday batch from home"],
        ],
    },
    { k: "h3", t: "Pune or Bengaluru for an ML Career?" },
    {
        k: "p",
        r: [
            "Pay is higher in Bengaluru: Taggd's 2026 figures show ₹10-22 LPA for Pune's mid-level AI and ML engineers and ₹15-40 LPA for Bengaluru's (",
            src("Taggd, Apr 2026", TAGGD),
            "). Living costs and commute times also differ.",
        ],
    },
    {
        k: "p",
        r: [
            "Still, Pune keeps its own pull. It turns out about 90,000 STEM graduates a year, and US-headquartered firms anchor about 55% of its GCC base (",
            src("KPMG in India, Jun 2026", KPMG),
            "). Manufacturing ML in particular is easier to find here.",
        ],
    },
    { k: "h3", t: "Sneha's Year" },
    { k: "p", r: ["Read the story as an illustration. It shows a realistic rhythm."] },
    {
        k: "p",
        r: ["She is a quality engineer at an auto-parts supplier near Chakan, with four years on the shop floor and no coding background. She picks the weekend batch because her weekday shifts rotate."],
    },
    {
        k: "p",
        r: ["The bootcamp takes her longer than most, so she uses two 1:1 doubt sessions on loops and functions. By month four, though, she has a defect classifier on public casting images."],
    },
    {
        k: "p",
        r: ["Finally, her capstone forecasts tool wear from vibration data and runs on Azure. In mock interviews she then learns to explain recall in plant terms: defects that slip through to the customer."],
    },
    { k: "h3", t: "Plant Data Pitfalls" },
    {
        k: "ul",
        items: [
            [k("Random splits on time data:"), " they leak the future into training, so split by date."],
            [k("Rare failures:"), " a model that always predicts \"healthy\" can score 99% accuracy yet still be useless."],
            [k("Sensor drift:"), " recalibrated machines change the data, so check distributions month by month."],
            [k("Missing context:"), " first talk to the line engineer, then choose features."],
        ],
    },
    { k: "h3", t: "What a Pune Portfolio Should Show" },
    {
        k: "ul",
        items: [
            ["One manufacturing or automotive project, since that cluster is Pune's difference."],
            ["Also one BFSI or software project, for the Hinjewadi and Kharadi employers."],
            ["Then a deployed model with a short readme explaining inputs, outputs and limits."],
            ["Finally, plain-language results: hours of downtime saved, or alerts reduced, in estimated terms."],
        ],
    },
    { k: "h3", t: "New Investment Worth Watching" },
    {
        k: "p",
        r: [
            "Two recent announcements also show where ML skills are heading. Accenture's Baner centre lists AI and data science as hiring areas (",
            src("People Matters, May 2026", ACN),
            "), and Hyundai's Talegaon plant uses AI-based quality inspection (",
            src("Autocar Professional, Oct 2026", HYUNDAI),
            ").",
        ],
    },
    { k: "h3", t: "Your Pre-Enrolment Checks" },
    {
        k: "ul",
        items: [
            ["Work experience of at least a year, in any field."],
            ["A weekly study window of 8-10 hours that survives shift changes."],
            ["A working laptop, though heavy training runs in the cloud."],
            ["The batch that suits your area, from the table above."],
            ["Your skill-test result, read with a counsellor."],
            ["Clarity on ₹1,59,000 + GST, no-cost EMI and any scholarship."],
        ],
    },
];
const MORE2 = [
    { k: "h3", t: "Maintenance and Mobility Terms for Pune Panels" },
    { k: "p", r: ["Automotive and engineering employers in Pune use reliability language, so here is a short guide, linked to the course:"] },
    {
        k: "table",
        caption: "Simplified meanings for learners.",
        head: ["Term", "What it means", "Course connection"],
        rows: [
            ["MTBF", "Mean time between failures for a machine or part", "A baseline before predictive models"],
            ["RUL", "Remaining useful life of a component", "Regression on sensor windows"],
            ["Vibration spectrum", "Frequencies in a machine's vibration, often via FFT", "Feature engineering for failure models"],
            ["Telematics", "Data sent from vehicles: location, speed, faults", "Time series and anomaly detection"],
            ["DTC", "Diagnostic trouble codes logged by a vehicle", "Classification and sequence features"],
            ["First-pass yield", "Share of units passing inspection the first time", "A target for quality models"],
            ["Root cause analysis", "Finding why a defect happened", "Feature importance and EDA"],
        ],
    },
    { k: "h3", t: "Datasets to Practise Pune-Style Problems" },
    {
        k: "table",
        caption: "Public datasets; follow each licence.",
        head: ["Dataset", "Pune problem it resembles", "Model to try"],
        rows: [
            ["CWRU bearing data", "Motor and bearing fault detection", "Spectral features with a random forest"],
            ["NASA C-MAPSS", "Engine remaining useful life", "Rolling features with gradient boosting"],
            ["UCI SECOM manufacturing data", "Pass or fail on a production line", "Feature selection, then classification"],
            ["Kaggle steel or casting defect images", "Visual inspection", "Transfer learning with a CNN"],
            ["Public loan default data", "BFSI risk for Kharadi and Baner centres", "Logistic regression and XGBoost"],
        ],
    },
    { k: "h3", t: "Capstone Blueprints for Pune" },
    {
        k: "table",
        caption: "Blueprints to adapt with your mentor.",
        head: ["Capstone", "Approach", "What to measure", "Served on"],
        rows: [
            ["Spindle failure early warning", "Vibration features, boosting", "Days of warning before failure", "Azure ML"],
            ["Vehicle fault code triage", "Sequence features, classification", "Correct fault group rate", "SageMaker endpoint"],
            ["Line defect inspection", "CNN with augmentation", "Defect recall, false rejects", "Cloud API"],
            ["Spare-parts demand", "ARIMA and boosting compared", "Weekly forecast error", "Batch job"],
            ["Collections prioritiser", "Classification with explanations", "Recovery in the top decile", "Dashboard feed"],
        ],
    },
    { k: "h3", t: "A Week for a Hinjewadi Developer" },
    {
        k: "table",
        caption: "Example rhythm for the weekday batch.",
        head: ["Day", "Time", "Task"],
        rows: [
            ["Monday to Thursday", "8:00 to 10:30 PM IST", "Live classes"],
            ["Wednesday morning", "30 minutes", "Revise the previous class"],
            ["Saturday", "2 hours", "Project work"],
            ["Sunday", "1 hour", "Assignment and mentor questions"],
        ],
    },
    { k: "h3", t: "How to Answer Common Pune Panel Questions" },
    {
        k: "ul",
        items: [
            [k("\"Failures are 1% of your data. How did you train?\""), " Resampling or class weights, and evaluation on recall and lead time."],
            [k("\"Why not just use thresholds on sensors?\""), " Compare against that baseline first, then show what the model adds."],
            [k("\"How would this run in a plant?\""), " Data collection, scoring frequency, alerts, and who acts on them."],
            [k("\"Explain your validation.\""), " A time-based split, with no future data in training."],
            [k("\"What did you learn from a failed experiment?\""), " Name one, and then what it changed in your approach."],
        ],
    },
    { k: "h3", t: "Turning Plant Experience Into ML Credibility" },
    {
        k: "p",
        r: ["Engineers from Chakan or Pimpri already understand machines, tolerances and downtime. So pair that with a clean model and a clear metric, and you speak both languages panels look for."],
    },
    { k: "h3", t: "Support From Your Company" },
    {
        k: "ul",
        items: [
            ["First, ask your plant or IT head for a pilot on non-confidential data."],
            ["See if your company's training budget can cover some of the fee."],
            ["Also fix class slots with your shift planner in advance."],
            ["Share a working demo internally once your capstone is ready."],
        ],
    },
    { k: "h3", t: "Mentor Questions for the First Month" },
    {
        k: "ul",
        items: [
            ["Should my capstone be manufacturing, BFSI or software focused?"],
            ["Which public dataset fits my current plant or product?"],
            ["What weekly routine suits my shift pattern?"],
            ["Which skill-test gap should I close first?"],
        ],
    },
    { k: "h3", t: "When Plant or Release Schedules Bite" },
    {
        k: "p",
        r: ["Model changeovers, audits and release crunches still happen. When they do, recover a missed class through a 1:1 doubt session, or repeat a module with a later batch on the Flexi Pass."],
    },
];
const MORE3 = [
    { k: "h3", t: "A Sketch of a Pune Predictive Maintenance Role" },
    { k: "p", r: ["Read this as an illustration of the work."] },
    {
        k: "ul",
        items: [
            [k("Shift handover:"), " two presses showed rising vibration overnight; the model ranks which one to inspect first."],
            [k("Mid-morning:"), " then walking the line with a maintenance supervisor to confirm a sensor was moved."],
            [k("Afternoon:"), " next, retraining with corrected sensor labels and checking lead time on past failures."],
            [k("End of day:"), " a short report for the plant head on alerts raised, confirmed and missed."],
        ],
    },
    { k: "h3", t: "Skill Levels in Pune ML Roles" },
    {
        k: "table",
        caption: "A general guide to expectations by level; employers set their own bars.",
        head: ["Level", "Typically expected", "Where this course takes you"],
        rows: [
            ["Entry or switching", "Python, core models, one deployed project", "Fully covered"],
            ["Mid-level", "Owning a model end to end, choosing metrics with the business", "Capstones build towards this"],
            ["Senior", "Leading model strategy, mentoring, platform choices", "Needs work experience on top"],
        ],
    },
    { k: "h3", t: "How Mentors Review Your Projects" },
    {
        k: "table",
        caption: "What a strong project usually shows at review.",
        head: ["Criterion", "What good looks like"],
        rows: [
            ["Problem framing", "A clear business question and a measurable target"],
            ["Data handling", "Cleaning steps written down, leakage checked"],
            ["Baseline", "A simple model or rule to beat"],
            ["Evaluation", "A metric matched to the cost of errors, on a proper split"],
            ["Deployment", "A working endpoint or scheduled job, with instructions"],
            ["Communication", "A one-page summary a manager can read"],
        ],
    },
    { k: "h3", t: "Doubts Pune Learners Often Have" },
    {
        k: "ul",
        items: [
            [k("\"I'm a mechanical engineer; is the maths too much?\""), " No, because the statistics module starts from basics and ties each idea to a model."],
            [k("\"Will plant data work for projects?\""), " Use public datasets that mirror it, unless your employer approves internal data."],
            [k("\"Is Python enough, or do I need C++?\""), " Python covers the course and most ML roles, though edge work may add more later."],
            [k("\"Can I keep my job throughout?\""), " Yes, because classes run evenings or weekends, live online."],
        ],
    },
    { k: "h3", t: "Writing the Course Into Your CV" },
    {
        k: "ul",
        items: [
            ["Put the manufacturing capstone first if you target Chakan or Talegaon roles."],
            ["Quantify estimated impact, such as warning days gained, and label it as an estimate."],
            ["Group tools by purpose: data, models, deployment."],
            ["Also mention the domain elective by name."],
        ],
    },
    { k: "h3", t: "Learning With Others in Pune" },
    {
        k: "p",
        r: ["Group projects pair you with learners from other companies, and webinars and hackathons add practice between modules. Learners near Viman Nagar can also meet mentors at the centre for project reviews."],
    },
];
const MORE4 = [
    { k: "h3", t: "Use Cases Across Pune's Sectors" },
    {
        k: "table",
        caption: "Common machine learning applications by sector, summarised for learners; not claims about named firms.",
        head: ["Sector", "Use case", "Typical data", "Metric that matters"],
        rows: [
            ["Automotive OEMs and suppliers", "Warranty claim prediction", "Service records, part batches", "Claims caught before they spike"],
            ["Automotive OEMs and suppliers", "Connected-vehicle anomaly alerts", "Telematics streams", "True alerts per thousand vehicles"],
            ["Industrial equipment", "Energy use forecasting", "Meter readings, production plans", "Forecast error by shift"],
            ["BFSI centres", "Collections prioritisation", "Repayment history", "Recovery from the top-ranked accounts"],
            ["IT and software", "Test failure prediction", "Build and test logs", "Failures caught before release"],
            ["Retail and FMCG", "Distributor demand", "Orders, promotions, seasons", "Weekly forecast accuracy"],
        ],
    },
    { k: "h3", t: "Are You Ready to Apply? A Pune Self-Check" },
    {
        k: "ul",
        items: [
            ["You can describe one failure your model predicts and the lead time it gives."],
            ["You have a time-based validation you can defend line by line."],
            ["Your capstone runs on AWS or Azure and someone else can call it."],
            ["You can talk through a plant or business trade-off without notes."],
        ],
    },
    { k: "h3", t: "A Month of Revision Before Interviews" },
    {
        k: "ol",
        items: [
            [k("Days 1-7:"), " revise probability, distributions and hypothesis tests with plant-style examples."],
            [k("Days 8-14:"), " rebuild your two capstones from scratch, faster, and note every decision."],
            [k("Days 15-21:"), " practise coding questions on pandas and SQL under time limits."],
            [k("Days 22-30:"), " mock interviews, then fix whatever the feedback repeats."],
        ],
    },
    { k: "h3", t: "Online, Hybrid or Mixed: Choosing Your Pune Mode" },
    {
        k: "p",
        r: ["Fully online suits Chakan, Talegaon and Hinjewadi learners with long commutes. Hybrid, however, suits those near Viman Nagar who like face-to-face reviews. Many also mix the two, coming in only for capstone checkpoints."],
    },
];
const MORE5 = [
    { k: "h3", t: "What a Finished Pune Capstone Summary Looks Like" },
    { k: "p", r: ["Read this summary, figures included, as an illustration. It shows the shape of a strong write-up."] },
    {
        k: "ul",
        items: [
            [k("Business question:"), " can a CNC shop get two days' warning before a spindle bearing fails?"],
            [k("Data used:"), " the public CWRU bearing vibration set, resampled to mimic shop sensors."],
            [k("Baseline:"), " a fixed vibration threshold, as many plants use today."],
            [k("Model:"), " spectral features into a gradient boosting classifier, validated on later recordings only."],
            [k("Sample outcome:"), " more failures flagged in advance than the threshold, with fewer false alarms per week."],
            [k("Serving:"), " an Azure ML endpoint scoring hourly feature windows."],
            [k("Limits:"), " lab data is cleaner than a real shop; field trials would be the next test."],
        ],
    },
    { k: "h3", t: "Why Pune Hiring Managers Like This Format" },
    {
        k: "p",
        r: ["It answers what an engineering manager asks first: what problem, compared with what, and can we run it. The limits line shows judgement, which panels in plant-facing teams weigh heavily."],
    },
];
const MORE6 = [
    { k: "h3", t: "Questions to Put to a Pune Hiring Manager" },
    {
        k: "ul",
        items: [
            ["Will I work alongside plant or product engineers, or mostly with other data staff?"],
            ["How does sensor or vehicle data reach the ML team, and how clean is it?"],
            ["Who acts on the model's alerts, and how fast?"],
            ["What would a successful first six months look like in this role?"],
        ],
    },
    { k: "h3", t: "The Last Capstone Month, Week by Week" },
    {
        k: "ul",
        items: [
            ["Week one: freeze the data and write down every cleaning step."],
            ["Week two: lock the validation design and run the final comparisons."],
            ["Week three: deploy, test the endpoint and write the readme."],
            ["Week four: rehearse the presentation with your mentor and fix weak slides."],
        ],
    },
];
const MORE7 = [
    { k: "h3", t: "Reading Pune's 2026 Vehicle Announcements" },
    {
        k: "p",
        r: [
            "Two vehicle stories from 2026 explain a lot about Pune ML jobs. First, JSW Motors and Tata Elxsi set up a technology centre for connected, software-led cars (",
            src("Autocar Professional, Apr 2026", JSW),
            "). Its plan adds machine learning analytics for diagnostics and predictive maintenance.",
        ],
    },
    {
        k: "p",
        r: [
            "Second, Hyundai opened its Talegaon plant in October 2026, and the plant uses AI-based quality inspection (",
            src("Autocar Professional, Oct 2026", HYUNDAI),
            "). So both ends of the car business, the design desk and the factory floor, now want people who can build models.",
        ],
    },
    { k: "h3", t: "Two Paths Inside One Industry" },
    {
        k: "p",
        r: ["These stories point to two different jobs. The first sits in software teams, where you work on data from cars already on the road. The second sits near the plant, where you work on images and machine signals from the line."],
    },
    {
        k: "ul",
        items: [
            [k("Connected-car path:"), " time series features, anomaly detection and cloud deployment, because the data streams in from many vehicles."],
            [k("Factory path:"), " image classification in TensorFlow, then a clear defect metric, since a missed defect reaches the customer."],
        ],
    },
    { k: "p", r: ["You do not need to choose on day one. Still, by month four it helps to lean one way, so your capstone and your elective tell the same story."] },
    { k: "h3", t: "Where Banking Fits in Pune" },
    {
        k: "p",
        r: [
            "Pune is not only cars. For example, Zinnov counts 36 BFSI capability centre units in Pune (",
            src("Zinnov, Jun 2026", ZINNOV_BFSI),
            "), and the city's named employers include BNY Mellon and American Express (",
            src("Analytics India Magazine, Jun 2026", ZINNOV),
            ").",
        ],
    },
    { k: "p", r: ["These teams also need risk and fraud models, so a finance capstone is a sound second choice."] },
    { k: "h3", t: "A Simple Test for Your Project Choice" },
    {
        k: "p",
        r: ["Ask one question of any project idea: would a Pune team know the data? If the answer is yes, then the project will be easier to explain in an interview. If not, swap the dataset for one closer to plant, vehicle or bank work, and keep the method."],
    },
];
const COPY = {
    hero: {
        eyebrow: "Machine Learning + GenAI · Live Classes · Viman Nagar Lab",
        lede: [
            "Learnbay's ",
            k("machine learning course in Pune"),
            " is for professionals with a year or more at work, technical or not. Start with the maths, build models that predict and classify, then put them into production on AWS or Azure.",
        ],
    },
    answer: "The machine learning course in Pune is Learnbay's Generative AI and Machine Learning Program for Tech Professionals. It runs 9 months, live online, and hybrid project sessions are also available at our Viman Nagar lab. The fee is ₹1,59,000 + GST with no-cost EMI. You earn IBM, Microsoft and capstone certificates and get 8-10 interview calls.",
    about: {
        h2: "About the Machine Learning Course in Pune",
        intro: [
            "Pune runs on engineering, so the course teaches ML the way engineers use it. You learn why a model works, then measure whether it does, and finally ship it where others can call it. Typical builds for a Pune portfolio:",
        ],
        outcomes: [
            { icon: "zap", title: "A predictive maintenance model", body: "Sensor-style data, time series features and a model that flags failures early." },
            { icon: "brain", title: "A classifier you can explain", body: "Logistic regression to random forests, compared on precision and recall." },
            { icon: "rocket", title: "A deployed endpoint", body: "Your best model trained and served on SageMaker or Azure Machine Learning." },
        ],
        note: [
            k("Why Pune:"),
            " about 3,06,800 people work in the city's global capability centres, close to 13% of India's GCC talent, including 20,000+ automotive professionals (",
            src("Analytics India Magazine, Jun 2026, citing Zinnov", ZINNOV),
            ").",
        ],
        careerH2: "Does Machine Learning Pay Off as a Career in Pune?",
        career: [
            [
                "It does, especially where models meet machines. JSW Motors and Tata Elxsi are building a Pune technology centre that applies ML analytics to diagnose vehicles and predict maintenance needs (",
                src("Autocar Professional, Apr 2026", JSW),
                ").",
            ],
            [
                "Job boards also show the same pull: Indeed listed about 1,000 machine learning vacancies in Pune on 9 December 2026, with Deutsche Bank and Accenture among the advertisers (",
                src("Indeed India", INDEED),
                "). Still, this is market data, not Learnbay outcomes.",
            ],
        ],
        stats: [
            { value: "3,06,800", label: "GCC professionals in Pune (Zinnov)" },
            { value: "~1,000", label: "ML vacancies on Indeed for Pune, Dec 2026" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Zinnov and Indeed numbers are market data, not Learnbay results.`,
    },
    modes: {
        h3: "When the Pune ML Batches Meet",
        intro: "Both batch types cover the same modules with the same mentors, so choose by your shift, not by the syllabus.",
        weekday: ["Monday to Thursday nights, roughly 10 hours a week live", "Mentor time one-on-one for doubts", "Two-year Flexi Pass to switch batches or mentors"],
        weekend: ["Weekend mornings, roughly 8 live hours", "Webinars and hackathons with other learners", "Capstone groups guided by a project mentor"],
        third: ["Optional, alongside the live online classes", "Project and interview sessions near Ramwadi metro"],
    },
    join: {
        h2: "Enrolling from Pune or Pimpri-Chinchwad",
        steps: [
            [k("Book a demo and counselling call:"), " watch a live ML class and get career counselling from an industry mentor, online or in Viman Nagar."],
            [k("Skill check:"), " ten minutes online to see how your Python and maths stand today."],
            [k("Profile and elective:"), " we confirm a year of work experience, match you to a domain elective and set any scholarship, up to 25%."],
            [k("Confirm your seat:"), " clear ₹1,59,000 + GST at once, or pick no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday learners meet 8:00 to 10:30 PM IST, Monday to Thursday; the weekend timing is 8:00 AM to noon IST on Saturday and Sunday. Plan extra time for projects.",
    },
    why: {
        h2: "Why Pune Professionals Choose Learnbay for ML",
        intro: [
            [
                "Most Pune learners already ship software or run operations. Learnbay's ",
                k("machine learning training in Pune"),
                " adds the missing layer: statistics, model selection, evaluation and deployment, each tested in a graded project.",
            ],
            [
                "Faculty also keep assignments current, and webinars and hackathons give you more practice than the class hours alone.",
            ],
        ],
        cards: [
            { icon: "brain", title: "Maths you can use", body: "Linear algebra, probability and inference, tied to the models that need them." },
            { icon: "zap", title: "Every core algorithm", body: "KNN, SVM, trees, ensembles, PCA and clustering, hands-on." },
            { icon: "layers", title: "Big data and time series", body: "Hadoop, Spark and ARIMA forecasting for plant and finance data." },
            { icon: "rocket", title: "Cloud ML deployment", body: "AWS SageMaker and Azure ML, from setup to a trained model." },
            { icon: "briefcase", title: "Interview calls", body: "8-10 calls, backed by mock rounds and referrals." },
            { icon: "infinity", title: "Flexi Pass", body: "Two years to rejoin live batches and revise." },
        ],
        whoH3: "Who Joins the Pune ML Program?",
        who: [
            { icon: "cpu", title: "IT and GCC engineers", body: "Developers and testers from Hinjewadi to Kharadi moving into ML roles." },
            { icon: "zap", title: "Automotive and plant engineers", body: "Quality, maintenance and design teams with data they want to model." },
            { icon: "briefcase", title: "Non-IT professionals", body: "Finance, operations or HR staff with a year at work and a domain to bring." },
        ],
        whoMore: [
            "Interested in generative AI apps and agents more than models? Compare the ",
            link("AI Course in Pune", AI_PUNE),
            ". Leaning towards dashboards and analytics? See the ",
            link("Data Science Course in Pune", DS_PUNE),
            ".",
        ],
        fitH3: "Will the ML Course Suit You?",
        fit: {
            yes: ["You have worked for a year or longer", "You like knowing why a model works", "You want projects tied to your industry", "You can put in 8-10 hours weekly"],
            no: ["You need a job guarantee", "You only want pre-recorded videos", "You cannot code along every week"],
        },
        vsH3: "Learnbay vs Recorded Courses vs a Two-Year Degree",
    },
    domain: {
        h2: "Machine Learning with a Domain Specialisation",
        intro: [
            "A churn model in banking and a failure model on a shop floor need different features. So choose the elective closest to your work, and then your projects use that industry's data.",
        ],
    },
    cert: { h2: "IBM and Microsoft Certificates for Pune Learners", lead: "Three certificates, two from industry names and one for the capstone you deliver:" },
    syllabus: {
        h2: "What You Study: Six ML Modules",
        intro: "A Python bootcamp opens the course first, for non-programmers. Python for data, statistics and machine learning, GenAI and agents, data tools with Hadoop, Spark and time series, and finally TensorFlow, NLP, vision and cloud ML follow.",
        bodies: [
            "A gentle start for plant, finance or operations staff: installing Python, basic syntax, input-output and loops.",
            "Data handling in Python: functions, file and error handling, scraping, then NumPy arrays, Pandas tables and plots.",
            "Sampling, descriptive and inferential statistics, then classification models from KNN and Naive Bayes to boosted trees.",
            "How LLMs work, from attention to OpenAI API calls, followed by fine-tuning and LangChain and CrewAI agents.",
            "Querying SQL and MongoDB, Power BI reports, Spark jobs and ARIMA forecasts for production or sales data.",
            "Neural networks in TensorFlow, text and image models, reinforcement learning basics and cloud training on AWS or Azure.",
        ],
    },
    local: {
        h2: "Machine Learning in Pune: Who Hires, What They Build, How You Study",
        blocks: [
            {
                k: "p",
                r: [
                    "Pune mixes software, banking and heavy engineering, and machine learning now runs through all three. Below: the employers investing in the city, the problems they bring, and a weekly plan that fits a Hinjewadi or Kharadi job.",
                ],
            },
            { k: "h3", t: "The Pune Employer Map" },
            {
                k: "p",
                r: [
                    "Software and internet, BFSI and automotive together hold 65% of Pune's GCC workforce, Zinnov told Analytics India Magazine. Named employers include Mercedes-Benz R&D India, BMW TechWorks India, Bosch, Cummins, Eaton, Harman, BNY Mellon and American Express (",
                    src("Analytics India Magazine, Jun 2026", ZINNOV),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Pune has drawn 15-20% of India's GCC activity over the past four years, with strengths in BFSI, automotive, IT, manufacturing and engineering services (",
                    src("JLL, Feb 2026", JLL),
                    "). In 2026 it took about 12% of GCC hiring, per foundit (",
                    src("Business Today, Jul 2026", FOUNDIT),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Recent Pune investments with machine learning or AI work attached (each from the named source)",
                head: ["Where", "Announcement", "ML angle", "Source"],
                rows: [
                    ["Baner", "Accenture GCC at Phoenix Millennium Towers, 6 lakh+ sq ft, about ₹325 crore over 15+ years", "AI and data science named among hiring areas", [src("People Matters, May 2026", ACN)]],
                    ["Pune", "JSW Motors and Tata Elxsi technology centre for connected, software-driven vehicles", "ML analytics for diagnostics and predictive maintenance", [src("Autocar Professional, Apr 2026", JSW)]],
                    ["Talegaon", "Hyundai plant opened 14 Oct 2026, up to ₹11,000 crore, 1.7 lakh vehicles a year rising to 3.2 lakh by 2030", "AI-based quality inspection and predictive maintenance", [src("Autocar Professional, Oct 2026", HYUNDAI)]],
                ],
            },
            { k: "h3", t: "What These Employers Need from an ML Hire" },
            {
                k: "ul",
                items: [
                    [k("Sensor and time series skills:"), " predictive maintenance means forecasting failures from machine data, so it maps to the ARIMA and tree-model work in the course."],
                    [k("Computer vision:"), " quality inspection on a line is image classification and segmentation, covered in the deployment module."],
                    [k("Classification you can explain:"), " BFSI centres need risk and fraud models with clear metrics, not just accuracy."],
                    [k("Cloud deployment:"), " models have to run somewhere others can call them, which is why the course ends on SageMaker and Azure ML."],
                ],
            },
            {
                k: "p",
                r: [
                    "These needs are our reading of the announcements above, not quotes from the companies. Also, Learnbay does not claim them as hiring partners.",
                ],
            },
            { k: "h3", t: "A Week of ML Study from Pune" },
            {
                k: "ul",
                items: [
                    [k("Weeknights, 8:00 to 10:30 PM IST, Monday to Thursday:"), " late enough for a Hinjewadi or Magarpatta shift to end and the drive home to finish."],
                    [k("Weekend mornings, 8:00 AM to noon IST:"), " the batch for plant engineers in Chakan or Talegaon whose weekdays run long."],
                    [k("Project time:"), " three to four extra hours a week on notebooks and capstone work."],
                    [k("Lab sessions:"), " optional face-to-face project work in Viman Nagar, about 1.4 km from Ramwadi metro on the Aqua Line."],
                ],
            },
            { k: "h3", t: "Project Ideas from Pune's Industries" },
            { k: "p", r: ["Ideas you can take into course projects or a bring-your-own-project slot. They are only suggestions, though, not past learner work:"] },
            {
                k: "ul",
                items: [
                    [k("Bearing or motor failure prediction:"), " a gradient boosting model on vibration and temperature logs, with lead time as the metric."],
                    [k("Paint or weld defect detection:"), " an image classifier trained on labelled photos from a production line."],
                    [k("Connected-vehicle diagnostics:"), " anomaly detection on trip data to flag battery or engine issues early."],
                    [k("Card fraud scoring:"), " a logistic regression baseline against XGBoost, compared on recall at a fixed false-alarm rate."],
                    [k("Spare-parts demand forecast:"), " ARIMA on monthly orders for a dealer network, run in Spark."],
                ],
            },
            { k: "h3", t: "Joining from Across Pune and Pimpri-Chinchwad" },
            {
                k: "p",
                r: [
                    "Learners log in from Baner, Wakad and Hinjewadi in the west, Kharadi and Hadapsar in the east, and the Bhosari and Chakan industrial belt to the north. Even so, the online batches carry the whole course.",
                ],
            },
            {
                k: "p",
                r: [
                    "The supply side is strong: about 90,000 STEM graduates a year come out of Pune, and US-headquartered firms anchor about 55% of its GCC base (",
                    src("KPMG in India, Jun 2026", KPMG),
                    "). So a year of work and a model portfolio help you stand out in that pool.",
                ],
            },
            ...MORE,
            ...MORE2,
            ...MORE3,
            ...MORE4,
            ...MORE5,
            ...MORE6,
            ...MORE7,
            { k: "note", r: ["All figures above are market data from the named sources. None are Learnbay placement or salary outcomes."] },
        ],
    },
    genai: {
        h2: "Generative AI on Top of Your ML Foundation",
        body: [
            [
                "After the classical models, you study how transformers and attention work, then use large language models through the OpenAI API, practise prompt design and fine-tune a model for one job.",
            ],
            [
                "Agents then close the module, built with LangChain and CrewAI. To see how the pieces connect, read ",
                link("a step-by-step generative AI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                ".",
            ],
        ],
    },
    tools: { h2: "The Pune ML Toolkit", lead: "tools you will use: Pandas and Seaborn for data, scikit-learn and XGBoost for models, Spark for scale, SageMaker and Azure ML for deployment." },
    placement: {
        h2: "Machine Learning Jobs and Placement Support in Pune",
        lead: [
            "Job help is end to end, from your resume to the final round. Learnbay counts 1000+ learners hired by MNCs and startups (Learnbay's own figure). You get:",
        ],
        bullets: ["8-10 interview calls from hiring partners", "Resume and project portfolio built with a mentor", "Mock interviews with AI and ML practitioners", "Referrals through 350+ recruiter channels"],
        jobsH2: "ML Roles Open to You in Pune",
        jobsLead: ["Course graduates apply for roles such as:"],
        market: [
            {
                k: "p",
                r: [
                    "The talent supply also keeps growing: Pune turns out about 90,000 STEM graduates a year, and the state's GCC Policy 2025 aims for 400 new centres and 4 lakh skilled jobs across Maharashtra (",
                    src("KPMG in India, Jun 2026", KPMG),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Employers named in Zinnov's Pune analysis include Mercedes-Benz R&D India, Bosch, Cummins, John Deere and BNY Mellon. They are not Learnbay hiring partners, though; see ",
                    link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
                    " for national trends.",
                ],
            },
        ],
        salaryH3: "What ML Engineers Earn in Pune and India",
        salaryLead: ["For mid-level AI and ML engineers in Pune, Taggd's 2026 table shows ₹10-22 LPA. National bands by role (", src("Taggd, Apr 2026", TAGGD), ") follow:"],
        salaryNote: ["Starting salaries are lower, however. Every figure here is market data, not a Learnbay outcome, and varies with skills, experience and employer."],
    },
    projects: {
        h2: "Hands-On ML Projects from Real Industries",
        intro: "Real-time projects come from domains such as manufacturing, retail and BFSI; two capstones then ask you to frame, build and defend a model end to end.",
        // vehicle data -> BMW pricing brief; Accenture and GCC work -> IBM HR analytics; sensor signals -> Samsung health monitor brief
        pick: [3, 1, 0],
        demand: {
            h3: "Machine Learning Projects Pune Employers Hire For",
            lead: ["Pune's ML demand follows its industries: vehicles first, then IT services and banking. So each row names an employer from a report we read, and then the program work that builds the same skill."],
            caption: "Local industries, named Pune employers (sourced) and the matching program work",
            head: ["Local industry", "Who hires in Pune", "What you build in the program"],
            rows: [
                ["Connected and electric vehicles", ["JSW Motors with Tata Elxsi: a Pune centre adding ML analytics for vehicle diagnostics and predictive maintenance (", src("Autocar Professional, Apr 2026", JSW), ")"], "BMW Used Car Price Optimization project on vehicle data; tree models and time series features for maintenance forecasts"],
                ["Car manufacturing", ["Hyundai Motor India: the Talegaon plant uses AI-based quality inspection and predictive maintenance (", src("Autocar Professional, Oct 2026", HYUNDAI), ")"], "Image classification and computer vision in TensorFlow, in the final module"],
                ["Automotive R&D", ["Mercedes-Benz R&D India, BMW TechWorks India, Bosch and Cummins have expanded engineering work in Pune (", src("Analytics India Magazine, Jun 2026", ZINNOV), ")"], "Samsung Health Monitor project as practice on sensor signals; regression and classification in the statistics and ML module"],
                ["IT services and consulting", ["Accenture: a Baner GCC with AI and data science among likely hiring areas (", src("People Matters, May 2026", ACN), ")"], "IBM HR Analytics project; model training and serving on AWS SageMaker or Azure ML"],
                ["Banking and financial services", ["BNY Mellon and American Express are named in Pune (", src("Analytics India Magazine, Jun 2026", ZINNOV), "); Zinnov counts 36 BFSI GCC units in the city (", src("Zinnov, Jun 2026", ZINNOV_BFSI), ")"], "Fraud and risk classification with logistic regression and XGBoost, judged on recall and precision"],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Autocar Professional, 24 Apr 2026", JSW),
                "; ",
                src("Autocar Professional, 14 Oct 2026", HYUNDAI),
                "; ",
                src("Analytics India Magazine, 19 Jun 2026", ZINNOV),
                "; ",
                src("People Matters, 1 May 2026", ACN),
                "; ",
                src("Zinnov, 16 Jun 2026", ZINNOV_BFSI),
                ". Naming an employer does not mean it hires through Learnbay; the projects and modules are the program's own.",
            ],
        },
    },
    centre: {
        h2: "Machine Learning Training in Pune: the Viman Nagar Lab",
        body: [
            ["Learnbay Pune is on the 4th floor of City Space, opposite Fiserv, in Viman Nagar. Hybrid learners come here for ", k("project sessions and interview practice"), " with mentors."],
            ["Every class also streams live, so learners in Hinjewadi or Talegaon can finish the course without the commute."],
        ],
    },
    guidesIntro: "Still choosing a program, or mapping the jump from software into ML? Start with these Learnbay guides on courses, careers and the skills in demand.",
    faq: [
        {
            q: "What is the fee for a machine learning course in Pune?",
            a: "Learnbay's ML program costs ₹1,59,000 + 18% GST. Use no-cost EMI on a credit card, up to 12 months, or a zero-interest loan backed by Aadhaar, PAN and 3 recent salary slips. Scholarships also go up to 25%.",
        },
        {
            q: "Is there a machine learning institute near Viman Nagar or Kharadi?",
            a: "Yes. Learnbay's Pune centre is at Office 408, City Space, opposite Fiserv, Viman Nagar, about 1.4 km from Ramwadi metro. It is open weekdays 9 AM to 8 PM and Saturdays 10 AM to 8 PM.",
        },
        {
            q: "Can Pune engineers from manufacturing or automotive learn ML here?",
            a: "Yes, with a year of work experience. Plant, quality and design engineers often bring sensor or production data, so the manufacturing elective lets you use it in projects.",
        },
        {
            q: "How many machine learning jobs are there in Pune?",
            a: "Indeed showed about 1,000 machine learning vacancies in Pune on 9 December 2026, from employers including Deutsche Bank and Accenture. The count moves daily, however, and it is market data, not a Learnbay figure.",
        },
        {
            q: "What is the machine learning engineer salary in Pune?",
            a: "Taggd's April 2026 table gives ₹10-22 LPA for mid-level AI and ML engineers in Pune. Senior and MLOps roles also pay more nationally. These are market figures, not Learnbay outcomes.",
        },
        {
            q: "Are ML classes in Pune held on weekends?",
            a: "Yes. There is a weekend group that studies live online, Saturday and Sunday, 8:00 AM to noon IST. Hybrid project sessions at Viman Nagar, however, are booked separately with your mentor.",
        },
        {
            q: "What are the weekday ML class timings in Pune?",
            a: "Weekday classes run live online, Monday to Thursday, 8:00 to 10:30 PM IST. So the class starts after a Hinjewadi or Magarpatta shift ends and the drive home is done. Also plan three to four extra hours a week for notebooks and capstone work.",
        },
        {
            q: "Which ML projects suit Pune's automotive and manufacturing employers?",
            a: "Good fits are bearing or motor failure prediction, paint or weld defect checks and connected-vehicle diagnostics. Failure work maps to the ARIMA and tree models in the course. Quality checks on a line, in turn, use the image models from the final module. These are ideas, however, not past learner work.",
        },
    ],
    faqLabel: "Machine Learning Course in Pune",
    faqSub: "Pune answers: fees and loans, the Viman Nagar centre, weekend batches, ML jobs and pay",
    courseDescription: "Live machine learning course for Pune professionals: 9 months covering statistics, classical ML, deep learning, NLP, vision, big data, time series and AWS SageMaker or Azure ML deployment, with Viman Nagar project sessions, IBM, Microsoft and capstone certificates, and 8-10 interview calls.",
    closing: {
        title: "Check how ready you are for ML roles in 10 minutes.",
        body: "First, try the short online test, then see where your skills stand against ML jobs open in Pune. Prefer a conversation? Call, WhatsApp or drop in at Viman Nagar.",
        related: ["Comparing options across the country? Read ", link("how to choose an AI course with placement", "/blogs/how-to-choose-best-ai-course-in-india-with-placement"), "."],
    },
    areasLede: "Learners from Pune city and Pimpri-Chinchwad study live online; project sessions for hybrid learners happen at our Viman Nagar centre.",
    sources: [
        `${ZINNOV} | Zinnov via AIM: ~306,800 Pune GCC professionals (~13% of India), 20,000+ automotive professionals, named employers (19 Jun 2026) | read 9 Dec 2026`,
        `${JSW} | JSW Motors and Tata Elxsi Pune technology centre: ML analytics for diagnostics, performance optimisation, predictive maintenance (24 Apr 2026) | read 9 Dec 2026`,
        `${KPMG} | Maharashtra GCC Policy 2025: 400 new GCCs, 4 lakh jobs; ~90,000 STEM graduates a year in Pune (3 Jun 2026) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Pune,-Maharashtra | about 1,000 machine learning vacancies in Pune; Deutsche Bank, Accenture in listings (live count) | read 9 Dec 2026`,
        `${JLL} | Pune 15-20% of national GCC activity over four years; BFSI, automotive, IT/ITeS, manufacturing, engineering services (JLL, 17 Feb 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: Pune ~12% of GCC hiring in 2026 (Business Today, 1 Jul 2026) | read 9 Dec 2026`,
        `${ACN} | Accenture Baner GCC: Phoenix Millennium Towers, 6 lakh+ sq ft, 15+ yrs, ~₹325 crore, AI and data science hiring (People Matters, 1 May 2026) | read 9 Dec 2026`,
        `${HYUNDAI} | Hyundai Talegaon: opened 14 Oct 2026, up to ₹11,000 crore, 170,000 to 320,000 vehicles by 2030, AI quality inspection, predictive maintenance | read 9 Dec 2026, re-read 10 Dec 2026`,
        `${ZINNOV_BFSI} | 333 BFSI GCC units in India; Pune 36 (Zinnov, 16 Jun 2026) | read 10 Dec 2026`,
        `${TAGGD} | Pune mid-level AI engineers ₹10-22 LPA (city table); national bands (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
    ],
};
export const applyPuneMl = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
