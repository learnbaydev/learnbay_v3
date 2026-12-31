import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime } from "../fde-blog-kit";
/**
 * /blogs/data-science-vs-data-analytics (new, 9 Dec 2026; course-city plan, Blogs sheet row 13).
 *
 * Keywords this URL owns (Keyword Owners sheet): "data science vs data analytics" (2,400) and "data science vs machine
 * learning" (390). It never targets "data scientist salary in india" (the salary guide), "data science course fees"
 * (the fees guide), "data science roadmap" (the roadmap) or any city term. Program: Data Science and GenAI Program
 * (facts from locations/course-city/course-ds.ts and the /datascience/data-science-and-ai-master-certification-program page).
 *
 * Sources, all read 9 Dec 2026:
 * - Indeed India salary pages (data scientist, data analyst, machine learning engineer, data engineer, business analyst)
 * - Taggd, "Data Science Jobs in India 2026" (25 Nov 2025)
 * - US Bureau of Labor Statistics, Occupational Outlook Handbook: Data Scientists (modified 30 Nov 2026)
 * - Coursera, "Data Science vs Data Analytics" (updated 15 Jul 2025)
 * Market figures are never Learnbay outcomes. Learnbay figures are copied from course-ds.ts and the brief.
 */
const SLUG = "data-science-vs-data-analytics";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const DA_PROGRAM = "/artificial-intelligence/generative-ai-analytics-course";
const COVER = `${ASSET}/images/blog/data-science-vs-data-analytics-cover-1200.webp`;
const COVER_ALT = "Data science vs data analytics in 2027: the two careers compared on roles, skills, tools and pay in India";
/* sources (read 9 Dec 2026) */
const IN_DS = "https://in.indeed.com/career/data-scientist/salaries";
const IN_DA = "https://in.indeed.com/career/data-analyst/salaries";
const IN_MLE = "https://in.indeed.com/career/machine-learning-engineer/salaries";
const IN_DE = "https://in.indeed.com/career/data-engineer/salaries";
const IN_BA = "https://in.indeed.com/career/business-analyst/salaries";
const TAGGD = "https://www.taggd.in/blogs/data-science-jobs/";
const BLS = "https://www.bls.gov/ooh/math/data-scientists.htm";
const COURSERA = "https://www.coursera.org/in/articles/data-science-vs-data-analytics";
const H_DIFF = "What Is the Difference Between Data Science and Data Analytics?";
const H_PAY = "Who Earns More: Data Scientist or Data Analyst?";
const H_ML = "Data Science vs Machine Learning: How Are They Different?";
const H_CHOOSE = "Data Science vs Data Analytics: Which Should You Choose?";
/* ---------- intro: the answer first, then the side-by-side table ---------- */
const intro = [
    quick(`Data analytics explains what happened and why, using SQL, Excel and BI dashboards. Data science, by contrast, predicts what happens next with Python, statistics and machine learning. Analysts start sooner, but data scientists earn more: Indeed shows about ₹6.0 LPA against ₹12.3 LPA in base pay.`),
    p("<strong>Data science vs data analytics</strong> comes down to the kind of answer you produce. An analyst turns data into a clear account of the past. A data scientist, instead, builds a model that calls the future."),
    p("The table below puts the whole comparison in one place. Then each row is explained further down, with sourced pay, a day in each job, and a pick by background."),
    {
        type: "table",
        head: ["", "Data analytics", "Data science"],
        rows: [
            ["Core question", "What happened, and why?", "What will happen, and what should we do?"],
            ["Main output", "Dashboards, reports, ad hoc analyses", "Predictive models, experiments, data products"],
            ["Core tools", "SQL, Excel, Power BI or Tableau, some Python", "Python, SQL, scikit-learn, notebooks, cloud ML"],
            ["Maths depth", "Descriptive statistics, A/B test basics", "Probability, inference, linear algebra, model evaluation"],
            ["Coding", "Moderate: SQL daily, Python helpful", "Heavy: Python daily, version control, some deployment"],
            ["Who reads the work", "Managers and business teams", "Product, engineering and leadership teams"],
            ["Average base pay, India", "About ₹6.0 LPA (428 salaries)", "About ₹12.3 LPA (282 salaries)"],
            ["Typical first title", "Data Analyst, MIS or BI Analyst", "Junior or Associate Data Scientist"],
            ["Natural next step", "Senior Analyst, Analytics Manager, Data Scientist", "Senior Data Scientist, ML Engineer, Lead"],
        ],
        highlight: [6],
        caption: "Pay: Indeed India average base salary, pages updated 29 Nov 2026 and read 9 Dec 2026. Market figures, not course outcomes.",
    },
    p(`Pay sources: ${ext(IN_DA, "Indeed India, data analyst, Nov 2026")} and ${ext(IN_DS, "Indeed India, data scientist, Nov 2026")}. Want the full pay picture by experience and city? Then see our ${a("/blogs/data-scientist-salary-in-india", "data scientist salary guide for India")}.`),
];
/* ---------- the difference ---------- */
const difference = [
    h2(H_DIFF, "The core difference"),
    p("Data analytics looks backwards to explain results, while data science looks forward to predict them. Both start from clean data and SQL. They then part ways at the question each one is paid to answer."),
    p(`Coursera puts it in similar terms. Data scientists use machine learning to model and predict. Analysts, on the other hand, sort and analyse data to spot trends and solve specific problems (${ext(COURSERA, "Coursera, Jul 2025")}).`),
    p("Coursera also notes that data science asks for more maths, statistics and programming. That is where most of the extra learning time goes."),
    h3("One Dataset, Two Jobs: a Worked Example"),
    p("Take a food delivery app in Bengaluru that has seen repeat orders drop for three months. The same order table then lands on two desks."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            {
                title: "The data analyst.",
                html: "First, writes SQL to split repeat orders by city zone, cuisine and delivery time. Finds that delays past 45 minutes lose the customer most often. Then ships a Power BI dashboard the operations head checks every Monday.",
                cross: false,
            },
            {
                title: "The data scientist.",
                html: "Builds a churn model that scores each active customer on the chance of not ordering within 30 days. Next, tests which offer keeps high-risk customers. Finally, sends the scores to the marketing system each night.",
                cross: false,
            },
        ],
    },
    p("Neither job is the junior version of the other. The analyst found a cause the business could act on this week. The scientist, meanwhile, built a system that keeps acting on it every night, at a scale no dashboard can."),
    h3("Where the Two Overlap"),
    p("In a small company, one person often does both. In a large one, however, analysts feed data scientists trusted metrics, and data scientists lean on analysts to explain results. So the boundary is a spectrum, not a wall."),
    {
        type: "ul",
        items: [
            "<strong>Shared ground:</strong> SQL, data cleaning, basic statistics, charts and the habit of asking what the number actually means.",
            "<strong>Analytics only:</strong> stakeholder reporting rhythms, BI modelling (star schemas, DAX), KPI definitions and storytelling with data.",
            "<strong>Data science only:</strong> feature engineering, model training and validation, experiment design at scale, and getting a model into production.",
        ],
    },
];
/* ---------- roles ---------- */
const roles = [
    h2("Data Analyst vs Data Scientist: Roles and Responsibilities", "Roles compared"),
    p("An analyst owns the numbers a business runs on, while a data scientist owns the models it decides with. Job descriptions blur this, though, so read the duties, not the title. Here are the tasks each role usually carries."),
    {
        type: "table",
        head: ["Responsibility", "Data analyst", "Data scientist"],
        rows: [
            ["Define and track KPIs", "Owns it", "Uses them"],
            ["Clean and join source data", "Every day", "Every day"],
            ["Build dashboards and recurring reports", "Owns it", "Rarely"],
            ["Answer ad hoc business questions", "Owns it", "Sometimes"],
            ["Design A/B tests", "Reads results", "Designs and sizes them"],
            ["Build predictive or classification models", "Rarely", "Owns it"],
            ["Monitor a model in production", "No", "Often, with ML engineers"],
            ["Present findings to leadership", "Often", "Often"],
        ],
    },
    h3("Job Titles in Each Family"),
    p("Indian job boards use many names for the same two jobs. So here are the common ones, grouped by the work they describe:"),
    {
        type: "table",
        head: ["Analytics family", "Data science family"],
        rows: [
            ["Data Analyst", "Data Scientist"],
            ["Business Intelligence (BI) Analyst or Developer", "Machine Learning Engineer"],
            ["Business Analyst (data-heavy roles)", "Applied Scientist"],
            ["Product Analyst", "Decision Scientist"],
            ["MIS Analyst or Reporting Analyst", "NLP or Computer Vision Scientist"],
            ["Marketing or Risk Analyst", "GenAI or AI Engineer (data-led teams)"],
        ],
    },
    p("Read the Business Analyst title most carefully. In some companies, it means SQL and dashboards. In others, however, it means requirements and process mapping, with little data work at all."),
];
/* ---------- skills ---------- */
const skills = [
    h2("Skills You Need for Each Path", "Skills"),
    p("Both paths start with SQL and statistics. Data science then adds programming depth and machine learning. The table shows how deep each skill goes in each job. So you can see where the extra months of learning go."),
    {
        type: "table",
        head: ["Skill", "Data analytics", "Data science"],
        rows: [
            ["SQL", "Advanced: window functions, CTEs, query tuning", "Advanced"],
            ["Excel or Google Sheets", "Advanced", "Basic"],
            ["Python (Pandas, NumPy)", "Working level", "Advanced"],
            ["Statistics", "Descriptive, hypothesis tests", "Inference, regression, Bayesian basics"],
            ["Linear algebra and calculus", "Not needed", "Enough to understand how models train"],
            ["Machine learning", "Awareness", "Core: supervised, unsupervised, evaluation"],
            ["BI tools (Power BI, Tableau)", "Core", "Helpful"],
            ["Data storytelling", "Core", "Important"],
            ["Big data (Spark)", "Sometimes", "Often"],
            ["GenAI and LLM tools", "Using copilots for SQL and summaries", "Building RAG and agent features on data"],
        ],
    },
    note("Reality check", "Most hiring rounds for both jobs open with a SQL test. So if your SQL is shaky, fix that first, whichever path you pick."),
    {
        type: "skillGapCta",
        title: "Not sure how far your skills already go?",
        text: "In 10 minutes, our online test rates your SQL, statistics, Python and machine learning. You then see which path you are closer to.",
        cta: "Check Your Skill Gap",
        formLocation: "blog_dsda_skillgap",
    },
];
/* ---------- tools ---------- */
const tools = [
    h2("Tools: The Analytics Stack vs the Data Science Stack", "Tools"),
    p("Analysts live in SQL editors and BI tools. Data scientists, instead, live in notebooks, Python libraries and cloud ML services. The overlap is the database layer, so SQL carries across."),
    {
        type: "table",
        head: ["Layer", "Analytics stack", "Data science stack"],
        rows: [
            ["Query and storage", "SQL on MySQL, PostgreSQL, Snowflake or BigQuery", "Same, plus MongoDB and data lakes"],
            ["Analysis", "Excel, Python with Pandas", "Python with Pandas, NumPy and Jupyter or Colab"],
            ["Visualisation", "Power BI, Tableau, Looker", "Matplotlib, Seaborn, Plotly"],
            ["Modelling", "Excel forecasts, basic regression", "scikit-learn, XGBoost, TensorFlow or PyTorch"],
            ["Scale", "Scheduled extracts", "Spark and Hadoop for large data"],
            ["Deployment", "Published dashboards", "APIs, batch scoring, MLflow, cloud ML on AWS or Azure"],
            ["GenAI", "Copilots inside BI tools", "LLM APIs, LangChain, vector databases"],
        ],
    },
    p(`For a longer list ranked by demand, also see the ${a("/blogs/8-most-demanded-data-science-tools", "most demanded data science tools")}.`),
];
/* ---------- a day in each job ---------- */
const day = [
    h2("A Day in the Life: Analyst vs Data Scientist", "Day-to-day work"),
    p("Business questions shape an analyst's day. A data scientist's day, by contrast, follows a project that runs for weeks. Here is a typical day for each, in a mid-sized Indian product company."),
    h3("The Data Analyst's Day"),
    {
        type: "ol",
        items: [
            "First, check the overnight data load and the KPI dashboard for anything that broke or spiked.",
            "Next, answer a sales head's question: why did Tier-2 city revenue dip last week? Write the SQL, check it, then send a one-page note.",
            "Rebuild a slow Power BI report so it refreshes in minutes, not an hour.",
            "Then sit in a product review and explain what the funnel numbers mean, and what they do not.",
            "Finally, document a new metric definition so finance and marketing stop reporting different numbers.",
        ],
    },
    h3("The Data Scientist's Day"),
    {
        type: "ol",
        items: [
            "First, check the nightly model run: did prediction quality drift, and is the input data still in range?",
            "Spend the deep-work block on features for a credit-risk model. Then compare three models on a holdout set.",
            "Next, review an A/B test design with a product manager: sample size, duration and the deciding metric.",
            "Pair with an ML engineer on packaging the model as an API.",
            "Finally, write up why the simpler model won, in language the risk team can sign off.",
        ],
    },
    p("Notice that both days end with communication. In both jobs, in fact, the person who explains a result clearly gets trusted with the next, bigger problem."),
];
/* ---------- pay ---------- */
const pay = [
    h2(H_PAY, "Salary compared"),
    p("On average, data scientists earn roughly double an analyst's base pay in Indeed's India figures. The gap reflects the deeper maths and coding the job asks for. However, it narrows for senior analysts and analytics managers."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "₹12.3 LPA", text: "average base pay for data scientists in India, from 282 salaries.", source: ext(IN_DS, "Indeed India, updated 29 Nov 2026") },
            { value: "₹6.0 LPA", text: "average base pay for data analysts in India, from 428 salaries.", source: ext(IN_DA, "Indeed India, updated 29 Nov 2026") },
            { value: "₹11.6 LPA", text: "average base pay for machine learning engineers, from 49 salaries.", source: ext(IN_MLE, "Indeed India, updated 24 Nov 2026") },
            { value: "₹9.7 LPA", text: "average base pay for data engineers, from 871 salaries.", source: ext(IN_DE, "Indeed India, updated 30 Nov 2026") },
        ],
    },
    p("Still, averages hide the spread. Taggd's market report gives ranges by role, which show how far each path can go with experience:"),
    {
        type: "table",
        head: ["Role", "Range in India (Taggd)", "Indeed average base"],
        rows: [
            ["Data Analyst", "₹2-14 LPA", "About ₹6.0 LPA"],
            ["Business Analyst", "Not given", "About ₹9.0 LPA (574 salaries)"],
            ["Data Engineer", "₹4-22.5 LPA", "About ₹9.7 LPA"],
            ["Data Scientist", "₹4-28.9 LPA; ₹10-15 LPA on average; ₹30+ LPA when experienced", "About ₹12.3 LPA"],
            ["Machine Learning Engineer", "About ₹10 LPA base plus about ₹2 LPA bonus", "About ₹11.6 LPA"],
        ],
        caption: "Ranges as published by Taggd (Nov 2025); averages from Indeed India (Nov 2026). Both read 9 Dec 2026. Market figures, not the results of any course.",
    },
    p(`Sources: ${ext(TAGGD, "Taggd, Data Science Jobs in India 2026, Nov 2025")}; ${ext(IN_BA, "Indeed India, business analyst, Nov 2026")}.`),
    p(`Abroad, demand points the same way. For example, the US Bureau of Labor Statistics projects data scientist jobs to grow 35% from 2025 to 2035. The median was $120,230 in May 2025 (${ext(BLS, "BLS, Nov 2026")}).`),
    {
        type: "roiForm",
        eyebrow: "Data Careers · Salary & ROI",
        title: "Analyst or data scientist: where would your pay land?",
        stats: [
            { value: "₹12.3 LPA", label: "Average data scientist base pay in India, Indeed (Nov 2026)" },
            { value: "₹6.0 LPA", label: "Average data analyst base pay in India, Indeed (Nov 2026)" },
        ],
        source: { text: "Indeed India salary pages, read 9 Dec 2026", href: "#who-earns-more-data-scientist-or-data-analyst" },
    },
];
/* ---------- career paths ---------- */
const paths = [
    h2("Career Paths: Where Each Role Leads", "Career paths"),
    p("Analytics grows towards business leadership, while data science grows towards technical depth or ML engineering. Many people also cross from the first track to the second around year two or three, once SQL and statistics are solid."),
    {
        type: "table",
        head: ["Stage", "Analytics track", "Data science track"],
        rows: [
            ["Entry (0-2 years)", "Data Analyst, MIS or BI Analyst", "Associate Data Scientist, ML Analyst"],
            ["Mid (3-5 years)", "Senior Analyst, BI Developer, Product Analyst", "Data Scientist, ML Engineer"],
            ["Senior (6-9 years)", "Analytics Manager, Analytics Lead", "Senior or Lead Data Scientist, Applied Scientist"],
            ["Leadership (10+ years)", "Head of Analytics or BI", "Principal Scientist, Head of Data Science or AI"],
            ["Common crossover", "Analyst to Data Scientist", "Data Scientist to ML or GenAI Engineer"],
        ],
    },
    p(`The newest branch on the science track is GenAI. Data scientists who build retrieval and agent features on company data move into AI engineering roles. Our guide on ${a("/blogs/accelerate-data-science-careers-in-agentic-ai", "agentic AI for data scientists")} then covers that move.`),
];
/* ---------- DS vs ML ---------- */
const dsml = [
    h2(H_ML, "Data science vs ML"),
    p("Machine learning is one toolset inside data science. Data science is the whole job of turning data into decisions. Machine learning, in contrast, is the part where a model learns patterns from data to make predictions."),
    p("So <strong>data science vs machine learning</strong> is a zoom level, not a contest. A data scientist frames the problem, cleans the data, picks or skips a model, and explains the result. ML, then, is the modelling step."),
    {
        type: "table",
        head: ["", "Data science", "Machine learning"],
        rows: [
            ["What it is", "A field: the full cycle from question to decision", "A method: algorithms that learn from data"],
            ["Main goal", "Insight and decisions", "Accurate predictions at scale"],
            ["Includes", "Statistics, analysis, visualisation, ML, communication", "Training, tuning, evaluating and serving models"],
            ["Typical role", "Data Scientist", "Machine Learning Engineer"],
            ["Coding style", "Notebooks and experiments", "Production code, pipelines, APIs"],
            ["Success looks like", "A decision changed by evidence", "A model running reliably in production"],
            ["Average base pay, India", "About ₹12.3 LPA (Indeed)", "About ₹11.6 LPA for ML engineers (Indeed)"],
        ],
        caption: "Pay: Indeed India averages, read 9 Dec 2026. The two are close; senior ML engineers in product companies often earn more.",
    },
    h3("Data Scientist or Machine Learning Engineer?"),
    p("Pick data science if you enjoy the question more than the code: framing problems, testing ideas, explaining results. Pick ML engineering, however, if you enjoy the system more: pipelines, APIs, monitoring and a fast, dependable model."),
    p(`If ML engineering is the goal, our ${a("/blogs/machine-learning-roadmap", "machine learning roadmap")} lays out the order to learn it in. ${a("/blogs/ai-vs-machine-learning", "AI vs machine learning")} also explains where ML sits inside AI.`),
];
/* ---------- choose ---------- */
const choose = [
    h2(H_CHOOSE, "Which to choose"),
    p("Choose analytics if you want a faster entry and enjoy business problems. Choose data science, instead, if you are ready for more maths and coding in exchange for higher pay. In practice, your background decides which road is shorter."),
    {
        type: "table",
        head: ["Your background", "Start with", "Why"],
        rows: [
            ["Commerce, BBA or MBA", "Data analytics", "Business sense is your edge; SQL and BI tools are quick to add"],
            ["Engineering or CS graduate", "Data science", "Coding and maths are already in place"],
            ["Software developer (1+ years)", "Data science, then ML or GenAI", "Your code quality is rare among data scientists"],
            ["Excel-heavy role: finance, operations, MIS", "Data analytics, then data science", "You already think in tables; SQL and Python scale that up"],
            ["Statistics or maths graduate", "Data science", "The hardest part of the field is your home ground"],
            ["Non-technical, career break", "Data analytics", "A shorter route to a first data job"],
        ],
    },
    h3("Three Questions That Settle It"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Do you enjoy coding for hours?", html: "If yes, data science. If you would rather write SQL and build dashboards, however, analytics.", cross: false },
            { title: "How soon do you need the first data job?", html: "Analytics roles open sooner. Data science, by contrast, asks for more preparation and a stronger project portfolio.", cross: false },
            { title: "Where do you want to be in five years?", html: "Leading a business team points to analytics. Building AI and ML systems, on the other hand, points to data science.", cross: false },
        ],
    },
    {
        type: "demoCta",
        title: "Still split between the two paths?",
        text: "Book a live demo. A counsellor first reviews your background. Then you get the shorter route: analytics first, or straight into data science.",
        points: ["Background review", "Path recommendation", "Sample class"],
        cta: "Book a Live Demo",
        formLocation: "blog_dsda_choose",
    },
];
/* ---------- analyst to scientist ---------- */
const move = [
    h2("Can a Data Analyst Become a Data Scientist?", "Analyst to scientist"),
    p("Yes, and it is one of the most common routes into data science. Analysts already have SQL, business context and the habit of checking numbers. So they mainly add Python depth, statistics and machine learning."),
    {
        type: "ol",
        items: [
            "<strong>Move your analysis into Python.</strong> First, redo one Excel or SQL report in Pandas, end to end.",
            "<strong>Firm up statistics.</strong> Next, apply hypothesis tests, confidence intervals and regression to your own company's data.",
            "<strong>Learn core machine learning.</strong> Cover regression, classification, tree models and, above all, honest evaluation on held-out data.",
            "<strong>Build two projects from your domain.</strong> For example, a churn or demand model in a field you know beats a generic Titanic notebook.",
            "<strong>Ask for a modelling task at work.</strong> Finally, try an internal move, which is often easier than an external one.",
        ],
    },
    p(`Our ${a("/blogs/data-science-projects", "data science projects guide")} lists projects with datasets and difficulty. The ${a("/blogs/data-science-interview-questions", "data science interview questions")} also show what the switch interview will test.`),
];
/* ---------- AI ---------- */
const ai = [
    h2("Will AI Replace Data Analysts or Data Scientists?", "AI and these jobs"),
    p("AI is changing both jobs more than it is removing them. Copilots now write first-draft SQL and chart code. So the analyst's value shifts to asking the right question and checking the answer."),
    p("For data scientists, in fact, GenAI adds work: retrieval, evaluation and agent features on company data. The routine parts of both jobs shrink. Judgement, domain knowledge and communication, however, matter more."),
    p(`We also look at this question in depth in ${a("/blogs/will-ai-replace-data-scientists", "will AI replace data scientists")}.`),
];
/* ---------- program ---------- */
const program = [
    h2("How Learnbay's Data Science and GenAI Program Covers Both", "Learnbay program"),
    p(`The ${a(PROGRAM, "Data Science and GenAI Program")} teaches the analytics stack and the data science stack in one track. So you do not have to choose on day one. It runs 9 months, live online, for graduates and working professionals.`),
    {
        type: "ul",
        items: [
            "<strong>Analytics:</strong> SQL and MongoDB, then Power BI and Tableau dashboards, then Hadoop and Spark for large data.",
            "<strong>Data science:</strong> Python with NumPy and Pandas, statistics, machine learning, deep learning and NLP.",
            "<strong>GenAI:</strong> prompting, RAG, LangChain and fine-tuning, then agents with AutoGen, CrewAI, LangGraph and MCP.",
            "<strong>Projects:</strong> 8 to 15 live industry projects and 2 to 3 capstones.",
            "<strong>Certificates:</strong> a course completion certificate and a capstone project certificate.",
            "<strong>Access:</strong> a 3-year Flexi Pass, so you can repeat live classes; 25 seats per batch.",
        ],
    },
    p("The fee is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. Learnbay is also rated 4.7 on Google, has trained 35,000+ learners since 2015 and works with 350+ hiring partners."),
    p("Learners, moreover, report a 129%* average salary hike. Still, if you only want an analytics job, a shorter analytics-only course may suit you better."),
    note("*Salary hike", "self-reported by learners and indicative only; not a guarantee of any individual outcome."),
    p(`For that case, the ${a(DA_PROGRAM, "Data and Business Analytics with GenAI program")} is built for analysts and business roles.`),
    p(`For centres and class options across the country, see the ${a(DS_HUB, "data science course in India")} page. Or, to compare providers, read our ${a("/blogs/best-data-science-course-in-india", "best data science course in India")} review.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Want the exact fee and EMI for your profile?",
        text: "The Data Science and GenAI Program costs ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. So on a short call, a counsellor shares the full breakdown.",
        points: ["No-cost EMI", "Full fee breakdown", "Total with GST"],
        cta: "Get My EMI Plan",
        formLocation: "blog_dsda_emi",
    },
];
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Data science guides",
            items: [
                { label: "Data scientist salary in India", href: "/blogs/data-scientist-salary-in-india" },
                { label: "Data science course fees", href: "/blogs/data-science-course-fees-in-india" },
                { label: "Data science projects", href: "/blogs/data-science-projects" },
                { label: "Data science interview questions", href: "/blogs/data-science-interview-questions" },
                { label: "Data science roadmap", href: "/blogs/data-science-roadmap-beginner-to-specialist" },
            ],
        },
        {
            title: "Comparisons",
            items: [
                { label: "Best data science courses in India", href: "/blogs/best-data-science-course-in-india" },
                { label: "Best data analytics courses in India", href: "/blogs/best-data-analytics-course-in-india" },
                { label: "AI vs machine learning", href: "/blogs/ai-vs-machine-learning" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: PROGRAM },
                { label: "Data science course in India", href: DS_HUB },
                { label: "Data and Business Analytics with GenAI", href: DA_PROGRAM },
            ],
        },
    ],
};
const FAQ = [
    {
        q: "Which is better, data science or data analytics?",
        a: "Neither is better in general. Data analytics suits people who like business questions and want a faster first job. Data science, however, suits people ready for more maths and Python, in return for higher average pay and predictive work.",
    },
    {
        q: "Who earns more in India, a data scientist or a data analyst?",
        a: "Data scientists. Indeed India shows an average base pay of about ₹12.3 LPA for data scientists against about ₹6.0 LPA for data analysts (November 2026). Still, senior analysts and analytics managers close much of that gap.",
    },
    {
        q: "Is data analytics easier than data science?",
        a: "It is easier to start. Analytics needs strong SQL, spreadsheets, BI tools and basic statistics. Data science also adds programming depth, probability, linear algebra and machine learning. So it usually takes longer to become job-ready.",
    },
    {
        q: "Does data analytics require coding?",
        a: "Yes, mostly SQL. Python is also increasingly expected for cleaning and automation. Still, analysts code far less than data scientists, who write Python every day and often help deploy models.",
    },
    {
        q: "Can a data analyst become a data scientist?",
        a: "Yes, and it is one of the most common routes. Analysts already have SQL and business context. So they add Python, statistics and machine learning, then build two or three domain projects. Many also move internally first.",
    },
    {
        q: "What is the difference between data science and machine learning?",
        a: "Data science is the full process of turning data into decisions: framing, cleaning, analysis, modelling and communication. Machine learning, by contrast, is the modelling part, where algorithms learn patterns to make predictions. So ML is a toolset inside data science.",
    },
    {
        q: "Should I learn data analytics before data science?",
        a: "If you are new to data, yes. SQL, Excel and statistics are the base of both, and an analyst job pays while you learn the rest. Engineers and maths graduates, however, can usually start with data science directly.",
    },
    {
        q: "Is data science still a good career with AI tools around?",
        a: "Yes. AI tools speed up routine coding, but someone still has to frame the problem, judge the data and explain the result. Also, the US BLS projects data scientist jobs to grow 35% from 2025 to 2035.",
    },
];
const blocks = [...intro, ...difference, ...roles, ...skills, ...tools, ...day, ...pay, ...paths, ...dsml, ...choose, ...move, ...ai, ...program, panel];
export const article = {
    slug: SLUG,
    layout: "v2",
    // 57 characters
    title: "Data Science vs Data Analytics: Roles, Pay, Skills (2027)",
    // 157 characters
    description: "Data science vs data analytics, side by side: roles, skills, tools, daily work, sourced India pay and career paths, plus data science vs machine learning.",
    canonical: URL,
    ogImage: COVER,
    keywords: "data science vs data analytics, data analytics vs data science, data scientist vs data analyst, data science vs machine learning, difference between data science and data analytics",
    h1: "Data Science vs Data Analytics: Which Career Fits You in 2027?",
    h1Highlight: "Data Science vs Data Analytics",
    eyebrow: "Data careers · Guide · 2027",
    category: "Data science, Careers",
    standfirst: "Two data careers that start from the same SQL query and end in very different jobs. First we compare the roles, skills, tools, daily work, pay and career paths. Then we tell you which one to start with.",
    caption: null,
    facts: [
        { value: "₹12.3 LPA", label: "average data scientist base pay, Indeed India", href: "#who-earns-more-data-scientist-or-data-analyst" },
        { value: "₹6.0 LPA", label: "average data analyst base pay, Indeed India", href: "#who-earns-more-data-scientist-or-data-analyst" },
        { value: "35%", label: "US data scientist job growth, 2025-2035 (BLS)", href: "#who-earns-more-data-scientist-or-data-analyst" },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-24T00:00:00+05:30",
    modified: "2026-12-24T00:00:00+05:30",
    readTime: readTime(blocks),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · Live online · Completion and capstone certificates · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 1 }],
    finalCta: {
        title: "Pick your data path with a counsellor",
        text: "Share your degree, current role and goals. Then, in one short call, a counsellor tells you whether to start with analytics or go straight to data science.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Data Science vs Data Analytics",
    disclosure: "Learnbay publishes this guide. Salary figures are market data from the named sources, not Learnbay outcomes.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Difference", href: "#what-is-the-difference-between-data-science-and-data-analytics" },
        { label: "Salary", href: "#who-earns-more-data-scientist-or-data-analyst" },
        { label: "DS vs ML", href: "#data-science-vs-machine-learning-how-are-they-different" },
        { label: "Which to choose", href: "#data-science-vs-data-analytics-which-should-you-choose" },
    ],
    itemList: null,
    liveLdTypes: [],
    related: ["data-scientist-salary-in-india", "data-science-roadmap-beginner-to-specialist", "data-science-projects"],
    next: null,
    blocks,
    leads: {
        program: "Data Science and GenAI Program",
        compared: 1,
        heroTitle: "Data science or analytics: which fits your profile?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Data Career Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_dsda_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the pay band for your profile and the course ROI.",
            title: "Get your data career salary band & course ROI",
        },
    },
    faq: { heading: "Data Science vs Data Analytics: FAQs", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
