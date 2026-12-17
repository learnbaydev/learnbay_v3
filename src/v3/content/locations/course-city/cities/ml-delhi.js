import { FDE_CENTRES } from "../../pilot/fde-centres";
import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Delhi NCR (existing live URL /datascience/delhi/..., kept indexed). Sells the Generative
 * AI and Machine Learning Program for Tech Professionals (course-ml.ts; client, 9 Dec 2026). Built on the page's own
 * live data (stories, support, fee block, lab id "delhi", domain electives, project cards).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 190/month): machine learning course in delhi, machine
 * learning training in delhi. AI terms stay with the AI Delhi NCR page (linked once, "AI Course in Delhi NCR"); data
 * science terms with the DS Delhi NCR page (linked once, "Data Science Course in Delhi NCR").
 *
 * Centre: Learnbay Noida, Sector 3 (FDE_CENTRES.delhi), the Delhi NCR centre and Project Innovation Lab.
 *
 * Live page claims (datascience__delhi__machine-learning-course-training-in-delhi.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - industry-accredited ML training with domain electives; modules shaped to the learner's background (domain, who)
 *  - practical, capstone-led learning; 2 capstone projects; real-world domain projects (projects intro)
 *  - interactive live sessions with mentors for questions, even online (modes; 1:1 doubt sessions)
 *  - choose or switch mentors and classes (Flexi Pass card: 2 years per the program FAQ)
 *  - IBM course completion certificate; Microsoft certification in Azure; project certificate (course certificates)
 *  - basic programming training for weak coders (Python bootcamp)
 *  - probability, NumPy, Pandas, Matplotlib, big data analytics (syllabus intro, why cards)
 *  - job assistance: career counselling, talent and communication assessment, resume, portfolio, 1:1 mock interviews to
 *    MNC screening standards (placement bullets and lead, with 8-10 interview calls)
 *  - Learnbay learners at Oracle, SAP and Salesforce; partnered MNCs and unicorn startups (placement lead)
 *  - 700+ learners from Delhi and other cities in ML and AI jobs (placement lead, labelled as Learnbay's figure)
 *  - cloud lab usable from anywhere for project work (centre section)
 *  - ML used in health, email filtering and speech recognition (career section)
 *  - AI Co-Lab and BYOP (kit projects block)
 *  - no-cost EMI; interest-free loan on Aadhaar, PAN and 3 months' salary slips (local fee FAQ)
 *  - ₹1,59,000 + 18% GST, up to 25% scholarship (fee block); refund and job assistance terms (program page FAQ hub)
 *  - alumni reviews and the Samsung, IBM, Amazon and BMW project cards (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "13 months", "300-hour": the program is 9 months (course-ml.ts); ML pages give no hour figure
 *  - "three years of access ... Flexi membership": the program FAQ gives 2 years
 *  - "six additional IBM credentials", "4 separate certificates", "IBM Gen AI certificate": counts not on the program page
 *  - "15 real-world assignments/projects": the program page gives 12; the page names the projects without a count
 *  - EMI "INR 10,817/month": ML pages publish no monthly figure (no-cost EMI only)
 *  - "accessible to new graduates": the program asks for at least 1 year of work experience
 *  - "jobs within three months", "70% receive the offer letter at 80% completion", "best": unverified outcome rates and
 *    superlatives; the kit shows Learnbay's current published outcomes with STAR_NOTE
 *  - ML engineer average salary "around 10 LPA": unsourced; replaced by Taggd's sourced NCR band
 *  - "Advance Program" H1 ending: replaced by this page's own ending
 */
// Sources, each read on 9 Dec 2026
// Analytics India Magazine, 8 Jul 2026: Noida ~200-250 GCC companies (technology, finance, enterprise services); Adobe,
// Oracle, Samsung, HCL, Genpact named; Uttar Pradesh targets 500 GCCs by 2031
const AIM_NOIDA = "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/";
// Analytics India Magazine, 26 Jun 2026: Haryana GCC Policy 2026, 100+ new GCCs and 30,000+ jobs in five years
const AIM_HARYANA = "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution";
// Indeed India, live counts read 9 Dec 2026: about 700 ML vacancies in Gurugram (NatWest, Genpact, EXL, Cars24 listed)
// and about 700 in Noida
const INDEED_GGN = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_NOIDA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 21 Apr 2026: city table, Delhi / NCR mid-level AI engineers ₹12-25 LPA
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// JLL, 17 Feb 2026: Delhi NCR a corporate services hub; IT, BFSI, e-commerce and retail, healthcare, consulting, education
const JLL = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
// Zinnov, 16 Jun 2026: 333 BFSI GCC units in India; Gurugram 31; AI uses: documents, risk scoring, fraud, claims, KYC
const ZINNOV_BFSI = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
// Business Today, 1 Jul 2026 (foundit): 64% of new GCC roles need AI/data science/automation; Delhi NCR ~8% of GCC hiring
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Audit fix (10 Dec 2026): sources for the "projects in demand" table and the hubs section, each read 10 Dec 2026
// (AIM_NOIDA and ZINNOV_BFSI above were re-read the same day)
// Sightsinplus, 17 Apr 2026: S&P Global Gurugram hub for 3,500+ professionals; AI development, cybersecurity, customer success
const SPGLOBAL = "https://www.sightsinplus.com/news/sp-global-opens-massive-new-hub-in-gurugram";
// Autocar Professional, 8 Jul 2026: Primus Partners launches a Gurugram GCC for Linde-Wiemann (German auto supplier):
// ERP, technology, business intelligence, finance, sales and supply chain
const LINDE = "https://www.autocarpro.in/news/primus-partners-expands-gcc-services-with-gurugram-hub-launches-centre-for-linde-wiemann-133482";
// Analytics India Magazine, 23 Apr 2024: Genpact AI Innovation Centre in Gurugram
const GENPACT = "https://analyticsindiamag.com/deep-tech/genpact-launches-ai-innovation-centre-in-gurugram";
const AI_DEL = "/datascience/delhi/artificial-intelligence-ai-course-training-delhi";
const DS_DEL = "/datascience/delhi/data-science-course-training-in-delhi";
export const ML_DELHI_CITY = {
    course: "ml",
    place: "delhi",
    slug: "machine-learning-course-training-in-delhi",
    city: "Delhi NCR",
    key: "delhi",
    locality: "Noida",
    region: "Uttar Pradesh",
    centre: { ...FDE_CENTRES.delhi },
    title: "Machine Learning Course in Delhi NCR, Noida Lab - Learnbay",
    description: "Machine learning course in Delhi NCR: live classes for professionals, Noida Sector 3 lab, cloud deployment, 8-10 interview calls. ₹1,59,000, no-cost EMI.",
    ogDescription: "Live machine learning training for Delhi, Noida and Gurugram professionals: statistics, ML models, deep learning and model deployment on AWS and Azure, with a project lab in Noida Sector 3.",
    keywords: ["machine learning course in Delhi", "machine learning training in Delhi"],
    updated: "2026-12-09",
    h1: "Machine Learning Course in Delhi NCR",
    h1Span: "with Cloud Deployment on AWS and Azure",
    // a subset of the FDE Delhi NCR page's localities (PINs checked for that page)
    areas: [
        "Connaught Place [110001]", "Karol Bagh [110005]", "Hauz Khas [110016]", "Saket [110017]", "Nehru Place [110019]", "Okhla Industrial Area [110020]",
        "Lajpat Nagar [110024]", "Jasola Vihar [110025]", "Rajouri Garden [110027]", "Pitampura [110034]", "Vasant Kunj [110070]", "Janakpuri [110058]",
        "Dwarka Sector 6 [110075]", "Rohini [110085]", "Mayur Vihar Phase 1 [110091]", "Laxmi Nagar [110092]", "Noida Sector 3 [201301]", "Noida Sector 16 [201301]",
        "Noida Sector 18 [201301]", "Noida Sector 62 [201309]", "Noida Sector 125 [201313]", "Noida Sector 132 [201304]", "Knowledge Park I [201310]", "Pari Chowk [201310]",
        "DLF Cyber City [122002]", "Golf Course Road [122002]", "Udyog Vihar [122016]", "Sohna Road [122018]", "IMT Manesar [122052]", "Indirapuram [201014]",
        "Vaishali [201019]", "Raj Nagar Extension [201017]", "NIT Faridabad [121001]",
    ],
    reviewShuffle: 77,
};
const C = ML_DELHI_CITY;
// Second uniqueness round (9 Dec 2026): extra local parts. Market facts reuse the sources above (AIM_NOIDA,
// ZINNOV_BFSI, TAGGD, FOUNDIT, INDEED_GGN, INDEED_NOIDA); everything else is course guidance or labelled fiction.
const MORE = [
    { k: "h3", t: "Noida's GCC Cluster and the Uttar Pradesh Target" },
    {
        k: "p",
        r: [
            "Analytics India Magazine puts Noida's GCC count at roughly 200-250 companies, spanning technology, finance and enterprise services, with Adobe, Oracle, Samsung, HCL and Genpact among them (",
            src("AIM, Jul 2026", AIM_NOIDA),
            ").",
        ],
    },
    {
        k: "p",
        r: ["Uttar Pradesh wants 500 GCCs by 2031, so the Noida and Greater Noida belt should keep adding teams. Model builders and MLOps staff are usually among the first technical hires in a new centre."],
    },
    { k: "h3", t: "Gurugram's Banking Centres" },
    {
        k: "p",
        r: [
            "Zinnov counts 31 BFSI capability units in Gurugram, out of 333 in India (",
            src("Zinnov, Jun 2026", ZINNOV_BFSI),
            "). Their ML work is mostly risk, fraud and customer analytics, so a clear metric and an audit trail matter as much as raw accuracy.",
        ],
    },
    { k: "h3", t: "Career Switch Map for NCR Professionals" },
    {
        k: "table",
        caption: "Planning examples only; titles and timelines vary, and no role is promised.",
        head: ["Where you are now", "Where ML can take you", "Skills to build", "Course stage"],
        rows: [
            ["Management or Big Four consultant", "Analytics consultant with ML depth", "Python, model evaluation, storytelling with metrics", "Python for Data Science; Statistics and ML"],
            ["Telecom network engineer", "Anomaly detection engineer", "Time series, clustering, alert thresholds", "Data Visualization and Analysis"],
            ["E-commerce category or pricing analyst", "Pricing or demand data scientist", "Regression, boosting, forecasting", "Statistics and ML"],
            ["BPM operations analyst", "Process automation ML analyst", "Classification, NLP on tickets and documents", "AI Tools and Deployment"],
            ["Software engineer in a product team", "ML engineer", "Feature pipelines, cloud training and serving", "AI Tools and Deployment"],
            ["Government or PSU IT staff", "Data and ML specialist", "Python from basics, SQL, core models", "Python Bootcamp; Statistics and ML"],
        ],
    },
    { k: "h3", t: "Nine Months in Three Quarters" },
    { k: "p", r: ["Thinking in quarters helps NCR learners who plan around appraisal cycles. The splits below, however, are approximate."] },
    {
        k: "ul",
        items: [
            [k("First quarter (about months 1-3):"), " Python, data handling and statistics, ending with your first supervised model on a public dataset."],
            [k("Second quarter (about months 4-6):"), " the full algorithm set, then GenAI and agents, then SQL, Spark and forecasting on larger data."],
            [k("Third quarter (about months 7-9):"), " deep learning, NLP, vision and cloud deployment, then capstones and mock interviews."],
        ],
    },
    { k: "p", r: ["If an appraisal or audit season hits mid-quarter, the Flexi Pass lets you rejoin that topic with a later live batch."] },
    { k: "h3", t: "Reading an NCR ML Listing" },
    { k: "p", r: ["Read the listing below as practice, and use it to see how a Gurugram consulting post hides its real requirement."] },
    {
        k: "note",
        r: [
            k("Practice listing:"),
            " Senior Analyst, Machine Learning, Gurugram. Client-facing. 2-4 years in analytics or engineering. Build churn and propensity models for retail and telecom clients. Python, SQL, scikit-learn; Azure ML preferred. Strong presentation skills.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("\"Client-facing\":"), " in practice, half the interview is explaining a model to a non-technical partner."],
            [k("\"Churn and propensity models\":"), " classic supervised learning, so know lift charts and threshold choice."],
            [k("\"Azure ML preferred\":"), " your cloud capstone covers this; mention it in the first minute."],
            [k("\"Presentation skills\":"), " rehearse a five-slide project story instead of a notebook tour."],
        ],
    },
    { k: "h3", t: "Interview Patterns Around NCR" },
    {
        k: "table",
        caption: "Broad patterns by employer type, not accounts of any named firm's process.",
        head: ["Employer type", "Typical focus", "Preparation tip"],
        rows: [
            ["Consulting and analytics firms", "Case questions, business framing, a model walkthrough", "Practise a three-minute summary of each project"],
            ["Bank and insurance GCCs", "Statistics, risk metrics, model governance", "Revise calibration, ROC curves and stability checks"],
            ["Product and e-commerce firms", "Coding, system design for ML, experiments", "Prepare an A/B test you would run on your model"],
            ["IT services", "Tool breadth, delivery, client handling", "Show one deployed project end to end"],
        ],
    },
    { k: "h3", t: "Using the Noida Sector 3 Lab" },
    { k: "p", r: ["Hybrid sessions at the lab are optional. If you use them, a good first visit has four parts:"] },
    {
        k: "ol",
        items: [
            [k("Pick one question"), " to resolve, such as why your validation score drops on new data."],
            [k("Book ahead"), " with your mentor, because slots are arranged in advance."],
            [k("Work on your own laptop"), " so fixes carry straight into your project."],
            [k("Write down three next steps"), " and then pick them up in the following online class."],
        ],
    },
    { k: "p", r: ["The lab is in Sector 3, Noida, a walk from the Blue Line metro at Sector 15 or Sector 16."] },
    { k: "h3", t: "Batch Planning by NCR Location" },
    {
        k: "table",
        caption: "General guidance; NCR travel times vary a lot by day and season.",
        head: ["Where you are based", "Usual constraint", "Suggested batch"],
        rows: [
            ["Noida, Greater Noida", "Close to the lab", "Either batch, with hybrid sessions"],
            ["Gurugram, Cyber City, Golf Course Road", "Long evenings and late calls", "Weekend batch, online"],
            ["South and Central Delhi", "Metro rides of varying length", "Weekday batch from home"],
            ["Dwarka, West Delhi", "Far from the Noida lab", "Fully online, either batch"],
            ["Ghaziabad, Indirapuram", "Reasonable access to Noida", "Weekday batch; occasional lab visits"],
            ["Faridabad", "Cross-NCR travel", "Weekend batch, online"],
        ],
    },
    { k: "h3", t: "NCR Pay Against Other Hubs" },
    {
        k: "p",
        r: [
            "On Taggd's 2026 city table, Delhi NCR pays mid-level AI and ML engineers ₹12-25 LPA, Hyderabad ₹12-28 LPA and Bengaluru ₹15-40 LPA (",
            src("Taggd, Apr 2026", TAGGD),
            "). So NCR sits in the middle of the pack.",
        ],
    },
    {
        k: "p",
        r: [
            "Delhi NCR took about 8% of GCC hiring in 2026, per foundit (",
            src("Business Today, Jul 2026", FOUNDIT),
            "). Smaller share, but Indeed still listed about 700 ML openings each in Gurugram and Noida (",
            src("Indeed, Gurugram", INDEED_GGN),
            ", ",
            src("Indeed, Noida", INDEED_NOIDA),
            ").",
        ],
    },
    { k: "h3", t: "One NCR Learner" },
    { k: "p", r: ["Read the story as an illustration. Rohit's timeline shows the course rhythm."] },
    {
        k: "p",
        r: ["He is an operations analyst at a Gurugram BPM firm, strong in Excel and SQL, weak in Python. He chooses the weekend batch because weekday calls with US clients run late."],
    },
    {
        k: "p",
        r: ["The statistics module is where he slows down, so he books two 1:1 doubt sessions. By month five, though, he has a ticket-classification model and an LLM step that drafts replies."],
    },
    {
        k: "p",
        r: ["Finally, his capstone predicts which invoices will be paid late, deployed on Azure ML. Mock interviews then push him to frame it as cash saved, which consulting panels respond to."],
    },
    { k: "h3", t: "Slip-Ups with Business Data" },
    {
        k: "ul",
        items: [
            [k("Target leakage in CRM data:"), " a field filled after a customer leaves will predict churn perfectly yet fail in production."],
            [k("Festive-season spikes:"), " retail and e-commerce data from Diwali weeks therefore needs separate handling in forecasts."],
            [k("Unclear success metric:"), " first agree what the business counts as a win, then train."],
            [k("Skipping explainability:"), " BFSI reviewers will still ask why the model flagged a customer."],
        ],
    },
    { k: "h3", t: "A Portfolio for NCR Recruiters" },
    {
        k: "ul",
        items: [
            ["First, one BFSI or risk project, aimed at the Gurugram banking centres."],
            ["Next, one customer or pricing project, for consulting and e-commerce panels."],
            ["Also a short deck per project: problem, approach, metric, business impact estimate."],
            ["A deployed endpoint link, so panels see more than screenshots."],
        ],
    },
    { k: "h3", t: "Checks Before You Sign Up" },
    {
        k: "ul",
        items: [
            ["At least twelve months of work experience in any field."],
            ["Eight to ten study hours a week that survive quarter-end pressure."],
            ["A laptop and a steady connection for live classes."],
            ["A batch chosen with your NCR location in mind."],
            ["Your skill-test report reviewed with a counsellor."],
            ["Fee, GST, no-cost EMI and scholarship terms understood in writing."],
        ],
    },
];
const MORE2 = [
    { k: "h3", t: "Terms NCR Consulting and Retail Panels Use" },
    { k: "p", r: ["Customer analytics dominates many Gurugram and Noida ML roles. These terms come up often, so the course covers the methods behind each."] },
    {
        k: "table",
        caption: "Plain-language definitions written for this page.",
        head: ["Term", "What it means", "Where you meet it in the course"],
        rows: [
            ["Propensity score", "The predicted chance a customer takes an action, such as buying or leaving", "Classification in Statistics and ML"],
            ["Lift", "How much better your model's top group performs than picking customers at random", "Model evaluation"],
            ["Uplift modelling", "Predicting who changes behaviour because of an offer, not who would buy anyway", "Project extension after core models"],
            ["Cohort", "A group of customers who started in the same period, tracked over time", "EDA and Power BI work"],
            ["Attribution", "Splitting credit for a sale across the channels that touched the customer", "Case discussions in electives"],
            ["Holdout group", "Customers kept out of a campaign so its effect can be measured", "Experiment design in projects"],
            ["Feature drift", "Input data slowly changing so the model's view of the world goes stale", "Deployment and monitoring"],
            ["Threshold", "The score cut-off above which the model says yes", "Precision and recall trade-offs"],
        ],
    },
    { k: "h3", t: "Public Datasets for NCR-Style Practice" },
    { k: "p", r: ["You cannot take client data home. Instead, these public datasets resemble the problems NCR employers handle and are safe for a portfolio:"] },
    {
        k: "table",
        caption: "Well-known public datasets; check each licence before publishing work.",
        head: ["Dataset", "Problem it mirrors", "Suggested model"],
        rows: [
            ["IBM Telco Customer Churn sample", "Telecom and subscription churn", "Logistic regression, then gradient boosting"],
            ["UCI Online Retail II", "E-commerce repeat purchase and segmentation", "RFM features, k-means, a propensity model"],
            ["Instacart Market Basket (Kaggle)", "Reorder prediction for quick commerce", "Gradient boosting on user-product features"],
            ["Bank Marketing (UCI)", "Who responds to a term-deposit campaign", "Classification with a lift chart"],
            ["Customer support tickets (public samples)", "Routing BPM work by topic", "TF-IDF baseline, then a transformer"],
        ],
    },
    { k: "h3", t: "Capstone Shapes That Suit NCR Employers" },
    {
        k: "table",
        caption: "Suggested capstone outlines; your mentor confirms scope.",
        head: ["Capstone idea", "Data", "Success measure", "Deployed as"],
        rows: [
            ["Late-payment predictor", "Invoice history", "Recall on late invoices at a fixed alert volume", "Azure ML endpoint"],
            ["Retention campaign targeting", "Subscription and usage logs", "Lift in the top decile", "Batch scoring job"],
            ["Ticket triage for a BPM desk", "Support text", "Correct routing rate per category", "API for a helpdesk tool"],
            ["Festive demand forecast", "Daily sales with holidays", "Forecast error by week", "Scheduled SageMaker job"],
            ["Credit line review flag", "Repayment behaviour", "Bad-rate in flagged accounts", "Scored table for analysts"],
        ],
    },
    { k: "h3", t: "A Sample Week for a Gurugram Analyst" },
    { k: "p", r: ["Here is one way to fit the weekend batch around a demanding job. Then adjust the hours to your own calendar."] },
    {
        k: "table",
        caption: "Illustrative weekly plan, about 9-10 hours in total.",
        head: ["Day", "Time", "Activity"],
        rows: [
            ["Tuesday", "45 minutes after dinner", "Rewatch notes and redo one exercise"],
            ["Thursday", "1 hour", "Project work: features or cleaning"],
            ["Saturday", "8:00 AM to 12:00 PM IST", "Live class with mentor Q&A"],
            ["Saturday", "1 hour, afternoon", "Assignment while the topic is fresh"],
            ["Sunday", "8:00 AM to 12:00 PM IST", "Live class, then a short review"],
        ],
    },
    { k: "h3", t: "Getting Your Employer on Side" },
    {
        k: "ul",
        items: [
            [k("Find a small internal problem"), " that ML could help with, such as tagging tickets, and then offer to prototype it on anonymised data."],
            [k("Ask about learning budgets"), " and whether your employer reimburses part of an approved course, before you pay."],
            [k("Agree on class nights"), " so late meetings do not land on them every week."],
            [k("Share progress quarterly"), ", because managers back people whose new skills show up in their work."],
        ],
    },
    { k: "h3", t: "Analytics Roles Versus ML Roles in NCR" },
    {
        k: "p",
        r: ["Many NCR openings say \"analytics\" but expect models. So read the duties: if they mention predicting, scoring or ranking, it is ML work. If they mention dashboards and reports only, though, it is analytics."],
    },
    {
        k: "p",
        r: ["This course prepares you for the first kind while keeping SQL and Power BI in the syllabus, so you can still handle the reporting half many consulting roles carry."],
    },
    { k: "h3", t: "Questions NCR Panels Often Ask, and How to Answer" },
    {
        k: "ul",
        items: [
            [k("\"Why did you pick this model?\""), " Name the baseline first, then the alternatives you tried, and the metric that decided it."],
            [k("\"How would you explain it to a client?\""), " Use one chart and one sentence on business impact first, then any technical detail."],
            [k("\"What would you do with more time?\""), " Name a specific next feature or data source, not a vague \"tune more\"."],
            [k("\"How do you know it still works next quarter?\""), " Describe monitoring: score distributions, drift checks and a retraining trigger."],
            [k("\"Tell us about a failure.\""), " Pick a real mistake from a project, such as leakage, and then what you changed."],
        ],
    },
    { k: "h3", t: "What to Ask Your Mentor in Month One" },
    {
        k: "ul",
        items: [
            ["Which elective best fits my current industry?"],
            ["Which of my work problems could become a capstone using public data?"],
            ["Where am I weakest after the skill test, and what should I do weekly about it?"],
            ["When should I start applying, given my experience?"],
        ],
    },
    { k: "h3", t: "If You Change Jobs Mid-Course" },
    {
        k: "p",
        r: ["Job moves are common in NCR. If a notice period or joining week disrupts your schedule, switch batch timing or pause a module with the Flexi Pass, then pick up where you stopped."],
    },
    { k: "h3", t: "Noida or Gurugram: Where ML Roles Cluster" },
    {
        k: "p",
        r: ["Broadly, Noida's centres lean towards technology and product engineering, while Gurugram mixes banks, consultancies and digital businesses. Both need model builders, but the domain you choose for your elective can tilt you towards one."],
    },
];
const MORE3 = [
    { k: "h3", t: "A Typical Day for an NCR Analytics Consultant" },
    { k: "p", r: ["Read this as an illustration of the shape of the work."] },
    {
        k: "ul",
        items: [
            [k("9:30 AM:"), " a client call; the retail brand wants to know why repeat purchases fell in two regions."],
            [k("11:00 AM:"), " next, pulling order data with SQL and building cohort charts."],
            [k("2:00 PM:"), " a quick propensity model to find customers most likely to return with an offer."],
            [k("5:00 PM:"), " finally, turning the model output into three slides and a recommended test."],
        ],
    },
    { k: "p", r: ["In short, consulting ML work in NCR often looks like this: fast models, clear charts and a recommendation, rather than months on one architecture."] },
    { k: "h3", t: "Expectations by Seniority in NCR" },
    {
        k: "table",
        caption: "A broad guide; each employer defines its own levels.",
        head: ["Stage", "What panels look for", "How the course helps"],
        rows: [
            ["Switcher, 1-3 years' experience", "Sound basics, two solid projects, clear communication", "Core modules plus capstones"],
            ["Mid-level, 4-7 years", "Domain depth, owning a model in production", "Electives, deployment module, capstones"],
            ["Lead or manager", "Strategy, team building, stakeholder trust", "A foundation; leadership comes from your career"],
        ],
    },
    { k: "h3", t: "The Rubric Behind a Good Capstone" },
    {
        k: "table",
        caption: "What mentors tend to check when reviewing a project.",
        head: ["Check", "Strong answer"],
        rows: [
            ["Is the question worth answering?", "Tied to money, time or risk the business cares about"],
            ["Is the data trustworthy?", "Sources listed, gaps and leakage addressed"],
            ["Is there a baseline?", "A simple rule or model to compare against"],
            ["Is the metric honest?", "Chosen for the business cost, measured on unseen data"],
            ["Can someone else run it?", "Readme, environment file, deployed endpoint"],
            ["Can a client follow it?", "Five slides or one page, jargon explained"],
        ],
    },
    { k: "h3", t: "What NCR Learners Ask Before Joining" },
    {
        k: "ul",
        items: [
            [k("\"I'm from commerce, not engineering. Can I do this?\""), " Yes, with a year of work experience, because the Python bootcamp starts from zero."],
            [k("\"Will Noida or Gurugram firms accept an online course?\""), " Panels judge your projects and answers, so the course gives you both."],
            [k("\"Is the Noida lab compulsory?\""), " No. Every class runs live online, so the lab is for optional project sessions."],
            [k("\"I travel for client work. Will I fall behind?\""), " Use 1:1 doubt sessions and the Flexi Pass to catch up."],
            [k("\"Do I need a powerful laptop?\""), " A standard laptop is enough, because heavy training runs on cloud services."],
        ],
    },
    { k: "h3", t: "Presenting the Course on Your Resume" },
    {
        k: "ul",
        items: [
            ["Lead with a project line, such as a late-payment model and its estimated cash impact."],
            ["Also show both SQL and ML; consulting panels value the combination."],
            ["Then list certificates separately from projects."],
            ["Keep a two-minute spoken version of each project ready."],
        ],
    },
    { k: "h3", t: "Learning Alongside Other NCR Professionals" },
    {
        k: "p",
        r: ["Project groups mix people from banking, consulting, telecom and product firms, which mirrors how NCR teams are built. Each group also has a project mentor, and the AI Co-Lab offers work with AI startups."],
    },
    { k: "h3", t: "Delhi, Noida, Gurugram: Picking Your Target Market" },
    {
        k: "ul",
        items: [
            [k("If you want BFSI or consulting:"), " aim projects at risk, pricing and customer analytics."],
            [k("If you want product or tech centres:"), " lean on deployment, APIs and monitoring."],
            [k("If you want public-sector or services work:"), " document classification and forecasting projects fit well."],
        ],
    },
];
const MORE4 = [
    { k: "h3", t: "Machine Learning Use Cases by NCR Sector" },
    {
        k: "table",
        caption: "Typical applications by sector, written as learner guidance; not statements about named firms.",
        head: ["NCR sector", "Use case", "Data involved", "How success is judged"],
        rows: [
            ["Banking and NBFCs", "Credit line increase decisions", "Repayment and spend history", "Bad-rate among approved increases"],
            ["Insurance", "Policy lapse prediction", "Premium payment records", "Lapses prevented by outreach"],
            ["E-commerce and retail", "Return-rate prediction", "Orders, product attributes, reviews", "Returns avoided at checkout"],
            ["Telecom", "Network fault forecasting", "Tower logs and alarms", "Faults predicted before outages"],
            ["Consulting", "Marketing mix and response models", "Campaign spend and sales", "Budget shift that lifts sales"],
            ["Travel and mobility", "Dynamic pricing support", "Bookings, seasonality, competitors", "Revenue per seat or trip"],
            ["Public services and education", "Document routing and forecasting", "Applications, enrolments", "Turnaround time"],
        ],
    },
    { k: "h3", t: "How to Tell You Are Interview-Ready" },
    {
        k: "ul",
        items: [
            ["You can present a project in five slides without opening the notebook."],
            ["You can explain why a lift chart matters more than accuracy for a campaign."],
            ["You have deployed a model and can describe how to roll it back."],
            ["You have handled one messy, real-world dataset end to end."],
            ["Your mock interview scores are steady across two or three rounds."],
        ],
    },
    { k: "h3", t: "A 30-Day Sprint Before NCR Interviews" },
    {
        k: "ol",
        items: [
            [k("Week 1:"), " SQL and pandas speed drills, since NCR analytics panels often start there."],
            [k("Week 2:"), " statistics and model evaluation, with business examples for each metric."],
            [k("Week 3:"), " case practice: frame a client problem, choose data, propose a model."],
            [k("Week 4:"), " mock interviews and polishing two project decks."],
        ],
    },
    { k: "h3", t: "Online, Hybrid or Both" },
    {
        k: "p",
        r: ["Learners in Noida and Ghaziabad can add lab sessions easily. Those in Gurugram, Dwarka or Faridabad, however, usually stay online and save the trip for a capstone review. Still, the syllabus and mentors are identical either way."],
    },
];
const MORE5 = [
    { k: "h3", t: "A Sample Client-Ready Project Brief" },
    { k: "p", r: ["Read everything below, including the numbers, as an illustration. It models the brief an NCR consulting panel expects."] },
    {
        k: "ul",
        items: [
            [k("Client question:"), " which lapsed customers of an online retailer are worth a win-back offer?"],
            [k("Data:"), " the public UCI Online Retail II transactions, turned into recency, frequency and spend features."],
            [k("Benchmark:"), " contacting everyone who lapsed in the last quarter."],
            [k("Model:"), " a gradient boosting propensity model, checked with a lift chart on held-out months."],
            [k("Sample result:"), " the top fifth of scored customers holds roughly half the likely returners."],
            [k("Recommendation:"), " target that fifth first and keep a holdout group to measure the real effect."],
            [k("Deployment:"), " monthly batch scoring on Azure ML, with results in Power BI."],
            [k("Risks:"), " seasonality around festivals; refresh the model each quarter."],
        ],
    },
    { k: "h3", t: "Why This Format Works With NCR Panels" },
    {
        k: "p",
        r: ["Consulting and BFSI interviewers in Gurugram and Noida want a recommendation, not just a score. So leading with the client question and closing with risks shows you think like the person who signs off."],
    },
    { k: "h3", t: "Turning the Brief Into a Five-Slide Story" },
    {
        k: "ol",
        items: [
            ["First, the question and why it matters in money or time."],
            ["The data and what you had to fix in it."],
            ["The model against the benchmark, in one chart."],
            ["The recommendation and how to test it."],
            ["Finally, risks, next steps and how the model will be monitored."],
        ],
    },
];
const MORE6 = [
    { k: "h3", t: "Smart Questions for an NCR Panel" },
    {
        k: "ul",
        items: [
            ["Are the models in this team client deliverables, or run in-house over the long term?"],
            ["How do consultants and engineers split the work on a typical project?"],
            ["Which cloud platform do clients most often ask for?"],
            ["How is model performance reported back to the business each quarter?"],
        ],
    },
    { k: "h3", t: "Wrapping Up Your Capstone Without Panic" },
    {
        k: "ul",
        items: [
            ["Agree the final scope with your mentor four weeks before the deadline."],
            ["Also keep one evening a week only for writing, not coding."],
            ["Ask a non-technical friend to read your summary and flag jargon."],
            ["Finally, record a three-minute demo in case a live link fails during interviews."],
        ],
    },
];
const MORE7 = [
    { k: "h3", t: "Three NCR Hubs Through 2026 News" },
    {
        k: "p",
        r: ["Recent news from Gurugram and Noida shows what kind of ML work is growing. However, each story points to a different skill, so it pays to read them side by side."],
    },
    { k: "h3", t: "S&P Global in Gurugram" },
    {
        k: "p",
        r: [
            "S&P Global opened a Gurugram hub built for more than 3,500 people (",
            src("Sightsinplus, Apr 2026", SPGLOBAL),
            "). Its teams cover AI development, cybersecurity and customer success, and they also plan how AI tools are adopted across the firm.",
        ],
    },
    { k: "p", r: ["For a learner, that means text and data work at scale. So an NLP project on reports or reviews, plus a clean model card, fits this kind of employer well."] },
    { k: "h3", t: "An Auto Supplier's New Centre" },
    {
        k: "p",
        r: [
            "Primus Partners launched a Gurugram centre for Linde-Wiemann, a German automotive supplier, in July 2026 (",
            src("Autocar Professional, Jul 2026", LINDE),
            "). It supports ERP, business intelligence, finance, and sales and supply chain work, and it may grow into engineering later.",
        ],
    },
    { k: "p", r: ["Supply chain teams live on forecasts. Therefore ARIMA, gradient boosting and a Power BI view of the results make a useful trio for this route."] },
    { k: "h3", t: "Noida's Product and Device Firms" },
    {
        k: "p",
        r: [
            "In Noida, Samsung, Adobe and Oracle are among the firms that lead the tech scene (",
            src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
            "). These teams build products, so they tend to ask how a model behaves inside an app, not only how it scores.",
        ],
    },
    { k: "p", r: ["In practice, that rewards one deployed project with a simple API. Also, be ready to talk about speed and cost, since product teams care about both."] },
    { k: "h3", t: "Picking Your NCR Lane" },
    {
        k: "ul",
        items: [
            [k("Data and ratings lane:"), " NLP, documents and careful evaluation, because reports and filings are mostly text."],
            [k("Supply chain lane:"), " forecasting first, then dashboards that managers actually read."],
            [k("Product lane:"), " deployment, APIs and then monitoring after launch."],
        ],
    },
    { k: "p", r: ["None of these firms is named here as a Learnbay hiring partner. Still, they show where NCR's ML work is moving, so your capstone can follow it."] },
];
const COPY = {
    hero: {
        eyebrow: "GenAI & ML for Tech Professionals · Live Online · Noida Lab",
        lede: [
            "This ",
            k("machine learning course in Delhi"),
            " NCR is built for people who already hold a job in Delhi, Noida or Gurugram. Learn the statistics first, then build and compare models, and deploy them on cloud ML platforms, with mentors live in every class.",
        ],
    },
    answer: "Learnbay's machine learning course in Delhi NCR is the Generative AI and Machine Learning Program for Tech Professionals: 9 months of live online classes, with optional hybrid project sessions at our Noida Sector 3 lab. The fee is ₹1,59,000 + GST, on no-cost EMI if you like. It includes IBM, Microsoft and capstone certificates and 8-10 interview calls.",
    about: {
        h2: "Machine Learning Course in Delhi NCR: The Short Version",
        intro: [
            "ML here is taught as a workflow: frame the problem, clean the data, choose and tune a model, measure it honestly and deploy it. Modules also adapt to your background, and you leave with:",
        ],
        outcomes: [
            { icon: "file", title: "A credit or fraud model", body: "Class imbalance, threshold tuning and an evaluation you can defend to a risk team." },
            { icon: "chat", title: "A text model", body: "NLP preprocessing and classification for reviews, tickets or emails." },
            { icon: "rocket", title: "A model on Azure or AWS", body: "Trained, evaluated and deployed with Azure Machine Learning or SageMaker." },
        ],
        note: [
            k("NCR's demand base:"),
            " Noida alone hosts about 200-250 global capability centres across technology, finance and enterprise services, and Uttar Pradesh is aiming for 500 by 2031 (",
            src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
            ").",
        ],
        careerH2: "Is Machine Learning a Good Career Choice in Delhi NCR?",
        career: [
            [
                "Yes. ML runs inside health systems, spam filters and speech recognition; NCR's banks, consultancies and e-commerce firms use it for credit, pricing and support. Indeed showed about 700 ML vacancies each in Gurugram and Noida on 9 December 2026 (",
                src("Indeed, Gurugram", INDEED_GGN),
                "; ",
                src("Indeed, Noida", INDEED_NOIDA),
                ").",
            ],
            [
                "Haryana's GCC Policy 2026 also adds more: it aims for 100+ new centres, with a job target above 30,000 in five years (",
                src("Analytics India Magazine, Jun 2026", AIM_HARYANA),
                "). All of this, however, is market data, not Learnbay outcomes.",
            ],
        ],
        stats: [
            { value: "200-250", label: "GCCs in Noida (Analytics India Magazine)" },
            { value: "~1,400", label: "ML vacancies on Indeed, Gurugram + Noida" },
            { value: "129%*", label: "average hike, as reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} GCC and vacancy counts are market data, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Batch Options for Delhi NCR Commuters",
        intro: "Weekday and weekend batches follow identical modules, so pick one that avoids your metro rush hour, then switch later if your shifts change.",
        weekday: ["Four late evenings, close to 10 live hours", "Live Q&A plus 1:1 doubt sessions", "2-year Flexi Pass: change batch or mentor"],
        weekend: ["Two weekend mornings, close to 8 live hours", "Bring-your-own-project and AI Co-Lab options", "Project groups with a dedicated mentor"],
        third: ["Optional; no change to the online classes", "Near Noida Sector 15 and 16 metro stations"],
    },
    join: {
        h2: "Steps to Join from Delhi, Noida or Gurugram",
        steps: [
            [k("Counselling session:"), " a counsellor runs a short talent and communication check, shows a live class, and explains fees and EMI."],
            [k("Online skill test:"), " ten minutes to benchmark your Python, maths and data skills."],
            [k("Plan and scholarship:"), " your experience (one year minimum) shapes your elective and any scholarship of up to 25%."],
            [k("Book the batch:"), " ₹1,59,000 + GST upfront, or no-cost EMI across 6, 9 or 12 months."],
        ],
        hours: "Classes run Monday to Thursday, 8:00 PM to 10:30 PM IST, or on Saturday and Sunday, 8:00 AM to 12:00 PM IST, for the weekend group. Projects need time on top.",
    },
    why: {
        h2: "Why Learnbay's Machine Learning Training in Delhi Stands Out",
        intro: [
            [
                "Recruiters in NCR shortlist people who can apply ML to a business they understand. So Learnbay's ",
                k("machine learning training in Delhi"),
                " NCR pairs every algorithm with a domain case study, then a graded assignment.",
            ],
            [
                "Mentors also stay reachable through interactive sessions, and you can switch to another mentor's classes if that suits you better.",
            ],
        ],
        cards: [
            { icon: "brain", title: "Probability to prediction", body: "Statistics and linear algebra before regression, trees and boosting." },
            { icon: "file", title: "Domain case studies", body: "Assignments set in BFSI, retail, health and more." },
            { icon: "layers", title: "NumPy to Spark", body: "Pandas and Matplotlib first, then big data with Hadoop and Spark." },
            { icon: "rocket", title: "Deploy, don't just train", body: "Model training and deployment on SageMaker and Azure ML." },
            { icon: "briefcase", title: "8-10 interview calls", body: "Plus 1:1 mock interviews to MNC screening standards." },
            { icon: "award", title: "IBM, Microsoft, capstone", body: "Three certificates for one program." },
        ],
        whoH3: "Who Studies ML with Us in Delhi NCR?",
        who: [
            { icon: "cpu", title: "Developers in Noida and Gurugram", body: "IT services and product engineers adding ML to their stack." },
            { icon: "file", title: "Analysts and consultants", body: "People who know Excel and SQL and want models behind their numbers." },
            { icon: "briefcase", title: "BFSI and operations staff", body: "A year or more in finance or operations, ready to work with data." },
        ],
        whoMore: [
            "Looking for a broader GenAI and agents program? See the ",
            link("AI Course in Delhi NCR", AI_DEL),
            ". If analytics is your goal, see the ",
            link("Data Science Course in Delhi NCR", DS_DEL),
            ".",
        ],
        fitH3: "Is This ML Course Right for You?",
        fit: {
            yes: ["You have at least one year of work experience", "You want ML applied to your domain", "You enjoy debugging data and models", "You can block 8-10 hours each week"],
            no: ["You want quick outcomes with no projects", "You prefer recorded videos only", "You need a guaranteed job offer"],
        },
        vsH3: "Learnbay Compared with Videos and a Full-Time Degree",
    },
    domain: {
        h2: "Domain Electives for ML Professionals in NCR",
        intro: [
            "Recruiters look for people who pair ML with industry knowledge. So pick an elective that matches your work, and then your case studies and projects move into that domain.",
        ],
    },
    cert: { h2: "Machine Learning Certificates: IBM, Microsoft Azure and Capstone", lead: "Complete the coursework and capstone to earn:" },
    syllabus: {
        h2: "ML Syllabus for Delhi NCR Learners",
        intro: "Six modules: a Python start for non-coders, Python with NumPy, Pandas and Matplotlib, statistics with every core ML model, GenAI and agents, SQL to Spark and time series, then deep learning, NLP, vision and cloud ML.",
        bodies: [
            "For consultants and finance staff who have never programmed: setup, syntax, control flow and core data structures.",
            "Python for analysis work: modules, regular expressions, light web scraping, NumPy, Pandas, Matplotlib and Seaborn.",
            "Population, sample and hypothesis testing, then preprocessing, decision trees, random forests, SVM and XGBoost with proper metrics.",
            "Generative AI use cases by industry, transformer basics, LLM APIs, deployment and ethics, then agent frameworks.",
            "Data plumbing for NCR's BFSI and e-commerce work: SQL, MongoDB, Power BI, Hadoop, Spark and ARIMA.",
            "Deep learning with TensorFlow, NLP pipelines, image models, reinforcement learning and SageMaker or Azure ML training.",
        ],
    },
    local: {
        h2: "Studying Machine Learning Across Delhi NCR: Jobs, Commutes and Projects",
        blocks: [
            {
                k: "p",
                r: [
                    "NCR is three job markets in one: Gurugram's banks and consultancies, Noida's tech and product centres, and Delhi's public sector and services firms. ML roles sit in all three, but online classes spare you the cross-city commute.",
                ],
            },
            { k: "h3", t: "Where the ML Roles Are in NCR" },
            {
                k: "p",
                r: [
                    "JLL describes Delhi NCR as a corporate services hub whose GCC strengths span IT, banking and finance, retail and e-commerce, healthcare, consulting and education (",
                    src("JLL, Feb 2026", JLL),
                    "). In practice, each of those sectors runs prediction, pricing or risk models.",
                ],
            },
            {
                k: "p",
                r: [
                    "In Noida, Analytics India Magazine names Adobe, Oracle, Samsung, HCL, Tech Mahindra, Wipro, Coforge and Genpact among the leading tech employers. Uttar Pradesh wants 500 GCCs by 2031, spreading to Lucknow and Kanpur (",
                    src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Gurugram is a finance base: Zinnov counts 31 BFSI GCC units there, out of 333 in India (",
                    src("Zinnov, Jun 2026", ZINNOV_BFSI),
                    "). It also lists the AI work these centres take on: reading documents, scoring risk, catching fraud, processing claims and running KYC checks.",
                ],
            },
            {
                k: "table",
                caption: "Machine learning openings on Indeed in two NCR hubs, 9 Dec 2026 (live counts, rounded by Indeed)",
                head: ["Hub", "ML vacancies", "Employers seen in listings", "Source"],
                rows: [
                    ["Gurugram", "About 700", "NatWest, Genpact, EXL, Cars24, Paxcom", [src("Indeed India", INDEED_GGN)]],
                    ["Noida", "About 700", "Agnisys, GeoTechnosoft, Thrifty AI and smaller product firms", [src("Indeed India", INDEED_NOIDA)]],
                ],
            },
            {
                k: "p",
                r: [
                    "Across India, 64% of the GCC roles created in 2026 call for AI, data science or automation skills, and Delhi NCR took about 8% of GCC hiring, per foundit (",
                    src("Business Today, Jul 2026", FOUNDIT),
                    "). These are market data only, though, not Learnbay outcomes.",
                ],
            },
            { k: "h3", t: "What NCR ML Roles Tend to Ask For" },
            {
                k: "ul",
                items: [
                    [k("Risk and fraud modelling:"), " imbalanced classification, threshold choice and model monitoring for banks and fintechs."],
                    [k("Document and text models:"), " NLP for KYC, claims and support tickets, which the deployment module covers."],
                    [k("Pricing and demand:"), " regression, boosting and time series for e-commerce, travel and retail."],
                    [k("SQL and Spark fluency:"), " most NCR data still lives in warehouses, so query skills matter as much as models."],
                ],
            },
            { k: "h3", t: "A Study Week That Survives the NCR Commute" },
            {
                k: "ul",
                items: [
                    [k("8:00 to 10:30 PM IST, Monday to Thursday:"), " after the Golf Course Road or Noida Expressway crawl, from your own desk at home."],
                    [k("Saturday and Sunday, 8:00 AM to noon IST:"), " for people whose weekday shifts follow US or UK hours."],
                    [k("Self-study:"), " a few hours a week on assignments, and the cloud lab also lets you run them from any laptop."],
                    [k("Noida lab:"), " optional project sessions at Sector 3, a short walk from the Blue Line stations at Sector 15 and Sector 16."],
                ],
            },
            { k: "h3", t: "Project Ideas Built on NCR Industries" },
            { k: "p", r: ["Suggestions for course projects or your own project (BYOP), not past learner work:"] },
            {
                k: "ul",
                items: [
                    [k("Loan default prediction:"), " logistic regression and XGBoost on applicant data, explained feature by feature for a credit team."],
                    [k("KYC document classifier:"), " an NLP model that sorts scanned forms by type before review."],
                    [k("Used-car price model:"), " gradient boosting on mileage, age and city, the kind of model used-car marketplaces depend on."],
                    [k("Call-centre ticket routing:"), " text classification for the BPM and services firms across Noida and Gurugram."],
                    [k("Hospital bed demand forecast:"), " ARIMA on admissions data for a healthcare chain."],
                ],
            },
            { k: "h3", t: "Joining from Delhi, Noida, Gurugram and Beyond" },
            {
                k: "p",
                r: [
                    "Learners join from Dwarka and Janakpuri, from Noida's sector belt and Greater Noida, from Cyber City and Sohna Road, and from Ghaziabad and Faridabad. Every class is live online, so distance never decides your batch.",
                ],
            },
            {
                k: "p",
                r: [
                    "Haryana's GCC Policy 2026 aims to grow centres beyond Gurugram, while nearly 90% of India's GCCs still sit in tier-1 cities (",
                    src("Analytics India Magazine, Jun 2026", AIM_HARYANA),
                    "). So expect more ML roles across the wider region, not just in the core hubs.",
                ],
            },
            ...MORE,
            ...MORE2,
            ...MORE3,
            ...MORE4,
            ...MORE5,
            ...MORE6,
            ...MORE7,
            { k: "note", r: ["Every figure in this section is market data from the named source. None of it is a Learnbay placement or salary outcome."] },
        ],
    },
    genai: {
        h2: "Where LLMs and Agents Fit in an ML Program",
        body: [
            [
                "Deep learning leads into transformers and large language models. Next, you integrate OpenAI APIs, test prompts against a task and fine-tune a model where a prompt is not enough.",
            ],
            [
                "Then you build agents with LangChain and CrewAI and learn where they help or hurt. For more, see ",
                link("generative AI skills that get you hired", "/blogs/top-generative-ai-skills-to-get-hired"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools Used in the Delhi NCR ML Batches", lead: "tools in total, from Jupyter and Pandas through TensorFlow and PyTorch to Spark, SageMaker and Azure Machine Learning." },
    placement: {
        h2: "Placement Assistance for ML Learners in Delhi NCR",
        lead: [
            "Learnbay counts 700+ learners from Delhi and other cities in ML and AI jobs, and alumni at firms such as Oracle, SAP and Salesforce (Learnbay's own figures). Support includes:",
        ],
        bullets: ["8-10 interview calls", "Career counselling and resume writing", "Portfolio building around your projects", "1:1 mock interviews and referrals to 350+ partners"],
        jobsH2: "ML Job Roles in Delhi, Noida and Gurugram",
        jobsLead: ["After the program, typical target roles include:"],
        market: [
            {
                k: "p",
                r: [
                    "Gurugram's ML listings on Indeed included NatWest, Genpact, EXL and Cars24 in December 2026, and Noida's GCC base counts Adobe, Oracle, Samsung and HCL (",
                    src("Analytics India Magazine", AIM_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["None of these, however, are Learnbay placements. For national trends, see ", link("how AI is changing India's job market", "/blogs/impact-of-ai-on-indias-job-market"), "."],
            },
        ],
        salaryH3: "ML Engineer Pay in Delhi NCR",
        salaryLead: ["Taggd puts mid-level AI and ML engineers in Delhi NCR at ₹12-25 LPA. Its national bands by role (", src("Taggd, Apr 2026", TAGGD), "):"],
        salaryNote: ["Starting offers, however, sit below these bands. Treat them as market data, not Learnbay results; skills, experience and the employer set the final number."],
    },
    projects: {
        h2: "ML Projects and Capstones You Will Complete",
        intro: "Pick real-world projects in your elective's domain, then finish two capstones that test the full ML workflow, from data to deployed model.",
        // S&P Global text work -> Amazon review NLP brief; Samsung Noida -> Samsung health monitor brief; Genpact -> IBM HR analytics
        pick: [2, 0, 1],
        demand: {
            h3: "Machine Learning Projects Delhi NCR Employers Hire For",
            lead: ["NCR's ML demand is spread over Gurugram, Noida and Delhi. So each row names an employer from a report we read, and then the program project or module that builds the matching skill."],
            caption: "Local industries, named Delhi NCR employers (sourced) and the matching program work",
            head: ["Local industry", "Who hires in Delhi NCR", "What you build in the program"],
            rows: [
                ["Financial data and ratings", ["S&P Global: a Gurugram hub for 3,500+ staff covering AI development, data and technology (", src("Sightsinplus, Apr 2026", SPGLOBAL), ")"], "Amazon Customer Review Analysis project (text classification and sentiment); NLP pipelines in TensorFlow"],
                ["Devices and software, Noida", ["Samsung, Adobe, Oracle and HCL lead Noida's tech ecosystem (", src("Analytics India Magazine, Jul 2026", AIM_NOIDA), ")"], "Samsung Health Monitor project on device activity data; deep learning in TensorFlow"],
                ["Analytics and business services", ["Genpact: an AI Innovation Centre in Gurugram (", src("Analytics India Magazine, Apr 2024", GENPACT), ")"], "IBM HR Analytics project; classification models and honest evaluation"],
                ["Auto parts and supply chain", ["Linde-Wiemann: a Gurugram GCC for ERP, business intelligence, and sales and supply chain (", src("Autocar Professional, Jul 2026", LINDE), ")"], "ARIMA forecasting and Power BI in the data tools module; BMW Used Car Price Optimization project"],
                ["Banking and financial services", ["31 BFSI GCC units in Gurugram, where GE Capital set up an early captive in 1997 (", src("Zinnov, Jun 2026", ZINNOV_BFSI), ")"], "Risk scoring and fraud classification with logistic regression and XGBoost"],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Sightsinplus, 17 Apr 2026", SPGLOBAL),
                "; ",
                src("Analytics India Magazine, 8 Jul 2026", AIM_NOIDA),
                "; ",
                src("Analytics India Magazine, 23 Apr 2024", GENPACT),
                "; ",
                src("Autocar Professional, 8 Jul 2026", LINDE),
                "; ",
                src("Zinnov, 16 Jun 2026", ZINNOV_BFSI),
                ". Naming an employer does not mean it hires through Learnbay; the projects and modules are the program's own.",
            ],
        },
    },
    centre: {
        h2: "Learnbay Noida: Project Lab for Delhi NCR",
        body: [
            ["Our NCR centre is on the ground floor of Building D13, Sector 3, Noida. Hybrid learners use it for ", k("face-to-face project sessions"), " and counselling visits."],
            ["Can't travel? A cloud lab also lets you run project work from anywhere, and every class and mock interview is live online for Gurugram, Faridabad and Ghaziabad learners too."],
        ],
    },
    guidesIntro: "Weighing ML programs or planning a career switch in NCR? These Learnbay guides compare courses and explain the skills employers want.",
    faq: [
        {
            q: "What does a machine learning course in Delhi NCR cost?",
            a: "Learnbay's ML program is ₹1,59,000 + 18% GST. Pay with no-cost EMI on a credit card, or apply for a zero-interest loan with Aadhaar, PAN and 3 months of salary slips. Scholarships also reach 25%.",
        },
        {
            q: "Is there an ML training centre in Noida?",
            a: "Yes. Learnbay's centre is at Office No. 3, Ground Floor, Building D13, Sector 3, Noida 201301, walkable from the Sector 15 and Sector 16 metro stops on the Blue Line. Book a slot first.",
        },
        {
            q: "Can Gurugram professionals attend the Delhi ML course?",
            a: "Yes. All classes are live online, so Gurugram learners never need to travel. Hybrid project sessions at Noida are also optional.",
        },
        {
            q: "Which companies hire ML engineers in Gurugram and Noida?",
            a: "On 9 December 2026, Indeed's Gurugram ML listings included NatWest, Genpact, EXL and Cars24, and Noida had about 700 openings of its own. These are market listings, though, not Learnbay hiring partners.",
        },
        {
            q: "How much do ML engineers earn in Delhi NCR?",
            a: "Mid-level AI and ML engineers in Delhi NCR earn ₹12-25 LPA, according to Taggd's April 2026 city table. New entrants get less, so treat these as market numbers rather than Learnbay results.",
        },
        {
            q: "Do I need a tech background to learn ML in Delhi NCR?",
            a: "No, but you need a year of work experience in any field. The course opens with a Python bootcamp, and mentors also give extra help to non-programmers.",
        },
        {
            q: "What are the ML class timings for Delhi NCR learners?",
            a: "The weekday batch meets live online, Monday to Thursday, 8:00 to 10:30 PM IST, after the Golf Course Road or Noida Expressway crawl. The weekend batch runs Saturday and Sunday, 8:00 AM to noon IST, so it suits people whose shifts follow US or UK hours.",
        },
        {
            q: "Which ML projects suit NCR's banks and services firms?",
            a: "Try loan default prediction with logistic regression and XGBoost, or a KYC document classifier built with NLP. Call-centre ticket routing also fits the BPM and services firms across Noida and Gurugram. These are suggestions for course projects or your own project, however, not past learner work.",
        },
    ],
    faqLabel: "Machine Learning Course in Delhi NCR",
    faqSub: "Delhi NCR answers: fees and loans, the Noida centre, Gurugram learners, ML jobs and salaries",
    courseDescription: "Live machine learning course for Delhi NCR professionals: 9 months of statistics, ML algorithms, deep learning, NLP, big data and AWS SageMaker or Azure ML deployment, with domain electives, Noida Sector 3 project sessions, IBM, Microsoft and capstone certificates, and 8-10 interview calls.",
    closing: {
        title: "See how close you are to an ML role: 10-minute test.",
        body: "First, measure your skills against ML jobs open across Delhi NCR. Want to talk first? Call or WhatsApp us, or book a visit to Noida Sector 3.",
        related: ["Want AI work inside client systems? See the ", link("Forward Deployed Engineer course in Delhi NCR", "/artificial-intelligence/forward-deployed-engineer-course-in-delhi"), "."],
    },
    areasLede: "Delhi, Noida, Gurugram, Ghaziabad and Faridabad learners attend live ML classes online; hybrid learners use the Noida Sector 3 lab for projects.",
    sources: [
        `${AIM_NOIDA} | Noida ~200-250 GCCs; Adobe, Oracle, Samsung, HCL, Genpact named; UP target 500 GCCs by 2031 (Analytics India Magazine, 8 Jul 2026) | read 9 Dec 2026`,
        `${AIM_HARYANA} | Haryana GCC Policy 2026: 100+ new GCCs, 30,000+ jobs in five years (Analytics India Magazine, 26 Jun 2026) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Gurgaon,-Haryana | about 700 machine learning vacancies in Gurugram; NatWest, Genpact, EXL, Cars24 in listings (live count) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Noida,-Uttar-Pradesh | about 700 machine learning vacancies in Noida (live count) | read 9 Dec 2026`,
        `${JLL} | Delhi NCR corporate services hub: IT, BFSI, e-commerce and retail, healthcare, consulting, education (JLL, 17 Feb 2026) | read 9 Dec 2026`,
        `${ZINNOV_BFSI} | 333 BFSI GCC units in India, Gurugram 31; AI uses in BFSI GCCs: documents, risk, fraud, claims, KYC (Zinnov, 16 Jun 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: 64% of new GCC roles need AI/data science/automation; Delhi NCR ~8% of GCC hiring (Business Today, 1 Jul 2026) | read 9 Dec 2026`,
        `${TAGGD} | Delhi / NCR mid-level AI engineers ₹12-25 LPA (city table); national bands (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
        `${SPGLOBAL} | S&P Global Gurugram hub for 3,500+ professionals: AI development, cybersecurity, customer success (Sightsinplus, 17 Apr 2026) | read 10 Dec 2026`,
        `${LINDE} | Linde-Wiemann GCC in Gurugram via Primus Partners: ERP, BI, finance, sales and supply chain (Autocar Professional, 8 Jul 2026) | read 10 Dec 2026`,
        `${GENPACT} | Genpact AI Innovation Centre in Gurugram (Analytics India Magazine, 23 Apr 2024) | read 10 Dec 2026`,
        `${AIM_NOIDA} | re-read for the projects-in-demand table: Samsung, Adobe, Oracle, HCL lead Noida's tech ecosystem | read 10 Dec 2026`,
        `${ZINNOV_BFSI} | re-read for the projects-in-demand table: Gurugram 31 BFSI units; GE Capital Gurugram captive in 1997 | read 10 Dec 2026`,
    ],
};
export const applyDelhiMl = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
