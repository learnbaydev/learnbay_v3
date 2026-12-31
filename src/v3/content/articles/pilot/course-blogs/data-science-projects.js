import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * /blogs/data-science-projects (new, 9 Dec 2026). Owns "data science projects" (74,000 a month, KD 51; Keyword
 * Owners sheet of seo-plan/Learnbay-Course-City-Blog-Map-2026-12-09.xlsx). Sibling project guides: /blogs/ai-projects
 * (GenAI, RAG, agents, vision, NLP) and /blogs/machine-learning-projects (classic ML to MLOps); the existing
 * /blogs/agentic-ai-projects-that-get-you-hired keeps "agentic ai projects". No project here is presented as built
 * by Learnbay learners: the /student-projects page (read on localhost:3110, 9 Dec 2026) lists only two test entries,
 * so no named learner project is quoted.
 *
 * Every dataset link was opened on 9 Dec 2026 (HTTP 200 and the dataset title checked). Row and feature counts
 * are the UCI Machine Learning Repository's own figures, read the same day. Competition metrics are those named
 * on each Kaggle competition. Program facts: src/content/locations/course-city/course-ds.ts and the brief.
 */
const SLUG = "data-science-projects";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const COVER = `${ASSET}/images/blog/data-science-projects-cover-1200.webp`;
const COVER_ALT = "Data science projects for 2027: 35 ideas with real datasets across BFSI, healthcare, retail, supply chain, HR and manufacturing";
// GitHub Octoverse 2025 (published 28 Oct 2025, updated 28 Feb 2026), read 9 Dec 2026
const OCTOVERSE = "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/";
const K = (path) => `https://www.kaggle.com/${path}`;
const UCI = (path) => `https://archive.ics.uci.edu/dataset/${path}`;
const PROJECTS = [
    /* ---------- beginner ---------- */
    {
        title: "Superstore Profit Leak Dashboard",
        level: "Beginner",
        domain: "Retail",
        brief: "Find where a retailer sells a lot and still loses money. Slice orders by region, category and discount band. Then show which discounts turn profitable lines into losses.",
        data: { href: K("datasets/vivek468/superstore-dataset-final"), name: "Superstore Dataset", host: "Kaggle", facts: "order-level sales, discount and profit for a US retailer" },
        skills: "Pandas or SQL group-bys, profit margin maths, Power BI or Tableau, one clear chart per question.",
        show: "A published dashboard and a one-page memo naming the three sub-categories to re-price, with the profit you expect back.",
    },
    {
        title: "Credit Card Default Scorecard",
        level: "Beginner",
        domain: "BFSI",
        brief: "Build the kind of scorecard a lender's risk team still uses. First, bin each variable and check its information value. Then fit a logistic regression and turn it into points.",
        data: { href: UCI("350/default+of+credit+card+clients"), name: "Default of Credit Card Clients", host: "UCI", facts: "30,000 card holders in Taiwan, 23 features" },
        skills: "Weight of evidence and information value, logistic regression, KS statistic, Gini, scikit-learn.",
        show: "The points table, plus a cut-off chart of approval rate against bad rate. So a credit manager can pick a policy.",
    },
    {
        title: "Employee Attrition Drivers",
        level: "Beginner",
        domain: "HR",
        brief: "Explain why people leave, not just who might. First, compare leavers and stayers and test the gaps. Then model attrition with features an HR team can really act on.",
        data: { href: K("datasets/pavansubhasht/ibm-hr-analytics-attrition-dataset"), name: "IBM HR Analytics Employee Attrition & Performance", host: "Kaggle", facts: "a synthetic dataset created by IBM data scientists" },
        skills: "Chi-square and t-tests, logistic regression, SHAP values, Seaborn.",
        show: "A driver chart and a short note on what you left out on purpose, such as age or gender. That is because they are not fair levers to pull.",
    },
    {
        title: "Heart Disease Risk Baseline",
        level: "Beginner",
        domain: "Healthcare",
        brief: "A small clinical dataset teaches a big lesson: with 303 patients, every metric wobbles. Fit a simple model. Then show how much the score moves across folds.",
        data: { href: UCI("45/heart+disease"), name: "Heart Disease (Cleveland)", host: "UCI", facts: "303 patients, 13 features used in published work" },
        skills: "Stratified cross-validation, logistic regression, confidence intervals, recall versus precision.",
        show: "Recall with an interval around it. Then add one sentence on why a missed patient costs more than a false alarm.",
    },
    {
        title: "RFM Customer Segmentation",
        level: "Beginner",
        domain: "Retail",
        brief: "Score every customer on recency, frequency and monetary value. Then group them. Most e-commerce analytics teams ask a new hire to build this segmentation first.",
        data: { href: UCI("502/online+retail+ii"), name: "Online Retail II", host: "UCI", facts: "1,067,371 transactions from a UK online gift retailer, Dec 2009 to Dec 2011" },
        skills: "SQL window functions or Pandas, RFM scoring, K-means, cohort retention tables.",
        show: "Segment cards with size, revenue share and one campaign idea each. So not just a scatter plot of clusters.",
    },
    {
        title: "Bank Telemarketing Targeting",
        level: "Beginner",
        domain: "BFSI",
        brief: "Predict which customers will open a term deposit after a phone call. The trap is call duration. You only know it after the call, so the dataset's own notes say to drop it.",
        data: { href: UCI("222/bank+marketing"), name: "Bank Marketing", host: "UCI", facts: "45,211 records from a Portuguese bank's phone campaigns" },
        skills: "Classification, target leakage checks, lift and gain charts, class weights.",
        show: "A gain chart. It shows the share of deposits you reach by calling the top 20% of your ranked list, and the calls saved.",
    },
    {
        title: "Telecom Churn and Contract Analysis",
        level: "Beginner",
        domain: "Telecom",
        brief: "Subscription churn is the classic first business model. Split customers by contract type and tenure. Then find where churn is highest. Then price a retention offer against the revenue saved.",
        data: { href: K("datasets/blastchar/telco-customer-churn"), name: "Telco Customer Churn", host: "Kaggle", facts: "an IBM sample dataset of telecom customers" },
        skills: "Cohort analysis by tenure, logistic regression, simple ROI maths.",
        show: "A churn-by-contract chart and the break-even discount for month-to-month customers.",
    },
    {
        title: "On-Time Delivery Root Cause",
        level: "Beginner",
        domain: "Supply chain",
        brief: "An e-commerce firm wants to know why parcels arrive late. Compare warehouse blocks, shipment modes, discounts and weights. Then check which gaps survive a statistical test.",
        data: { href: K("datasets/prachi13/customer-analytics"), name: "E-Commerce Shipping Data", host: "Kaggle", facts: "shipments with warehouse block, mode, weight and an on-time flag" },
        skills: "Hypothesis testing, decision trees for readable rules, Matplotlib.",
        show: "Three rules an operations lead could apply tomorrow, each with the late-delivery rate it targets.",
    },
    {
        title: "Machine Failure Early Warning",
        level: "Beginner",
        domain: "Manufacturing",
        brief: "Flag failures before they stop a line. The dataset is synthetic but modelled on real predictive maintenance. It has tool wear, torque and temperature readings and five failure modes.",
        data: { href: UCI("601/ai4i+2020+predictive+maintenance+dataset"), name: "AI4I 2020 Predictive Maintenance", host: "UCI", facts: "10,000 data points, 6 features" },
        skills: "Imbalanced classification, confusion matrix, cost-weighted thresholds.",
        show: "The confusion matrix rewritten in rupees: downtime avoided against extra inspections triggered.",
    },
    {
        title: "Indian City Air Quality Trends",
        level: "Beginner",
        domain: "Public data",
        brief: "Compare pollution across Indian cities over five years. First, resample hourly readings to daily. Then spot the winter peaks and show which cities improved after 2020.",
        data: { href: K("datasets/rohanrao/air-quality-data-in-india"), name: "Air Quality Data in India (2015-2020)", host: "Kaggle", facts: `city and station AQI readings; refresh it with the ${ext("https://www.data.gov.in/resource/real-time-air-quality-index-various-locations", "real-time AQI feed on data.gov.in")}` },
        skills: "Time series resampling, seasonal decomposition, Plotly, missing-data handling.",
        show: "A city ranking chart and a seasonal plot, with a note on stations that went silent.",
    },
    {
        title: "Data Scientist Job-Change Prediction",
        level: "Beginner",
        domain: "HR",
        brief: "A training company wants to know which course enrolees are looking for a new job. So encode the messy categorical fields first. Then predict intent to move.",
        data: { href: K("datasets/arashnic/hr-analytics-job-change-of-data-scientists"), name: "HR Analytics: Job Change of Data Scientists", host: "Kaggle", facts: "enrolee profiles with experience, education and city development index" },
        skills: "One-hot and target encoding, class imbalance, gradient boosting.",
        show: "Which profiles are most likely to move. Also, how a recruiter would use that list without over-reading it.",
    },
    {
        title: "District Crop Yield Explorer",
        level: "Beginner",
        domain: "Agriculture",
        brief: "Use government data on Indian farm output. Compute yield per hectare by district and season. Then map how one crop has shifted across states since 1997.",
        data: { href: "https://www.data.gov.in/resource/district-wise-season-wise-crop-production-statistics-1997", name: "District-wise, season-wise crop production statistics from 1997", host: "data.gov.in", facts: "Open Government Data Platform India" },
        skills: "Data cleaning across inconsistent names, group-bys, choropleth maps with GeoPandas.",
        show: "A yield map and a list of the cleaning fixes you made. Reviewers judge public-data work on that.",
    },
    /* ---------- intermediate ---------- */
    {
        title: "Card Fraud Detection on Imbalanced Data",
        level: "Intermediate",
        domain: "BFSI",
        brief: "Only 492 of 284,807 transactions are fraud. Accuracy is useless here. So the project is about precision-recall trade-offs and the size of the review queue you create.",
        data: { href: K("datasets/mlg-ulb/creditcardfraud"), name: "Credit Card Fraud Detection", host: "Kaggle", facts: "European card transactions from September 2013, PCA-transformed features; the dataset page says frauds account for 0.172% of all transactions" },
        skills: "PR-AUC, class weights versus resampling, threshold tuning, XGBoost.",
        show: "A precision-recall curve with your chosen threshold marked. Then add the alerts per day it would send to analysts.",
    },
    {
        title: "Loan Default Model Without Leakage",
        level: "Intermediate",
        domain: "BFSI",
        brief: "Lending Club's file holds columns written after the loan was issued, such as payments received. So remove them and split by issue date. Then build a model a lender could really use.",
        data: { href: K("datasets/wordsforthewise/lending-club"), name: "All Lending Club loan data", host: "Kaggle", facts: "accepted and rejected loan applications with outcomes" },
        skills: "Leakage audit, time-based validation, LightGBM, probability calibration, expected loss.",
        show: "The list of columns you dropped and why, a calibration plot, and expected loss by grade.",
    },
    {
        title: "30-Day Hospital Readmission Risk",
        level: "Intermediate",
        domain: "Healthcare",
        brief: "Hospitals are measured on readmissions. First, group raw diagnosis codes. Then handle repeat patients so they do not leak across splits. Finally, check the model works equally well for each patient group.",
        data: { href: UCI("296/diabetes+130-us+hospitals+for+years+1999-2008"), name: "Diabetes 130-US Hospitals for Years 1999-2008", host: "UCI", facts: "101,766 encounters, 47 features" },
        skills: "ICD-9 code grouping, group-aware splits, recall at fixed precision, subgroup metrics.",
        show: "A subgroup table (age bands, admission type) with recall for each, and the gaps you found.",
    },
    {
        title: "Market Basket and Reorder Prediction",
        level: "Intermediate",
        domain: "Retail",
        brief: "Mine which grocery items sell together. Then predict which products a shopper will reorder next. So it joins rule mining with a supervised model on user-product features.",
        data: { href: K("datasets/psparks/instacart-market-basket-analysis"), name: "Instacart Market Basket Analysis", host: "Kaggle", facts: "anonymised orders with product, aisle and department tables" },
        skills: "Apriori or FP-Growth, user-product feature engineering, F1 on reorders.",
        show: "Top rules ranked by lift and a mock 'you may also need' panel driven by your model.",
    },
    {
        title: "Late Deliveries and One-Star Reviews",
        level: "Intermediate",
        domain: "Retail",
        brief: "First, join orders, sellers, payments, geography and reviews across nine tables. Then prove, or disprove, that late delivery is what drags review scores down.",
        data: { href: K("datasets/olistbr/brazilian-ecommerce"), name: "Brazilian E-Commerce Public Dataset by Olist", host: "Kaggle", facts: "real anonymised marketplace orders across linked tables" },
        skills: "Multi-table SQL joins, geospatial distance, regression with controls.",
        show: "An entity diagram of the tables and one chart linking days late to average review score.",
    },
    {
        title: "Supply Chain Late Delivery Risk Score",
        level: "Intermediate",
        domain: "Supply chain",
        brief: "Score each order's risk of shipping late at the moment the customer places it. Use only what you know then: mode, scheduled days, market and product.",
        data: { href: K("datasets/shashwatwork/dataco-smart-supply-chain-for-big-data-analysis"), name: "DataCo Smart Supply Chain for Big Data Analysis", host: "Kaggle", facts: "orders with shipping mode, scheduled and real days, and a late-risk flag" },
        skills: "Feature availability checks, gradient boosting, a Streamlit risk app.",
        show: "A risk-by-route table and a small app where a planner types an order and sees its risk.",
    },
    {
        title: "Store-Item Demand Forecast",
        level: "Intermediate",
        domain: "Supply chain",
        brief: "Forecast three months of daily sales for 50 items across 10 stores. First, beat a seasonal naive baseline. Then try gradient boosting on lag features.",
        data: { href: K("competitions/demand-forecasting-kernels-only"), name: "Store Item Demand Forecasting Challenge", host: "Kaggle", facts: "five years of daily store-item sales, scored on SMAPE" },
        skills: "Lag and rolling features, LightGBM, statsmodels baselines, walk-forward backtests.",
        show: "A backtest table against the naive baseline. In short, a forecast that cannot beat last year's same week is not finished.",
    },
    {
        title: "Semiconductor Fault Detection",
        level: "Intermediate",
        domain: "Manufacturing",
        brief: "A wafer line logs 591 sensor signals per run, but most are noise. Pick the few that predict a failed yield test. Also, keep false alarms low enough that engineers trust it.",
        data: { href: UCI("179/secom"), name: "SECOM", host: "UCI", facts: "1,567 production runs, 591 features" },
        skills: "Missing-value strategy, feature selection, PCA, imbalanced classification.",
        show: "A ranked list of sensors that matter and the false-alarm rate at your chosen recall.",
    },
    {
        title: "Steel Plate Defect Classifier",
        level: "Intermediate",
        domain: "Manufacturing",
        brief: "Classify seven kinds of surface fault on steel plates from geometric and luminosity measurements. Then study which fault types the model keeps mixing up.",
        data: { href: UCI("198/steel+plates+faults"), name: "Steel Plates Faults", host: "UCI", facts: "1,941 plates, 27 features, 7 fault types" },
        skills: "Multi-class metrics, gradient boosting, confusion analysis, feature scaling.",
        show: "A normalised confusion matrix and a paragraph on the two faults it confuses most.",
    },
    {
        title: "Employee Review Themes",
        level: "Intermediate",
        domain: "HR",
        brief: "Read what employees say about pay, managers and growth. Turn pros and cons text into themes. Then compare themes between high-rated and low-rated employers.",
        data: { href: K("datasets/davidgauthier/glassdoor-job-reviews"), name: "Glassdoor Job Reviews", host: "Kaggle", facts: "review text with ratings by firm and job title" },
        skills: "TF-IDF, topic modelling or BERTopic, sentiment scoring, sampling bias.",
        show: "A theme map by rating band. Also, a note that people who post reviews are not a random sample.",
    },
    {
        title: "Financial News Sentiment",
        level: "Intermediate",
        domain: "BFSI",
        brief: "Label finance sentences as positive, negative or neutral. Start with TF-IDF and logistic regression. Then fine-tune a small transformer and report if the gain is worth the cost.",
        data: { href: "https://huggingface.co/datasets/takala/financial_phrasebank", name: "financial_phrasebank", host: "Hugging Face", facts: "sentences from financial news labelled by annotators" },
        skills: "Text baselines, Hugging Face Transformers, error analysis.",
        show: "Baseline against transformer in one table, plus ten sentences both models got wrong.",
    },
    {
        title: "Diabetes Screening From Survey Data",
        level: "Intermediate",
        domain: "Healthcare",
        brief: "A public health team wants a quick screen from lifestyle questions. Build it on a quarter of a million survey responses. Then choose a threshold for screening, not for leaderboard accuracy.",
        data: { href: UCI("891/cdc+diabetes+health+indicators"), name: "CDC Diabetes Health Indicators", host: "UCI", facts: "253,680 survey responses, 21 features" },
        skills: "Calibration, threshold choice for screening, logistic regression versus boosting.",
        show: "A screening policy table: people flagged per 1,000 and cases caught at each threshold.",
    },
    /* ---------- advanced ---------- */
    {
        title: "Statement-Level Default Prediction",
        level: "Advanced",
        domain: "BFSI",
        brief: "Predict card default from monthly customer statements. The data is large and sequential. So the work is in memory-efficient aggregation and careful feature ablation.",
        data: { href: K("competitions/amex-default-prediction"), name: "American Express - Default Prediction", host: "Kaggle", facts: "an anonymised industrial-scale statement dataset" },
        skills: "Parquet and Polars, time-window aggregates, GBMs, feature ablation.",
        show: "Your feature pipeline as a diagram and an ablation table showing what each feature group added.",
    },
    {
        title: "Transaction Fraud With Entity Features",
        level: "Advanced",
        domain: "BFSI",
        brief: "Fraud models get stronger when they know who is transacting. So rebuild a likely user identity from card and address fields. Then validate on later time periods only.",
        data: { href: K("competitions/ieee-fraud-detection"), name: "IEEE-CIS Fraud Detection", host: "Kaggle", facts: "e-commerce transactions with identity tables" },
        skills: "Entity resolution, time-based and adversarial validation, frequency encoding.",
        show: "A write-up of your validation scheme. In practice, reviewers trust a project more when it explains why the score is honest.",
    },
    {
        title: "Credit Risk for Thin-File Borrowers",
        level: "Advanced",
        domain: "BFSI",
        brief: "Lend to people with little credit history. Use bureau, previous application and instalment tables. Then generate the reasons a lender would have to give a declined applicant.",
        data: { href: K("competitions/home-credit-default-risk"), name: "Home Credit Default Risk", host: "Kaggle", facts: "seven related tables per applicant" },
        skills: "Relational feature engineering, LightGBM, SHAP reason codes, model governance notes.",
        show: "Sample decline reasons for three applicants and a model card covering limits and monitoring.",
    },
    {
        title: "ICU Outcome Model on MIMIC-IV",
        level: "Advanced",
        domain: "Healthcare",
        brief: "Work with a real de-identified hospital database. First, define a cohort and fix a prediction time. Then predict an outcome using only data recorded before that time.",
        data: { href: "https://physionet.org/content/mimiciv/", name: "MIMIC-IV", host: "PhysioNet", facts: "credentialed access: a PhysioNet account, CITI training and a data use agreement" },
        skills: "Clinical SQL, cohort design, time-window features, leakage control, ethics.",
        show: "A cohort flow diagram, a model card and how you kept future data out. Above all, never publish rows from the database.",
    },
    {
        title: "Two-Stage Fashion Recommender",
        level: "Advanced",
        domain: "Retail",
        brief: "Recommend the next 12 items each shopper will buy. First, generate candidates cheaply. Then rank them with a model, the way production recommenders work.",
        data: { href: K("competitions/h-and-m-personalized-fashion-recommendations"), name: "H&M Personalized Fashion Recommendations", host: "Kaggle", facts: "transactions, customers and article metadata, scored on MAP@12" },
        skills: "Candidate generation, learning to rank, implicit feedback, offline evaluation.",
        show: "An architecture diagram of both stages and MAP@12 for each candidate source.",
    },
    {
        title: "Hierarchical Retail Forecasting",
        level: "Advanced",
        domain: "Retail",
        brief: "Forecast Walmart unit sales at every level, from item and store up to state and total. Then make the levels add up and report accuracy at each one.",
        data: { href: K("competitions/m5-forecasting-accuracy"), name: "M5 Forecasting - Accuracy", host: "Kaggle", facts: "Walmart item-level daily sales with prices and calendar events, scored on WRMSSE" },
        skills: "Global LightGBM models, hierarchical reconciliation, price and event features.",
        show: "Accuracy by hierarchy level and a chart of one store's forecast against actuals.",
    },
    {
        title: "Marketing Uplift Model",
        level: "Advanced",
        domain: "Retail",
        brief: "Most response models target people who would buy anyway. Uplift modelling, however, targets people who buy because of the campaign. It uses a randomised treatment and control split.",
        data: { href: "https://huggingface.co/datasets/criteo/criteo-uplift", name: "criteo-uplift", host: "Hugging Face", facts: "a large randomised advertising experiment from Criteo" },
        skills: "Causal ML, two-model and meta-learners, Qini and uplift curves.",
        show: "A Qini curve and the targeting rule it implies, written for a marketing head.",
    },
    {
        title: "Jet Engine Remaining Useful Life",
        level: "Advanced",
        domain: "Manufacturing",
        brief: "Predict how many cycles an engine has left, from simulated sensor runs to failure. Late predictions cost more than early ones, so score asymmetrically.",
        data: { href: K("datasets/behrad3d/nasa-cmaps"), name: "NASA Turbofan Jet Engine Data Set", host: "Kaggle", facts: "the C-MAPSS simulated run-to-failure data" },
        skills: "Sequence windows, LSTM or GBM regression, asymmetric loss, maintenance policy.",
        show: "Predicted against actual life for test engines and the maintenance rule you would set.",
    },
    {
        title: "Production Line Failure Prediction",
        level: "Advanced",
        domain: "Manufacturing",
        brief: "Predict internal failures on a Bosch line from thousands of sparse measurements. Few parts fail and most cells are empty. Still, the path a part takes through stations carries signal.",
        data: { href: K("competitions/bosch-production-line-performance"), name: "Bosch Production Line Performance", host: "Kaggle", facts: "very wide, sparse station data, scored on MCC" },
        skills: "Sparse matrices, chunked processing, station-path features, MCC thresholding.",
        show: "Memory and runtime numbers for your pipeline, plus the stations most linked to failure.",
    },
    {
        title: "Skills Demand Intelligence From Job Posts",
        level: "Advanced",
        domain: "HR",
        brief: "Extract skills and pay from job postings and normalise them. Then show which skills carry a salary premium. Use an LLM for extraction, but measure it against a labelled sample.",
        data: { href: K("datasets/arshkon/linkedin-job-postings"), name: "LinkedIn Job Postings (2023-2024)", host: "Kaggle", facts: "postings with titles, descriptions and salary fields" },
        skills: "Information extraction, LLM prompting with evaluation, salary normalisation, regression.",
        show: "Extraction precision and recall on 200 hand-labelled posts, and a skills-pay dashboard.",
    },
    {
        title: "Replenishment Policy Simulator",
        level: "Advanced",
        domain: "Supply chain",
        brief: "Forecasts only matter when they set stock levels. So produce quantile forecasts for grocery sales. Then set safety stock from them. Finally, simulate the fill rate and inventory each policy produces.",
        data: { href: K("competitions/store-sales-time-series-forecasting"), name: "Store Sales - Time Series Forecasting", host: "Kaggle", facts: "Corporacion Favorita store sales with promotions, oil prices and holidays" },
        skills: "Quantile regression, safety stock maths, Monte Carlo simulation.",
        show: "A trade-off curve of service level against stock held, with your recommended point.",
    },
];
const LEVELS = [
    {
        level: "Beginner",
        h: "Beginner Data Science Projects (1-12)",
        toc: "Beginner projects",
        answer: "Beginner projects use one clean table and a clear question. Each takes one to two weeks. The goal is a sharp analysis and one honest model, not a leaderboard score.",
    },
    {
        level: "Intermediate",
        h: "Intermediate Data Science Projects (13-24)",
        toc: "Intermediate projects",
        answer: "Intermediate projects add a real complication. Think rare events, several joined tables, leakage, text or time. So expect two to four weeks each, with most of the time spent on validation.",
    },
    {
        level: "Advanced",
        h: "Advanced Data Science Projects (25-35)",
        toc: "Advanced projects",
        answer: "Advanced projects run at a scale or rigour close to industry work. Think millions of rows, relational data, causal questions or restricted clinical data. So plan four to eight weeks and a written design.",
    },
];
const num = (pr) => PROJECTS.indexOf(pr) + 1;
const heading = (pr) => `${num(pr)}. ${pr.title}`;
const anchor = (pr) => `#${slug(heading(pr))}`;
function projectBlocks(pr) {
    return [
        h3(heading(pr)),
        p(`<strong>${pr.domain} · ${pr.level}.</strong> ${pr.brief}`),
        {
            type: "ul",
            items: [
                `<strong>Dataset:</strong> ${ext(pr.data.href, pr.data.name)} (${pr.data.host}): ${pr.data.facts}.`,
                `<strong>Skills and tools:</strong> ${pr.skills}`,
                `<strong>Show in your portfolio:</strong> ${pr.show}`,
            ],
        },
    ];
}
/* ---------- body ---------- */
const H_PICK = "How to Pick Data Science Projects That Hiring Teams Remember";
const H_GLANCE = "All 35 Projects at a Glance";
const H_DOMAIN = "Projects by Domain: What Each Industry Checks";
const H_GITHUB = "How to Present Data Science Projects on GitHub";
const H_RESUME = "How to Put Data Science Projects on Your Resume";
const H_HIRING = "How Hiring Managers Read a Data Science Portfolio";
const intro = [
    quick(`The best data science projects pair a real public dataset with a business question. They also end in something a reviewer can open: a notebook, a dashboard or an app.</p><p>This guide lists 35, from beginner to advanced. They cover BFSI, healthcare, retail, supply chain, HR and manufacturing, and each has a dataset link checked on 9 Dec 2026.`),
    {
        type: "table",
        head: ["Level", "Projects", "Typical time", "What it proves", "Example"],
        rows: [
            ["Beginner", "1-12", "1-2 weeks each", "Clean analysis, one honest model, clear charts", a(anchor(PROJECTS[4]), "RFM customer segmentation")],
            ["Intermediate", "13-24", "2-4 weeks each", "Validation, leakage control, rare events, joins", a(anchor(PROJECTS[12]), "Card fraud detection")],
            ["Advanced", "25-35", "4-8 weeks each", "Scale, causal thinking, production-style design", a(anchor(PROJECTS[29]), "Hierarchical retail forecasting")],
        ],
        caption: "Quick facts: the 35 projects in this guide by level. Times assume 8-10 hours a week alongside a job.",
    },
    p("Search for project ideas and you get the same five: Titanic, Iris, house prices, movie ratings, digit recognition. Hiring teams have seen each of them hundreds of times. So they prove little beyond finishing a tutorial."),
    p("So this list takes a different route. Every project names its dataset, its skills and also the one artefact a reviewer should see. Where an industry judges models its own way, such as lending scorecards, the project follows it."),
    {
        type: "chips",
        label: "Jump to",
        items: [
            { label: "Beginner", href: `#${slug(LEVELS[0].h)}` },
            { label: "Intermediate", href: `#${slug(LEVELS[1].h)}` },
            { label: "Advanced", href: `#${slug(LEVELS[2].h)}` },
            { label: "By domain", href: `#${slug(H_DOMAIN)}` },
            { label: "GitHub", href: `#${slug(H_GITHUB)}` },
            { label: "Resume", href: `#${slug(H_RESUME)}` },
        ],
    },
];
const pick = [
    h2(H_PICK, "How to pick"),
    p("Pick projects that look like a job you want. A reviewer remembers a project when the question is specific and the data is messy enough to need judgement. The result should also end in a decision."),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "A business question first.", html: "“Which customers should we call?” beats “classify bank data”. Write the question in the first line of the README.", cross: false },
            { title: "A dataset with friction.", html: "Missing values, rare classes, several tables or dates. In contrast, clean and tiny datasets hide the skills employers test.", cross: false },
            { title: "A baseline you have to beat.", html: "A rule of thumb, last year's value or a logistic regression. Otherwise your model has no score worth quoting.", cross: false },
            { title: "A metric that matches the cost.", html: "Recall for missed patients, precision for fraud queues, forecast error for stock. Then say why you chose it.", cross: false },
            { title: "An ending someone can act on.", html: "A cut-off, a target list, a stock level, a dashboard. In short, the last paragraph should tell a manager what to do.", cross: false },
        ],
    },
    p("Three to five finished projects beat fifteen half-done ones. So aim for one per level and at least two in the domain you want to work in. Also add one that shows SQL across several tables."),
    note("Before you start", `Kaggle downloads need a Kaggle account, and MIMIC-IV needs PhysioNet credentialing. The data.gov.in API needs a key from sign-up. Also check each dataset's licence before you publish anything derived from it.`),
];
const glance = [
    h2(H_GLANCE, "All 35 projects"),
    p("Every project in one table. Click a name to jump to its brief, or follow the dataset link straight to the source."),
    {
        type: "table",
        head: ["#", "Project", "Level", "Domain", "Dataset (source)"],
        rows: PROJECTS.map((pr) => [String(num(pr)), a(anchor(pr), pr.title), pr.level, pr.domain, `${ext(pr.data.href, pr.data.name)} (${pr.data.host})`]),
        caption: "Datasets opened and checked on 9 Dec 2026. Hosts: Kaggle, the UCI Machine Learning Repository, Hugging Face, PhysioNet and India's Open Government Data Platform.",
    },
];
const levelBlocks = (i) => [h2(LEVELS[i].h, LEVELS[i].toc), quick(LEVELS[i].answer), ...PROJECTS.filter((pr) => pr.level === LEVELS[i].level).flatMap(projectBlocks)];
const afterBeginner = {
    type: "demoCta",
    title: "Finished a beginner project and unsure it is good enough?",
    text: "Book a live demo of Learnbay's Data Science and GenAI Program. Then see how project mentors review notebooks, from the question to the final chart.",
    points: ["Live, mentor-led classes", "Dedicated project mentor", "Domain electives"],
    cta: "Book a Live Demo",
    formLocation: "blog_ds_projects_demo",
};
const afterIntermediate = {
    type: "skillGapCta",
    title: "Which of these projects could you build today?",
    text: "A 10-minute online test shows where your Python, SQL, statistics and ML skills stand against a data scientist role.",
    cta: "Check Your Skill Gap",
    formLocation: "blog_ds_projects_skillgap",
};
const domains = [
    h2(H_DOMAIN, "By domain"),
    p("Each industry judges models on its own terms. So learn the metric and the words of your target domain. Then a project reads like work experience rather than coursework."),
    {
        type: "table",
        head: ["Domain", "Projects here", "What reviewers check", "Words to use in the README"],
        rows: [
            ["BFSI", "2, 6, 13, 14, 23, 25, 26, 27", "Rank ordering, stability over time, reasons for declines", "KS, Gini, PSI, bad rate, expected loss"],
            ["Healthcare", "4, 15, 24, 28", "Recall on the sick, calibration, gaps across patient groups", "Sensitivity, specificity, cohort, prediction time"],
            ["Retail", "1, 5, 16, 17, 29, 30, 31", "Revenue impact and whether the targeting is causal", "Basket, lift, uplift, MAP@k, WAPE"],
            ["Supply chain", "8, 18, 19, 35", "Forecast error at the level stock is set, service levels", "Fill rate, OTIF, safety stock, bias"],
            ["HR", "3, 11, 22, 34", "Fairness, privacy and whether HR can act on the drivers", "Attrition rate, drivers, adverse impact"],
            ["Manufacturing", "9, 20, 21, 32, 33", "False alarms per shift, time to failure, root cause", "RUL, MTBF, false alarm rate, yield"],
        ],
        caption: "Project numbers refer to the list above. Telecom (7), public data (10) and agriculture (12) projects round out the set.",
    },
    h3("BFSI and Healthcare: Explainability Comes First"),
    p("Banks and hospitals cannot ship a black box. So show why the model scored each case, and that it holds up on later data. In fact, a clean reason-code table often impresses more than an extra point of AUC."),
    h3("Retail and Supply Chain: Tie Every Number to Money or Stock"),
    p("Retail reviewers ask what the model changes on the shelf or in the campaign. Similarly, supply chain reviewers ask what stock level it sets. So end these projects with rupees, units or service levels, not only an error metric."),
    h3("HR and Manufacturing: Trust and False Alarms"),
    p("HR models touch people's careers, so note what you left out and why. Factory teams ignore an alert system that cries wolf. So report false alarms per shift alongside recall."),
    p(`Also, India-specific data is worth a place in your portfolio. The ${ext("https://data.gov.in/catalog/rainfall-india", "Rainfall in India catalogue on data.gov.in")} pairs well with project 12. Also, Indian interviewers often warm to a project about a problem they know first-hand.`),
];
const github = [
    h2(H_GITHUB, "GitHub"),
    p("Put each project in its own repository with a README that a stranger can read in two minutes. In practice, the README is the project for most reviewers. The code is the proof behind it."),
    p(`The audience is crowded. ${ext(OCTOVERSE, "GitHub's Octoverse 2025 report")} (Oct 2025) says India added more than 5.2 million developers in 2025. So a repository has to make its point on the first screen.`),
    p(`Notebooks are common on GitHub too. The same report counts 2.4 million repositories that used notebooks in 2025, up 75% year on year. Yet only about 63% of public repositories include a README (${ext(OCTOVERSE, "GitHub Octoverse, Oct 2025")}). So a clear README already sets your work apart.`),
    h3("A Repository Layout Reviewers Can Follow"),
    {
        type: "ol",
        items: [
            "<code>README.md</code>: the question, the answer, one chart, how to run it.",
            "<code>data/</code>: a download script and a data card, not the raw files if the licence forbids sharing them.",
            "<code>notebooks/</code>: numbered in order, for example 01-eda, 02-features, 03-model.",
            "<code>src/</code>: the reusable code your notebooks import, so logic lives in one place.",
            "<code>reports/</code>: the final charts and a one-page summary as PDF or Markdown.",
            "<code>requirements.txt</code> or <code>environment.yml</code>, with versions pinned and a fixed random seed.",
        ],
    },
    h3("What the First Screen of a README Should Say"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "The business question in one sentence.", cross: false },
            { title: null, html: "The headline result with its metric and baseline.", cross: false },
            { title: null, html: "One chart that carries the finding.", cross: false },
            { title: null, html: "Dataset name, link, size and licence.", cross: false },
            { title: null, html: "What you would do with more time or data.", cross: false },
            { title: null, html: "A link to a live dashboard or app, if there is one.", cross: false },
        ],
    },
    p("Pin your three strongest repositories to your GitHub profile. Also commit in small steps with real messages. A history of “final”, “final2” and “update” tells a reviewer you rushed the work."),
];
const resume = [
    h2(H_RESUME, "Resume"),
    p("On a resume, each project gets one or two lines. Say what you did, with which method and on how much data. Then give the result and a link. Recruiters scan for the result and the tools first."),
    {
        type: "table",
        head: ["Weak line", "Strong line"],
        rows: [
            ["Did a fraud detection project using machine learning.", "Built an XGBoost fraud model on 284,807 card transactions; chose a threshold that catches [your recall]% of fraud at [your alert count] alerts a day (GitHub link)."],
            ["Made a sales dashboard in Power BI.", "Found [n] Superstore sub-categories that lose money once discounts pass [your cut-off]; Power BI dashboard and re-pricing memo (link)."],
            ["Worked on forecasting.", "Forecast 500 store-item series with LightGBM and cut SMAPE by [your gain] against a seasonal naive baseline in walk-forward tests (link)."],
        ],
        caption: "Templates: replace each bracket with the result you measured. Never round up or borrow a number.",
    },
    p("List projects under a “Projects” heading above education if you have under two years of experience. Working professionals, however, can fold a strong project into their current role. This works when it used work-like data or tools."),
    p("Never list a tutorial you followed step by step. A reviewer may ask why you chose a metric or a threshold. If you cannot answer, the project counts against you."),
];
const hiring = [
    h2(H_HIRING, "How hiring managers read"),
    p("Most hiring managers spend a few minutes per portfolio. They read in a fixed order: the README's first lines, the result, the validation, then a sample of the code. So make each stop easy."),
    {
        type: "ol",
        items: [
            "<strong>The question.</strong> Is it a real decision, stated plainly? Vague goals suggest vague thinking.",
            "<strong>The data.</strong> Did you explore it before modelling, and say what was wrong with it?",
            "<strong>The baseline and metric.</strong> Is there something simple to beat, and does the metric match the cost of errors?",
            "<strong>The validation.</strong> Time-based splits for time data, group splits for repeat patients or customers, no leakage.",
            "<strong>The translation.</strong> Does the last section say what a business should do, in its own units?",
            "<strong>The code.</strong> Readable functions, no hard-coded paths, and it runs from the README instructions.",
        ],
    },
    h3("Red Flags That End the Read"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "99% accuracy on imbalanced data.", html: "It usually means the model predicts the majority class.", cross: true },
            { title: "No train-test split story.", html: "Reviewers assume leakage until you rule it out.", cross: true },
            { title: "A wall of unlabelled charts.", html: "Instead, every chart needs a title that states its finding.", cross: true },
            { title: "Notebooks that do not run.", html: "Broken paths and missing files signal untested work.", cross: true },
        ],
    },
    p("Interviews go one level deeper. Expect “what would you do with twice the data?”, “how would you monitor this?” and “what failed?”. So keep a short log of failed attempts while you build. It becomes your best answer."),
];
const learnbay = [
    h2("Building Projects With Mentors: Learnbay's Data Science Program", "Learn with mentors"),
    p(`Self-study works for the first few projects. After that, many learners want review from someone who has shipped models at work. That is the gap Learnbay's ${a(PROGRAM, "Data Science and GenAI Program")} is built around.`),
    p("The table sets the program against building alone. In short, it adds live teaching, reviewed projects, certificates and placement support to the project list above."),
    {
        type: "table",
        head: ["What you get", "Self-study with this guide", "Learnbay: Data Science and GenAI Program"],
        rows: [
            ["Duration and format", "Your own pace", "9 months, live, mentor-led online classes with hybrid project sessions; 25 seats per batch"],
            ["Projects", "The 35 ideas above, reviewed only if you find a reviewer", "8 to 15 live industry projects and 2 to 3 capstone projects, with a dedicated project mentor"],
            ["Startup problems", "Rare", "AI Co-Lab problem statements from 30+ AI startups, with code reviews from founders and mentors"],
            ["Domain electives", "Your own choice of datasets", "BFSI, healthcare, supply chain, manufacturing, HR and project management"],
            ["Certificates", "None, or a platform badge", "Course completion certificate and a capstone project certificate"],
            ["Placement support", "Your own applications", "Mock interviews, resume build-up and interview calls from 350+ hiring partners (Career Services Pro needs a 70% score in course tasks and projects)"],
            ["Fee", "No course fee", "₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months"],
            ["Access", "Open-ended", "3-year Flexi Pass"],
        ],
        highlight: [],
        caption: "Program facts from the program page and Learnbay's Data Science course pages, read 10 Dec 2026. The self-study column describes building alone, not a named provider.",
    },
    p("Learnbay has trained 35,000+ learners since 2015. It holds a 4.7 rating on Google and works with 350+ hiring partners. Learners also report a 129%* average salary hike."),
    p("Who should skip it? Maybe you already get model reviews at work, or need only one or two portfolio pieces. Then self-study is enough. However, the program fits if you want reviewed projects, capstones and placement support in one place."),
    note("*Salary hike", "self-reported by learners and indicative only; it is not a guaranteed outcome."),
    p(`Beyond the syllabus projects, ${a("/ai-co-lab", "AI Co-Lab")} brings live problem statements from 30+ AI startups. Founders and mentors then review the code. Learners publish finished work on ${a("https://student-projects.lbayms.in/", "Learnbay Projects")}, where you can open a project and try it.`),
    p(`Comparing options first? See the ${a(DS_HUB, "data science course in India")} page or the ${a("/datascience/data-science-and-ai-master-certification-program", "Data Science and AI Master Certification Program")}.`),
    {
        type: "demoCta",
        title: "Want your project portfolio reviewed against real job descriptions?",
        text: "In a live demo, a counsellor walks through the program's domain projects and capstones. You also see how they map to the roles you are targeting.",
        points: ["8 to 15 live industry projects", "2 to 3 capstones", "No-cost EMI over 6, 9 or 12 months"],
        cta: "Book a Live Demo",
        formLocation: "blog_ds_projects_program",
    },
];
const mistakes = [
    h2("Five Mistakes That Sink Good Data Science Projects", "Mistakes"),
    p("Most weak portfolios fail on the same few points. So check each project against this list before you publish it."),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Modelling before exploring.", html: "Spend the first third of the time on the data. In practice, most of the insight, and most of the bugs, turn up there.", cross: true },
            { title: "Leaking the future.", html: "Columns filled after the outcome inflate scores. So do random splits on time data and repeat customers across folds.", cross: true },
            { title: "Chasing the leaderboard.", html: "A 0.2% gain from a 40-model ensemble matters less than a model a business could run and explain.", cross: true },
            { title: "Skipping the write-up.", html: "Without a README and a conclusion, a reviewer cannot tell what you found. So they assume nothing.", cross: true },
            { title: "Copying a public notebook.", html: "Reviewers recognise popular Kaggle kernels. Change the question, the data or the decision so the work is yours.", cross: true },
        ],
    },
    p(`Next steps: map these projects onto a learning order with our ${a("/blogs/data-science-roadmap-beginner-to-specialist", "data science roadmap")}. Then rehearse the questions they lead to in our ${a("/blogs/data-science-interview-questions", "data science interview questions guide")}.`),
    p(`Heading for production models or GenAI? The ${a("/blogs/machine-learning-projects", "machine learning project ideas, from regression to MLOps")} and the ${a("/blogs/ai-projects", "GenAI, RAG and computer vision project list")} pick up where this guide stops. Also, ${a("/blogs/agentic-ai-projects-that-get-you-hired", "our agentic AI portfolio guide")} covers agents in depth.`),
    p(`Weighing up the cost and the pay-off? Then read the ${a("/blogs/data-science-course-fees-in-india", "data science course fee breakdown")} and the ${a("/blogs/data-scientist-salary-in-india", "data scientist salary guide for India")}.`),
];
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Project guides",
            items: [
                { label: "AI Projects", href: "/blogs/ai-projects" },
                { label: "Machine Learning Projects", href: "/blogs/machine-learning-projects" },
                { label: "Agentic AI Projects That Get You Hired", href: "/blogs/agentic-ai-projects-that-get-you-hired" },
                { label: "Learnbay Projects", href: "https://student-projects.lbayms.in/", external: true },
            ],
        },
        {
            title: "Data science guides",
            items: [
                { label: "Data Science Roadmap", href: "/blogs/data-science-roadmap-beginner-to-specialist" },
                { label: "Data Science Interview Questions", href: "/blogs/data-science-interview-questions" },
                { label: "Data Science Course Fees", href: "/blogs/data-science-course-fees-in-india" },
                { label: "Data Scientist Salary in India", href: "/blogs/data-scientist-salary-in-india" },
                { label: "Data Science vs Data Analytics", href: "/blogs/data-science-vs-data-analytics" },
                { label: "Most-Demanded Data Science Tools", href: "/blogs/8-most-demanded-data-science-tools" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: PROGRAM },
                { label: "Data Science Course in India", href: DS_HUB },
                { label: "AI Co-Lab", href: "/ai-co-lab" },
            ],
        },
    ],
};
const body = [
    ...intro,
    ...pick,
    ...glance,
    ...levelBlocks(0),
    afterBeginner,
    ...levelBlocks(1),
    afterIntermediate,
    ...levelBlocks(2),
    ...domains,
    ...github,
    ...resume,
    ...hiring,
    ...learnbay,
    ...mistakes,
    panel,
];
if (PROJECTS.length !== 35)
    throw new Error("data-science-projects: the copy says 35 projects");
