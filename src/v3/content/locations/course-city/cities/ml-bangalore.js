import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Bangalore (existing live URL, kept indexed; client, 9 Dec 2026: "machine learning course"
 * pages sell the Generative AI and Machine Learning Program for Tech Professionals, course-ml.ts). Built on the page's
 * own live data (stories, support, fee block, lab id "bengaluru", domain electives, project cards).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 220/month): machine learning course in bangalore, machine
 * learning training in bangalore. This page never targets data science terms: the DS Bangalore page owns them and is
 * not edited (client, 9 Dec 2026); it is linked once, only as "Data Science Course in Bangalore". The AI Bangalore
 * page is linked once, as "AI Course in Bangalore".
 *
 * Centre: Learnbay's head office and Project Innovation Lab, BTM Layout (content/contact.ts; geo and map from
 * Learnbay's own Google listing, as the approved Bangalore AI page uses them; hours from that page).
 *
 * Live page claims (datascience__bangalore__machine-learning-course-training-in-bangalore.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - "for experienced tech professionals", "designed for professionals" (H1 ending; 1 year of work experience)
 *  - IBM certification and the IBM and Microsoft collaboration (course certificates: IBM, Microsoft, capstone)
 *  - IBM project certificate for capstone work (the course's capstone project certificate)
 *  - 1:1 doubt sessions; live classes; access to any batch or instructor (modes, Flexi Pass card)
 *  - job-ready with interview support: mock interviews, resume and portfolio help, best-fit referrals (placement
 *    bullets, with the program's 8-10 interview calls)
 *  - domain specialisation suggested after a profile review; the live electives list (kit domain block); electives
 *    at no extra charge (local FAQ)
 *  - special coding classes for weak programmers (Python bootcamp for non-programmers)
 *  - hackathons and webinars (why intro)
 *  - NLP and computer vision, big data analytics, time series (lede, syllabus intro)
 *  - 2 capstone projects plus real-time domain projects, done in groups with a project mentor (projects intro, FAQ)
 *  - a different mentor on request (why intro)
 *  - 1000+ Learnbay learners placed in MNCs and startups (placement lead, labelled as Learnbay's figure)
 *  - classroom and online modes; hybrid = theory online, capstones and interview prep in the classroom (centre, FAQ)
 *  - easy EMI (no-cost EMI); credit card EMI with 3 months' payslips and KYC (local fee FAQ)
 *  - ₹1,59,000 + 18% GST, up to 25% scholarship (fee block); group discount, refund, job assistance terms (program
 *    page FAQ, linked as the hub)
 *  - alumni reviews and the Samsung, IBM, Amazon and BMW project cards (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "13 months", "300 hrs", "18+ modules": the program page lists six modules over 9 months (course-ml.ts)
 *  - "3-year Flexi pass": this program's own FAQ gives 2 years; ML pages never say 3-year
 *  - "100% placement success", "most advanced", "best institute", "100% ROI": absolute or superlative claims; the page
 *    says no course can guarantee a job
 *  - fee "inclusive of GST" (FAQ): contradicts the live fee block (+18% GST)
 *  - EMI over 3, 6 or 12 months and the 15-20% early-bird scholarship: superseded by 6/9/12-month no-cost EMI and up
 *    to 25% scholarship
 *  - "four certificates" incl. a separate IBM Gen-AI certificate, and the list of six IBM skill certificates: counts
 *    not on this program's page; the course's three certificates are shown
 *  - "15 real-time projects" and "up to 4 electives": the program page gives different counts (12 projects, 2
 *    electives), so the page names the work without a count
 *  - "ML will grow rapidly by 2025": dated; replaced by sourced 2026 market facts
 *  - "Artificial Intelligence Course ... in Bangalore" locations lines: AI keywords belong to the AI page; replaced by
 *    a localities list (the live page's own PINs)
 */
// Sources, each read on 9 Dec 2026
// YourStory, 19 Nov 2026 (Zinnov-KDEM "GCCs in Karnataka"): 1,088 GCCs (51% of India); 111,000 AI/ML professionals in
// Karnataka GCCs (43% of India's GCC AI/ML talent); 120+ AI/ML centres of excellence (~48%); AI skills in 13.6% of
// Bengaluru GCC postings vs 9.8% at the same firms elsewhere
const KDEM = "https://yourstory.com/2026/11/karnataka-accounts-for-51-of-indias-gccs-says-new-report";
// Analytics India Magazine, 19 Nov 2026 (Zinnov-KDEM): 120+ AI/ML CoEs across 100+ GCCs, ~4x the next hub, one in three
// on GenAI/agentic AI; CoE sectors; 111,000 of 259,000 GCC AI/ML professionals; 13% of Karnataka GCC workforce vs 11%;
// LangChain 7.8x, prompt engineering 8.1x, Vertex AI 6x (2024-2026); 69% of Karnataka GCCs offer role-specific AI training vs 53%
const AIM_KDEM = "https://analyticsindiamag.com/ai-news/karnataka-hosts-nearly-half-of-indias-ai-centres-of-excellence-zinnov-kdem-report-says";
// Business Today, 1 Jul 2026 (foundit Insights Tracker): 5.1 lakh GCC jobs in 2026; 64% of new roles need AI, data
// science or automation skills; city shares Bengaluru 30%, Hyderabad 15%, Pune 12%, Mumbai 11%, Chennai 9%, Delhi NCR 8%
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Analytics India Magazine, 19 Nov 2024 (updated 29 Dec 2024): Karnataka GCC policy, 500 new GCCs, 3.5 lakh jobs by 2029
const POLICY = "https://analyticsindiamag.com/ai-news-updates/karnataka-brings-gcc-policy-aims-to-create-3-5-lakh-jobs-by-2029";
// Indeed India, live count read 9 Dec 2026: about 5,000 machine learning vacancies in Bengaluru; Apple, Infineon, Harman listed
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 21 Apr 2026: city table, Bengaluru mid-level AI engineers ₹15-40 LPA; national ML and MLOps bands
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// Audit fix (10 Dec 2026): sources for the "projects in demand" table and the corridor section, each read 10 Dec 2026
// Zinnov, 30 Jul 2026: Tesco's AI models for pricing, personalisation and demand forecasting are developed in Bengaluru
const ZINNOV_RETAIL = "https://zinnov.com/centers-of-excellence/how-retail-gccs-in-india-actually-create-competitive-advantage-and-why-most-retailers-are-still-getting-it-wrong-blog/";
// CIOL, 18 Feb 2026: Festo GCC near Electronics City, 250+ staff to about 600 by 2030; data scientists, embedded AI specialists, predictive analytics
const FESTO = "https://www.ciol.com/news/festo-bengaluru-gcc-600-jobs-ai-impact-hiring-2030-11127357";
// People Matters, 21 Aug 2026: The Standard's Bengaluru GCC to almost 400 staff by end 2026; AI team and data and analytics teams doubled
const STANDARD = "https://www.peoplematters.in/news/business/the-standard-grows-india-gcc-to-400-positioning-bengaluru-at-the-centre-of-its-innovation-strategy-51594";
// Outlook Business, 23 Jul 2026: JPMorgan ~1,000 India GCC tech hires (cloud architecture, cybersecurity, AI data pipelines); Bengaluru a key hub
const JPM = "https://www.outlookbusiness.com/corporate/jpmorgan-to-add-1000-tech-roles-at-india-gcc-despite-ai-driven-workforce-gains";
const DS_BLR = "/datascience/bangalore/data-science-course-training-in-bangalore";
const AI_BLR = "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore";
const FDE_BLR = "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore";
const ADDRESS = "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru, Karnataka 560068";
export const ML_BANGALORE_CITY = {
    course: "ml",
    place: "bangalore",
    slug: "machine-learning-course-training-in-bangalore",
    city: "Bangalore",
    key: "bangalore",
    locality: "Bengaluru",
    region: "Karnataka",
    centre: {
        area: "BTM Layout",
        address: ADDRESS,
        street: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
        postalCode: "560068",
        geo: { latitude: 12.9165465, longitude: 77.6183195 },
        map: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9",
        reach: "Outer Ring Road, BTM 1st Stage, within easy reach of Koramangala, HSR Layout and Jayanagar. Open Monday to Saturday, 7:00 AM - 10:30 PM.",
    },
    title: "Machine Learning Course in Bangalore - Learnbay",
    description: "Machine learning course in Bangalore for tech professionals: 9 months of live classes, BTM lab projects, 8-10 interview calls. ₹1,59,000, no-cost EMI.",
    ogDescription: "Live machine learning training for Bangalore professionals: statistics, ML models, deep learning, NLP and cloud deployment, hybrid projects at BTM Layout, IBM and Microsoft certificates.",
    keywords: ["machine learning course in Bangalore", "machine learning training in Bangalore"],
    updated: "2026-12-09",
    h1: "Machine Learning Course in Bangalore",
    h1Span: "for Tech Professionals",
    // a subset of the live page's own localities list (its PINs), plus BTM 1st Stage from the centre address
    areas: [
        "BTM 1st Stage [560068]", "Bommanahalli [560068]", "HSR Layout [560102]", "Koramangala VI Block [560095]", "Jayanagar [560041]", "JP Nagar III Phase [560078]",
        "Bannerghatta [560083]", "Electronic City [560100]", "Bellandur [560103]", "Marathahalli [560056]", "Doddanekkundi [560037]", "Mahadevapura [560048]",
        "Whitefield [560066]", "C.V. Raman Nagar [560093]", "Indiranagar [560038]", "Domlur [560071]", "Adugodi [560030]", "Basavanagudi [560004]",
        "Banashankari III Stage [560085]", "Rajarajeshwarinagar [560098]", "Nagarbhavi [560072]", "Vijayanagar East [560040]", "Rajaji Nagar [560010]", "Malleswaram [560003]",
        "Yeswanthpura [560022]", "Peenya [560058]", "Mathikere [560054]", "Vidyaranyapura [560097]", "Yelahanka [560063]", "Banaswadi [560043]",
        "Krishnarajapuram R S [560016]", "Fraser Town [560005]", "Richmond Town [560025]", "Shanthinagar [560027]",
    ],
    reviewShuffle: 71,
};
const C = ML_BANGALORE_CITY;
// Second uniqueness round (9 Dec 2026): extra local parts. Market facts reuse the sources above (KDEM, AIM_KDEM,
// FOUNDIT, POLICY, TAGGD); everything else is course guidance or clearly labelled fiction.
const MORE = [
    { k: "h3", t: "Karnataka's GCC Base in Numbers" },
    {
        k: "p",
        r: [
            "Karnataka hosts 1,088 global capability centres, about 51% of India's total, according to the Zinnov-KDEM study (",
            src("YourStory, Nov 2026", KDEM),
            "). Most sit in Bengaluru, which is why ML hiring here is so concentrated.",
        ],
    },
    {
        k: "p",
        r: [
            "The state wants more. Its GCC policy aims for 500 new centres and 3.5 lakh jobs by 2029 (",
            src("Analytics India Magazine", POLICY),
            "). For a learner, that means new teams forming each year, many of them needing people who can build and test models.",
        ],
    },
    { k: "h3", t: "From Your Current Bengaluru Job to an ML Role" },
    {
        k: "p",
        r: ["Most learners here already work in tech, so the move is sideways, not a restart. The table pairs common starting jobs with a realistic first ML title and the gap to close."],
    },
    {
        k: "table",
        caption: "Illustrative paths, not promised outcomes. Job titles vary by employer.",
        head: ["You work as", "A realistic next role", "Gap to close", "Module that closes it"],
        rows: [
            ["Backend or Java developer", "ML engineer", "Statistics, evaluation, feature pipelines", "Statistics and ML; AI Tools and Deployment"],
            ["QA or test automation engineer", "Model validation engineer", "Data checks, metric design, drift basics", "Statistics and ML"],
            ["Data analyst or BI developer", "Data scientist (ML track)", "Supervised models, cross-validation, more Python", "Python for Data Science; Statistics and ML"],
            ["DevOps or cloud engineer", "MLOps engineer", "Training, versioning and serving models", "AI Tools and Deployment"],
            ["Chip or embedded engineer", "ML engineer for test and yield data", "Clustering, PCA, anomaly detection", "Statistics and ML; Data Visualization and Analysis"],
            ["Operations or support lead", "ML analyst in a domain team", "Python from zero, then classification", "Python Bootcamp; Statistics and ML"],
        ],
    },
    { k: "h3", t: "A Nine-Month Route Through the Modules" },
    { k: "p", r: ["The month bands are only approximate, though. Batches also move at slightly different speeds, so the Flexi Pass lets you slow a stretch down without dropping out."] },
    {
        k: "ol",
        items: [
            [k("Months 1-2 (approx.):"), " the bootcamp if you need it, then Python for data. Target: clean a messy CSV and chart it without searching for syntax."],
            [k("Months 2-4 (approx.):"), " statistics and the core algorithms. Target: a tuned XGBoost model whose validation score you can defend line by line."],
            [k("Months 4-5 (approx.):"), " generative and agentic AI. Target: one LLM feature added to an earlier model project."],
            [k("Months 5-6 (approx.):"), " SQL, MongoDB, Power BI, Spark and time series. Target: a forecast on data too large for a laptop."],
            [k("Months 6-8 (approx.):"), " TensorFlow, NLP, vision and cloud training. Target: a model served from SageMaker or Azure ML."],
            [k("Months 8-9 (approx.):"), " capstones, portfolio and mock interviews. Target: two projects you can walk through in twenty minutes each."],
        ],
    },
    { k: "h3", t: "How to Read a Bengaluru ML Job Post" },
    { k: "p", r: ["Posts here often list ten tools, yet only a few decide the job. So read them for the problem, not the tool list. Below is a sample post for practice, and then a reading of each line."] },
    {
        k: "note",
        r: [
            k("Sample post:"),
            " ML Engineer, payments risk team, Bengaluru. 3+ years in software. Build and monitor fraud models. Python, SQL, XGBoost, Spark; AWS SageMaker a plus. Experience with drift and A/B tests preferred.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("\"Build and monitor fraud models\":"), " expect questions on class imbalance, precision against recall, and then what happens after launch."],
            [k("\"3+ years in software\":"), " your engineering years count. But the ML part is what your projects must prove."],
            [k("\"SageMaker a plus\":"), " a deployed capstone answers this better than a line on a certificate."],
            [k("\"Drift and A/B tests\":"), " be ready to say how you would spot a model decaying and how you would test its replacement."],
        ],
    },
    { k: "p", r: ["Posts also mix must-haves and nice-to-haves. If you can solve the core problem and know most of the stack, the gaps are usually worth an application."] },
    { k: "h3", t: "Interview Loops by Employer Type" },
    {
        k: "table",
        caption: "General patterns, not reports on any named company's hiring process.",
        head: ["Employer type", "What the rounds tend to test", "How to prepare in the course"],
        rows: [
            ["Global capability centre", "Coding, ML fundamentals, a business case", "Statistics notes plus one domain capstone"],
            ["Product startup", "A take-home model task, then a deep dive on your choices", "Clean, versioned notebooks on GitHub"],
            ["IT services firm", "Breadth across tools, client communication", "Explain a project to a non-technical listener"],
            ["Chip or hardware firm", "Test-equipment data, anomaly detection, maths", "PCA, clustering and the statistics refreshers"],
        ],
    },
    { k: "p", r: ["In short, whatever the type, bring one model you can rebuild on a whiteboard: the data, the split, the metric, and the single change that helped most."] },
    { k: "h3", t: "Which Batch Suits Which Part of Bengaluru" },
    { k: "p", r: ["Your commute decides which batch you can sustain for nine months, so check it first. A rough planning guide by area:"] },
    {
        k: "table",
        caption: "A planning aid based on general commute patterns, not timed routes.",
        head: ["You live or work around", "What to expect", "Suggested batch"],
        rows: [
            ["Whitefield, Mahadevapura, Marathahalli", "Long evening drives on the eastern corridor", "Weekend batch, with online catch-ups"],
            ["Koramangala, HSR Layout, BTM, Jayanagar", "A short trip to the lab", "Either batch; hybrid sessions are easy to add"],
            ["Electronic City, Bommanahalli", "Tech parks on the southern edge", "Weekday batch, from home"],
            ["Hebbal, Yelahanka, Manyata", "North-side offices, long cross-city trips", "Fully online, either batch"],
            ["Rajajinagar, Malleswaram, Yeswanthpur", "West and central, mixed office hours", "Weekday batch from home"],
        ],
    },
    { k: "h3", t: "A First Session at the BTM Layout Lab" },
    { k: "p", r: ["Lab sessions are optional, because the online path covers the full course. If you do come in, plan the first visit like this:"] },
    {
        k: "ol",
        items: [
            [k("Book a slot"), " with your mentor a few days ahead and name the project you want reviewed."],
            [k("Bring your laptop"), " with notebooks synced, so the hour goes to your model, not setup."],
            [k("Walk through the model"), ": data choices, the validation split, and where the metric stalls."],
            [k("Leave with a short list"), " of next steps for the week, then carry on in the online classes."],
        ],
    },
    { k: "p", r: ["The lab keeps hours from 7:00 AM to 10:30 PM, Monday to Saturday, so an early slot before office or a Saturday block both work."] },
    { k: "h3", t: "Stay in Bengaluru or Move?" },
    {
        k: "p",
        r: [
            "For ML work, though, Bengaluru is usually where people move to. Taggd's 2026 table gives its mid-level AI and ML engineers ₹15-40 LPA, against ₹12-28 LPA in Hyderabad and ₹10-22 LPA in Pune (",
            src("Taggd, Apr 2026", TAGGD),
            ").",
        ],
    },
    {
        k: "p",
        r: [
            "foundit's tracker credits Bengaluru with about 30% of GCC hiring in 2026 (",
            src("Business Today, Jul 2026", FOUNDIT),
            "). If you live elsewhere, the live online format lets you build skills first and decide on a move once interviews begin.",
        ],
    },
    { k: "h3", t: "One Learner's Nine Months" },
    { k: "p", r: ["Read the story as an illustration. It shows the pace of the program."] },
    {
        k: "p",
        r: ["Arjun writes Java for a fintech team in Bellandur. He joins the weekday batch and moves quickly through the Python bootcamp, because he already codes daily."],
    },
    {
        k: "p",
        r: ["By month three he has a churn model on public telecom data, and learns that high accuracy hid weak recall. In month five he adds an LLM summary of support tickets to the same project."],
    },
    {
        k: "p",
        r: ["Finally, his capstone is a fraud model trained on SageMaker with a drift check. In mock rounds he then practises one clear reason for every design decision. Results, however, differ for everyone."],
    },
    { k: "h3", t: "Early Mistakes to Avoid" },
    {
        k: "ul",
        items: [
            [k("Chasing frameworks:"), " LangChain mentions in local AI posts grew fast, yet interviews still open with statistics and evaluation."],
            [k("Skipping the maths refresh:"), " probability and hypothesis tests still return in every model review."],
            [k("Copying a public notebook:"), " reviewers ask why each step exists, so start from your own data question."],
            [k("Stopping at the laptop:"), " in this market a model nobody can call is half a project, so deploy at least one."],
            [k("Studying alone:"), " it misses the point, because group projects and mentor reviews mirror how ML teams actually work."],
        ],
    },
    { k: "h3", t: "A Portfolio Bengaluru Recruiters Will Read" },
    { k: "p", r: ["Recruiters skim, so keep each project to one GitHub page: the problem, the data, the metric, the result and one chart."] },
    {
        k: "ul",
        items: [
            [k("Lead with the business problem,"), " for example fewer false fraud alerts, before naming the model."],
            [k("Show the baseline"), " so the gain from your tuned model is obvious."],
            [k("Link the live endpoint"), " or a short screen recording of it answering requests, so reviewers see it work."],
            [k("Name your domain,"), " such as BFSI or retail, to match your elective."],
        ],
    },
    { k: "h3", t: "ML, AI or Data Science: Picking the Right Bengaluru Page" },
    {
        k: "p",
        r: ["Choose this ML course if you want to build, tune and deploy predictive models. The AI course leans towards generative apps and agents; the data science course leans towards analysis and reporting. All three, however, share live teaching."],
    },
    { k: "h3", t: "Questions to Ask Any ML Course in Bangalore" },
    {
        k: "ul",
        items: [
            ["Are classes live with a mentor, or recorded videos with a forum?"],
            ["Who reviews your projects, and how often?"],
            ["Does the syllabus include cloud deployment, or stop at notebooks?"],
            ["Is the fee shown with GST, and are EMI terms written down?"],
            ["What happens if work gets busy for a month?"],
        ],
    },
    { k: "p", r: ["For this program, in short, the answers are: live classes, mentor-reviewed projects, SageMaker and Azure ML, ₹1,59,000 + GST with no-cost EMI, and a 2-year Flexi Pass."] },
    { k: "h3", t: "Getting Through a Release Crunch" },
    {
        k: "p",
        r: ["Sprint deadlines will still clash with class nights at some point. Then book a 1:1 doubt session to catch up on the topic you missed, or use the Flexi Pass to repeat it with a later live batch."],
    },
    { k: "h3", t: "Before You Enrol" },
    {
        k: "ul",
        items: [
            ["A year or more of work experience, IT or non-IT."],
            ["Eight to ten protected hours a week for nine months."],
            ["A laptop that runs Python and a modern browser; cloud work runs online."],
            ["A batch that fits your commute, using the area guide above."],
            ["Your 10-minute skill test result and gap report in hand."],
            ["A counsellor call on fees, no-cost EMI and any scholarship."],
        ],
    },
];
const MORE2 = [
    { k: "h3", t: "Production ML Terms Bengaluru Teams Use" },
    {
        k: "table",
        caption: "Short definitions written for learners.",
        head: ["Term", "What it means", "Where it shows up in the course"],
        rows: [
            ["Feature store", "A shared place where teams keep reusable model inputs", "Feature engineering and deployment"],
            ["Model registry", "A catalogue of trained model versions and their metrics", "Cloud ML on SageMaker or Azure"],
            ["Online versus batch scoring", "Answering requests live versus scoring a table on a schedule", "Deployment choices"],
            ["Latency budget", "How many milliseconds a prediction may take", "Serving trade-offs"],
            ["Data drift", "Inputs changing over time so accuracy slips", "Monitoring"],
            ["Shadow deployment", "Running a new model silently beside the old one to compare", "Release planning"],
            ["Embeddings", "Numeric vectors that capture meaning in text or items", "NLP and GenAI modules"],
        ],
    },
    { k: "h3", t: "Datasets for Bengaluru-Style Practice" },
    {
        k: "table",
        caption: "Public datasets; check each licence.",
        head: ["Dataset", "Mirrors", "First model"],
        rows: [
            ["M5 Forecasting (Walmart, Kaggle)", "Retail and quick-commerce demand", "Gradient boosting with calendar features"],
            ["Olist Brazilian e-commerce", "Delivery delays and reviews", "Classification and NLP on review text"],
            ["IEEE-CIS Fraud Detection", "Payments risk", "XGBoost with time-based validation"],
            ["WM-811K wafer maps", "Semiconductor yield", "A CNN on defect patterns"],
            ["Public IT ticket samples", "Support routing", "A text classifier"],
        ],
    },
    { k: "h3", t: "Capstone Shapes for Bengaluru Teams" },
    {
        k: "table",
        caption: "Starting points; your mentor agrees final scope.",
        head: ["Capstone", "Technique", "Metric", "Deployment"],
        rows: [
            ["Store-level demand forecast", "Boosting versus ARIMA", "Weekly error by store", "Scheduled batch job"],
            ["Real-time fraud score", "XGBoost with drift monitoring", "Recall at a fixed alert rate", "SageMaker endpoint"],
            ["Wafer defect classifier", "CNN with augmentation", "Per-class recall", "Azure ML endpoint"],
            ["Ticket router with LLM summary", "Classifier plus an LLM step", "Correct routing rate", "API behind a chat tool"],
        ],
    },
    { k: "h3", t: "Asking Your Team for Support" },
    {
        k: "ul",
        items: [
            ["First, pitch a small model on anonymised internal data to your manager."],
            ["Then check if a learning allowance can pay for part of the course."],
            ["Also keep class evenings out of on-call rotations where you can."],
        ],
    },
];
const MORE3 = [
    { k: "h3", t: "A Typical Day on a Bengaluru ML Team" },
    { k: "p", r: ["Read the day below as an illustration of the work."] },
    {
        k: "ul",
        items: [
            [k("Morning stand-up:"), " the fraud model's alert volume jumped overnight; someone checks whether a new merchant category is skewing inputs."],
            [k("Late morning:"), " pairing with a data engineer to move two features into the shared pipeline."],
            [k("Afternoon:"), " training a challenger model and comparing it with the live one on last month's data."],
            [k("Evening:"), " writing a one-page note for the product manager: what changed, what it costs, what to ship."],
        ],
    },
    { k: "p", r: ["In practice, every step maps to something in the course: drift checks, feature work, model comparison and plain-English reporting."] },
    { k: "h3", t: "Putting the Course on Your Resume" },
    {
        k: "ul",
        items: [
            ["First, list each capstone as a project with one line on the result, not as a course module."],
            ["Name the stack you actually used, such as XGBoost, TensorFlow and SageMaker."],
            ["Then add the IBM, Microsoft and capstone certificates under certifications."],
            ["Finally, link your GitHub and any deployed demo near the top."],
        ],
    },
    { k: "h3", t: "Doubts Bengaluru Learners Raise Early" },
    {
        k: "ul",
        items: [
            [k("\"I already code; is the bootcamp a waste?\""), " Developers can move through it quickly and spend the time on statistics instead."],
            [k("\"Will GenAI make classic ML obsolete?\""), " Ranking, risk and forecasting still run on classic models; the course covers both."],
            [k("\"Can I switch from weekday to weekend mid-way?\""), " Yes, because the Flexi Pass allows batch changes."],
        ],
    },
];
const MORE4 = [
    { k: "h3", t: "Signs You Are Ready to Apply in Bengaluru" },
    {
        k: "ul",
        items: [
            ["You can explain bias and variance with an example from your own project."],
            ["One of your models answers requests from a cloud endpoint, not just a notebook."],
            ["You have compared at least three algorithms on the same split and can say why one won."],
            ["You can sketch, on paper, how your model would be monitored after launch."],
            ["Mock interview feedback no longer flags the same gap twice."],
        ],
    },
    { k: "h3", t: "Four Weeks of Interview Revision" },
    {
        k: "ol",
        items: [
            [k("Week one:"), " statistics and probability drills, with one worked example per concept."],
            [k("Week two:"), " algorithms: when each fails, and how you would detect it."],
            [k("Week three:"), " system design for ML: data flow, serving, monitoring, retraining."],
            [k("Week four:"), " project stories, timed, plus two full mock rounds."],
        ],
    },
];
const MORE5 = [
    { k: "h3", t: "Example One-Page Project Summary" },
    { k: "p", r: ["A sample summary in the format recruiters like, so copy the layout, not the numbers. The numbers are for illustration."] },
    {
        k: "ul",
        items: [
            [k("Problem:"), " a quick-commerce store over-orders perishables, wasting stock every week."],
            [k("Data:"), " a public grocery sales dataset with prices, holidays and promotions."],
            [k("Approach:"), " a naive last-week baseline, then gradient boosting with calendar and price features."],
            [k("Sample result:"), " forecast error falls by about a fifth against the baseline on held-out weeks."],
            [k("Deployment:"), " a weekly batch job on SageMaker writes order suggestions to a table."],
            [k("Next step:"), " add weather data and test per-category thresholds."],
        ],
    },
];
const MORE6 = [
    { k: "h3", t: "Questions Worth Asking Your Bengaluru Interviewer" },
    {
        k: "ul",
        items: [
            ["How is a model judged successful here after launch, and who owns that number?"],
            ["What share of the role is building new models versus maintaining existing ones?"],
            ["Which parts of the ML platform already exist, and which would I help build?"],
        ],
    },
];
const MORE7 = [
    { k: "h3", t: "Reading Bengaluru's ML Demand by Corridor" },
    {
        k: "p",
        r: ["Bengaluru's ML work is not spread evenly. Instead, it clusters by corridor, and each cluster favours a different kind of model. So it helps to know which cluster sits near you before you pick a capstone."],
    },
    { k: "h3", t: "Electronic City and the Southern Edge" },
    {
        k: "p",
        r: [
            "Festo's new capability centre sits near Electronics City, and it plans to grow to about 600 people by 2030 (",
            src("CIOL, Feb 2026", FESTO),
            "). Its hiring list names data scientists and embedded AI specialists, so sensor data and predictive analytics matter there.",
        ],
    },
    { k: "p", r: ["If you work in this belt, then build at least one model on machine or sensor logs. For example, a failure classifier with clear feature importance is a fair first target."] },
    { k: "h3", t: "Retail Analytics Teams" },
    {
        k: "p",
        r: [
            "Retail is the second cluster. Zinnov reports that Tesco's AI models for pricing, personalisation and demand forecasting are built in Bengaluru (",
            src("Zinnov, Jul 2026", ZINNOV_RETAIL),
            "). That means forecasting and recommendation skills travel well here.",
        ],
    },
    { k: "p", r: ["So if you come from retail or e-commerce, pair a forecast with a review or text model. In practice, that mirrors the mix such teams describe: numbers for demand, and language for customers."] },
    { k: "h3", t: "Financial Services Centres" },
    {
        k: "p",
        r: [
            "Financial firms form a third cluster. For instance, The Standard says its Bengaluru centre doubled its AI and data teams and is heading to almost 400 staff (",
            src("People Matters, Aug 2026", STANDARD),
            "). JPMorgan also counts Bengaluru among its key Indian hubs (",
            src("Outlook Business, Jul 2026", JPM),
            ").",
        ],
    },
    { k: "p", r: ["These teams still lean on classic models: risk scores, churn and fraud flags. So logistic regression, XGBoost and honest evaluation stay at the core of your preparation, even as GenAI grows."] },
    { k: "h3", t: "What the Corridors Mean for Your Nine Months" },
    {
        k: "ul",
        items: [
            [k("First,"), " pick the cluster closest to your current job, because a domain you already know shortens interviews."],
            [k("Next,"), " choose a capstone that uses that cluster's data: sensor logs, sales tables or transaction records."],
            [k("Then deploy it,"), " since every cluster above asks about models running in production."],
            [k("Finally,"), " keep one GenAI feature in the build, but do not let it replace the core model."],
        ],
    },
    { k: "p", r: ["None of these firms is named here as a Learnbay hiring partner. They simply show where Bengaluru's ML demand sits today, so you can aim your projects at it."] },
    { k: "h3", t: "Two Weekend Hours That Pay Off Most" },
    {
        k: "p",
        r: ["Weekday classes cover the theory, so use two weekend hours for practice. First, rerun the week's notebook on a new dataset. Then write three lines on what changed and why. Over nine months, those notes become your interview script."],
    },
];
const COPY = {
    hero: {
        eyebrow: "Generative AI & Machine Learning · For Tech Professionals · BTM Lab",
        lede: [
            "A ",
            k("machine learning course in Bangalore"),
            " for people already at work in tech. You first learn the statistics under the models, then train and tune them on real data, go deep into NLP and computer vision, and deploy what you build on AWS and Azure.",
        ],
    },
    answer: "Learnbay's machine learning course in Bangalore is the Generative AI and Machine Learning Program for Tech Professionals: 9 months of live classes, with optional hybrid project sessions at the BTM Layout lab. It costs ₹1,59,000 + GST with no-cost EMI, asks for a year of work experience, and includes IBM, Microsoft and capstone certificates plus 8-10 interview calls.",
    about: {
        h2: "Machine Learning Course in Bangalore: What You Train, Tune and Ship",
        intro: [
            "The program treats machine learning as an engineering job, not a theory class. Probability and hypothesis tests come first, then regression, trees, ensembles and clustering, then neural networks. Three builds to show a recruiter:",
        ],
        outcomes: [
            { icon: "brain", title: "A tuned prediction model", body: "Feature work, cross-validation and XGBoost, with the metrics to defend each choice." },
            { icon: "layers", title: "A model running in the cloud", body: "Trained and deployed with AWS SageMaker or Azure Machine Learning." },
            { icon: "cpu", title: "An NLP or vision build", body: "Text classification or image work in TensorFlow, from raw data to results." },
        ],
        note: [
            k("Bengaluru's ML bench:"),
            " some 111,000 AI and ML specialists work in Karnataka's global capability centres, or 43% of India's GCC talent in the field, spread over 120+ AI and ML centres of excellence (",
            src("YourStory on the Zinnov-KDEM report, Nov 2026", KDEM),
            ").",
        ],
        careerH2: "Is Machine Learning Still a Good Career in Bangalore?",
        career: [
            [
                "Yes, but only if you can take a model past the notebook. Indeed listed about 5,000 machine learning vacancies in Bengaluru when we checked, from employers such as Apple, Infineon and Harman (",
                src("Indeed India, Dec 2026", INDEED),
                "). The count, however, changes daily.",
            ],
            [
                "Demand is also built into state policy. Karnataka's GCC policy aims for 500 new centres and 3.5 lakh jobs by 2029 (",
                src("Analytics India Magazine", POLICY),
                "). These are market figures, not Learnbay outcomes.",
            ],
        ],
        stats: [
            { value: "111,000", label: "AI and ML professionals in Karnataka's GCCs (Zinnov-KDEM)" },
            { value: "~5,000", label: "ML vacancies on Indeed for Bengaluru, Dec 2026" },
            { value: "129%*", label: "average hike reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Zinnov-KDEM and Indeed figures describe the market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "ML Classes Around a Bangalore Work Week",
        intro: "Weekday and weekend batches share one syllabus and one mentor pool, so pick the slot that survives your sprint calendar.",
        weekday: ["Four evenings, about 10 live hours a week", "1:1 doubt sessions when a model will not converge", "2-year Flexi Pass: drop into any later live batch"],
        weekend: ["Two weekend mornings, about 8 hours live", "Hackathons and webinars between modules", "Group projects with a named project mentor"],
        third: ["Optional; theory stays live online", "Capstone work and interview prep face to face with mentors"],
    },
    join: {
        h2: "Joining the ML Program from Bangalore",
        steps: [
            [k("Talk to a counsellor:"), " book a live demo, then go over fees, EMI and batch slots by phone or at the BTM Layout centre."],
            [k("Take the skill test:"), " a 10-minute online check shows how your current skills map to ML engineering roles."],
            [k("Profile review:"), " we confirm the 1-year work experience rule, suggest a domain elective and decide any scholarship, up to 25%."],
            [k("Pick a batch and pay:"), " ₹1,59,000 + GST, at once or on no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday batches run Monday to Thursday, 8:00 to 10:30 PM IST; the weekend group meets Saturday and Sunday, 8:00 AM to 12:00 PM IST. Model training and project work take extra hours each week.",
    },
    why: {
        h2: "Why Learnbay for Machine Learning Training in Bangalore?",
        intro: [
            [
                "Bangalore interviewers ask how you chose a model, not just which library you called. Learnbay's ",
                k("machine learning training in Bangalore"),
                " is built around that conversation: every algorithm is taught with its maths, its failure cases and a project.",
            ],
            [
                "Group projects also come with a named project mentor. Hackathons and webinars keep you building between modules, and if a mentor's teaching still does not click, we can switch you to another.",
            ],
        ],
        cards: [
            { icon: "brain", title: "Statistics first", body: "Probability, sampling and hypothesis tests before any model." },
            { icon: "layers", title: "Classic ML to deep learning", body: "Regression and XGBoost through TensorFlow, NLP and vision." },
            { icon: "rocket", title: "Deployment on the cloud", body: "Train and serve models with SageMaker and Azure Machine Learning." },
            { icon: "infinity", title: "2-year Flexi Pass", body: "Rejoin any live batch to repeat a module, for two years." },
            { icon: "briefcase", title: "8-10 interview calls", body: "With mock interviews, resume rebuilds and referrals." },
            { icon: "award", title: "IBM and Microsoft", body: "Two industry certificates, plus one for your capstone." },
        ],
        whoH3: "Who Takes This ML Course in Bangalore?",
        who: [
            { icon: "cpu", title: "Software engineers", body: "Backend, QA and platform engineers who want to own models, not just call them." },
            { icon: "file", title: "Analysts and BI developers", body: "SQL and dashboard people ready to move from reports to predictions." },
            { icon: "briefcase", title: "Domain specialists", body: "A year or more in banking, retail, health or manufacturing, plus curiosity about ML." },
        ],
        whoMore: [
            "Want to go wider into generative AI and agents? See the ",
            link("AI Course in Bangalore", AI_BLR),
            ". More interested in analytics and business data? There is a ",
            link("Data Science Course in Bangalore", DS_BLR),
            ".",
        ],
        fitH3: "Is This Machine Learning Program a Fit?",
        fit: {
            yes: ["You have at least a year of work experience", "You are ready to relearn some maths", "You want models you can explain in an interview", "You can find 8-10 study hours weekly"],
            no: ["You want a certificate without projects", "You expect a job offer within weeks", "You only want recorded lectures"],
        },
        vsH3: "Live ML Classes Compared with Recorded Courses and Campus Degrees",
    },
    domain: {
        h2: "Pick a Domain Elective for Your ML Work",
        intro: [
            "Models get better when you also know the business behind the data: which features matter, which errors cost money. So, after a profile review, mentors suggest the elective that fits your background, at no extra charge.",
        ],
    },
    cert: { h2: "ML Certification: IBM, Microsoft and Your Capstone", lead: "Finish the program and its capstone, and you hold three certificates:" },
    syllabus: {
        h2: "The Machine Learning Syllabus, Module by Module",
        intro: "Six modules, starting with a Python bootcamp for non-programmers and ending with TensorFlow, NLP, computer vision and cloud ML. Big data with Hadoop and Spark, and then time series forecasting, sit in between.",
        bodies: [
            "Never coded? Set up Python, then learn syntax, loops and lists before the ML work begins.",
            "Python the way Bangalore data teams use it: functions, regex, scraping, NumPy, Pandas and Seaborn charts.",
            "Probability, inference and hypothesis tests, then logistic regression, trees, SVM, PCA, clustering and tuned XGBoost models.",
            "Transformers, LLMs and the OpenAI API, then prompt work, fine-tuning and agents built with LangChain and CrewAI.",
            "SQL, MongoDB and Power BI for data access, then Hadoop, Spark and ARIMA forecasting at scale.",
            "TensorFlow networks, NLP, computer vision and reinforcement learning, closing with model training on SageMaker and Azure ML.",
        ],
    },
    local: {
        h2: "Learning Machine Learning in Bengaluru: Employers, Your Week and Projects",
        blocks: [
            {
                k: "p",
                r: [
                    "Bengaluru holds the largest share of India's GCC machine learning jobs, so learners here study close to the teams that hire. Below: who those teams are, how a work week fits the classes, and what to build.",
                ],
            },
            { k: "h3", t: "Who Hires ML Talent in Bengaluru" },
            {
                k: "p",
                r: [
                    "Of the 259,000 AI and ML staff in India's GCCs, about 111,000 sit in Karnataka. AI and ML staff make up 13% of the state's GCC workforce, against 11% across India (",
                    src("Analytics India Magazine on the Zinnov-KDEM report, Nov 2026", AIM_KDEM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "It also finds 120+ centres of excellence for AI and ML, spread over 100+ GCCs in the state, roughly four times the next-largest hub. About a third focus on generative or agentic AI, while the rest still handle classic ML problems.",
                ],
            },
            {
                k: "table",
                caption: "Sectors running AI and ML centres of excellence in Karnataka (Zinnov-KDEM, Nov 2026), the ML problems they bring, and where the course covers them",
                head: ["Sector", "Typical ML problems", "Where you learn it"],
                rows: [
                    ["Financial services", "Fraud flags, credit risk scores, churn", "Statistics and ML module: logistic regression, random forests, XGBoost, evaluation metrics"],
                    ["Semiconductor design", "Defect and yield analysis on test data", "Feature engineering, PCA and clustering"],
                    ["Retail", "Demand forecasts, recommendations", "Time series and ARIMA, Spark for large tables"],
                    ["Telecom", "Network anomaly detection, ticket routing", "NLP and text classification in TensorFlow"],
                    ["Industrial maintenance", "Failure prediction from sensor data", "Tree models and hyperparameter tuning"],
                    ["Healthcare", "Image and document models", "Computer vision, image classification and segmentation"],
                ],
            },
            { k: "p", r: ["Source for the sector list: ", src("Analytics India Magazine, Nov 2026", AIM_KDEM), ". The problems column describes common ML work in each sector, not any one employer's projects."] },
            { k: "h3", t: "What Bengaluru Job Posts Ask For" },
            {
                k: "p",
                r: [
                    "Bengaluru took about 30% of India's GCC hiring in 2026, and 64% of new GCC roles need AI, data science or automation skills, per foundit's tracker (",
                    src("Business Today, Jul 2026", FOUNDIT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Tool demand also moves fast. From 2024 to 2026, mentions of LangChain in AI job posts rose 7.8x, prompt engineering 8.1x and Vertex AI 6x (",
                    src("Zinnov-KDEM via AIM", AIM_KDEM),
                    "). Frameworks change, but statistics, evaluation and deployment habits carry over, so the course starts there.",
                ],
            },
            {
                k: "p",
                r: [
                    "Employers also train their own people: 69% of surveyed Karnataka GCCs offer role-specific AI training, against 53% nationally. Even so, arriving with a model portfolio puts you ahead of that internal queue.",
                ],
            },
            { k: "h3", t: "A Study Week for a Bengaluru Professional" },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 8:00 to 10:30 PM IST:"), " live classes start after the Outer Ring Road evening peak, so you join from home, not from a cab."],
                    [k("Saturday and Sunday, 8:00 AM to 12:00 PM IST:"), " the weekend batch, for people whose sprints run late on weekdays."],
                    [k("One evening or weekend block a week:"), " notebook practice and project work, usually 3-4 hours."],
                    [k("Hybrid learners:"), " capstone sessions and mock interviews at the BTM Layout lab, booked with your mentor."],
                    [k("A missed week:"), " the 2-year Flexi Pass lets you retake that topic with a later live batch."],
                ],
            },
            { k: "h3", t: "ML Project Ideas from Bengaluru's Industries" },
            {
                k: "p",
                r: ["These are builds you can take on in the course projects or bring as your own (BYOP). They are ideas for learners, though, not descriptions of past work:"],
            },
            {
                k: "ul",
                items: [
                    [k("Transaction fraud scoring:"), " an imbalanced classification model with precision-recall tuning, the core of most fintech risk stacks."],
                    [k("Quick-commerce demand forecasting:"), " ARIMA and gradient boosting on order history, compared on error per store."],
                    [k("Wafer or PCB defect detection:"), " an image classifier in TensorFlow, close to the semiconductor work the Zinnov-KDEM report lists."],
                    [k("Support ticket triage:"), " an NLP model that routes IT tickets by intent, deployed as an endpoint on Azure ML."],
                    [k("Equipment failure prediction:"), " a random forest on sensor logs, with feature importance a plant engineer can read."],
                ],
            },
            { k: "h3", t: "Where Learners Join From, and Reaching BTM Layout" },
            {
                k: "p",
                r: [
                    "Most learners still join the live classes from home, from Whitefield and Marathahalli in the east to Rajajinagar and Yeswanthpur in the west. The online batches are the full course, so the lab is only an extra.",
                ],
            },
            {
                k: "p",
                r: [
                    "The BTM Layout lab, on BTM 1st Stage's stretch of the Outer Ring Road, is close to Koramangala, HSR Layout, Jayanagar and JP Nagar. Hours: Monday to Saturday, 7:00 AM to 10:30 PM; book a slot first.",
                ],
            },
            ...MORE,
            ...MORE2,
            ...MORE3,
            ...MORE4,
            ...MORE5,
            ...MORE6,
            ...MORE7,
            {
                k: "note",
                r: [
                    "Each market figure in this section is from the named publisher and describes Bengaluru's job market. None of them are Learnbay placement or salary outcomes.",
                ],
            },
        ],
    },
    genai: {
        h2: "From Classic ML to LLMs and Agents",
        body: [
            [
                "Once the core models are solid, the program moves to deep learning foundations, transformers and attention, then large language models. Next, you call OpenAI APIs, write and test prompts, and fine-tune for a narrow task.",
            ],
            [
                "Finally, you build agents with LangChain and CrewAI. For background reading, also try ",
                link("our generative AI guide", "/blogs/generative-ai-complete-guide"),
                ".",
            ],
        ],
    },
    tools: { h2: "ML Libraries, Frameworks and Cloud Services", lead: "tools across the course: scikit-learn and XGBoost for models, TensorFlow and PyTorch for deep learning, SageMaker and Azure ML for deployment." },
    placement: {
        h2: "Placement Help for ML Learners in Bangalore",
        lead: [
            "Career work starts mid-course, so you never job hunt cold. By Learnbay's own count, 1000+ learners have been placed in MNCs and startups. Each learner gets:",
        ],
        bullets: ["8-10 interview calls", "Mock interviews run by ML practitioners", "Resume and project portfolio rebuilt with a mentor", "Best-fit referrals across 350+ hiring partners"],
        jobsH2: "Machine Learning Jobs in Bangalore",
        jobsLead: ["With the program behind you, these are the roles to aim for:"],
        market: [
            {
                k: "p",
                r: [
                    "Bengaluru GCCs also ask for AI and ML skills more often: 13.6% of their 2026 job postings, against 9.8% at the same firms' offices outside Karnataka (",
                    src("YourStory, Nov 2026", KDEM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "These are market figures, though, not Learnbay placements. For a wider view of hiring, read ",
                    link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
                    ".",
                ],
            },
        ],
        salaryH3: "Machine Learning Engineer Salary in Bangalore",
        salaryLead: ["Bengaluru tops Taggd's 2026 city table: mid-level AI and ML engineers there earn ₹15-40 LPA. Its national bands by role (", src("Taggd, Apr 2026", TAGGD), "):"],
        salaryNote: ["Entry pay, however, sits below these ranges. They are market data, not Learnbay outcomes; offers depend on your experience, skills and employer."],
    },
    projects: {
        h2: "Machine Learning Projects on Real Business Data",
        intro: "You work on real-time domain projects in a group, then two capstones that ask for a working model and a measured result.",
        // Tesco pricing and review data -> Amazon review and BMW pricing briefs; The Standard -> IBM HR analytics
        pick: [2, 3, 1],
        demand: {
            h3: "Machine Learning Projects Bangalore Employers Hire For",
            lead: ["Bengaluru's ML openings cluster in a few industries. So the table pairs each one with a named employer from a report we read and the program project or module that builds the same skill."],
            caption: "Local industries, named Bengaluru employers (sourced) and the matching program work",
            head: ["Local industry", "Who hires in Bangalore", "What you build in the program"],
            rows: [
                ["Retail and grocery", ["Tesco: its AI models for pricing, personalisation and demand forecasting are built in Bengaluru (", src("Zinnov, Jul 2026", ZINNOV_RETAIL), ")"], "Amazon Customer Review Analysis and BMW Used Car Price Optimization projects; ARIMA forecasting in the big data and time series module"],
                ["Industrial automation", ["Festo: a GCC near Electronics City hiring data scientists and embedded AI specialists for predictive analytics (", src("CIOL, Feb 2026", FESTO), ")"], "Tree models and tuning on sensor-style data in the statistics and ML module; TensorFlow in the final module"],
                ["Financial services", ["The Standard: AI and data teams doubled at its Bengaluru GCC, heading to almost 400 staff (", src("People Matters, Aug 2026", STANDARD), ")"], "IBM HR Analytics project; logistic regression, random forests and XGBoost with proper evaluation"],
                ["Banking technology", ["JPMorgan: Bengaluru is a key hub; new hires target cloud architecture and AI data pipelines (", src("Outlook Business, Jul 2026", JPM), ")"], "Hadoop and Spark for large tables, then model training and deployment on AWS SageMaker or Azure ML"],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Zinnov, 30 Jul 2026", ZINNOV_RETAIL),
                "; ",
                src("CIOL, 18 Feb 2026", FESTO),
                "; ",
                src("People Matters, 21 Aug 2026", STANDARD),
                "; ",
                src("Outlook Business, 23 Jul 2026", JPM),
                ". Naming an employer does not mean it hires through Learnbay; the projects and modules are the program's own.",
            ],
        },
    },
    centre: {
        h2: "Learnbay's BTM Layout Centre: Head Office and Project Lab",
        body: [
            ["Our head office and Project Innovation Lab are in BTM 1st Stage, on the Outer Ring Road. Hybrid learners study theory live online and come in for ", k("capstone work and interview preparation"), "."],
            ["The lab is optional, though. A learner in Whitefield or Yelahanka can complete every class, review and mock interview online."],
        ],
    },
    guidesIntro: "Comparing ML programs or planning the move from software into models? Start with these Learnbay reads on picking a course, building a career and the skills interviewers test.",
    faq: [
        {
            q: "How much does a machine learning course cost in Bangalore?",
            a: "Live mentored programs in Bangalore usually cost lakhs. Learnbay's is ₹1,59,000 + 18% GST, also payable by no-cost EMI on a credit card against 3 months' payslips and KYC documents. A profile review then sets any scholarship, up to 25%.",
        },
        {
            q: "Where is Learnbay's machine learning centre in Bangalore?",
            a: "At our head office: 2nd Floor, 6, Outer Ring Road, BTM 1st Stage, Bengaluru 560068. Visiting hours are 7:00 AM to 10:30 PM, Monday to Saturday, but please book ahead.",
        },
        {
            q: "Can I do the ML course in hybrid mode in Bangalore?",
            a: "Yes. Theory classes stay live online, and you come to the BTM Layout lab for capstone sessions and interview preparation with mentors. You can also stay fully online.",
        },
        {
            q: "Which companies hire machine learning engineers in Bangalore?",
            a: "Product firms, chip makers and GCCs all hire. On 9 December 2026 Indeed listed about 5,000 ML vacancies in Bengaluru, with Apple, Infineon and Harman among the employers. Learnbay placements, however, run through its own 350+ hiring partners.",
        },
        {
            q: "What do ML engineers earn in Bangalore?",
            a: "Per Taggd (April 2026), mid-level AI and ML engineers in Bengaluru make ₹15-40 LPA, the top city band in India. Starting pay is lower, so treat these as market figures, not Learnbay results.",
        },
        {
            q: "Do domain electives cost extra on the Bangalore ML course?",
            a: "No. Electives and capstone projects are part of the fee. A mentor also reviews your background and suggests the domain that suits it, such as BFSI, healthcare or supply chain.",
        },
        {
            q: "Is a year of work experience required to join in Bangalore?",
            a: "Yes. The program is built for working professionals and asks for at least one year of IT or non-IT experience. If you have never coded, a Python bootcamp opens the course first.",
        },
        {
            q: "Which ML projects can I build for Bengaluru's industries?",
            a: "Pick a build tied to a local sector. You could score transactions for fraud, or forecast demand for a quick-commerce app. A wafer or PCB defect model in TensorFlow also fits. So does ticket triage on Azure ML, or failure prediction from sensor logs. These are ideas, though, not past learner work.",
        },
    ],
    faqLabel: "Machine Learning Course in Bangalore",
    faqSub: "Bangalore answers: fees, the BTM Layout lab, hybrid mode, local ML jobs and pay",
    courseDescription: "Live machine learning course for Bangalore tech professionals: a 9-month path through statistics, model building, deep learning, NLP, vision and cloud deployment on AWS SageMaker and Azure ML, with BTM Layout project sessions, three certificates (IBM, Microsoft, capstone) and 8-10 interview calls.",
    closing: {
        title: "Find out how far you are from an ML role: take the 10-minute test.",
        body: "First, see where your skills stand against ML engineering jobs in Bangalore. Rather talk it through? Call or WhatsApp us, or visit the BTM Layout centre.",
        related: ["Want client-facing AI work instead? Look at the ", link("Forward Deployed Engineer course in Bangalore", FDE_BLR), "."],
    },
    areasLede: "Learners all over Bangalore attend the live ML classes online, and hybrid learners use our BTM Layout lab for projects.",
    sources: [
        `${KDEM} | Zinnov-KDEM: 1,088 GCCs in Karnataka (51%), 111,000 AI/ML professionals (43%), 120+ AI/ML CoEs, AI skills in 13.6% of Bengaluru GCC postings vs 9.8% (YourStory, 19 Nov 2026) | read 9 Dec 2026`,
        `${AIM_KDEM} | Zinnov-KDEM: 120+ AI/ML CoEs across 100+ GCCs, one in three on GenAI/agentic, CoE sectors, 111,000 of 259,000, 13% vs 11%, LangChain 7.8x, prompt engineering 8.1x, Vertex AI 6x, 69% vs 53% role-specific AI training (Analytics India Magazine, 19 Nov 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: 5.1 lakh GCC jobs in 2026, 64% of new roles need AI/data science/automation, Bengaluru 30% of GCC hiring (Business Today, 1 Jul 2026) | read 9 Dec 2026`,
        `${POLICY} | Karnataka GCC policy: 500 new GCCs, 3.5 lakh jobs by 2029 (Analytics India Magazine, 19 Nov 2024, updated 29 Dec 2024) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Bengaluru,-Karnataka | about 5,000 machine learning vacancies in Bengaluru; Apple, Infineon, Harman in listings (live count) | read 9 Dec 2026`,
        `${TAGGD} | Bengaluru mid-level AI engineers ₹15-40 LPA (city table); national ML and MLOps bands (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
        `${ZINNOV_RETAIL} | Tesco: AI models for pricing, personalisation and demand forecasting developed in Bengaluru (Zinnov, 30 Jul 2026) | read 10 Dec 2026`,
        `${FESTO} | Festo GCC near Electronics City, about 600 staff by 2030, data scientists and embedded AI specialists, predictive analytics (CIOL, 18 Feb 2026) | read 10 Dec 2026`,
        `${STANDARD} | The Standard: Bengaluru GCC to almost 400 staff by end 2026, AI and data teams doubled (People Matters, 21 Aug 2026) | read 10 Dec 2026`,
        `${JPM} | JPMorgan: ~1,000 India GCC tech hires in cloud architecture, cybersecurity and AI data pipelines; Bengaluru a key hub (Outlook Business, 23 Jul 2026) | read 10 Dec 2026`,
    ],
};
export const applyBangaloreMl = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
