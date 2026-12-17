import { FDE_CENTRES } from "../../pilot/fde-centres";
import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Chennai (existing live URL, kept indexed). Sells the Generative AI and Machine Learning
 * Program for Tech Professionals (course-ml.ts; client, 9 Dec 2026). Built on the page's own live data (stories,
 * support, fee block, lab id "chennai", domain electives, project cards).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 130/month): machine learning course in chennai, machine
 * learning training in chennai.
 * REFOCUS: this URL ranks #9 for "AI course in Chennai" (881 impressions) and takes that term from the AI Chennai page.
 * So the page is machine learning only: no "AI course" phrase in the title, H1, H2s, lede, answer or FAQ questions,
 * and the AI Chennai page is linked once, as "AI Course in Chennai". The DS Chennai page is linked once, as "Data
 * Science Course in Chennai".
 *
 * Centre: Learnbay Chennai, Haddows Road, Nungambakkam (FDE_CENTRES.chennai).
 *
 * Live page claims (datascience__chennai__machine-learning-course-training-in-chennai.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - industry-accredited ML training with domain electives; modules customised to the learner's background (domain)
 *  - practical training focused on capstone projects with industrial ML applications (projects intro)
 *  - goal: domain-skilled ML professionals for Chennai (hero, domain)
 *  - mentors available for questions through interactive sessions, online too (modes, why)
 *  - choose a preferred mentor, switch classes (Flexi Pass card; 2 years per the program FAQ)
 *  - skills: ML techniques, deep learning, NLP, time series, programming, probability, NumPy, Pandas, Matplotlib,
 *    big data, advanced statistical applications, domain case studies (syllabus, why cards)
 *  - basic programming classes for weak coders; basic programming and maths knowledge is enough to start (bootcamp, FAQ)
 *  - IBM course completion certificate (course certificates: IBM, Microsoft, capstone)
 *  - job assistance: career counselling, talent and communication assessment, resume writing, portfolio building, 1:1
 *    mock interviews to the screening standards of top MNCs in Chennai (placement, join steps; 8-10 interview calls)
 *  - learners placed at Oracle, SAP, Salesforce; a channel of learners working at 350+ companies (placement lead)
 *  - 200+ learners in ML and AI roles across Chennai and other cities (placement lead, labelled as Learnbay's figure)
 *  - ML used in medicine, email filtering, speech recognition (career section)
 *  - classroom and online modes; hybrid in the ML training (modes, centre)
 *  - several domain electives within a limit set by the course and your experience (local FAQ)
 *  - GenAI, MLOps-style deployment, agents (meta description; genai section, deployment module)
 *  - ₹1,59,000 exclusive of GST (fee block, + 18% GST); no-cost EMI on a credit card up to 12 months; interest-free loan
 *    on Aadhaar, PAN and 3 months' salary slips (local fee FAQ)
 *  - alumni reviews and the Samsung, IBM, Amazon and BMW project cards (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "300-hour", "13 months" (the FAQ also says "in Mumbai"): the program is 9 months (course-ml.ts)
 *  - "3 years of flexi subscriptions": the program FAQ gives 2 years
 *  - "6 IBM additional certificates", "4 certifications: 3 IBM and 1 Microsoft": counts not on the program page
 *  - "15 real-world projects", "15+ MNC projects", "60+ real-time projects": the program page gives 12; no count shown
 *  - "Deployment GCP", "advanced data structures and algorithms": not in this program's syllabus (it deploys on AWS and Azure)
 *  - "accessible to recent graduates": the program asks for at least 1 year of work experience
 *  - "IBM certified instructors": not stated on the program page
 *  - "100% job assist", "best machine learning course", "dream job within 3 months": absolute claims and superlatives
 *  - "typical ML engineer earns around 10 LPA": unsourced; replaced by Taggd's sourced Chennai band
 */
// Sources, each read on 9 Dec 2026
// DT Next, updated 7 Sep 2026: GCCs 55% of Chennai office leasing in Q1 2026 (Cushman & Wakefield); GCC leasing 4x+ in
// 2025 vs 2021 (Colliers); corridors OMR, Pallavaram-Thoraipakkam Radial Road, Mount-Poonamallee High Road; KLA 12+ acres for GCC and R&D
const DTNEXT = "https://www.dtnext.in/news/business/tns-3-corridor-formula-to-make-chennai-gcc-hub";
// Deccan Chronicle, 21 Sep 2026: Starbucks' first India GCC in Chennai, 800+ tech jobs; Walgreens' first India GCC at DLF
// Downtown, Taramani, 250+ jobs in year one
const DC = "https://www.deccanchronicle.com/southern-states/tamil-nadu/starbucks-to-open-global-capability-centre-in-chennai-1989247";
// Analytics India Magazine, 25 Feb 2026: embedUR Edge Intelligence Centre and ModelNova in Chennai; on-device AI for
// telecom, industrial, semiconductor; 400 to 550+ engineers by end 2026
const EMBEDUR = "https://analyticsindiamag.com/ai-news/embedur-systems-launches-modelnova-edge-ai-hub-in-chennai";
// Analytics India Magazine, 23 Oct 2026: LTM BlueVerse Industrial AI Lab, Chennai: multispectral vision, edge hardware,
// digital twins, agents for operations; robotics zone for inspection and material handling
const LTM = "https://analyticsindiamag.com/ai-news/ltm-launches-blueverse-industrial-ai-lab-in-chennai";
// Down To Earth, 25 Aug 2026: Tamil Nadu ~40% of India's EV production; over 50% of electric two-wheelers
const DTE = "https://www.downtoearth.org.in/air/india-on-e-wheels-tamil-nadu-is-indias-ev-michigan-courtesy-proactive-state-policies";
// CXOToday, 5 Nov 2026 (Quess): AI, data and cybersecurity 30.3% of GCC tech demand Q2 FY27; manufacturing and
// industrial 23.7%; 38-42% supply gap in AI, data and analytics
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
// Business Today, 1 Jul 2026 (foundit): Chennai ~9% of GCC hiring in 2026
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Indeed India, live count read 9 Dec 2026: about 900 ML vacancies in Chennai; PayPal, Conde Nast, Infosys listed
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 21 Apr 2026: city table, Chennai mid-level AI engineers ₹10-20 LPA
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
const CENTRE = FDE_CENTRES.chennai;
const AI_CHE = "/datascience/chennai/artificial-intelligence-ai-course-training-chennai";
const DS_CHE = "/datascience/chennai/data-science-course-training-in-chennai";
export const ML_CHENNAI_CITY = {
    course: "ml",
    place: "chennai",
    slug: "machine-learning-course-training-in-chennai",
    city: "Chennai",
    key: "chennai",
    locality: "Chennai",
    region: "Tamil Nadu",
    centre: { ...CENTRE },
    title: "Machine Learning Course in Chennai with Projects - Learnbay",
    description: "Machine learning course in Chennai: live classes on ML, NLP and deployment, a Nungambakkam lab and 8-10 interview calls. ₹1,59,000, no-cost EMI.",
    ogDescription: "Live machine learning training for Chennai professionals: statistics, classical ML, deep learning, NLP, vision and cloud model deployment, with hybrid projects at Nungambakkam.",
    keywords: ["machine learning course in Chennai", "machine learning training in Chennai"],
    updated: "2026-12-09",
    h1: "Machine Learning Course in Chennai",
    h1Span: "with Real-Time Domain Projects",
    // a subset of the FDE Chennai page's localities (PINs checked for that page)
    areas: [
        "Nungambakkam [600034]", "Greams Road [600006]", "Egmore [600008]", "Kilpauk [600010]", "Royapettah [600014]", "Teynampet [600018]",
        "Guindy [600032]", "T Nagar [600017]", "Kodambakkam [600024]", "Ashok Nagar [600083]", "Vadapalani [600026]", "Koyambedu [600107]",
        "Mylapore [600004]", "Adyar [600020]", "Besant Nagar [600090]", "Taramani [600113]", "Perungudi [600096]", "Thoraipakkam [600097]",
        "Sholinganallur [600119]", "Navalur [600130]", "Kelambakkam [603103]", "Velachery [600042]", "Pallikaranai [600100]", "Medavakkam [600100]",
        "Porur [600116]", "Ramapuram [600089]", "Manapakkam [600125]", "Sriperumbudur [602105]", "Anna Nagar [600040]", "Mogappair [600037]",
        "Ambattur Industrial Estate [600058]", "Avadi [600054]", "Pallavaram [600043]", "Chromepet [600044]", "Tambaram [600045]", "Mahindra World City [603002]",
    ],
    reviewShuffle: 81,
};
const C = ML_CHENNAI_CITY;
// Second uniqueness round (9 Dec 2026): extra local parts. Market facts reuse the sources above (QUESS, DTE, LTM,
// EMBEDUR, DC, FOUNDIT, TAGGD) plus two added here; everything else is course guidance or clearly labelled fiction.
// JLL, 17 Feb 2026: Chennai a manufacturing and automotive hub, also strong in IT/ITeS, BFSI and engineering R&D
const JLL = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
// Zinnov, 16 Jun 2026: 333 BFSI GCC units in India; Chennai 35
const ZINNOV_BFSI = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
const MORE = [
    { k: "h3", t: "Chennai's GCC Profile: Engineering First" },
    {
        k: "p",
        r: [
            "JLL describes Chennai as a manufacturing and automotive hub that also draws IT services, BFSI and engineering R&D centres (",
            src("JLL, Feb 2026", JLL),
            "). So plant, product and software data all feed local ML teams.",
        ],
    },
    {
        k: "p",
        r: [
            "Banking is also a real presence. Zinnov counts 35 BFSI capability units in Chennai among 333 nationwide (",
            src("Zinnov, Jun 2026", ZINNOV_BFSI),
            "), so fraud, credit and document models sit alongside industrial work.",
        ],
    },
    {
        k: "p",
        r: [
            "Quess's quarterly data also adds one more signal: BFSI drove 19.9% of GCC tech demand in Q2 FY27, and Coimbatore, elsewhere in Tamil Nadu, grew about 30% quarter on quarter (",
            src("CXOToday, Nov 2026", QUESS),
            ").",
        ],
    },
    { k: "h3", t: "From a Chennai Job Title to an ML Title" },
    {
        k: "table",
        caption: "Illustrations for planning; Learnbay does not promise any of these titles.",
        head: ["If you work as", "You could aim for", "Skills to add", "Module"],
        rows: [
            ["Automotive validation or testing engineer", "ML engineer for test data", "Anomaly detection, time series", "Data Visualization and Analysis"],
            ["Production or quality engineer, Sriperumbudur belt", "Vision inspection analyst", "Image classification, TensorFlow", "AI Tools and Deployment"],
            ["Embedded or firmware developer", "Edge ML engineer", "Compact models, evaluation on small devices", "Statistics and ML; AI Tools and Deployment"],
            ["IT services developer on OMR", "ML engineer", "Statistics, model selection, serving", "Statistics and ML; AI Tools and Deployment"],
            ["Bank operations or credit analyst", "Risk model analyst", "Logistic regression, boosting", "Statistics and Machine Learning"],
            ["Mechanical design engineer", "Predictive maintenance analyst", "Python, regression, sensor features", "Python Bootcamp; Statistics and ML"],
        ],
    },
    { k: "h3", t: "How the Nine Months Unfold" },
    { k: "p", r: ["Bands are only rough and vary slightly by batch. Still, each one ends with a deliverable worth keeping."] },
    {
        k: "table",
        caption: "Approximate timeline for the ML program.",
        head: ["Approx. months", "You study", "You leave with"],
        rows: [
            ["1-2", "Python basics, then Python for data", "A cleaned plant or sales dataset and a short report"],
            ["2-4", "Statistics, EDA and the core algorithms", "A tuned model and a written comparison with a baseline"],
            ["4-5", "Transformers, LLMs and agents", "A question-answering helper over manuals or SOPs"],
            ["5-6", "SQL, MongoDB, Power BI, Spark, ARIMA", "A dashboard plus a production forecast"],
            ["6-8", "TensorFlow, NLP, vision, cloud ML", "An image model served from the cloud"],
            ["8-9", "Capstones, portfolio, mock interviews", "Two finished projects and practised answers"],
        ],
    },
    { k: "h3", t: "Reading a Chennai ML Vacancy" },
    { k: "p", r: ["Read this vacancy as practice. It shows how an industrial post mixes ML and domain asks."] },
    {
        k: "note",
        r: [
            k("Sample vacancy:"),
            " ML Engineer, Vision Systems, Oragadam. 2-5 years in automation, embedded or software. Train defect-detection models, deploy to edge devices on the line. Python, OpenCV, TensorFlow. Familiarity with PLC data a plus.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("\"Defect-detection models\":"), " image classification and segmentation, so know how to handle few defect images."],
            [k("\"Deploy to edge devices\":"), " in practice, model size and speed matter as much as accuracy."],
            [k("\"OpenCV, TensorFlow\":"), " both also appear in the deployment module's vision work."],
            [k("\"PLC data a plus\":"), " in fact, domain knowledge from your current plant job counts here."],
        ],
    },
    { k: "h3", t: "Preparing for Chennai Panels" },
    {
        k: "table",
        caption: "Common emphases by employer type; not a description of any specific company.",
        head: ["Employer type", "Rounds often cover", "What to rehearse"],
        rows: [
            ["Automotive and EV engineering centres", "Sensor data, reliability, maths", "A failure-prediction project with lead time"],
            ["Industrial AI and edge teams", "Vision, model compression, latency", "Trade-offs between accuracy and speed"],
            ["IT services on OMR", "Tool breadth, client delivery", "Explaining a model to a client manager"],
            ["BFSI centres", "Risk metrics, explainability", "Why a customer was flagged, in plain words"],
        ],
    },
    { k: "h3", t: "A First Visit to the Nungambakkam Lab" },
    { k: "p", r: ["The lab is optional, because the whole course runs online. If you choose a hybrid session, set it up like this:"] },
    {
        k: "ol",
        items: [
            [k("Choose the problem"), " you want reviewed first, such as a vision model missing small defects."],
            [k("Book with your mentor,"), " within lab hours: weekdays 10 AM to 6 PM, Saturdays 10 AM to 3 PM."],
            [k("Bring your laptop"), " with data and notebook ready, so no time is lost."],
            [k("Agree next steps"), " and then continue in the online class that week."],
        ],
    },
    { k: "h3", t: "Batch Choice by Chennai Area" },
    {
        k: "table",
        caption: "Suggestions only; traffic on OMR and GST Road varies daily.",
        head: ["Area", "Usual pattern", "Batch that tends to work"],
        rows: [
            ["Sholinganallur, Navalur, Siruseri", "Late exits from OMR tech parks", "Weekend batch, online"],
            ["Nungambakkam, T Nagar, Egmore", "Close to the lab", "Either batch, plus lab sessions"],
            ["Guindy, Velachery, Taramani", "Moderate travel", "Weekday batch from home"],
            ["Sriperumbudur, Oragadam", "Plant shifts", "Weekend batch, fully online"],
            ["Ambattur, Anna Nagar, Avadi", "North-west commutes", "Weekday batch from home"],
            ["Tambaram, Chromepet", "Southern suburbs", "Either batch, online"],
        ],
    },
    { k: "h3", t: "Chennai or a Move?" },
    {
        k: "p",
        r: [
            "Chennai pays mid-level AI and ML engineers ₹10-20 LPA in Taggd's 2026 table, against ₹15-40 LPA in Bengaluru (",
            src("Taggd, Apr 2026", TAGGD),
            "). Also, Chennai's share of GCC hiring was about 9% in 2026 (",
            src("Business Today, Jul 2026", FOUNDIT),
            ").",
        ],
    },
    {
        k: "p",
        r: ["Industrial and EV ML, though, is easier to find here than in most metros. Many learners study from Chennai first and weigh a move only once offers arrive."],
    },
    { k: "h3", t: "Karthik's Story" },
    { k: "p", r: ["Read the story as an illustration."] },
    {
        k: "p",
        r: ["Karthik works in EV battery testing near Oragadam, comfortable with Excel and MATLAB but new to Python. He takes the weekend batch because his plant runs rotating shifts."],
    },
    {
        k: "p",
        r: ["Python for data clicks fast, thanks to MATLAB habits. Then by month four he predicts cell degradation from charge cycles, and learns why a time-based split matters."],
    },
    {
        k: "p",
        r: ["Finally, his capstone serves the battery model from SageMaker with a simple dashboard. In mock rounds he also explains error in cycles, which plant managers understand."],
    },
    { k: "h3", t: "Industrial Data Traps" },
    {
        k: "ul",
        items: [
            [k("Too few defect images:"), " augment carefully, then report recall on defects, not overall accuracy."],
            [k("Lighting and camera changes:"), " a model trained on one line may still fail on another."],
            [k("Time leakage:"), " sensor windows must therefore not overlap between train and test."],
            [k("Edge limits ignored:"), " a large model may not run on factory hardware, so size it early."],
        ],
    },
    { k: "h3", t: "What a Chennai Portfolio Needs" },
    {
        k: "ul",
        items: [
            ["First, one industrial project: vision, sensors or maintenance."],
            ["Next, one software or BFSI project for OMR and banking panels."],
            ["Then a deployed model with notes on speed and size."],
            ["Finally, a plain-English result line on each project page."],
        ],
    },
    { k: "h3", t: "Pre-Enrolment Checklist for Chennai" },
    {
        k: "ul",
        items: [
            ["A year of work experience or more, IT or non-IT."],
            ["8-10 weekly study hours that fit around shifts or sprints."],
            ["A laptop for live coding, though cloud labs need only a browser."],
            ["Your batch picked with your area in mind."],
            ["The skill test done and discussed with a counsellor."],
            ["Fees, GST, EMI and scholarship understood before paying."],
        ],
    },
];
const MORE2 = [
    { k: "h3", t: "Shop-Floor and Edge ML Terms" },
    { k: "p", r: ["Industrial ML roles around Chennai use plant and hardware vocabulary. So here is a quick reference, with where each idea appears in the course:"] },
    {
        k: "table",
        caption: "Simplified definitions written for learners.",
        head: ["Term", "In plain words", "Course link"],
        rows: [
            ["OEE (overall equipment effectiveness)", "How much of a machine's planned time produces good parts", "A target metric for maintenance projects"],
            ["Remaining useful life", "Estimated time before a part fails", "Regression on sensor histories"],
            ["Edge inference", "Running a model on a device near the machine, not in the cloud", "Model size and speed trade-offs"],
            ["Quantisation", "Shrinking a model's numbers so it runs faster on small hardware", "Deployment discussion in the final module"],
            ["IoU", "How well a predicted box or mask overlaps the true defect area", "Vision evaluation"],
            ["mAP", "An average precision score used for object detection", "Vision evaluation"],
            ["Digital twin", "A software model of a machine or line, fed with live data", "Context for simulation-linked projects"],
            ["SPC", "Statistical process control, charts that flag unusual variation", "The statistics module"],
        ],
    },
    { k: "h3", t: "Public Data for Chennai-Style Projects" },
    {
        k: "table",
        caption: "Widely used public datasets; respect each licence.",
        head: ["Dataset", "Industrial problem", "Approach"],
        rows: [
            ["MVTec Anomaly Detection", "Surface defects on parts and textures", "Anomaly detection with CNN features"],
            ["NEU surface defect database", "Steel strip defect types", "Image classification with transfer learning"],
            ["NASA battery ageing data", "EV cell degradation", "Regression on charge-cycle features"],
            ["NASA C-MAPSS turbofan data", "Remaining useful life of engines", "Time-window features and boosting"],
            ["Casting product images (Kaggle)", "Pass or fail on cast parts", "A small CNN for edge deployment"],
        ],
    },
    { k: "h3", t: "Capstones Built for Chennai Industries" },
    {
        k: "table",
        caption: "Ideas to refine with your mentor.",
        head: ["Capstone", "Method", "Report this", "Run it on"],
        rows: [
            ["Paint-shop defect spotter", "CNN with augmentation", "Defect recall and false rejects", "Cloud endpoint plus a compact edge version"],
            ["Battery health forecaster", "Gradient boosting on cycle features", "Error in remaining cycles", "SageMaker"],
            ["Tool-wear alert", "Time series features, random forest", "Alerts per shift and misses", "Azure ML batch job"],
            ["SOP question-answer helper", "Retrieval plus an LLM", "Answer accuracy on a test set", "Small web app"],
            ["Card fraud model for a bank unit", "XGBoost with threshold tuning", "Recall at a fixed review budget", "API endpoint"],
        ],
    },
    { k: "h3", t: "A Shift-Friendly Study Week" },
    { k: "p", r: ["For engineers on rotating plant shifts, the weekend batch plus short weekday blocks usually works best. One example:"] },
    {
        k: "table",
        caption: "Example only; move blocks to match your roster.",
        head: ["Slot", "Duration", "Focus"],
        rows: [
            ["Any two weekdays, off-shift", "45 minutes each", "Practice notebooks"],
            ["One weekday evening", "1 hour", "Capstone data work"],
            ["Saturday morning", "8:00 AM to 12:00 PM IST", "Live class"],
            ["Sunday morning", "8:00 AM to 12:00 PM IST", "Live class"],
            ["Sunday evening", "30 minutes", "Questions for your mentor"],
        ],
    },
    { k: "h3", t: "Using Your Plant Experience" },
    {
        k: "ul",
        items: [
            [k("You know the failure modes."), " So you already know which features to build before any model."],
            [k("You know the cost of a false alarm."), " Then use it to set thresholds a line manager accepts."],
            [k("You know the hardware limits."), " So your models stay realistic for edge deployment."],
        ],
    },
    { k: "h3", t: "Panel Questions for Industrial ML, and How to Approach Them" },
    {
        k: "ul",
        items: [
            [k("\"You have only 40 defect images. What now?\""), " First augmentation and transfer learning, then anomaly detection, and honest reporting of uncertainty."],
            [k("\"The model works in the lab but not on the line.\""), " Check lighting, camera angle and data drift first, then collect line samples."],
            [k("\"How fast must it run?\""), " Ask the line speed, then size the model to fit inside that time."],
            [k("\"Which error is worse?\""), " A missed defect that reaches a customer usually costs more than a false reject, so say how you would weigh them."],
            [k("\"How would you maintain it?\""), " Monitoring first, then periodic relabelling and a retraining schedule."],
        ],
    },
    { k: "h3", t: "Getting Support at Work" },
    {
        k: "ul",
        items: [
            ["First, ask your quality or IT head about a small pilot on non-confidential data."],
            ["Then check whether a training budget can share the fee."],
            ["Agree that weekend shifts will not clash with class mornings where possible."],
            ["Finally, present a finished project internally, because it often opens doors to data roles."],
        ],
    },
    { k: "h3", t: "Questions for Your Mentor Early On" },
    {
        k: "ul",
        items: [
            ["Should I lean towards vision or time series, given my plant role?"],
            ["Which manufacturing dataset best suits a first project?"],
            ["How do I balance the OMR software job market with industrial roles?"],
            ["What should I fix first from my skill-test report?"],
        ],
    },
    { k: "h3", t: "Software Corridor or Industrial Belt?" },
    {
        k: "p",
        r: ["OMR's software and GCC employers want general ML engineering: Python, cloud, clean APIs. The industrial belt, however, wants that plus domain sense about machines and quality. Still, your elective and capstones can point you at either."],
    },
    { k: "h3", t: "When Production Peaks Hit" },
    {
        k: "p",
        r: ["Model-year launches and audits can swallow weeks. So catch up through a 1:1 doubt session, or use the Flexi Pass to take a module again with a later live batch."],
    },
];
const MORE3 = [
    { k: "h3", t: "A Day With a Vision Inspection Team" },
    { k: "p", r: ["Read this day, built from common tasks, as an illustration of the work."] },
    {
        k: "ul",
        items: [
            [k("Start of shift:"), " the camera model rejected more parts than usual, so the team checks whether a lamp was replaced."],
            [k("Mid-morning:"), " next, collecting fifty new images under the new lighting and labelling them with quality staff."],
            [k("Afternoon:"), " then fine-tuning the model and testing it on the edge box beside the line."],
            [k("Close:"), " finally, a short note to the production manager on false rejects before and after."],
        ],
    },
    { k: "h3", t: "Levels in Chennai ML Roles" },
    {
        k: "table",
        caption: "General expectations; every employer defines its own grades.",
        head: ["Level", "Usually expected", "Course fit"],
        rows: [
            ["Switching engineer", "Python, core ML, one vision or sensor project", "Covered end to end"],
            ["ML engineer", "Deploying and maintaining models, working with plant or product teams", "Capstones and deployment module"],
            ["Lead", "Roadmaps, edge platforms, team mentoring", "Requires experience beyond the course"],
        ],
    },
    { k: "h3", t: "The Review Checklist for Your Projects" },
    {
        k: "table",
        caption: "Points mentors typically examine.",
        head: ["Point", "What earns a pass"],
        rows: [
            ["Question", "A plant, product or customer decision the model informs"],
            ["Data", "Collection conditions recorded, such as camera and lighting"],
            ["Baseline", "A rule or simple model to beat"],
            ["Metric", "Defect recall and false rejects, or error in cycles, as fits"],
            ["Runtime", "Speed and size measured for the target hardware"],
            ["Story", "A one-page summary for a non-technical manager"],
        ],
    },
    { k: "h3", t: "Questions Chennai Learners Ask First" },
    {
        k: "ul",
        items: [
            [k("\"My plant shifts change weekly. Which batch?\""), " The weekend batch, then 1:1 doubt sessions when a shift clashes."],
            [k("\"Is the Nungambakkam lab needed for vision projects?\""), " No, because cloud tools handle training, and the lab is optional."],
            [k("\"Can I aim for OMR software roles too?\""), " Yes, but add a software or BFSI capstone alongside the industrial one."],
            [k("\"How much maths?\""), " Enough statistics and linear algebra to understand each model, though it is taught from basics."],
        ],
    },
    { k: "h3", t: "Writing It Up on Your Resume" },
    {
        k: "ul",
        items: [
            ["First, open with the industrial capstone and its measured result."],
            ["Then state hardware limits you designed for, such as model size."],
            ["List IBM, Microsoft and capstone certificates together."],
            ["Finally, keep a short video of the model running on test images."],
        ],
    },
    { k: "h3", t: "Learning in a Group" },
    {
        k: "p",
        r: ["Project groups include learners from automotive, IT services and banking, guided by a project mentor. In fact, working across those backgrounds is good practice for Chennai teams that mix plant and software staff."],
    },
];
const MORE4 = [
    { k: "h3", t: "Where ML Shows Up in Chennai's Sectors" },
    {
        k: "table",
        caption: "Illustrative applications by sector for learners; not claims about specific companies.",
        head: ["Sector", "Application", "Data", "What counts as success"],
        rows: [
            ["Automotive assembly", "Weld seam inspection", "Line camera images", "Missed defects per thousand units"],
            ["EV and batteries", "Charging behaviour forecasting", "Charger logs, weather", "Load forecast error"],
            ["Electronics manufacturing", "Solder joint inspection", "AOI images", "False calls reduced"],
            ["Telecom and edge devices", "On-device keyword or anomaly models", "Device signals", "Accuracy within a memory budget"],
            ["BFSI centres", "KYC document checks", "Scanned IDs and forms", "Manual reviews saved"],
            ["Retail and FMCG", "Store replenishment", "Sales and stock data", "Stock-outs avoided"],
            ["IT services", "Ticket effort estimation", "Ticket history", "Estimate error in hours"],
        ],
    },
    { k: "h3", t: "Are You Ready for Chennai Panels?" },
    {
        k: "ul",
        items: [
            ["You can show a vision or sensor model and explain its failure cases."],
            ["You also know your model's size and inference time, not only its accuracy."],
            ["One capstone is deployed and documented for another engineer."],
            ["You can explain a threshold choice in production terms."],
            ["Finally, feedback from mock rounds has stopped repeating."],
        ],
    },
    { k: "h3", t: "A Four-Week Interview Tune-Up" },
    {
        k: "ol",
        items: [
            [k("Week one:"), " linear algebra and statistics refreshers tied to vision and sensor examples."],
            [k("Week two:"), " next, CNN basics, augmentation and evaluation metrics like IoU."],
            [k("Week three:"), " then deployment talk: model size, speed, monitoring on the line."],
            [k("Week four:"), " finally, mock interviews and rehearsed project walkthroughs."],
        ],
    },
    { k: "h3", t: "Online or Hybrid From Chennai" },
    {
        k: "p",
        r: ["Learners in central Chennai can reach the Nungambakkam lab for reviews. However, those on OMR, in Sriperumbudur or in the southern suburbs often stay online and visit only for capstone checkpoints. Still, content and mentors are the same in both modes."],
    },
];
const MORE5 = [
    { k: "h3", t: "Sample Capstone Report for an Industrial Panel" },
    { k: "p", r: ["Read this report, numbers included, as an illustration. It shows the layout Chennai engineering panels find easy to judge."] },
    {
        k: "ul",
        items: [
            [k("Line problem:"), " a paint shop's manual inspection misses small scratches on curved panels."],
            [k("Images:"), " the public MVTec anomaly set, with extra lighting variation added in augmentation."],
            [k("Reference point:"), " a human inspector's catch rate taken from a stated assumption."],
            [k("Model:"), " a pre-trained CNN backbone with an anomaly score, tuned on good samples only."],
            [k("Sample outcome:"), " more small scratches caught at an acceptable false-reject rate."],
            [k("Runtime:"), " inference time measured on a CPU, compared with an assumed line speed."],
            [k("Hosting:"), " a cloud endpoint for testing, with a smaller model planned for the edge box."],
            [k("Open issues:"), " glare on dark colours and the need for real line images."],
        ],
    },
    { k: "h3", t: "Why Chennai Engineering Managers Like It" },
    {
        k: "p",
        r: ["Plant and product managers think in defects, cycle time and cost of rework. So a report that states line speed, inference time and open issues reads as engineering work, not a classroom exercise."],
    },
    { k: "h3", t: "Five Points to Cover When You Present It" },
    {
        k: "ol",
        items: [
            ["First, the defect and what it costs when it escapes."],
            ["How the images were gathered and cleaned."],
            ["Catch rate and false rejects against the reference point."],
            ["Whether it runs fast enough for the line."],
            ["Finally, what you would test next on real production images."],
        ],
    },
];
const MORE6 = [
    { k: "h3", t: "Questions to Ask a Chennai Engineering Panel" },
    {
        k: "ul",
        items: [
            ["Will the models run in the cloud, on edge hardware on the line, or both?"],
            ["How are defect images or sensor data labelled, and by whom?"],
            ["What line speed or response time must a model meet?"],
            ["Who maintains a model once it is deployed in the plant?"],
        ],
    },
    { k: "h3", t: "Closing Out an Industrial Capstone" },
    {
        k: "ul",
        items: [
            ["First, fix your test images early and never tune on them."],
            ["Then measure inference time on modest hardware, not only on a cloud GPU."],
            ["Photograph or record the model working on sample parts for your portfolio."],
            ["List what real production data would change, so panels see you know the gap."],
        ],
    },
];
const MORE7 = [
    { k: "h3", t: "Chennai Employers Named in 2026 Reports" },
    {
        k: "p",
        r: ["Four Chennai stories from 2026 show where ML work is growing. Each one points to a skill you can practise in the course. So read them as signals, not as job offers."],
    },
    { k: "h3", t: "Edge AI at embedUR" },
    {
        k: "p",
        r: [
            "embedUR builds on-device models at its Chennai centre for telecom, industrial and semiconductor clients (",
            src("Analytics India Magazine, Feb 2026", EMBEDUR),
            "). It also planned to grow from 400 to over 550 engineers by the end of 2026.",
        ],
    },
    { k: "p", r: ["Small devices have tight memory, so a model must be lean as well as accurate. Therefore time your model and note its size next to its score."] },
    { k: "h3", t: "Factory Vision at LTM" },
    {
        k: "p",
        r: [
            "LTM's BlueVerse lab in Chennai works on multispectral vision, edge hardware, digital twins and robots for inspection (",
            src("Analytics India Magazine, Oct 2026", LTM),
            "). In short, it is camera and sensor work for real plants.",
        ],
    },
    { k: "p", r: ["The vision topics in the last module, such as image filtering and segmentation, fit this well. Also, a defect project with a clear miss rate speaks the same language as a plant team."] },
    { k: "h3", t: "Coffee and Pharmacy Chains in Taramani and Beyond" },
    {
        k: "p",
        r: [
            "Starbucks opened its first India GCC in Chennai with about 800 tech roles. Walgreens then chose DLF Downtown in Taramani for its first GCC, with 250+ jobs in year one (",
            src("Deccan Chronicle, Sep 2026", DC),
            ").",
        ],
    },
    { k: "p", r: ["Shop and pharmacy chains plan stock and study customer comments. So an ARIMA forecast plus a text model on reviews makes a natural pair for this route."] },
    { k: "h3", t: "Banks Round Out the Picture" },
    {
        k: "p",
        r: [
            "Zinnov counts 35 BFSI GCC units in Chennai (",
            src("Zinnov, Jun 2026", ZINNOV_BFSI),
            "). Fraud and credit work is typical for such units, so one risk project with a cost-based threshold rounds off a Chennai portfolio.",
        ],
    },
    { k: "h3", t: "Choosing Your Chennai Lane" },
    {
        k: "ul",
        items: [
            [k("Plant or embedded background:"), " start with vision, then add a small model you can time on a laptop CPU."],
            [k("Retail or operations background:"), " build a demand forecast first, then a review model."],
            [k("IT services or banking background:"), " lead with a risk model, then serve it on AWS or Azure."],
        ],
    },
    { k: "p", r: ["Learnbay does not claim any of these firms as a hiring partner. Still, their reported work hints at the skills Chennai teams want, and your projects can follow that lead."] },
];
const COPY = {
    hero: {
        eyebrow: "Machine Learning Program · Live Classes · Nungambakkam Lab",
        lede: [
            "Learnbay's ",
            k("machine learning course in Chennai"),
            " teaches the full model lifecycle to people already working: statistics, feature engineering, classical models, deep learning, NLP and vision, and deployment on AWS and Azure machine learning services.",
        ],
    },
    answer: "Learnbay's machine learning course in Chennai is its ML program for tech professionals (the Generative AI and Machine Learning Program). It lasts 9 months, live online, with optional hybrid project sessions at Nungambakkam. The fee is ₹1,59,000 + GST, with no-cost EMI. You need a year of work experience and earn IBM, Microsoft and capstone certificates, plus 8-10 interview calls.",
    about: {
        h2: "Machine Learning Course in Chennai at a Glance: Models, Metrics and Deployment",
        intro: [
            "Chennai builds cars, chips and software for the world, and all three run on models that must be right. So the course teaches that discipline: clean data, sound statistics, honest validation and a model others can use. Builds to aim for:",
        ],
        outcomes: [
            { icon: "cpu", title: "A defect classifier", body: "Images from a production line, a CNN in TensorFlow, and a confusion matrix you can explain." },
            { icon: "zap", title: "An EV battery forecast", body: "Time series features and ARIMA or boosting to predict charge health." },
            { icon: "rocket", title: "A model behind an endpoint", body: "Trained and hosted on Azure Machine Learning or SageMaker." },
        ],
        note: [
            k("Chennai's edge:"),
            " Tamil Nadu makes nearly 40% of India's electric vehicles and over half its electric two-wheelers, which puts sensor, battery and quality data at the centre of local engineering (",
            src("Down To Earth, Aug 2026", DTE),
            ").",
        ],
        careerH2: "Is Machine Learning a Good Career in Chennai?",
        career: [
            [
                "Yes. Machine learning runs in medicine, email filtering and speech recognition, and Chennai uses it in factories, banks and software. On 9 December 2026 Indeed showed about 900 ML vacancies, with PayPal, Condé Nast and Infosys among them (",
                src("Indeed India", INDEED),
                ").",
            ],
            [
                "Office demand also confirms the trend: per Cushman & Wakefield, more than half (55%) of all office space leased in Chennai in Q1 2026 went to global capability centres (",
                src("DT Next, Sep 2026", DTNEXT),
                "). Still, these are market figures, not Learnbay outcomes.",
            ],
        ],
        stats: [
            { value: "~40%", label: "Tamil Nadu's share of India's EV output (Down To Earth)" },
            { value: "55%", label: "GCC share of Chennai office leasing, Q1 2026 (C&W)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} EV and leasing figures are market data, not Learnbay outcomes.`,
    },
    modes: {
        h3: "ML Batch Timings for Chennai Learners",
        intro: "Weekday and weekend groups share every module and mentor. Choose the one that suits your OMR or Guindy office hours.",
        weekday: ["Monday to Thursday evenings, about 10 hours live", "Interactive Q&A with mentors in every class", "2-year Flexi Pass to change batch or mentor"],
        weekend: ["Weekend mornings, about 8 hours live", "Domain case studies and graded assignments", "Capstone group with an assigned project mentor"],
        third: ["Optional, on top of the online classes", "Nungambakkam lab, 1.1 km from Thousand Lights metro station"],
    },
    join: {
        h2: "How to Join the ML Program from Chennai",
        steps: [
            [k("Counselling:"), " a short career, talent and communication check, a live class demo, and a clear answer on fees and EMI."],
            [k("Skill test:"), " ten minutes online to gauge your Python, maths and data comfort."],
            [k("Profile review:"), " we check one year of work experience, match electives to your field and decide any scholarship (up to 25%)."],
            [k("Enrol:"), " pay ₹1,59,000 + GST in full or on no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "The weekday group meets Monday to Thursday, 8:00 to 10:30 PM IST, and the weekend group Saturday and Sunday, 8:00 AM to 12:00 PM IST. Also expect extra weekly hours for projects.",
    },
    why: {
        h2: "Why Learnbay's Machine Learning Training in Chennai Works for Professionals",
        intro: [
            [
                "Learnbay's ",
                k("machine learning training in Chennai"),
                " is shaped around your background. So modules mix programming, ML tools and advanced statistics with case studies from the domain you choose.",
            ],
            ["Mentors answer questions in interactive sessions. Also, you can move to another mentor's batch if their teaching suits you better."],
        ],
        cards: [
            { icon: "brain", title: "Statistics with purpose", body: "Inference and probability, each linked to a model you build." },
            { icon: "layers", title: "Classical to deep models", body: "Regression, trees and XGBoost, then TensorFlow networks." },
            { icon: "chat", title: "NLP and vision", body: "Text pipelines and image classification for real data." },
            { icon: "rocket", title: "Cloud deployment", body: "Model training and serving with SageMaker and Azure ML." },
            { icon: "briefcase", title: "8-10 interview calls", body: "With 1:1 mock rounds to Chennai MNC standards." },
            { icon: "award", title: "IBM, Microsoft, capstone", body: "Three certificates from one program." },
        ],
        whoH3: "Who Joins the Chennai ML Program?",
        who: [
            { icon: "cpu", title: "IT services engineers", body: "Developers and testers on OMR moving from delivery work to model work." },
            { icon: "zap", title: "Automotive and EV engineers", body: "Quality, testing and design staff from Oragadam to Sriperumbudur with data to model." },
            { icon: "briefcase", title: "BFSI and operations staff", body: "Bankers, analysts and operations leads with a year or more of experience." },
        ],
        whoMore: [
            "Interested in generative apps and agents more than model building? Compare the ",
            link("AI Course in Chennai", AI_CHE),
            ". Prefer analytics and reporting? See the ",
            link("Data Science Course in Chennai", DS_CHE),
            ".",
        ],
        fitH3: "Is This ML Program Right for You?",
        fit: {
            yes: ["You have a year or more of work experience", "You want to understand models, not just run them", "You can code along each week", "You can give 8-10 hours weekly"],
            no: ["You want a job promise", "You only want recorded classes", "You will skip projects"],
        },
        vsH3: "Live ML Classes Compared with Videos and a Degree",
    },
    domain: {
        h2: "Domain-Specialised Machine Learning for Chennai's Industries",
        intro: [
            "Recruiters look for ML skills plus domain knowledge. So pick an elective such as manufacturing, BFSI, retail or healthcare, and your case studies and projects use that industry's data.",
        ],
    },
    cert: { h2: "ML Certificates: IBM, Microsoft and a Capstone Certificate", lead: "Finish the program and your profile carries:" },
    syllabus: {
        h2: "The Chennai ML Syllabus in Six Modules",
        intro: "A Python bootcamp, Python for data, statistics and the core ML algorithms, generative models and agents, SQL to Spark with time series, then TensorFlow, NLP, vision and cloud ML. Each module ends in a graded assignment.",
        bodies: [
            "For learners from mechanical, banking or operations roles: Python setup, syntax, loops and basic data structures.",
            "Python for data: functions, error handling, regex, web scraping, NumPy arrays, Pandas tables and Seaborn plots.",
            "Statistical thinking, EDA and preprocessing, then KNN, Naive Bayes, decision trees, random forests, SVM, PCA and XGBoost.",
            "Deep learning basics, transformers and LLMs, OpenAI API integration, fine-tuning, deployment ethics and agent frameworks.",
            "Data access and scale: JSON and SQL, MongoDB, Power BI dashboards, Hadoop and Spark, plus ARIMA forecasts of plant output.",
            "TensorFlow, text pre-processing, image filtering and segmentation, reinforcement learning, then training models on AWS and Azure.",
        ],
    },
    local: {
        h2: "Studying Machine Learning in Chennai: Industries, Employers and Your Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Chennai's machine learning work spans the OMR software corridor, the automotive and EV belt, and a growing set of global capability centres. So here is who hires, what they need, and how to study around a job.",
                ],
            },
            { k: "h3", t: "The GCC Wave on OMR and Beyond" },
            {
                k: "p",
                r: [
                    "GCC leasing in Chennai grew more than four times in 2025 compared with 2021, per Colliers. Tamil Nadu is also steering new centres to three corridors: the Pallavaram-Thoraipakkam Radial Road, Mount-Poonamallee High Road and OMR (",
                    src("DT Next, Sep 2026", DTNEXT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Recent arrivals include Starbucks' first India GCC, with 800+ technology jobs, and Walgreens' first, at DLF Downtown in Taramani, with 250+ jobs in its first year (",
                    src("Deccan Chronicle, Sep 2026", DC),
                    "). KLA has also taken 12+ acres on the radial road for a GCC and R&D site.",
                ],
            },
            {
                k: "p",
                r: ["Chennai took about 9% of India's GCC hiring in 2026, per foundit (", src("Business Today, Jul 2026", FOUNDIT), ")."],
            },
            { k: "h3", t: "Factories, EVs and Edge Models" },
            {
                k: "p",
                r: [
                    "However, industrial ML is where Chennai differs from other metros. LTM opened its BlueVerse Industrial AI Lab here in October 2026, with multispectral vision, edge hardware, digital twins and robots for inspection (",
                    src("Analytics India Magazine, Oct 2026", LTM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "embedUR's Edge Intelligence Centre in Chennai builds on-device models for telecom, industrial and semiconductor clients, and the company planned to grow from 400 to over 550 engineers by the end of 2026 (",
                    src("Analytics India Magazine, Feb 2026", EMBEDUR),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Chennai employers in the news or job listings, and the ML skills their work points to (each fact from the linked source)",
                head: ["Employer", "What was reported", "ML skills it points to", "Source"],
                rows: [
                    ["LTM", "Industrial AI lab with vision, edge hardware and digital twins", "Computer vision, anomaly detection", [src("AIM, Oct 2026", LTM)]],
                    ["embedUR", "Edge Intelligence Centre, 550+ engineers planned", "Compact models, on-device inference", [src("AIM, Feb 2026", EMBEDUR)]],
                    ["Starbucks", "First India GCC, 800+ technology jobs", "Demand forecasting, personalisation", [src("Deccan Chronicle, Sep 2026", DC)]],
                    ["PayPal, Infosys", "Machine learning roles listed in Chennai", "Fraud models, ML delivery", [src("Indeed, Dec 2026", INDEED)]],
                ],
            },
            { k: "p", r: ["We inferred the skills column from each company's reported work, so it is not their wording. Learnbay does not present any of these firms as hiring partners."] },
            { k: "h3", t: "Why the Skills Gap Favours You" },
            {
                k: "p",
                r: [
                    "Quess found that AI, data and cybersecurity roles made up 30.3% of GCC tech demand in Q2 FY27, with manufacturers behind 23.7% of it. It also puts the AI and data talent shortfall at 38-42% (",
                    src("CXOToday, Nov 2026", QUESS),
                    ").",
                ],
            },
            { k: "h3", t: "A Week of ML Study in Chennai" },
            {
                k: "ul",
                items: [
                    [k("8:00 to 10:30 PM IST, Monday to Thursday:"), " after the OMR and GST Road evening traffic, from home."],
                    [k("8:00 AM to noon IST, Saturday and Sunday:"), " suits plant engineers in Sriperumbudur or Oragadam on shift rosters."],
                    [k("Assignments:"), " also three or four hours more each week on notebooks and domain case studies."],
                    [k("Nungambakkam lab:"), " optional hybrid sessions on Haddows Road, open weekdays 10 AM to 6 PM and Saturdays 10 AM to 3 PM."],
                ],
            },
            { k: "h3", t: "Project Ideas from Chennai Industries" },
            { k: "p", r: ["Ideas for course projects or your own project, not descriptions of past learner work:"] },
            {
                k: "ul",
                items: [
                    [k("Weld and paint defect detection:"), " a CNN trained on line images, judged on missed defects."],
                    [k("EV battery health prediction:"), " regression and boosting on charge cycles and temperature."],
                    [k("Retail demand forecast:"), " ARIMA against XGBoost on store-level sales."],
                    [k("Payment fraud detection:"), " imbalanced classification with a cost-based threshold."],
                    [k("Customer email routing:"), " an NLP model that tags support mail by topic and urgency."],
                ],
            },
            { k: "h3", t: "Joining from Anywhere in Chennai" },
            {
                k: "p",
                r: [
                    "Learners join live from Sholinganallur and Navalur, Velachery and Tambaram, Anna Nagar and Ambattur, and the Sriperumbudur industrial belt. Online classes carry the full course, so the lab is a choice.",
                ],
            },
            ...MORE,
            ...MORE2,
            ...MORE3,
            ...MORE4,
            ...MORE5,
            ...MORE6,
            ...MORE7,
            { k: "note", r: ["Each market number here is taken from the named source and describes Chennai's job market, not Learnbay placement or salary results."] },
        ],
    },
    genai: {
        h2: "LLMs and Agents After the Core Models",
        body: [
            [
                "Once you can build and judge classical models, the program covers deep learning foundations, transformers, and large language models used through the OpenAI API, including prompt design and fine-tuning.",
            ],
            [
                "You then finish this module building agents with LangChain and CrewAI. Background reading: ",
                link("the generative AI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                ".",
            ],
        ],
    },
    tools: { h2: "ML Tools and Frameworks in the Chennai Batches", lead: "tools in the course, from Jupyter, NumPy and Pandas to scikit-learn, XGBoost, TensorFlow, OpenCV, Spark, SageMaker and Azure ML." },
    placement: {
        h2: "ML Placement Support in Chennai",
        lead: [
            "Learnbay counts 200+ learners in ML and AI roles across Chennai and other cities, with alumni at Oracle, SAP and Salesforce, and a network of learners in 350+ companies (Learnbay's own figures). You get:",
        ],
        bullets: ["8-10 interview calls", "Career counselling and resume writing", "Portfolio building around your projects", "1:1 mock interviews to top MNC screening standards"],
        jobsH2: "ML Jobs You Can Apply For in Chennai",
        jobsLead: ["After the program, typical target roles include:"],
        market: [
            {
                k: "p",
                r: ["These are market facts, though, not Learnbay placements. For a national view of hiring, read ", link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"), "."],
            },
        ],
        salaryH3: "Machine Learning Engineer Salary in Chennai",
        salaryLead: ["Chennai's band for mid-level AI and ML engineers is ₹10-20 LPA in Taggd's 2026 table. Role-by-role national bands (", src("Taggd, Apr 2026", TAGGD), "):"],
        salaryNote: ["Entry-level offers, however, are lower. All figures are market data, not Learnbay outcomes; pay depends on skills, experience and employer."],
    },
    projects: {
        h2: "Machine Learning Projects with Industrial Data",
        intro: "Real-time projects follow your domain elective; two capstones then take an industrial ML problem from raw data to a deployed model.",
        // pricing and plant data -> BMW price brief; health and pharmacy -> Samsung health brief; retail reviews -> Amazon brief
        pick: [3, 0, 2],
        demand: {
            h3: "Machine Learning Projects Chennai Employers Hire For",
            lead: ["Chennai's ML hiring leans on factories and devices first, then on retail and banking centres. Each row names an employer from a 2026 report, and then the program work that trains the matching skill."],
            caption: "Local industries, named Chennai employers (sourced) and the matching program work",
            head: ["Local industry", "Who hires in Chennai", "What you build in the program"],
            rows: [
                ["Edge and embedded AI", ["embedUR: Edge Intelligence Centre building on-device models for telecom, industrial and semiconductor clients, 550+ engineers planned (", src("AIM, Feb 2026", EMBEDUR), ")"], "TensorFlow image classification and model deployment in the AI Tools and Deployment module"],
                ["Industrial automation", ["LTM: BlueVerse Industrial AI Lab with multispectral vision, edge hardware, digital twins and inspection robots (", src("AIM, Oct 2026", LTM), ")"], "Image filtering, segmentation and classification in the final module; BMW Used Car Price Optimization for regression on machine data"],
                ["Food and beverage retail", ["Starbucks: first India GCC, about 800 tech roles (", src("Deccan Chronicle, Sep 2026", DC), ")"], "Amazon Customer Review Analysis project; ARIMA demand forecasting in the data tools module"],
                ["Pharmacy and health retail", ["Walgreens: first GCC at DLF Downtown, Taramani, 250+ jobs in year one (", src("Deccan Chronicle, Sep 2026", DC), ")"], "Samsung Health Monitor App project on health data"],
                ["Banking and financial services", ["35 BFSI GCC units in Chennai (", src("Zinnov, Jun 2026", ZINNOV_BFSI), ")"], "Logistic regression and XGBoost with threshold tuning in the Statistics and ML module"],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Analytics India Magazine, 25 Feb 2026", EMBEDUR),
                "; ",
                src("Analytics India Magazine, 23 Oct 2026", LTM),
                "; ",
                src("Deccan Chronicle, 21 Sep 2026", DC),
                "; ",
                src("Zinnov, 16 Jun 2026", ZINNOV_BFSI),
                ". Naming an employer does not mean it hires through Learnbay; the projects and modules are the program's own.",
            ],
        },
    },
    centre: {
        h2: "Learnbay Chennai: the Nungambakkam Lab and Centre",
        body: [
            ["Our Chennai centre is in Apeejay House on Haddows Road, Nungambakkam. Hybrid learners do ", k("project sessions"), " here, and anyone can book a counselling visit."],
            ["Classroom and online modes share one syllabus, so a learner in Tambaram or Avadi can complete everything online."],
        ],
    },
    guidesIntro: "Deciding between ML programs, or planning a move from IT services into model work? These Learnbay guides cover courses, careers and skills.",
    faq: [
        {
            q: "What is the fee for the machine learning course in Chennai?",
            a: "₹1,59,000 + 18% GST. Pay by credit card on no-cost EMI across a maximum of 12 months. Then there is the other route: a zero-interest loan against Aadhaar, PAN and your last 3 months' salary slips. Scholarships also reach 25%.",
        },
        {
            q: "Where is the Learnbay ML centre in Chennai?",
            a: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam 600006, about 1.1 km from Thousand Lights metro. Open weekdays 10 AM to 6 PM and Saturdays 10 AM to 3 PM.",
        },
        {
            q: "Can I learn machine learning in hybrid mode in Chennai?",
            a: "Yes. Theory runs live online and project sessions can happen at the Nungambakkam lab. You can also stay fully online.",
        },
        {
            q: "Do automotive and EV companies in Chennai need ML skills?",
            a: "Increasingly. Close to 40% of Indian EV production happens in Tamil Nadu (Down To Earth, August 2026), and LTM's Chennai industrial lab works on vision, edge hardware and digital twins (Analytics India Magazine, October 2026).",
        },
        {
            q: "What does an ML engineer earn in Chennai?",
            a: "Taggd's April 2026 data places mid-level AI and ML engineers in Chennai between ₹10 and 20 LPA. Beginners are paid less, though, and the numbers are market figures, not Learnbay results.",
        },
        {
            q: "Can I take more than one domain elective in Chennai?",
            a: "Yes, within a limit set by the course and your experience. Electives are also part of the fee.",
        },
        {
            q: "Do I need to know coding before the Chennai ML course?",
            a: "Basic programming and maths help, but the course starts with a Python bootcamp and extra classes for weak coders. You do need a year of work experience.",
        },
        {
            q: "What are the ML class timings for Chennai learners?",
            a: "The weekday group meets live online, Monday to Thursday, 8:00 to 10:30 PM IST, after the OMR and GST Road evening traffic. The weekend group meets Saturday and Sunday, 8:00 AM to noon IST, so it also suits plant engineers in Sriperumbudur or Oragadam on shift rosters.",
        },
    ],
    faqLabel: "Machine Learning Course in Chennai",
    faqSub: "Chennai answers: fees and loans, the Nungambakkam centre, hybrid mode, EV and industrial ML jobs, pay",
    courseDescription: "Live machine learning course for Chennai professionals: 9 months on statistics, classical and deep models, NLP, vision, big data and time series, deployed on AWS SageMaker and Azure ML, with Nungambakkam project sessions, IBM, Microsoft and capstone certificates, and 8-10 interview calls.",
    closing: {
        title: "Check your ML readiness with a 10-minute test.",
        body: "See where your skills stand against ML roles in Chennai. Prefer to talk first? Call, WhatsApp, or visit us in Nungambakkam.",
        related: ["Want to take models into client deployments? See the ", link("Forward Deployed Engineer course in Chennai", "/artificial-intelligence/forward-deployed-engineer-course-in-chennai"), "."],
    },
    areasLede: "From OMR to Ambattur and Tambaram, learners attend live ML classes online; Nungambakkam hosts the hybrid project sessions.",
    sources: [
        `${DTNEXT} | GCCs 55% of Chennai leasing Q1 2026 (C&W); 4x+ GCC leasing 2025 vs 2021 (Colliers); three corridors; KLA 12+ acres (DT Next, updated 7 Sep 2026) | read 9 Dec 2026`,
        `${DC} | Starbucks first India GCC, 800+ jobs; Walgreens first GCC, DLF Downtown Taramani, 250+ jobs (Deccan Chronicle, 21 Sep 2026) | read 9 Dec 2026`,
        `${EMBEDUR} | embedUR Edge Intelligence Centre, ModelNova; telecom, industrial, semiconductor; 400 to 550+ engineers (Analytics India Magazine, 25 Feb 2026) | read 9 Dec 2026`,
        `${LTM} | LTM BlueVerse Industrial AI Lab, Chennai: multispectral vision, edge hardware, digital twins, robotics (Analytics India Magazine, 23 Oct 2026) | read 9 Dec 2026`,
        `${DTE} | Tamil Nadu ~40% of India's EV production, 50%+ of electric two-wheelers (Down To Earth, 25 Aug 2026) | read 9 Dec 2026`,
        `${QUESS} | Quess: AI, data, cybersecurity 30.3% of GCC tech demand; 38-42% AI/data supply gap; manufacturing 23.7% (CXOToday, 5 Nov 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: Chennai ~9% of GCC hiring in 2026 (Business Today, 1 Jul 2026) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Chennai,-Tamil-Nadu | about 900 ML vacancies in Chennai; PayPal, Conde Nast, Infosys in listings (live count) | read 9 Dec 2026`,
        `${TAGGD} | Chennai mid-level AI engineers ₹10-20 LPA (city table); national bands (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
        `${JLL} | Chennai a manufacturing and automotive hub, plus IT/ITeS, BFSI, engineering R&D (JLL, 17 Feb 2026) | read 9 Dec 2026`,
        `${ZINNOV_BFSI} | 333 BFSI GCC units in India; Chennai 35 (Zinnov, 16 Jun 2026) | read 9 Dec 2026; re-read 10 Dec 2026`,
        `${EMBEDUR} | re-read for the projects-in-demand table and employer section | read 10 Dec 2026`,
        `${LTM} | re-read for the projects-in-demand table and employer section | read 10 Dec 2026`,
        `${DC} | re-read: Starbucks ~800 tech roles; Walgreens DLF Downtown Taramani, 250+ jobs year one | read 10 Dec 2026`,
    ],
};
export const applyChennaiMl = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