/* ---------- FAQ (People Also Ask, 9 Dec 2026) ---------- */
const FAQ = [
    {
        q: "What are good data science projects for beginners?",
        a: "Pick one clean table and a business question. For example, try RFM segmentation on Online Retail II or a credit scorecard on the UCI Taiwan card data. IBM HR attrition drivers or a Superstore profit dashboard also work. Each takes one to two weeks.",
    },
    {
        q: "How many data science projects should I have in my portfolio?",
        a: "Three to five finished projects is enough for most applications. Build one per level and at least two in your target industry. Also include one that shows SQL across several tables. Above all, depth and a clear README matter more than count.",
    },
    {
        q: "Where can I find datasets for data science projects?",
        a: "Try Kaggle, the UCI Machine Learning Repository, Hugging Face and India's data.gov.in. For clinical data, try PhysioNet. Also, Kaggle needs an account and MIMIC-IV needs credentialing. Every source has a licence to check before you publish.",
    },
    {
        q: "Can data science projects get me a job without experience?",
        a: "Projects get you interviews but rarely replace experience. In practice, the best ones mirror a real job: a domain question, messy data, sound validation and a decision. So freshers should add internships. Professionals should tie projects to their domain.",
    },
    {
        q: "How do I present a data science project on GitHub?",
        a: "One repository per project. The README's first screen states the question, the result against a baseline, one chart and the dataset link. Then number the notebooks, keep shared code in src, pin versions and script the data download.",
    },
    {
        q: "Should I use Kaggle competition data or collect my own?",
        a: "Use both. Competition data gives you a known benchmark and a scoring metric. Data you collect or combine yourself, such as public Indian government data, shows initiative and cleaning skill. So a strong portfolio usually has one of each.",
    },
    {
        q: "How long does a data science project take?",
        a: "At 8 to 10 hours a week, a beginner project takes one to two weeks. An intermediate one takes two to four, and an advanced one four to eight. Budget a third of the time for exploration, plus time for the write-up.",
    },
    {
        q: "What is the difference between a data science project and a capstone?",
        a: "A project answers one question with one dataset. A capstone, however, runs end to end, from framing to a deployed model or dashboard. For example, Learnbay's data science program has 2 to 3 capstones and 8 to 15 live projects.",
    },
    {
        q: "Which data science projects suit a career in BFSI?",
        a: "Try credit scorecards, leak-proof default models, card fraud, telemarketing targeting and financial news sentiment. These are projects 2, 6, 13, 14, 23, 25, 26 and 27 here. Then report KS, Gini, calibration and decline reasons, as banks do.",
    },
];
const itemList = {
    "@type": "ItemList",
    "@id": `${URL}#projects`,
    name: "35 Data Science Projects With Public Datasets",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((pr) => ({ "@type": "ListItem", position: num(pr), name: pr.title, url: `${URL}${anchor(pr)}` })),
};
const programLinks = JSON.stringify(body).split(`${PROGRAM}\\"`).length - 1;
export const article = {
    slug: SLUG,
    layout: "v2",
    // 52 characters
    title: "Data Science Projects: 35 Ideas With Datasets (2027)",
    // 157 characters
    description: "35 data science projects from beginner to advanced across BFSI, healthcare, retail, HR and manufacturing, each with a checked public dataset.",
    canonical: URL,
    ogImage: COVER,
    keywords: "data science projects",
    h1: "Data Science Projects: 35 Ideas With Real Datasets, by Level and Domain",
    h1Highlight: "35 Ideas With Real Datasets",
    eyebrow: "Data science · Projects · 2027",
    category: "Data science, Projects",
    standfirst: "Thirty-five data science projects on public datasets we opened and checked. We group them by level and industry, each with its skills and portfolio proof. Then: GitHub, resume lines and how hiring managers read them.",
    caption: null,
    facts: [
        { value: "35", label: "projects, each with a checked public dataset", href: `#${slug(H_GLANCE)}` },
        { value: "6", label: "industry domains, from BFSI to manufacturing", href: `#${slug(H_DOMAIN)}` },
        { value: "3", label: "levels: beginner, intermediate, advanced", href: `#${slug(LEVELS[0].h)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-24T00:00:00+05:30",
    modified: "2026-12-24T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · 8 to 15 live industry projects · Completion and capstone certificates · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: programLinks }],
    finalCta: {
        title: "Not sure which project to start with?",
        text: "Tell a counsellor your background and target role. You get a short list of projects to build first and how Learnbay's mentors would review them.",
        primaryCta: "Talk to a counsellor",
    },
    breadcrumbName: "Data Science Projects",
    disclosure: "Learnbay publishes this guide. The projects are ideas for you to build; none is presented as work by Learnbay learners.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "All 35", href: `#${slug(H_GLANCE)}` },
        { label: "By domain", href: `#${slug(H_DOMAIN)}` },
        { label: "GitHub", href: `#${slug(H_GITHUB)}` },
        { label: "Hiring managers", href: `#${slug(H_HIRING)}` },
    ],
    itemList,
    liveLdTypes: [],
    related: ["data-science-roadmap-beginner-to-specialist", "agentic-ai-projects-that-get-you-hired", "8-most-demanded-data-science-tools"],
    next: null,
    blocks: body,
    leads: {
        program: "Data Science and GenAI Program",
        compared: 1,
        heroTitle: "Want a mentor to review your project portfolio?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_projects_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
            title: "Get your data science salary band and course ROI",
        },
    },
    faq: { heading: "Data Science Projects: Your Questions Answered", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
