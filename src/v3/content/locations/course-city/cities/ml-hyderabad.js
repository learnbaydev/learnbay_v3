import { FDE_LABS } from "../../pilot/fde-centres";
import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Hyderabad (existing live URL, kept indexed). Sells the Generative AI and Machine Learning
 * Program for Tech Professionals (course-ml.ts; client, 9 Dec 2026). Built on the page's own live data (stories,
 * support, fee block, lab id "hyderabad", domain electives, project cards).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 150/month): machine learning course in hyderabad, machine
 * learning training in hyderabad. AI terms stay with the AI Hyderabad page (linked once, "AI Course in Hyderabad");
 * data science terms with the DS Hyderabad page (linked once, "Data Science Course in Hyderabad").
 *
 * Centre: the HITEC City Project Innovation Lab (FDE_LABS.hyderabad), where hybrid project sessions run; its address is
 * a plus code, so geo stays null (as on the AI Hyderabad page). Counselling visits: the KPHB centre (FDE_CENTRES.hyderabad,
 * NSL Centrum Mall), set as `counselling` (coordinator, 9 Dec 2026).
 *
 * Live page claims (datascience__hyderabad__machine-learning-course-training-in-hyderabad.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - tech domain-specific ML course with a wide choice of domain electives, domain suggested after a profile review
 *    (domain section; kit keeps the live electives list)
 *  - interactive live classes led by ML professionals from product companies (why cards; mentors band)
 *  - real-time and capstone projects (projects intro)
 *  - IBM credentials, GenAI and Microsoft certification (course certificates: IBM, Microsoft, capstone; GenAI module)
 *  - access to any batch or instructor (Flexi Pass, 2 years per the program FAQ)
 *  - lifetime access to the Learnbay LMS for study material and recordings of attended classes, also on mobile (modes)
 *  - coding fundamentals for novice programmers (Python bootcamp)
 *  - webinars and hackathons; referrals more likely through them (why intro)
 *  - big data analytics, NLP, time series (syllabus intro)
 *  - mock interviews, best-fit referrals, resume and portfolio help, help getting interview calls (placement bullets:
 *    8-10 interview calls)
 *  - 1000+ learners placed in MNCs and start-ups (placement lead, labelled as Learnbay's figure)
 *  - classroom and online modes, hybrid (centre section, FAQ)
 *  - no-cost EMI; interest-free loan on Aadhaar, PAN and 3 months' salary slips (local fee FAQ)
 *  - "with GenAI" (title of the live page; genai section)
 *  - ₹1,59,000 + 18% GST (fee block), up to 25% scholarship; refund, group discount and job assistance terms (program
 *    page FAQ hub)
 *  - alumni reviews and the Samsung, IBM, Amazon and BMW project cards (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "13 months", "300 hours", "18+ modules": the program is 9 months and six modules (course-ml.ts)
 *  - "3-year Flexi pass": the program FAQ gives 2 years
 *  - "six IBM credentials", "15+ projects": counts not on the program page (it gives 12 real-time projects)
 *  - "best machine learning training institute", "success rate of almost 100%", "offer letter at 80-85% completion":
 *    superlatives and unverified outcome rates; the kit shows Learnbay's current published outcomes with STAR_NOTE
 *  - review text naming a "data science institute": kept as the learner wrote it by the kit's reviews band, not repeated
 */
// Sources, each read on 9 Dec 2026
// JLL, 21 Nov 2025: Hyderabad hosts GCCs of 9 of the world's top 18 pharma, biotech and medtech firms; pharma ~30% of GCC
// leasing in 2024; pharma GCCs concentrated in HITEC City and Gachibowli; Genome Valley 300 acres, 200+ firms; 800+ pharma companies in Telangana
const JLL_LS = "https://www.jll.com/en-in/insights/healthcare-and-life-sciences-drive-gcc-growth-in-hyderabad";
// Indian Pharma Post, 29 Aug 2026: Syneos Health centre at Phoenix Equinox, Gachibowli; NLP and LLMs for pharmacovigilance
// case processing and signal detection; predictive site selection; retrieval-augmented systems and domain AI agents
const SYNEOS = "https://www.indianpharmapost.com/healthcare/syneos-health-opens-hyderabad-gcc-to-accelerate-ai-led-healthcare-innovation-21618";
// Analytics India Magazine, 21 Oct 2025 (updated 13 Nov 2025), Xpheno study: Hyderabad ~40% of new greenfield GCCs
// (64 of 164) vs Bengaluru 33%; BFSI, healthcare, manufacturing fastest growing
const XPHENO = "https://analyticsindiamag.com/gcc/is-hyderabad-overtaking-bengaluru-in-the-greenfield-gcc-race";
// People Matters, 14 Sep 2026 (FICCI-Anarock): ~515 GCCs (Mar 2026), 3 lakh+ employed, ~20% of India's GCCs, 50-70 more within a year
const FICCI = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Business Today, 1 Jul 2026 (foundit): Hyderabad ~15% of GCC hiring in 2026, second to Bengaluru
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Zinnov, 16 Jun 2026: 333 BFSI GCC units in India; Hyderabad 51
const ZINNOV_BFSI = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
// Indeed India, live count read 9 Dec 2026: about 1,000 ML vacancies in Hyderabad; Lloyds Technology Centre, Zensar listed
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 21 Apr 2026: city table, Hyderabad mid-level AI engineers ₹12-28 LPA
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// Audit fix (10 Dec 2026): sources for the "projects in demand" table and the employer section, each read 10 Dec 2026
// (JLL_LS and SYNEOS above were re-read the same day; JLL names Novartis, Sanofi, GSK, Eli Lilly, Amgen, Bristol Myers
// Squibb among Hyderabad pharma GCCs and notes "AI-powered clinical trials")
// Zinnov, 30 Jul 2026: Costco "announced its first GCC in Hyderabad"
const ZINNOV_RETAIL = "https://zinnov.com/centers-of-excellence/how-retail-gccs-in-india-actually-create-competitive-advantage-and-why-most-retailers-are-still-getting-it-wrong-blog/";
// Outlook Business, 23 Jul 2026: JPMorgan ~1,000 India GCC tech hires (cloud architecture, cybersecurity, AI data
// pipelines); Bengaluru, Hyderabad and Mumbai key hubs
const JPM = "https://www.outlookbusiness.com/corporate/jpmorgan-to-add-1000-tech-roles-at-india-gcc-despite-ai-driven-workforce-gains";
const AI_HYD = "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad";
const DS_HYD = "/datascience/hyderabad/data-science-course-training-in-hyderabad";
const LAB = FDE_LABS.hyderabad;
export const ML_HYDERABAD_CITY = {
    course: "ml",
    place: "hyderabad",
    slug: "machine-learning-course-training-in-hyderabad",
    city: "Hyderabad",
    key: "hyderabad",
    locality: "Hyderabad",
    region: "Telangana",
    centre: {
        area: LAB.area,
        address: LAB.address,
        street: "C9WH+W92, HUDA Techno Enclave, HITEC City",
        postalCode: "500081",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=C9WH%2BW92%2C+HUDA+Techno+Enclave%2C+HITEC+City%2C+Hyderabad%2C+Telangana+500081",
        reach: "In HUDA Techno Enclave, HITEC City, near Cyber Towers, with HITEC City metro station (Blue Line) close by. Please book a slot before visiting.",
        counselling: { area: "KPHB", address: "Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally, Hyderabad 500085" },
    },
    title: "Machine Learning Course in Hyderabad, HITEC City - Learnbay",
    description: "Machine learning course in Hyderabad: 9 months of live classes, GenAI, HITEC City hybrid projects, IBM and Microsoft certificates. ₹1,59,000, no-cost EMI.",
    ogDescription: "Live machine learning training for Hyderabad professionals: statistics, ML models, NLP, vision and cloud deployment, with hybrid project sessions at HITEC City and counselling at KPHB.",
    keywords: ["machine learning course in Hyderabad", "machine learning training in Hyderabad"],
    updated: "2026-12-09",
    h1: "Machine Learning Course in Hyderabad",
    h1Span: "with Hybrid Projects at HITEC City",
    // a subset of the AI Hyderabad page's localities (PINs checked against India Post data for the FDE page, 4 Dec 2026)
    areas: [
        "Madhapur [500081]", "Gachibowli [500032]", "Kondapur [500084]", "Nanakramguda [500008]", "Kokapet [500075]", "Manikonda [500089]",
        "Lingampally [500019]", "Miyapur [500049]", "Chandanagar [500050]", "Kukatpally [500072]", "KPHB Colony [500085]", "Nizampet [500090]",
        "Bachupally [500090]", "Moosapet [500018]", "Kompally [500100]", "Begumpet [500016]", "S R Nagar [500038]", "Jubilee Hills [500033]",
        "Banjara Hills [500034]", "Tolichowki [500008]", "Secunderabad [500003]", "Tarnaka [500007]", "Uppal [500039]", "ECIL [500062]",
        "Dilsukhnagar [500060]", "L B Nagar [500074]", "Shamshabad [501218]",
    ],
    reviewShuffle: 79,
};
const C = ML_HYDERABAD_CITY;
// Second uniqueness round (9 Dec 2026): extra local parts. Market facts reuse the sources above (XPHENO, JLL_LS,
// SYNEOS, ZINNOV_BFSI, FOUNDIT, TAGGD); everything else is course guidance or clearly labelled fiction.
const MORE = [
    { k: "h3", t: "Why New GCCs Keep Choosing Hyderabad" },
    {
        k: "p",
        r: [
            "An Xpheno study found Hyderabad captured roughly 40% of new greenfield GCCs set up in India, 64 of 164; Bengaluru won 33%. The fastest-growing sectors were BFSI, healthcare and manufacturing (",
            src("Analytics India Magazine, Nov 2025", XPHENO),
            ").",
        ],
    },
    {
        k: "p",
        r: ["Greenfield centres hire in waves. The first ML staff often set up data pipelines and baseline models, which is exactly the ground this course covers before deep learning."],
    },
    { k: "h3", t: "Life Sciences: the Hyderabad Specialism" },
    {
        k: "p",
        r: [
            "Pharma took roughly 30% of Hyderabad's GCC leasing in 2024, and those centres cluster in HITEC City and Gachibowli. Out at Genome Valley, there are 200+ firms on 300 acres, and Telangana counts 800+ pharma companies (",
            src("JLL, Nov 2025", JLL_LS),
            ").",
        ],
    },
    {
        k: "p",
        r: [
            "The ML work is also specific. At Syneos Health's Gachibowli centre, NLP and LLMs help process drug safety cases and spot signals. Models also help choose trial sites (",
            src("Indian Pharma Post, Aug 2026", SYNEOS),
            ").",
        ],
    },
    { k: "h3", t: "BFSI Units on the Western Corridor" },
    {
        k: "p",
        r: [
            "Hyderabad has 51 BFSI capability units, Zinnov reports, out of 333 nationally (",
            src("Zinnov, Jun 2026", ZINNOV_BFSI),
            "). So risk, fraud and document models form a second large market next to life sciences.",
        ],
    },
    { k: "h3", t: "Your Hyderabad Job, Your ML Destination" },
    {
        k: "table",
        caption: "Example routes for planning. Learnbay does not guarantee any title, employer or timeline.",
        head: ["Current Hyderabad role", "Possible ML destination", "Main gap", "Course stage that fills it"],
        rows: [
            ["Pharmacovigilance or clinical data associate", "NLP analyst for drug-safety data", "Python, text classification", "Python Bootcamp; AI Tools and Deployment"],
            ["Biostatistician or SAS programmer", "Data scientist, clinical analytics", "Python, tree models, validation", "Python for Data Science; Statistics and ML"],
            ["Bank GCC operations analyst", "Risk or fraud model analyst", "Supervised models, imbalance handling", "Statistics and Machine Learning"],
            ["Full-stack developer", "ML engineer", "Statistics, model serving, monitoring", "AI Tools and Deployment"],
            ["Test engineer", "Model validation engineer", "Metrics, data checks, drift", "Statistics and Machine Learning"],
            ["BI developer on Power BI", "Forecasting data scientist", "ARIMA, regression, Spark", "Data Visualization and Analysis"],
        ],
    },
    { k: "h3", t: "The Program Across Nine Months" },
    { k: "p", r: ["These stages are only rough guides, not fixed dates. Still, each ends with something you can show a hiring manager."] },
    {
        k: "ol",
        items: [
            [k("Opening weeks to month 2:"), " Python, either from zero or straight into data work. Show: a tidy notebook that loads, cleans and plots a public health dataset."],
            [k("Months 2-4:"), " statistics plus the core algorithms. Show: two models compared on the same split, with the trade-off explained."],
            [k("Months 4-5:"), " LLMs, prompts and agents. Show: a retrieval step that answers questions over a set of PDFs."],
            [k("Months 5-6:"), " SQL, MongoDB, Power BI, Spark, time series. Show: a forecast with honest error bars."],
            [k("Months 6-8:"), " TensorFlow, NLP, vision, cloud training. Show: a model hosted on AWS or Azure."],
            [k("Months 8-9:"), " capstones and interview practice. Show: two finished projects and a clear story for each."],
        ],
    },
    { k: "h3", t: "Breaking Down a Hyderabad ML Opening" },
    { k: "p", r: ["Read the opening below as a reading exercise."] },
    {
        k: "note",
        r: [
            k("Exercise opening:"),
            " Associate Data Scientist, Safety Analytics, Gachibowli. 1-3 years in life sciences or analytics. Classify adverse-event reports, extract entities from case narratives. Python, NLP, transformers; cloud exposure a plus. Regulated-environment experience valued.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("\"Classify adverse-event reports\":"), " a text classification task, so know precision and recall per class."],
            [k("\"Extract entities\":"), " named entity recognition, covered with the NLP work in the deployment module."],
            [k("\"Transformers\":"), " the GenAI module explains attention and how pre-trained models are adapted."],
            [k("\"Regulated environment\":"), " documentation and reproducibility matter, so keep versioned notebooks."],
        ],
    },
    { k: "h3", t: "Interview Preparation for Hyderabad Employers" },
    {
        k: "ul",
        items: [
            [k("Life sciences centres:"), " expect questions on data privacy, audit trails and why a false negative is costly in safety work."],
            [k("BFSI centres:"), " revise logistic regression, scorecards and model stability over time."],
            [k("Product and SaaS teams:"), " prepare a system design answer for serving a model at scale."],
            [k("All panels:"), " one project explained in plain words, with the metric and its business meaning."],
        ],
    },
    { k: "h3", t: "Two Locations, Two Purposes" },
    {
        k: "p",
        r: ["Hyderabad learners use two addresses. Counselling, fee and EMI conversations happen at KPHB, open until 9:00 PM. Hybrid project sessions, however, run at the HITEC City lab near Cyber Towers."],
    },
    {
        k: "ol",
        items: [
            [k("First, KPHB:"), " meet a counsellor, see a class demo and settle the batch and fee plan."],
            [k("Later, HITEC City:"), " book lab time with your mentor once you have a project worth reviewing."],
            [k("Bring a running notebook"), " so the session focuses on the model, not installation."],
            [k("Close with a plan"), " for the next week of online classes."],
        ],
    },
    { k: "h3", t: "Batch Fit by Area" },
    {
        k: "table",
        caption: "A planning aid only; travel varies with time of day.",
        head: ["Area", "What shapes your week", "Batch that tends to fit"],
        rows: [
            ["HITEC City, Madhapur, Gachibowli", "Near the lab; late calls with overseas teams", "Weekend batch, with lab visits"],
            ["Kukatpally, KPHB, Miyapur", "Close to the KPHB counselling centre", "Weekday batch from home"],
            ["Kondapur, Nanakramguda, Financial District", "Late office exits", "Weekend batch, online"],
            ["Secunderabad, Begumpet, Ameerpet", "Central, mixed hours", "Either batch"],
            ["Uppal, LB Nagar, Dilsukhnagar", "Long cross-city trips", "Fully online"],
        ],
    },
    { k: "h3", t: "Hyderabad Against Other Cities" },
    {
        k: "p",
        r: [
            "Hyderabad took about 15% of India's GCC hiring in 2026, second to Bengaluru (",
            src("Business Today on foundit, Jul 2026", FOUNDIT),
            "). Taggd places its mid-level AI and ML band at ₹12-28 LPA, ahead of Pune's ₹10-22 LPA (",
            src("Taggd, Apr 2026", TAGGD),
            ").",
        ],
    },
    { k: "p", r: ["For many, that makes a move unnecessary. Still, do your own sum on living costs before any move."] },
    { k: "h3", t: "Kavya's Nine Months" },
    { k: "p", r: ["Read the story as an illustration. It shows how the course can fit a regulated job."] },
    {
        k: "p",
        r: ["She processes drug-safety cases at a Gachibowli life sciences centre and knows medical terms well, but has never coded. She joins the weekday batch from her flat in Kondapur."],
    },
    {
        k: "p",
        r: ["The bootcamp is slow going at first; a 1:1 doubt session on Pandas unblocks her. By month five, though, she has a model that flags serious adverse-event reports for priority review."],
    },
    {
        k: "p",
        r: ["Finally, her capstone adds entity extraction and runs on Azure. In mock rounds she learns to lead with patient-safety impact, then the metric, then the model."],
    },
    { k: "h3", t: "Pitfalls in Health and Finance Data" },
    {
        k: "ul",
        items: [
            [k("Personal data in training sets:"), " anonymise first; reviewers will ask how you did it."],
            [k("Class imbalance:"), " serious cases or fraud are rare, so accuracy alone misleads."],
            [k("Label noise:"), " manual case coding varies between reviewers, so check agreement before trusting labels."],
            [k("No audit trail:"), " in regulated teams, an unreproducible result is a rejected result."],
        ],
    },
    { k: "h3", t: "Portfolio Pieces That Fit Hyderabad" },
    {
        k: "ul",
        items: [
            ["First, a text or document model, for life sciences and BFSI document work."],
            ["Next, a risk or fraud model with a clear threshold choice."],
            ["Then one deployed project with a readme on data sources and limits."],
            ["A short note on how you handled privacy or bias, because local panels ask."],
        ],
    },
    { k: "h3", t: "Before Enrolling from Hyderabad" },
    {
        k: "ul",
        items: [
            ["One year or more of work behind you, in any domain."],
            ["Room in your week for 8-10 hours of study, including US-shift weeks."],
            ["A laptop for coding along, though cloud training happens online."],
            ["A counselling visit at KPHB or a call, covering fees, EMI and scholarship."],
            ["Your skill-test gap report, read before choosing a batch."],
        ],
    },
];
const MORE2 = [
    { k: "h3", t: "Vocabulary for Life Sciences ML Roles" },
    { k: "p", r: ["Pharma and clinical teams use their own language, so knowing it helps you read Hyderabad openings and answer panel questions with confidence."] },
    {
        k: "table",
        caption: "Simplified definitions for orientation, not regulatory guidance.",
        head: ["Term", "Plain meaning", "ML link"],
        rows: [
            ["Pharmacovigilance", "Monitoring medicines for side effects after approval", "Classifying and prioritising safety reports"],
            ["Adverse event report", "A record of a suspected side effect from a patient or doctor", "Text classification, entity extraction"],
            ["Signal detection", "Spotting a possible new safety issue in many reports", "Anomaly detection, disproportionality statistics"],
            ["De-identification", "Removing personal details from records before analysis", "Preprocessing and NER"],
            ["Site selection", "Choosing hospitals to run a clinical trial", "Predictive models on past enrolment"],
            ["Real-world data", "Health data gathered outside trials, such as claims or records", "Feature engineering, cohort building"],
            ["Validation (regulated)", "Documented proof a system works as intended", "Reproducible pipelines, versioned models"],
        ],
    },
    { k: "h3", t: "Open Datasets for Hyderabad-Style Projects" },
    {
        k: "table",
        caption: "Public data sources; read and follow each licence and its terms of use.",
        head: ["Source", "What you can build", "Skills shown"],
        rows: [
            ["openFDA adverse event data (FAERS)", "A report triage or trend model", "Text and tabular ML, class imbalance"],
            ["PubMed abstracts", "A literature classifier or search helper", "NLP, embeddings, retrieval"],
            ["ClinicalTrials.gov records", "Trial duration or enrolment prediction", "Feature engineering on messy fields"],
            ["Public credit default datasets (for example, UCI)", "A BFSI risk model", "Scorecards, calibration"],
            ["Chest X-ray images (public research sets)", "An image classifier", "CNNs, transfer learning, careful evaluation"],
        ],
    },
    { k: "h3", t: "Capstone Outlines for Hyderabad Sectors" },
    {
        k: "table",
        caption: "Starting points to discuss with your mentor; scope is agreed per learner.",
        head: ["Capstone", "Core technique", "Metric to report", "Deployment"],
        rows: [
            ["Safety report prioritiser", "Transformer text classifier", "Recall on serious cases", "Azure ML endpoint"],
            ["Trial site ranking", "Gradient boosting on site history", "Top-k hit rate", "Batch scores to a dashboard"],
            ["Loan default early warning", "Logistic regression and XGBoost", "Bad-rate in the riskiest decile", "SageMaker endpoint"],
            ["Document field extractor", "LLM plus rules", "Field-level accuracy", "API behind a simple form"],
            ["GCC attrition predictor (synthetic data)", "Classification with explanations", "Precision at a review budget", "Scheduled scoring job"],
        ],
    },
    { k: "h3", t: "A Week That Works Around US Shifts" },
    { k: "p", r: ["If your role overlaps with US hours, here is a plan that protects sleep as well as study:"] },
    {
        k: "table",
        caption: "Illustrative weekly rhythm for the weekend batch.",
        head: ["When", "How long", "What"],
        rows: [
            ["Monday or Tuesday, before work", "45 minutes", "Revise the weekend's topic"],
            ["Wednesday, lunch break", "30 minutes", "Read one paper summary or blog in your domain"],
            ["Thursday, before work", "1 hour", "Project coding"],
            ["Saturday and Sunday mornings", "8:00 AM to noon IST", "Live classes"],
            ["Sunday afternoon", "1 hour", "Assignment and notes for your mentor"],
        ],
    },
    { k: "h3", t: "Turning Your Domain Into an Edge" },
    {
        k: "p",
        r: ["A pharma or banking background is an asset, not a detour. In fact, specialist teams value people who understand the process and can learn the models."],
    },
    {
        k: "ul",
        items: [
            [k("Pick the matching elective"), " so your projects use data from your own field."],
            [k("Document domain rules"), " you applied, such as seriousness criteria for a case."],
            [k("Show judgement:"), " explain where a model should instead hand over to a human reviewer."],
        ],
    },
    { k: "h3", t: "Panel Questions in Hyderabad, With Answer Plans" },
    {
        k: "ul",
        items: [
            [k("\"How would you handle missing labels?\""), " First talk about sampling for manual labelling, then weak labels and checking agreement."],
            [k("\"What if the model misses a serious case?\""), " Explain threshold choice first, then human review and checks on misses."],
            [k("\"How do you protect patient or customer data?\""), " De-identify, restrict access and also keep personal data out of notebooks."],
            [k("\"Why this metric?\""), " Tie it to the cost of each error type in that business."],
            [k("\"Walk us through deployment.\""), " Data in, model version, endpoint, logs, and then how you would roll back."],
        ],
    },
    { k: "h3", t: "Asking Your Employer for Support" },
    {
        k: "ul",
        items: [
            ["First, propose a small internal pilot using anonymised data, with your manager's approval."],
            ["Then ask HR about learning budgets that could offset the fee."],
            ["Agree that weekend class time stays protected during release weeks."],
            ["Offer a short demo to your team once a project is working."],
        ],
    },
    { k: "h3", t: "First-Month Questions for Your Mentor" },
    {
        k: "ul",
        items: [
            ["Which elective matches pharma, BFSI or product work best for me?"],
            ["Should I go deep on NLP early, given the roles I want?"],
            ["What weekly habit would fix the weakest area in my skill test?"],
            ["Which of my ideas can become a capstone with public data?"],
        ],
    },
    { k: "h3", t: "Greenfield Centres and What They Need First" },
    {
        k: "p",
        r: ["New centres usually start with data plumbing and baseline models before advanced work. So SQL, Spark, clean evaluation and simple deployment matter as much as deep learning when a Hyderabad team is young."],
    },
    { k: "h3", t: "When Work and Study Collide" },
    {
        k: "p",
        r: ["Audits, launches and US quarter-ends will still crowd some weeks. When they do, use a 1:1 doubt session for any missed class, or move to a later batch for one module with the Flexi Pass."],
    },
];
const MORE3 = [
    { k: "h3", t: "Inside a Drug-Safety Analytics Team: a Typical Day" },
    { k: "p", r: ["Read the scene below as an illustration of typical tasks."] },
    {
        k: "ul",
        items: [
            [k("Morning:"), " the triage model flagged 140 overnight reports as possibly serious; a reviewer checks a sample."],
            [k("Late morning:"), " two misclassified cases reveal a new drug name the text model has not yet seen."],
            [k("Afternoon:"), " next, adding the term list and retraining, with a validation note for the quality team."],
            [k("Late afternoon:"), " finally, a call with the US team to agree when the updated model goes live."],
        ],
    },
    { k: "h3", t: "What Each Level Looks Like in Hyderabad" },
    {
        k: "table",
        caption: "Indicative expectations; centres define their own job levels.",
        head: ["Level", "Common expectations", "Course coverage"],
        rows: [
            ["Associate or switcher", "Python, SQL, core models, one documented project", "All modules"],
            ["Data scientist", "Owning a use case, regulated documentation, stakeholder updates", "Capstones and electives"],
            ["Senior or lead", "Model governance, team guidance, vendor and platform choices", "Builds on top of the course"],
        ],
    },
    { k: "h3", t: "How a Project Gets Judged" },
    {
        k: "table",
        caption: "Review points mentors commonly use.",
        head: ["Area", "What reviewers want to see"],
        rows: [
            ["Purpose", "A defined decision the model supports"],
            ["Data ethics", "Personal data removed or masked, source terms followed"],
            ["Method", "A baseline, then justified improvements"],
            ["Evaluation", "Per-class metrics where errors cost differently"],
            ["Reproducibility", "Versioned code, data notes, environment file"],
            ["Handover", "A deployed model plus a short user guide"],
        ],
    },
    { k: "h3", t: "Common Hyderabad Learner Questions" },
    {
        k: "ul",
        items: [
            [k("\"I'm a pharmacist by training. Is coding realistic?\""), " Yes, because the bootcamp is built for non-programmers, and doubt sessions help."],
            [k("\"Do I need to visit both KPHB and HITEC City?\""), " No. KPHB is for counselling, HITEC City for optional lab sessions."],
            [k("\"Can I use my employer's data?\""), " Only with written approval, so public datasets are safer for a portfolio."],
            [k("\"Is NLP covered deeply enough for safety roles?\""), " Text processing, classification and transformers are in the syllabus, and capstones then let you go deeper."],
            [k("\"What if I move to a US-shift team mid-course?\""), " Then switch to the batch that fits, using the Flexi Pass."],
        ],
    },
    { k: "h3", t: "Describing the Program on Your CV" },
    {
        k: "ul",
        items: [
            ["Name the use case first: adverse-event triage, fraud flags or document extraction."],
            ["Then mention how you handled privacy, since Hyderabad panels in regulated sectors ask."],
            ["Group certificates: IBM, Microsoft, capstone."],
            ["Finally, link a short demo of the deployed model."],
        ],
    },
    { k: "h3", t: "Peers and Practice" },
    {
        k: "p",
        r: ["Project groups bring together people from pharma, banking and software teams, and each group works with a project mentor. In practice, that mix mirrors the cross-functional teams in Hyderabad's capability centres."],
    },
];
const MORE4 = [
    { k: "h3", t: "ML Applications Across Hyderabad Sectors" },
    {
        k: "table",
        caption: "Representative applications by sector, prepared as learner guidance; not descriptions of named companies.",
        head: ["Sector", "Application", "Inputs", "Measure of success"],
        rows: [
            ["Pharma and life sciences", "Adverse-event triage", "Safety case narratives", "Serious cases routed fast"],
            ["Pharma and life sciences", "Trial enrolment forecasting", "Site history, patient pools", "Enrolment forecast error"],
            ["Medtech", "Device log anomaly detection", "Device telemetry", "Faults caught before field failure"],
            ["BFSI", "Transaction monitoring", "Payments and account data", "True suspicious cases per alert"],
            ["Insurance", "Claims leakage detection", "Claims and provider data", "Recovered amounts"],
            ["SaaS and product", "Customer health scores", "Usage logs, tickets", "Churn reduced among flagged accounts"],
            ["Manufacturing", "Batch quality prediction", "Process parameters", "Failed batches avoided"],
        ],
    },
    { k: "h3", t: "Checklist: Ready for Hyderabad Interviews?" },
    {
        k: "ul",
        items: [
            ["You can explain per-class precision and recall using one of your projects."],
            ["You can describe how you removed personal data before training."],
            ["Your capstone is deployed and documented well enough for a reviewer."],
            ["You can discuss when a model should hand a case to a human."],
            ["Mock panels no longer stall you on the same topic."],
        ],
    },
    { k: "h3", t: "Thirty Days to Interview Shape" },
    {
        k: "ol",
        items: [
            [k("First week:"), " statistics refresh with health and finance examples."],
            [k("Second week:"), " NLP and text classification drills, since document work is common here."],
            [k("Third week:"), " deployment and monitoring walkthroughs, aloud."],
            [k("Fourth week:"), " full mock rounds and tightening your project stories."],
        ],
    },
    { k: "h3", t: "Online, Hybrid, or a Mix in Hyderabad" },
    {
        k: "p",
        r: ["Learners near HITEC City or Gachibowli often find lab sessions easy to add. Those in Uppal, LB Nagar or Secunderabad, however, may prefer staying online. Counselling at KPHB is also open to both groups before they enrol."],
    },
];
const MORE5 = [
    { k: "h3", t: "Model Write-Up Example for a Regulated Team" },
    { k: "p", r: ["Read the write-up below, figures and all, as an illustration. It follows the structure regulated Hyderabad teams expect."] },
    {
        k: "ul",
        items: [
            [k("Intended use:"), " rank incoming adverse-event reports so likely serious cases reach a reviewer first."],
            [k("Not intended for:"), " making the final seriousness decision; a qualified reviewer always does that."],
            [k("Data:"), " public FDA adverse event records, de-identified, with seriousness flags as labels."],
            [k("Baseline:"), " keyword rules for death, hospitalisation and disability terms."],
            [k("Model:"), " a fine-tuned transformer classifier, validated on a later time window."],
            [k("Sample result:"), " higher recall on serious cases than the rules at the same review workload."],
            [k("Monitoring:"), " weekly checks of class balance, new drug names and reviewer overrides."],
            [k("Version and owner:"), " model v1.2, owned by the project author, retrained quarterly."],
        ],
    },
    { k: "h3", t: "Why Hyderabad Panels Respond to This Structure" },
    {
        k: "p",
        r: ["Life sciences and BFSI teams work under audit. So stating intended use, limits, monitoring and ownership shows you understand that a model is a controlled system, not a notebook result."],
    },
    { k: "h3", t: "From Write-Up to Interview Answer" },
    {
        k: "ol",
        items: [
            ["First, open with the intended use in one sentence."],
            ["Name the baseline and why it was not enough."],
            ["Give the metric that matters for patients or customers."],
            ["Explain how a reviewer stays in control."],
            ["Finally, close with how you would know the model is drifting."],
        ],
    },
];
const MORE6 = [
    { k: "h3", t: "Questions to Ask Hyderabad Interviewers" },
    {
        k: "ul",
        items: [
            ["What review process does a model pass before it affects patients or customers?"],
            ["How much of the work involves text and documents compared with tabular data?"],
            ["Does the team overlap with US hours, and how is that scheduled?"],
            ["What does model monitoring look like once something is in production?"],
        ],
    },
    { k: "h3", t: "Finishing Your Capstone in a Regulated Style" },
    {
        k: "ul",
        items: [
            ["Keep a change log of every data or model change with its date."],
            ["Write the intended-use and limits section before the results section."],
            ["Store configs and seeds so another person can reproduce your numbers."],
            ["Finally, ask your mentor to play the role of an internal validator in the final review."],
        ],
    },
];
const MORE7 = [
    { k: "h3", t: "Four Hyderabad Employers, Four Skills" },
    {
        k: "p",
        r: ["Hyderabad's ML jobs come from a few big groups. So it helps to look at one named firm in each and ask what it needs. The notes below use reports we read for this page."],
    },
    { k: "h3", t: "Drug Safety Work in Gachibowli" },
    {
        k: "p",
        r: [
            "Syneos Health runs a large centre at Phoenix Equinox in Gachibowli (",
            src("Indian Pharma Post, Aug 2026", SYNEOS),
            "). It uses NLP and large language models to speed up drug safety case work. It also builds tools that help pick sites for clinical trials.",
        ],
    },
    { k: "p", r: ["For you, that means text skills come first. Then add a clear way to check each kind of error, because a missed safety case is costly."] },
    { k: "h3", t: "Big Pharma Centres" },
    {
        k: "p",
        r: [
            "JLL lists Novartis, Sanofi, Eli Lilly, Amgen and Bristol Myers Squibb among the pharma firms with Hyderabad centres (",
            src("JLL, Nov 2025", JLL_LS),
            "). It also notes a move towards AI-powered clinical trials.",
        ],
    },
    { k: "p", r: ["Trial work leans on sound statistics. So the tests and sampling in module three are not a side topic here. In fact, they are often the first thing a panel checks."] },
    { k: "h3", t: "Retail Arrives Too" },
    {
        k: "p",
        r: [
            "Zinnov reports that Costco set up its first GCC in Hyderabad (",
            src("Zinnov, Jul 2026", ZINNOV_RETAIL),
            "). Retail teams forecast demand and read customer feedback. Therefore a forecast plus a review model makes a fair pair for this route.",
        ],
    },
    { k: "h3", t: "Banks on the Western Corridor" },
    {
        k: "p",
        r: [
            "JPMorgan counts Hyderabad among its key Indian hubs, and its new hiring targets cloud, security and AI data pipelines (",
            src("Outlook Business, Jul 2026", JPM),
            "). So Spark, SQL and a fraud model with a clear threshold all help here.",
        ],
    },
    { k: "h3", t: "Which Route Fits You" },
    {
        k: "ul",
        items: [
            [k("From pharma or clinical work:"), " lead with NLP, then show how a human still makes the final call."],
            [k("From retail or supply roles:"), " build a forecast first, then add a text model on reviews."],
            [k("From banking or IT:"), " start with Spark and SQL, then deploy a risk model on AWS or Azure."],
        ],
    },
    { k: "h3", t: "A Monthly Habit for Hyderabad Learners" },
    {
        k: "ol",
        items: [
            ["At the end of each month, save one Hyderabad job post and list the skills it asks for."],
            ["Then mark which of those skills you have already used in a graded assignment."],
            ["Next, pick the gap that shows up most often and bring it to a doubt session."],
            ["Finally, add a line to your project readme that shows how you closed that gap."],
        ],
    },
    { k: "p", r: ["It takes about twenty minutes. Still, over nine months it turns loose reading into a clear record, so a Madhapur or Kondapur panel can see each step you took."] },
    { k: "p", r: ["We do not list any of these firms as a Learnbay hiring partner. Still, their reported plans tell you which skills Gachibowli and HITEC City teams value, and your capstone can follow that."] },
];
const COPY = {
    hero: {
        eyebrow: "Machine Learning with GenAI · Live Classes · HITEC City Lab",
        lede: [
            "Learnbay's ",
            k("machine learning course in Hyderabad"),
            " suits professionals in the city's GCCs, pharma firms and IT services. You first build the statistics base, then train and check models, work on NLP and vision, and finally deploy on cloud ML platforms.",
        ],
    },
    answer: "Learnbay's machine learning course in Hyderabad is the Generative AI and Machine Learning Program for Tech Professionals. Classes run live online for 9 months, and optional hybrid project sessions happen at our HITEC City lab. It costs ₹1,59,000 + GST on no-cost EMI, needs a year of work experience, and brings IBM, Microsoft and capstone certificates plus 8-10 interview calls.",
    about: {
        h2: "Machine Learning Course in Hyderabad at a Glance",
        intro: [
            "Hyderabad's centres hire people who can turn messy business data into models that hold up. So the course trains exactly that, step by step, with live mentors. Builds you can aim for:",
        ],
        outcomes: [
            { icon: "file", title: "An adverse-event text model", body: "NLP that sorts and flags safety reports, the kind pharma teams process at scale." },
            { icon: "brain", title: "A risk or churn classifier", body: "Tuned trees and boosting, judged on the metric the business cares about." },
            { icon: "rocket", title: "A cloud-deployed model", body: "Trained and served with AWS SageMaker or Azure Machine Learning." },
        ],
        note: [
            k("Hyderabad's ML pull:"),
            " the city now draws about 40% of new greenfield GCCs in India. Bengaluru gets 33%, says an Xpheno study (",
            src("Analytics India Magazine, Oct 2025", XPHENO),
            ").",
        ],
        careerH2: "Is Machine Learning a Strong Career Bet in Hyderabad?",
        career: [
            [
                "Yes. On 9 December 2026, Indeed carried roughly 1,000 machine learning openings in Hyderabad, with Lloyds Technology Centre and Zensar among the employers (",
                src("Indeed India", INDEED),
                ").",
            ],
            [
                "Life sciences also adds a niche few cities have: JLL counts GCCs here from 9 of the world's top 18 drug, biotech and medical device makers (",
                src("JLL, Nov 2025", JLL_LS),
                "). Still, this is market data, not Learnbay outcomes.",
            ],
        ],
        stats: [
            { value: "~40%", label: "of India's new greenfield GCCs choose Hyderabad (Xpheno)" },
            { value: "9 of 18", label: "top global pharma, biotech, medtech firms with GCCs here (JLL)" },
            { value: "129%*", label: "average hike, self-reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Xpheno and JLL figures are market data, not Learnbay outcomes.`,
    },
    modes: {
        h3: "ML Batches for Hyderabad Schedules",
        intro: "Same syllabus, same mentor pool, two time slots. So pick the one your project deadlines allow, and the Flexi Pass then covers changes later.",
        weekday: ["Four nights a week, around 10 hours live", "Lifetime LMS access to notes and class recordings, mobile too", "2-year Flexi Pass across live batches"],
        weekend: ["Saturday and Sunday mornings, around 8 hours live", "Webinars and hackathons between modules", "Group projects with a dedicated mentor"],
        third: ["Optional extra to the online classes", "Counselling visits at our KPHB centre, Kukatpally"],
    },
    join: {
        h2: "Steps to Enrol from Hyderabad or Secunderabad",
        steps: [
            [k("Demo and counselling:"), " join a live ML class, then talk fees and EMI with a counsellor on a call or at KPHB."],
            [k("Skills test:"), " a 10-minute online check of your Python, statistics and data handling."],
            [k("Profile review:"), " we confirm one year of work experience, recommend a domain, and set any scholarship of up to 25%."],
            [k("Secure your seat:"), " pay ₹1,59,000 + GST outright or on no-cost EMI across 6, 9 or 12 months."],
        ],
        hours: "Weekday learners meet Monday through Thursday, 8:00 PM to 10:30 PM IST; the weekend group studies Saturday and Sunday, 8:00 AM to noon IST. Projects need further hours.",
    },
    why: {
        h2: "Why Choose Learnbay for Machine Learning Training in Hyderabad",
        intro: [
            [
                "Learnbay's ",
                k("machine learning training in Hyderabad"),
                " is taught live by ML practitioners from product companies. Each topic moves from the idea to the maths, then to code you run yourself.",
            ],
            ["Webinars and hackathons also run between modules, and taking part makes referrals more likely."],
        ],
        cards: [
            { icon: "users", title: "Practitioner-led classes", body: "Live sessions by ML professionals from product firms." },
            { icon: "brain", title: "Statistics, then models", body: "Inference and EDA before KNN, SVM, trees and XGBoost." },
            { icon: "chat", title: "NLP and vision", body: "Text pipelines and image models in TensorFlow." },
            { icon: "rocket", title: "Cloud ML deployment", body: "SageMaker and Azure ML, the services GCC teams use." },
            { icon: "briefcase", title: "8-10 interview calls", body: "Plus mock interviews and best-fit referrals." },
            { icon: "award", title: "IBM and Microsoft", body: "Two industry certificates and one for your capstone." },
        ],
        whoH3: "Who Joins the Hyderabad ML Batches?",
        who: [
            { icon: "cpu", title: "GCC engineers", body: "Developers and data engineers in Gachibowli and Madhapur adding ML skills." },
            { icon: "file", title: "Pharma and clinical staff", body: "Safety, clinical data and regulatory professionals with data to model." },
            { icon: "briefcase", title: "Banking and operations", body: "A year or more in BFSI or operations and ready to work with models." },
        ],
        whoMore: [
            "Prefer generative AI apps and agents over model building? Look at the ",
            link("AI Course in Hyderabad", AI_HYD),
            ". Want reports and analytics first? Try the ",
            link("Data Science Course in Hyderabad", DS_HYD),
            ".",
        ],
        fitH3: "Does This ML Program Suit You?",
        fit: {
            yes: ["You bring a year or more of work history", "You want models you can deploy", "You learn by coding along", "8-10 study hours fit into your week"],
            no: ["You want a placement promise", "You prefer pre-recorded courses", "You can't commit to projects"],
        },
        vsH3: "Learnbay's Live ML Program vs Videos vs a Degree",
    },
    domain: {
        h2: "Choose a Domain Elective for Your ML Skills",
        intro: [
            "First, a mentor reviews your profile and recommends the elective that fits it. In Hyderabad, healthcare and BFSI are common picks, because both sectors are expanding here.",
        ],
    },
    cert: { h2: "Machine Learning Certificates from IBM and Microsoft", lead: "On completion you receive:" },
    syllabus: {
        h2: "Six Modules, from Python to Cloud ML",
        intro: "It opens with Python for beginners and Python for data. Then it moves through statistics, core ML and generative and agentic AI, and adds big data and time series tools. It closes with TensorFlow, NLP, vision and AWS and Azure ML.",
        bodies: [
            "First steps in Python for pharma, finance or operations learners: environment, syntax, control flow and data structures.",
            "Data wrangling for real records: functions, regex, file handling, scraping, NumPy, Pandas, Matplotlib and Seaborn.",
            "Descriptive statistics, hypothesis testing and linear algebra, then the core models from logistic regression to XGBoost.",
            "Generative AI for industry use: transformers, LLMs, OpenAI APIs, prompt optimisation, fine-tuning and multi-agent tools.",
            "SQL and MongoDB queries, Power BI, Hadoop and Spark, plus ARIMA for forecasting demand or trial enrolment.",
            "TensorFlow networks, NLP for text, image processing and classification, reinforcement learning, and SageMaker or Azure ML.",
        ],
    },
    local: {
        h2: "Machine Learning in Hyderabad: Employers, Projects and a Working Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Hyderabad's ML demand comes from three directions: global capability centres in the western IT corridor, a large life sciences cluster, and banks running risk and analytics teams. So here is what each wants and how to study for it.",
                ],
            },
            { k: "h3", t: "A GCC City Still Growing" },
            {
                k: "p",
                r: [
                    "Hyderabad had about 515 GCCs in March 2026, close to 20% of the national count. They employ over 3 lakh people, and 50-70 more centres are due within a year (",
                    src("FICCI-Anarock via People Matters, Sep 2026", FICCI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "It also took about 15% of India's GCC hiring in 2026, second only to Bengaluru, per foundit (",
                    src("Business Today, Jul 2026", FOUNDIT),
                    "). Xpheno also names BFSI, healthcare and manufacturing as the fastest-growing sectors among new centres.",
                ],
            },
            { k: "h3", t: "Life Sciences: Hyderabad's ML Niche" },
            {
                k: "p",
                r: [
                    "Pharma took about 30% of the city's GCC leasing in 2024, and those centres cluster in HITEC City and Gachibowli. Genome Valley spans 300 acres with 200+ firms, and Telangana has 800+ pharma companies (",
                    src("JLL, Nov 2025", JLL_LS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The work, in fact, is increasingly ML. Syneos Health's centre in Gachibowli uses NLP and large language models on drug safety cases. It also uses models to help pick trial sites (",
                    src("Indian Pharma Post, Aug 2026", SYNEOS),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Hyderabad sectors, example employers and the ML skills they point to (each employer fact from the linked source)",
                head: ["Sector", "Example employer", "ML skills it points to", "Source"],
                rows: [
                    ["Life sciences", "Syneos Health, Gachibowli", "NLP, LLMs, predictive models for trials", [src("Indian Pharma Post, Aug 2026", SYNEOS)]],
                    ["Banking", "Lloyds Technology Centre", "Classification, risk and fraud models", [src("Indeed India, Dec 2026", INDEED)]],
                    ["IT services", "Zensar", "End-to-end ML delivery and deployment", [src("Indeed India, Dec 2026", INDEED)]],
                    ["BFSI GCCs", "51 BFSI GCC units in the city", "Document reading, risk scoring, fraud, KYC", [src("Zinnov, Jun 2026", ZINNOV_BFSI)]],
                ],
            },
            { k: "p", r: ["The skills column is only our reading of each sector's work, though, not a quote from the employer. None of these firms are claimed as Learnbay hiring partners."] },
            { k: "h3", t: "A Week of ML Study from Hyderabad" },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 8:00 to 10:30 PM IST:"), " the weekday batch starts after the Gachibowli and Madhapur evening rush."],
                    [k("Saturday and Sunday, 8:00 AM to noon IST:"), " the weekend batch suits GCC staff on late shifts with US teams."],
                    [k("Practice time:"), " three or four more hours a week on assignments and project notebooks."],
                    [k("HITEC City lab:"), " optional hybrid project sessions near Cyber Towers, close to HITEC City metro on the Blue Line."],
                    [k("KPHB centre:"), " counselling visits at NSL Centrum Mall, Kukatpally, open until 9:00 PM."],
                ],
            },
            { k: "h3", t: "Project Ideas Drawn from Hyderabad Industries" },
            { k: "p", r: ["Ideas to take into course projects or your own project, not records of past learner work:"] },
            {
                k: "ul",
                items: [
                    [k("Adverse-event triage:"), " an NLP classifier that ranks drug-safety reports by seriousness."],
                    [k("Clinical trial site scoring:"), " a model that predicts enrolment speed from site history."],
                    [k("Loan risk scoring:"), " gradient boosting with clear feature importance for a credit review."],
                    [k("Medical image classification:"), " a TensorFlow model for scans, with segmentation as a stretch goal."],
                    [k("Demand forecasting for pharma supply:"), " ARIMA on monthly dispatch data, scaled with Spark."],
                ],
            },
            { k: "h3", t: "Joining from Across the City" },
            {
                k: "p",
                r: [
                    "Learners join live from Kondapur and Kokapet, Kukatpally and Miyapur, Secunderabad and Uppal, and as far as Shamshabad. Classes are complete online, so HITEC City sessions are an option, not a requirement.",
                ],
            },
            ...MORE,
            ...MORE2,
            ...MORE3,
            ...MORE4,
            ...MORE5,
            ...MORE6,
            ...MORE7,
            { k: "note", r: ["All market figures here come from the named publishers. They describe Hyderabad's job market and are not Learnbay placement or salary outcomes."] },
        ],
    },
    genai: {
        h2: "GenAI and Agents, Built on ML Fundamentals",
        body: [
            [
                "With the core models in place, you study transformers and attention. Then you use LLMs through the OpenAI API, refine prompts and fine-tune for a single task.",
            ],
            [
                "You then wire agents together with LangChain and CrewAI. A good primer: ",
                link("what agentic AI is", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools in the Hyderabad ML Program", lead: "tools you will use, from NumPy and scikit-learn to TensorFlow, OpenCV, Spark, SageMaker and Azure ML." },
    placement: {
        h2: "Placement Support for Hyderabad ML Learners",
        lead: [
            "Learnbay's own records show 1000+ learners placed in MNCs and start-ups. Hyderabad learners get:",
        ],
        bullets: ["8-10 interview calls", "Mock interviews run like product-company rounds", "Resume and portfolio support", "Best-fit referrals across 350+ hiring partners"],
        jobsH2: "ML Roles You Can Target in Hyderabad",
        jobsLead: ["After the program, typical roles include:"],
        market: [
            {
                k: "p",
                r: [
                    "Banks are a big source of these roles: Zinnov counts 51 BFSI GCC units in Hyderabad, third after Bengaluru and Mumbai (",
                    src("Zinnov, Jun 2026", ZINNOV_BFSI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["These are market figures, though, not Learnbay placements. For national trends, read ", link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"), "."],
            },
        ],
        salaryH3: "Machine Learning Salaries in Hyderabad",
        salaryLead: ["Taggd's city table ranks Hyderabad second to Bengaluru, with mid-level AI and ML engineers on ₹12-28 LPA. National bands by role (", src("Taggd, Apr 2026", TAGGD), "):"],
        salaryNote: ["Starting pay for freshers, however, is lower. Treat every figure as market data rather than a Learnbay outcome; offers vary with skills, experience and employer."],
    },
    projects: {
        h2: "Real-Time and Capstone ML Projects",
        intro: "Real-time projects from several domains come first; then capstones where you take one model from raw data to a deployed result.",
        // health and drug safety -> Samsung health monitor brief; Costco retail -> Amazon review brief; GCC and bank work -> IBM HR analytics
        pick: [0, 2, 1],
        demand: {
            h3: "Machine Learning Projects Hyderabad Employers Hire For",
            lead: ["Hyderabad's ML demand starts in life sciences, then runs into retail and banking. So each row names an employer from a report we read, and then the program work that builds the same skill."],
            caption: "Local industries, named Hyderabad employers (sourced) and the matching program work",
            head: ["Local industry", "Who hires in Hyderabad", "What you build in the program"],
            rows: [
                ["Clinical research and drug safety", ["Syneos Health: a Gachibowli centre using NLP and LLMs for drug safety cases and predictive models to choose trial sites (", src("Indian Pharma Post, Aug 2026", SYNEOS), ")"], "Samsung Health Monitor project on health data; NLP and text classification in the final module"],
                ["Pharma and biotech GCCs", ["Novartis (HITEC City since 2018), Sanofi, Eli Lilly, Amgen and Bristol Myers Squibb run GCCs here; JLL notes a shift to AI-powered clinical trials (", src("JLL, Nov 2025", JLL_LS), ")"], "Hypothesis tests, classification and model evaluation in the statistics and ML module"],
                ["Retail", ["Costco: its first GCC is in Hyderabad (", src("Zinnov, Jul 2026", ZINNOV_RETAIL), ")"], "Amazon Customer Review Analysis project; ARIMA demand forecasting in the data tools module"],
                ["Banking technology", ["JPMorgan: Hyderabad is a key India hub; new hires target AI data pipelines (", src("Outlook Business, Jul 2026", JPM), "); the city has 51 BFSI GCC units (", src("Zinnov, Jun 2026", ZINNOV_BFSI), ")"], "IBM HR Analytics project; Spark for large tables and XGBoost for risk scoring"],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Indian Pharma Post, 29 Aug 2026", SYNEOS),
                "; ",
                src("JLL, 21 Nov 2025", JLL_LS),
                "; ",
                src("Zinnov, 30 Jul 2026", ZINNOV_RETAIL),
                "; ",
                src("Outlook Business, 23 Jul 2026", JPM),
                "; ",
                src("Zinnov, 16 Jun 2026", ZINNOV_BFSI),
                ". Naming an employer does not mean it hires through Learnbay; the projects and modules are the program's own.",
            ],
        },
    },
    centre: {
        h2: "Machine Learning Training Hubs in Hyderabad: HITEC City and KPHB",
        body: [
            ["Hybrid project sessions run at our ", k("HITEC City lab"), " in HUDA Techno Enclave, near Cyber Towers."],
            ["For fees, EMI or batch questions in person, visit the ", k("KPHB counselling centre"), " on Level 3 of NSL Centrum Mall, opposite Forum Mall, Kukatpally. It is open until 9:00 PM."],
            ["Lab visits are optional; every class and mock interview also runs live online."],
        ],
    },
    guidesIntro: "Choosing between ML programs or planning a move into a GCC role? Read these Learnbay guides on picking a course, career paths and in-demand skills.",
    faq: [
        {
            q: "How much is the ML course fee in Hyderabad?",
            a: "Learnbay's program costs ₹1,59,000 + 18% GST. Pay through no-cost EMI on a credit card, or a zero-interest loan with Aadhaar, PAN and 3 months' salary slips. Scholarships also reach 25% after a profile review.",
        },
        {
            q: "Where can I attend ML classes offline in Hyderabad?",
            a: "Theory runs live online. For hybrid project sessions, come to the HITEC City lab (HUDA Techno Enclave, 500081) near Cyber Towers. Book a slot first.",
        },
        {
            q: "Where is Learnbay's counselling centre in Hyderabad?",
            a: "At Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally 500085. Hours run until 9:00 PM.",
        },
        {
            q: "Do pharma companies in Hyderabad hire for machine learning?",
            a: "Yes. JLL finds that half of the 18 leading global life sciences firms (pharma, biotech, medtech) run GCCs in Hyderabad. Also, Syneos Health's Gachibowli team uses NLP and LLMs for drug safety work (Indian Pharma Post, August 2026).",
        },
        {
            q: "What is the ML engineer salary in Hyderabad?",
            a: "Taggd's April 2026 city data gives ₹12-28 LPA to mid-level AI and ML engineers in Hyderabad. Entry roles pay less, so treat these as market figures, not Learnbay outcomes.",
        },
        {
            q: "Will I keep the class recordings after the Hyderabad course?",
            a: "Yes. Study material and recordings of classes you attended stay on the Learnbay LMS for life, and you can also open them on your phone.",
        },
        {
            q: "Is there a weekend ML batch in Hyderabad?",
            a: "Yes. It meets live online on Saturday and Sunday, 8:00 AM to noon IST, so it suits people on late GCC shifts.",
        },
        {
            q: "Which ML projects suit Hyderabad's pharma and banking sectors?",
            a: "Ideas include an adverse-event triage model that ranks drug-safety reports, clinical trial site scoring and loan risk scoring with gradient boosting. You can also train a TensorFlow model for medical scans. These are ideas for course projects or your own project, though, not past learner work.",
        },
    ],
    faqLabel: "Machine Learning Course in Hyderabad",
    faqSub: "Hyderabad answers: fees, the HITEC City lab, KPHB counselling, pharma ML jobs and salaries",
    courseDescription: "Live machine learning course for Hyderabad professionals: 9 months spanning statistics, ML models, deep learning, NLP, vision, big data and SageMaker or Azure ML deployment, HITEC City project sessions, KPHB counselling, IBM, Microsoft and capstone certificates, and 8-10 interview calls.",
    closing: {
        title: "How close are you to an ML role? Find out in 10 minutes.",
        body: "First, take the online test to measure your skills against ML jobs in Hyderabad. Would rather talk? Call, WhatsApp, or visit the KPHB centre.",
        related: ["Interested in deploying AI inside client systems? See the ", link("Forward Deployed Engineer course in Hyderabad", "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad"), "."],
    },
    areasLede: "Learners across Hyderabad, Cyberabad and Secunderabad attend live ML classes online, with hybrid sessions at HITEC City and counselling at KPHB.",
    sources: [
        `${JLL_LS} | 9 of top 18 pharma/biotech/medtech GCCs; pharma ~30% of GCC leasing 2024; HITEC City and Gachibowli; Genome Valley 300 acres, 200+ firms; 800+ pharma companies (JLL, 21 Nov 2025) | read 9 Dec 2026`,
        `${SYNEOS} | Syneos Health, Phoenix Equinox, Gachibowli: NLP and LLMs for pharmacovigilance, predictive site selection, RAG and agents (Indian Pharma Post, 29 Aug 2026) | read 9 Dec 2026`,
        `${XPHENO} | Xpheno: Hyderabad ~40% of new greenfield GCCs (64 of 164) vs Bengaluru 33%; BFSI, healthcare, manufacturing fastest (Analytics India Magazine, 21 Oct 2025) | read 9 Dec 2026`,
        `${FICCI} | FICCI-Anarock: ~515 GCCs, 3 lakh+ staff, ~20% of India, 50-70 more within a year (People Matters, 14 Sep 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: Hyderabad ~15% of GCC hiring in 2026 (Business Today, 1 Jul 2026) | read 9 Dec 2026`,
        `${ZINNOV_BFSI} | 333 BFSI GCC units in India; Hyderabad 51, third (Zinnov, 16 Jun 2026) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Hyderabad,-Telangana | about 1,000 ML vacancies in Hyderabad; Lloyds Technology Centre, Zensar in listings (live count) | read 9 Dec 2026`,
        `${TAGGD} | Hyderabad mid-level AI engineers ₹12-28 LPA (city table); national bands (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
        `${ZINNOV_RETAIL} | Costco announced its first GCC in Hyderabad (Zinnov, 30 Jul 2026) | read 10 Dec 2026`,
        `${JPM} | JPMorgan ~1,000 India GCC tech hires (cloud, cybersecurity, AI data pipelines); Hyderabad a key hub (Outlook Business, 23 Jul 2026) | read 10 Dec 2026`,
        `${JLL_LS} | re-read: Novartis (HITEC City since 2018), Sanofi, GSK, Eli Lilly, Amgen, Bristol Myers Squibb named; "AI-powered clinical trials" | read 10 Dec 2026`,
        `${SYNEOS} | re-read for the projects-in-demand table | read 10 Dec 2026`,
    ],
};
export const applyHyderabadMl = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
