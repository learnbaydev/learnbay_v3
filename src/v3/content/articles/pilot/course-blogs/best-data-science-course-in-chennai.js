import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";

/**
 * /blogs/best-data-science-course-in-chennai (new, 9 Dec 2026): a comparison of data science programs that teach in
 * or from Chennai. Structure follows pilot/fde-chennai-blog.ts (overview, side-by-side, scorecard, reviews, local
 * market, format, verdict); the voice follows the DS Pune comparison. Every line of prose is written for this page.
 *
 * Keyword (Blogs sheet, Course-City Blog Map, 9 Dec 2026): "best data science course in chennai" (110/month). Also
 * "top data science courses in chennai". The city page owns "data science course / courses / training / institute /
 * fees in Chennai"; this page links it once near the top and once in the closing section, with its own anchor.
 *
 * Learnbay sells the Data Science and GenAI Program here (course-ds.ts, /datascience/data-science-and-ai-master-certification-program): 9 months,
 * ₹1,20,000 + 18% GST, no-cost EMI over 6, 9 or 12 months, 3-year Flexi Pass, 8 to 15 live industry projects and 2 to
 * 3 capstones, IBM course completion and capstone certificates. Chennai: live online, optional classroom labs and
 * counselling at the Nungambakkam centre (FDE_CENTRES.chennai). "250+ Hours of Live Instructor-Led Classes" is the
 * program page's own figure (programs/data-science-genai-program.ts, overview stats); cost per live hour uses it.
 *
 * Audit fixes, 10 Dec 2026 (seo-plan/build/briefs/AUDIT-FIX-BRIEF.md): partner naming is "Learnbay + IBM" (client: no
 * IIT Patna on data science content); competitor marketing hooks are attributed flatly; added a depth table, a
 * cost-per-live-hour section and two Chennai classroom institutes checked on 10 Dec 2026 (DataMites, Perungudi, Guindy
 * and Anna Nagar: datamites.com/data-science-course-training-chennai; AccioJob, Kottivakkam:
 * acciojob.com/data-science-course-chennai-offline). Credo Systemz (403) and Besant Technologies (no readable text)
 * could again not be read on 10 Dec 2026. The ranking order is unchanged: no criterion relied on IIT Patna.
 *
 * Official pages, each read on 9 Dec 2026:
 *  - IIT Madras BS in Data Science and Applications: study.iitm.ac.in/ds and /ds/academics.html (levels, fees, exam
 *    centres including Chennai, course lists)
 *  - Chennai Mathematical Institute M.Sc. Data Science: cmi.ac.in/teaching/msc.php, cmi.ac.in/admissions and the
 *    2026-2027 brochure PDF (Siruseri address, ₹2,50,000 a semester, courses, waivers, no hostel)
 *  - HCL GUVI Data Science & Gen AI Program: guvi.in/zen-class/data-science-course-in-chennai and
 *    /zen-class/data-science-course (fee, 6 months, 16 modules, IITM Pravartak certification, 100% online)
 *  - ExcelR Data Science Course, Chennai: excelr.com/data-science-course-training-in-chennai (Kilpauk address, 6 months,
 *    IITM Pravartak certificate, no fee published)
 *  - upGrad Learning Support Centre, Porur: upgrad.com/offline-centres/data-science-course-in-chennai-city
 *  - Imarticus Learning PG Program in Data Science and Analytics with GenAI: imarticus.org program page and
 *    imarticus.org/chennai (Aminjikarai centre)
 *  - Boston Institute of Analytics, Data Science and AI: the Perungudi course page and the Anna Nagar campus page
 *  - FITA Academy: fita.in/data-science-course-in-chennai
 *  - SLA Institute: slainstitute.com/data-science-course-in-chennai
 * Not ranked: Credo Systemz (its official page refused our automated read on 9 Dec 2026), Besant Technologies (no
 * official data science page confirmed for a Chennai branch), and Chennai universities with full-time degrees.
 *
 * Market sources: Indeed (read 9 Dec 2026), Savills India (read 9 Dec 2026), DT Next on Ingram Micro (read 9 Dec
 * 2026), Analytics India Magazine and DT Next on Lloyd's List Intelligence (read 9 Dec 2026 for the DS Chennai page).
 */

const SLUG = "best-data-science-course-in-chennai";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const READ = "9 December 2026";

/* ---------- internal pages ---------- */
const CITY = "/datascience/chennai/data-science-course-training-in-chennai";
const PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
const DS_MASTER = "/datascience/data-science-and-ai-master-certification-program";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const AI_CHN = "/datascience/chennai/artificial-intelligence-ai-course-training-chennai";
const ML_CHN = "/datascience/chennai/machine-learning-course-training-in-chennai";
const FDE_CHN = "/artificial-intelligence/forward-deployed-engineer-course-in-chennai";
const B = (s) => `/blogs/${s}`;
const INDIA_BLOG = B("best-data-science-course-in-india");

/* ---------- official program pages (read 9 Dec 2026) ---------- */
const IITM_DS = "https://study.iitm.ac.in/ds/";
const IITM_ACAD = "https://study.iitm.ac.in/ds/academics.html";
const CMI_MSC = "https://www.cmi.ac.in/teaching/msc.php";
const CMI_BROCHURE = "https://www.cmi.ac.in/admissions/brochure/2026/cmi-brochure-2026.pdf";
const GUVI = "https://www.guvi.in/zen-class/data-science-course-in-chennai/";
const EXCELR = "https://www.excelr.com/data-science-course-training-in-chennai";
const UPGRAD = "https://www.upgrad.com/offline-centres/data-science-course-in-chennai-city";
const IMARTICUS = "https://imarticus.org/postgraduate-program-in-data-science-analytics/";
const IMARTICUS_CHN = "https://imarticus.org/chennai";
const BIA = "https://bostoninstituteofanalytics.org/india/chennai/perungudi/school-of-technology-ai/data-science-and-artificial-intelligence/";
const FITA = "https://fita.in/data-science-course-in-chennai";
const SLA = "https://www.slainstitute.com/data-science-course-in-chennai/";
// checked, not ranked (read 10 Dec 2026)
const DATAMITES = "https://datamites.com/data-science-course-training-chennai/";
const ACCIO = "https://acciojob.com/data-science-course-chennai-offline";

/* ---------- market sources ---------- */
// Indeed India, read 9 Dec 2026: ₹11,71,226 a year average, 18 salaries, updated 20 Nov 2026; top payers
const INDEED = "https://in.indeed.com/career/data-scientist/salaries/Chennai--Tamil-Nadu";
// Savills India, Chennai Office Year-End 2025, read 9 Dec 2026: 9.1 mn sq ft absorbed, GCCs 38%; OMR Zone 1 36%
const SAVILLS = "https://www.savills.co.uk/research_articles/265150/226871-1";
// Analytics India Magazine, 30 Sep 2026: more than 400 GCCs in Chennai, over 2.1 lakh professionals
const AIM = "https://analyticsindiamag.com/gcc/chennais-gcc-boom-is-getting-bigger-but-is-there-room-for-smaller-occupiers";
// DT Next, 22 Jun 2026, read 9 Dec 2026: Ingram Micro Chennai GCC, 500+ people, 400+ home-grown AI and ML models
const INGRAM = "https://www.dtnext.in/amp/story/news/business/back-office-boys-to-front-runners-gcc-spurs-ingram-micros-global-ai-innovation";
// DT Next, 22 Nov 2025: Lloyd's List Intelligence Chennai centre, over one billion maritime data points a day
const LLI = "https://www.dtnext.in/news/chennai/lloyds-list-intelligence-sets-up-gcc-in-chennai-854047";

const COVER = `${ASSET}/images/blog/best-data-science-course-in-chennai-cover-1200.webp`;

const LEARNBAY = {
    title: "Learnbay: Data Science and GenAI Program",
    short: "Learnbay",
    provider: "Learnbay",
    program: "Data Science and GenAI Program",
    page: { href: PROGRAM, label: "learnbay.co", internal: true },
    length: "9 months, 250+ live hours",
    fee: "₹1,20,000 + 18% GST",
    feeSort: 120000,
    where: "Nungambakkam centre: optional classroom labs and counselling",
    format: "Live online on weekday evenings or weekend mornings; hybrid project sessions",
    cert: "Course completion and capstone project certificates",
    career: "Placement assistance, interview calls via 350+ hiring partners",
    careerWhat: "Career Services Pro: resume help, 1:1 mock interviews, job referrals and interview calls through 350+ hiring partners. Learners qualify by scoring 70% or more in course tasks and projects",
    rating: "4.7 on Google; the Chennai listing shows 4.5 from 43 reviews",
    grid: [
        "Python, SQL and MongoDB",
        "Statistics, hypothesis tests, ensembles, SVMs, time series",
        "Deep learning basics, NLP, BERT, transformers, topic models",
        "Prompting, Hugging Face, RAG, LangChain, LlamaIndex, fine-tuning",
        "AutoGen, CrewAI, LangGraph, MCP, ACP, A2A, AWS Bedrock",
        "Power BI with DAX, Tableau, Excel analytics",
        "Hadoop and Spark",
        "LLMOps, Azure OpenAI, AWS Bedrock",
    ],
    score: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    syllabus: [
        "Ten modules run across 9 months, with 250+ hours of live classes, as the program page states. First comes a 3-day orientation, then 1.5 months of Python: loops, functions, regex, OOP, NumPy, Pandas, Matplotlib and Seaborn.",
        "Two months of model foundations follow: regression, classification, deep learning basics, NLP fundamentals and the BERT transformer. That base exists so the generative AI term makes sense when it arrives.",
        "Next, the GenAI term runs 1.5 months: prompt engineering, LLMs, Hugging Face, RAG, LangChain and LlamaIndex, fine-tuning, GANs and VAEs, Stable Diffusion, Flux, LLMOps and Azure OpenAI.",
        "After that, a 15-day agentic AI block adds AutoGen, CrewAI, LangGraph, MCP with ACP and A2A, low-code agents, agent safety and AWS Bedrock.",
        "The second half is the classic data science core. Statistics and machine learning take two months, from probability and hypothesis tests to boosting, SVMs, dimensionality reduction, time series and forecasting.",
        "Then come a month of advanced NLP, 1.5 months of Power BI and Tableau, 1.5 months of SQL and MongoDB, and finally a closing month of Hadoop and Spark.",
    ],
    edge: [
        "It is the only program on this list that names AI agents with MCP and also teaches Hadoop, Spark, Power BI and Tableau. Most Chennai syllabi, in contrast, pick one side: GenAI or the data platform.",
        "Projects are the other difference. You work on 8 to 15 live industry projects and 2 to 3 capstones, with a dedicated project mentor per group, plus AI Co-Lab work with AI startups and Bring Your Own Project.",
        "Domain electives cover BFSI, healthcare, supply chain, manufacturing, HR and project management. That suits Chennai especially, where payments, logistics and auto employers sit side by side.",
        "Classes are live, with 25 seats per batch. The weekday batch meets Monday to Thursday from 8:00 PM IST; the weekend batch meets Saturday and Sunday mornings. Chennai learners can also book optional lab sessions in Nungambakkam.",
        "Behind it sit a 4.7 Google rating, 35,000+ learners since 2015 and 350+ hiring partners. Learners also report a 129%* average salary hike (*self-reported and indicative, not a promise).",
    ],
    check: [
        "It is a 9-month commitment of roughly 8 to 10 hours a week, and the live classes run in the evening or at weekends. Still, missed sessions can be retaken through the 3-year Flexi Pass.",
        "Placement help is assistance, not a guaranteed job, and it opens after you score 70% in course tasks and projects. Also, classes are online; the Nungambakkam lab is optional, not a daily classroom.",
    ],
    spec: {
        suits: "Graduates and working professionals who want statistics, ML, BI and GenAI in one live program",
        length: "9 months; weekday evening or weekend batches",
        fee: "₹1,20,000 + 18% GST; no-cost EMI over 6, 9 or 12 months",
        career: "Resume help, 1:1 mock interviews, referrals and interview calls through 350+ hiring partners",
        chennai: "Live online; optional classroom labs and counselling in Nungambakkam",
    },
};

const CMI = {
    title: "Chennai Mathematical Institute: M.Sc. in Data Science, Siruseri",
    short: "CMI",
    provider: "Chennai Mathematical Institute",
    program: "M.Sc. in Data Science",
    page: { href: CMI_MSC, label: "cmi.ac.in" },
    length: "2 years, 4 semesters, full time",
    fee: "₹2,50,000 a semester (₹10,00,000 tuition in all)",
    feeSort: 1000000,
    where: "Campus in SIPCOT IT Park, Siruseri, off OMR",
    format: "Full-time classes on campus; no hostel for this programme",
    cert: "M.Sc. degree awarded by CMI",
    career: "Not described for this programme",
    careerWhat: "The programme section of the brochure describes no placement service; the institute's admissions page links a general placements page",
    rating: "No rating shown on the official pages",
    grid: [
        "Python with data structures; RDBMS and SQL",
        "Probability and statistics with R, regression and classification, data mining and ML",
        "Electives in NLP, computer vision and text analytics",
        "Not named",
        "Not named",
        "A 2-credit visualization course",
        "Distributed computing and big data",
        "Not named",
    ],
    score: ["No", "Yes", "Yes", "Yes", "Yes", "Yes", "Partly"],
    syllabus: [
        "Sixteen regular courses, 64 credits, over four semesters. Semester one covers mathematical methods, probability and statistics with R, programming and data structures with Python, visualization, and RDBMS with SQL.",
        "Semester two adds linear algebra, data mining and machine learning, algorithm design and distributed computing with big data. Then semester three brings regression and classification, advanced machine learning and two electives.",
        "Finally, semester four is four more electives. The list includes Bayesian data analysis, computer vision, NLP, reinforcement learning, risk management, algorithmic trading, text analytics and an industry project.",
    ],
    edge: [
        "This is the most mathematical program in the city. Courses are taught by researchers, and the brochure describes the curriculum as built for a firm foundation in mathematics, statistics and computing.",
        "It is also the only full-time master's degree here, run from a campus in SIPCOT IT Park at Siruseri, inside the OMR technology belt.",
        "The brochure also lists fee waivers: 40% for annual family income of ₹8 lakh or less, 25% up to ₹12 lakh, and more for lower incomes.",
    ],
    check: [
        "Entry needs a degree with a mathematics, statistics or computer science background and a written entrance exam. Hostel accommodation is not available for this programme, so plan your own stay near Siruseri.",
        "It is a full-time, two-year commitment, so it does not fit around a job. Generative AI and AI agents are not named in the course list, and the programme section describes no placement service.",
    ],
    spec: {
        suits: "Graduates with strong maths who can study full time for two years",
        length: "2 years, 4 semesters",
        fee: "₹2,50,000 a semester; waivers of 25% to 40% by family income",
        career: "Not described in the programme section",
        chennai: "Full-time campus at Siruseri",
    },
};

const GUVI_P = {
    title: "HCL GUVI + IITM Pravartak: Data Science & Gen AI Program",
    short: "HCL GUVI",
    provider: "HCL GUVI + IITM Pravartak",
    program: "Data Science & Gen AI Program",
    page: { href: GUVI, label: "guvi.in" },
    length: "6 months, weekday or weekend",
    fee: "₹1,14,999 incl. GST",
    feeSort: 114999,
    where: "No Chennai classroom; taught online",
    format: "100% online: live sessions plus self-paced modules",
    cert: "IITM Pravartak and HCL GUVI",
    career: "Placement support and job referrals; no guarantee stated",
    careerWhat: "Placement support, job referrals and placement guidance; its page states 1000+ hiring partners, and no guarantee is stated",
    rating: "No star rating shown on the course page",
    grid: [
        "Python, SQL and data warehousing",
        "Statistics, EDA, ML and advanced ML",
        "Deep learning, NLP and computer vision",
        "Transformers, RAG, LangChain, Hugging Face",
        "AI agents in the applied GenAI module",
        "Not named",
        "Spark, Airflow and Snowflake at awareness level",
        "FastAPI, Docker, AWS SageMaker",
    ],
    score: ["Yes", "Yes", "Partly", "Partly", "No", "Yes", "Yes"],
    syllabus: [
        "Sixteen modules. The first half runs through Python, SQL and data warehousing, statistics, EDA, machine learning, advanced and unsupervised learning, then recommender systems and pipelines.",
        "The second half covers deep learning, NLP, modern NLP with transformers, RAG, LangChain and Hugging Face, computer vision, and data engineering at awareness level with Spark, Airflow, Snowflake and BigQuery.",
        "Finally, it closes with MLOps using FastAPI and Docker, AutoML and cloud ML on AWS SageMaker, and applied GenAI: prompting, AI agents and chatting with CSV files.",
    ],
    edge: [
        "The page shows hours for every module, so you can see where the time goes. It also lists eleven named projects, more detail than most course pages give.",
        "The certificate carries the IITM Pravartak name alongside HCL GUVI's. The page describes HCL GUVI as an HCL Group company incubated by IIT Madras and IIM Ahmedabad.",
    ],
    check: [
        "The page calls the program fully online and lists no Chennai address, so there is no classroom to visit. Part of the content is also self-paced rather than live.",
        "The fee is ₹1,14,999 including GST, shown against ₹1,39,999; the page labels this a 20% discount, though the figures work out closer to 18%. EMI starts at ₹5,499 a month over 24 months. Power BI and Tableau are not named.",
    ],
    spec: {
        suits: "Graduates who want an online program with an IITM Pravartak certificate",
        length: "6 months",
        fee: "₹1,14,999 including GST; EMI from ₹5,499 a month",
        career: "Placement support and referrals; no guarantee stated",
        chennai: "Online only",
    },
};

const BIA_P = {
    title: "Boston Institute of Analytics: Data Science and AI, Anna Nagar and Perungudi",
    short: "Boston Institute of Analytics",
    provider: "Boston Institute of Analytics",
    program: "Data Science and Artificial Intelligence (GenAI & Agentic AI Integrated)",
    page: { href: BIA, label: "bostoninstituteofanalytics.org" },
    length: "4, 6 or 10 months; 200+ hours",
    fee: "Not published",
    feeSort: null,
    where: "Campus pages for Anna Nagar and Perungudi; no street address on the page",
    format: "Blended: classroom, instructor-led online and e-learning",
    cert: "Dual certification; issuer not named on the page",
    career: "Career support; its page states 350+ corporate partners",
    careerWhat: "Resume building, interview preparation, access to partner companies and a job opportunities portal; its page states 350+ corporate partners but gives no placement rate",
    rating: "4.9/5 \"by 15k+ students\", as shown on its own page",
    grid: [
        "Python and SQL",
        "Statistics and machine learning",
        "Deep learning, NLP, transformers",
        "LLM APIs, embeddings, vector databases, RAG",
        "Agentic AI",
        "Tableau and Power BI",
        "BigQuery",
        "FastAPI, Streamlit, Docker, AWS",
    ],
    score: ["Yes", "Yes", "Yes", "Yes", "Partly", "No", "Partly"],
    syllabus: [
        "One program in three lengths: a 4-month certification, a 6-month diploma and a 10-month master diploma. The page lists Python, SQL, statistics, machine learning, deep learning, NLP, Tableau and Power BI.",
        "Then a GenAI layer covers transformers, Hugging Face, LLM APIs, prompt engineering, embeddings, vector databases, RAG and agentic AI, with GitHub, BigQuery, AWS, FastAPI, Streamlit and Docker among the tools.",
    ],
    edge: [
        "Its syllabus is one of the few in Chennai that names both RAG and agentic AI next to BI tools and deployment. Also, you can stop at a certificate or continue to a diploma.",
        "It runs separate campus pages for Anna Nagar in the north-west and Perungudi on OMR, each with its own phone line and email.",
    ],
    check: [
        "No fee is shown, and the course page gives no street address for either Chennai campus, so confirm the centre and the batch in writing.",
        "The certification is called dual, but the issuer is not named in the visible text. The page also lists 15+ case studies and capstone projects without an exact count, and gives no placement rate.",
    ],
    spec: {
        suits: "Learners who want a classroom option with GenAI and agents in the syllabus",
        length: "4, 6 or 10 months by track",
        fee: "Not published; no-cost EMI mentioned",
        career: "Resume, interview prep and partner access; no placement rate stated",
        chennai: "Anna Nagar and Perungudi campus pages",
    },
};

const IMARTICUS_P = {
    title: "Imarticus Learning: Postgraduate Program in Data Science and Analytics with GenAI",
    short: "Imarticus Learning",
    provider: "Imarticus Learning",
    program: "Postgraduate Program in Data Science and Analytics with GenAI",
    page: { href: IMARTICUS, label: "imarticus.org" },
    length: "6 months (weekdays) or 10 months (weekends)",
    fee: "₹1,89,900 incl. all taxes",
    feeSort: 189900,
    where: "Chennai centre in Aminjikarai listed; classroom for this program not confirmed",
    format: "Classroom or live online; 300+ hours of live sessions",
    cert: "Postgraduate certificate backed by NSDC and Skill India",
    career: "10 guaranteed interviews",
    careerWhat: "10 guaranteed interviews with hiring companies, and an internship for freshers; the page also states 1000+ placements a year, with no method shown",
    rating: "No rating shown on the program page",
    grid: [
        "Excel, SQL and Python",
        "Statistics, probability and machine learning",
        "Deep learning and AI",
        "A GenAI for data professionals module",
        "Not named",
        "Power BI and Tableau",
        "Not named",
        "Flask, Gradio, Streamlit, AWS SageMaker and EC2",
    ],
    score: ["Partly", "Partly", "Partly", "Yes", "Partly", "Yes", "Yes"],
    syllabus: [
        "A launchpad and foundation stage, then Excel, SQL, Python, statistics and probability, machine learning, Power BI and Tableau, deep learning and AI, and a module on generative AI for data professionals.",
        "Model deployment gets its own module, with Flask, Gradio, Streamlit, Hugging Face and AWS SageMaker or EC2. Finally, a project bootcamp closes the program, with ten sample capstones on the page.",
    ],
    edge: [
        "Its page states 10 guaranteed interviews, the most specific career commitment on this list. Freshers also get an industry-backed analytics internship, according to the page.",
        "The fee is published in full, including taxes and the instalment split: ₹15,000 to register, then ₹64,900, ₹55,000 and ₹55,000.",
    ],
    check: [
        "At ₹1,89,900 it is the highest certificate fee published here. Big data tools and AI agents are not named, and GenAI is one module rather than a full term.",
        "The Chennai page lists a centre on Nelson Manickam Road, Aminjikarai, and names this program. However, it does not say whether the program runs in a classroom there, so ask before you enrol.",
    ],
    spec: {
        suits: "Graduates and early-career learners who value a written interview commitment",
        length: "6 months on weekdays, 10 months at weekends",
        fee: "₹1,89,900 including taxes; zero-cost EMI",
        career: "10 guaranteed interviews; internship for freshers",
        chennai: "Aminjikarai centre listed on the Chennai page",
    },
};

const EXCELR_P = {
    title: "ExcelR + IITM Pravartak: Data Science Course, Kilpauk",
    short: "ExcelR",
    provider: "ExcelR + IITM Pravartak",
    program: "Data Science Course",
    page: { href: EXCELR, label: "excelr.com" },
    length: "6 months",
    fee: "Not published",
    feeSort: null,
    where: "Centre on Poonamallee High Road, Kilpauk",
    format: "Blended: classroom, instructor-led online and recorded e-learning",
    cert: "IITM Pravartak certificate; ExcelR completion certificate",
    career: "Placement assistance; its page states 150+ corporate partners",
    careerWhat: "A placement cell; the page states 150+ partner corporates and 400+ participants placed",
    rating: "4.8, as shown on its own page (no count)",
    grid: [
        "Python and R",
        "Statistics, regression, ensembles, clustering",
        "ANNs, RNNs, LSTMs, CNNs",
        "LLMs, transformers, ChatGPT, OpenAI API",
        "Not named",
        "Tableau",
        "Spark, PySpark, Databricks, Hadoop",
        "Dedicated MLOps modules",
    ],
    score: ["Partly", "Yes", "Partly", "Yes", "Yes", "No", "Partly"],
    syllabus: [
        "A long module list, numbered past 100. Statistics, hypothesis testing and probability come first, then regression, classification, SVMs, trees, ensembles and boosting, clustering and recommendation systems.",
        "Later modules cover ANNs, RNNs, LSTMs and CNNs, LLMs and transformers, ChatGPT and the OpenAI API, MLOps, Tableau, Spark with PySpark and Databricks, Hadoop, AWS, Azure, and R with dplyr and ggplot2.",
    ],
    edge: [
        "Big data gets real space here: Spark, PySpark, Databricks and Hadoop, plus AWS and Azure. Few Chennai certificate courses go that far into the data platform.",
        "The main certificate carries the IITM Pravartak name. In addition, an optional two-day campus immersion unlocks an add-on IITM Pravartak certification in data science and AI.",
    ],
    check: [
        "No fee is published. Power BI is not named, RAG and AI agents do not appear, and the page names five projects in total.",
        "Live sessions are recorded for later viewing, so ask how much of the six months is taught live in the Kilpauk classroom.",
    ],
    spec: {
        suits: "Learners near Kilpauk who want classroom time and big data tools",
        length: "6 months",
        fee: "Not published",
        career: "Placement cell with 150+ corporate partners",
        chennai: "Kilpauk centre, open daily 10 AM to 7 PM",
    },
};

const FITA_P = {
    title: "FITA Academy: Data Science Course, Seven Chennai Branches",
    short: "FITA Academy",
    provider: "FITA Academy",
    program: "Data Science Course in Chennai",
    page: { href: FITA, label: "fita.in" },
    length: "Not published",
    fee: "Not published",
    feeSort: null,
    where: "Anna Nagar, Velachery, Tambaram, T Nagar, Porur, Thoraipakkam (OMR), Pallikaranai",
    format: "Classroom at any branch, or live online with recordings",
    cert: "FITA Academy certificate",
    career: "Placement assistance; its page says 100%, with no terms shown",
    careerWhat: "Its page states 100% placement training and assistance at the end of the course, and support until a job offer; no terms are published",
    rating: "4.9 on Google, 5,716 ratings, as shown on its own page",
    grid: [
        "Python (SQL named as a tool)",
        "Statistics and machine learning",
        "Deep learning and NLP",
        "GenAI and LLMs in the objectives",
        "Not named",
        "Tableau and Power BI outside the syllabus",
        "Big data named as a skill",
        "MLOps in the objectives",
    ],
    score: ["Partly", "Yes", "Partly", "Yes", "Yes", "No", "Partly"],
    syllabus: [
        "The syllabus covers Python, statistics, machine learning, deep learning and NLP. GenAI, LLMs and MLOps appear in the course objectives rather than as syllabus modules.",
        "SQL and Tableau are named as career tools. Power BI and Apache Spark, however, appear only in the FAQ's tools list.",
    ],
    edge: [
        "Reach is its strength. Seven branches spread across the city, from Anna Nagar and T Nagar to Tambaram, Porur and two points on the OMR side, so most learners have a centre close by.",
    ],
    check: [
        "The page publishes no fee, no duration and no project count. RAG and AI agents are not mentioned either.",
        "The placement wording on the page describes training and support, not a job. So ask what the assistance includes and for how long.",
    ],
    spec: {
        suits: "Beginners who want a branch near home and a classroom routine",
        length: "Not published",
        fee: "Not published",
        career: "Placement training and assistance",
        chennai: "Seven branches across Chennai",
    },
};

const IITM_P = {
    title: "IIT Madras: BS Degree in Data Science and Applications (Online)",
    short: "IIT Madras BS",
    provider: "IIT Madras",
    program: "BS Degree in Data Science and Applications",
    page: { href: IITM_DS, label: "study.iitm.ac.in" },
    length: "4 levels; 1 to 3 years per level",
    fee: "₹3,86,000 to ₹4,50,000 for the full BS",
    feeSort: 386000,
    where: "Online classes; in-person exams at Chennai centres (Avadi and South)",
    format: "Pre-recorded and synchronous sessions, online assignments, invigilated exams",
    cert: "Foundation, diploma, BSc or BS from IIT Madras",
    career: "Placements portal; no description on the page",
    careerWhat: "The program site links a placements overview, partnerships and a placement portal, but the page carries no description of the support",
    rating: "No rating shown on the official pages",
    grid: [
        "Python, Java, PostgreSQL",
        "ML foundations, techniques and practice",
        "Deep learning core at BS level; computer vision",
        "Intro to deep learning and GenAI; an LLM elective",
        "Not named",
        "Business analytics option; no BI tool named",
        "Introduction to big data elective",
        "An MLOps elective",
    ],
    score: ["Partly", "Yes", "Partly", "Partly", "Partly", "Yes", "Partly"],
    syllabus: [
        "Four levels with exits at each. Foundation is 8 courses and 32 credits. The Diploma in Data Science adds ML foundations, ML techniques, ML practice with a project, business data management and tools in data science.",
        "A diploma option pairs an introduction to deep learning and generative AI with a project. Then the BS level adds deep learning and software engineering as core, with electives in LLMs, big data and MLOps.",
    ],
    edge: [
        "It is an IIT Madras degree, not a certificate, and you can exit with a foundation, diploma, BSc or BS. Also, you pay only for the courses you register for each term.",
        "Waivers of 50% to 75% apply by category and family income. As a result, the foundation level, at ₹48,000, is one of the lowest-cost starts on this list.",
    ],
    check: [
        "Classes are online and partly pre-recorded; Chennai is where you sit the invigilated quizzes and end-term exams, at the Avadi and South centres. So it needs self-discipline across several years.",
        "AI agents are not named, and BI tools are not taught by name. The page also shows two duration ranges for the upper levels, so plan on the longer one if you work full time.",
    ],
    spec: {
        suits: "Self-driven learners who want an IIT Madras degree at their own pace",
        length: "Foundation 1 to 3 years; each further level 1 to 3 years",
        fee: "₹48,000 foundation; ₹3,86,000 to ₹4,50,000 for the BS; waivers by income",
        career: "Placement portal and partnerships; support not described on the page",
        chennai: "Online; exams at Chennai centres in Avadi and South Chennai",
    },
};

const UPGRAD_P = {
    title: "upGrad Learning Support Centre: Data Science Course, Porur",
    short: "upGrad Porur",
    provider: "upGrad",
    program: "Data Science Course (Advanced Certificate in Data Science)",
    page: { href: UPGRAD, label: "upgrad.com" },
    length: "6 months (the FAQ says 4 to 6)",
    fee: "₹1,49,000 (FAQ; subject to offers)",
    feeSort: 149000,
    where: "Learning support centre in Rajagopal Nagar, Porur",
    format: "Offline, classroom-based, mentor-led; morning, evening and weekend batches",
    cert: "upGrad certificate; optional IIIT Bangalore add-on via a masterclass",
    career: "Career support and placement assistance; 1,200+ hiring partners",
    careerWhat: "Career support and placement assistance through a placement cell; the page states 1,200+ hiring partners and 6,000+ career transitions",
    rating: "No rating shown on the page",
    grid: [
        "Python; SQL with Azure",
        "Statistics, probability, machine learning",
        "CNNs, RNNs, LSTMs; NLP not named",
        "RAG, LLM workflows, prompt engineering",
        "Not named",
        "Excel, Power BI and Tableau",
        "Not named",
        "Flask, Streamlit, Gradio, cloud",
    ],
    score: ["Partly", "Partly", "Partly", "Yes", "Yes", "Partly", "Partly"],
    syllabus: [
        "Six modules: Excel with GenAI for analytics, Power BI and Tableau, SQL with Azure integration, Python for data analysis, statistics and probability, and AI and machine learning.",
        "The last module carries the advanced material: CNNs, RNNs and LSTMs, RAG, LLM workflows, prompt engineering, and deploying models with Flask, Streamlit and Gradio.",
    ],
    edge: [
        "It is fully classroom-based, in Porur, with the centre open all seven days from 10 AM to 8 PM. So for west Chennai learners near Porur, Ramapuram or Valasaravakkam, it is a rare in-person option.",
    ],
    check: [
        "The page gives two answers in places: 6 months in one section and 4 to 6 in the FAQ, and 15+ live projects in one section against 8 to 12 in another.",
        "The fee of ₹1,49,000 depends on offers, and GST is not mentioned. Also, no university partner is named for the main certificate; the IIIT Bangalore certificate is an add-on.",
    ],
    spec: {
        suits: "West Chennai learners who want a full classroom course with BI and ML",
        length: "4 to 6 months",
        fee: "₹1,49,000 per the FAQ; scholarships up to 50% for eligible learners",
        career: "Placement assistance via a cell tied to 1,200+ hiring partners",
        chennai: "Porur centre, open daily",
    },
};

const SLA_P = {
    title: "SLA Institute: Data Science Course, KK Nagar and Navalur",
    short: "SLA Institute",
    provider: "SLA Institute (Softlogic)",
    program: "Data Science Course in Chennai",
    page: { href: SLA, label: "slainstitute.com" },
    length: "2 to 3 months",
    fee: "₹25,000 to ₹50,000 range (FAQ)",
    feeSort: 25000,
    where: "KK Nagar (PT Rajan Salai) and Navalur on OMR",
    format: "Classroom, live online or hybrid; weekday batches add aptitude and communication",
    cert: "Softlogic certificate of completion",
    career: "Placement support; its page states 1000+ hiring partners",
    careerWhat: "Placement support that its page describes as lifelong, with 1000+ hiring partners stated; a placement-rate counter on the page displayed 0% when we read it, so ask for the actual figure",
    rating: "4.90/5 from 3,024 reviews, as shown on its own page",
    grid: [
        "R; Python not in the syllabus",
        "Statistics, regression, time series, clustering",
        "Not in the syllabus",
        "Not named",
        "Not named",
        "Tableau",
        "Not in the syllabus",
        "Not named",
    ],
    score: ["No", "Partly", "Partly", "Yes", "Yes", "Partly", "Partly"],
    syllabus: [
        "An analytics-first syllabus built on R: statistics and probability, visualisation, regression and logistic regression, market basket analysis, time series, decision trees, K-means clustering and Tableau with R integration.",
    ],
    edge: [
        "It is short, with two Chennai addresses: KK Nagar in the south-west and Navalur on OMR. Also, weekday batches pair two hours of technical training with an hour each of aptitude and communication.",
    ],
    check: [
        "Python, deep learning, NLP, SQL and GenAI are not in the syllabus, though the page's project list includes deep learning image classification. So treat it as an analytics starter, not a full data science track.",
    ],
    spec: {
        suits: "Beginners who want a short R and Tableau starter with soft-skills practice",
        length: "2 to 3 months",
        fee: "₹25,000 to ₹50,000 range, per the FAQ",
        career: "Placement support; 1000+ hiring partners stated on its page",
        chennai: "KK Nagar and Navalur (OMR)",
    },
};

/* ---------- ranking: most Yes, then fewest No, then GenAI, then projects and career help, then credential ---------- */
const PROGS = [LEARNBAY, CMI, GUVI_P, BIA_P, IMARTICUS_P, EXCELR_P, FITA_P, IITM_P, UPGRAD_P, SLA_P].map((pr, i) => ({
    ...pr,
    title: `${i + 1}. ${pr.title}`,
}));
const N = PROGS.length;
const count = (pr, v) => pr.score.filter((s) => s === v).length;
// the order above must follow the scorecard (Yes count, then fewest No); Learnbay must be the only all-Yes row
(() => {
    const full = PROGS.filter((pr) => count(pr, "Yes") === 7);
    if (full.length !== 1 || full[0].short !== "Learnbay")
        throw new Error("ds-chennai blog: Learnbay must be the only all-Yes row");
    for (let i = 1; i < N; i++) {
        const x = PROGS[i - 1], y = PROGS[i];
        const ok = count(x, "Yes") > count(y, "Yes") || (count(x, "Yes") === count(y, "Yes") && count(x, "No") <= count(y, "No"));
        if (!ok)
            throw new Error(`ds-chennai blog: ranking out of order at ${y.short}`);
    }
})();
const rid = (pr) => slug(pr.title);
const by = (short) => PROGS.find((pr) => pr.short === short);
const LB = PROGS[0];
const NEXT_YES = Math.max(...PROGS.slice(1).map((pr) => count(pr, "Yes")));
const AGENTS = PROGS.filter((pr) => pr.grid[4] !== "Not named").length;
const FEE_PUBLISHED = PROGS.filter((pr) => pr.feeSort !== null).length;

const table = (head, rows, caption, highlight = [0]) => ({
    type: "table",
    head,
    rows,
    ...(highlight ? { highlight } : {}),
    ...(caption ? { caption } : {}),
});

/* ---------- headings (ids feed the facts strip and the jump links) ---------- */
const H_LIST = "Best Data Science Course in Chennai: The 10 Programs Side by Side";
const H_SCORE = "Seven Tests We Put to Every Chennai Data Science Program";
const H_SYLLABUS = "Syllabus Depth: Statistics, GenAI and the Data Platform, Course by Course";
const H_FEES = "What Each Program Costs and How Long It Takes";
const H_REVIEWS = "The 10 Programs Reviewed: Strengths and Caveats";
const H_PLACEMENT = "Career Help Compared: What the Wording Actually Promises";
const H_MARKET = "Chennai's Data Jobs in 2027: Capability Centres, Logistics and Payments";
const H_FORMAT = "Campus, Classroom or Live Online: Getting to Class in Chennai";
const H_VERDICT = "Our Verdict: Picking the Best Data Science Course in Chennai for You";

/* ---------- top of the article ---------- */

const answer = quick("For most working professionals, the <strong>best data science course in Chennai</strong> for 2027 is Learnbay's Data Science and GenAI Program: 9 months of live classes, GenAI and AI agents beside statistics and ML, and optional labs in Nungambakkam. Want a degree instead? CMI's M.Sc. and IIT Madras's online BS lead that route.");

const quickFacts = table(["Quick fact", "What we found"], [
    ["Programs compared", `${N}, each read on its official page on ${READ}`],
    ["Lowest published price", "SLA Institute's ₹25,000 to ₹50,000 range, for a 2 to 3 month R and Tableau course"],
    ["Highest published price", "CMI's M.Sc.: ₹2,50,000 a semester, or ₹10,00,000 in tuition over two years"],
    ["Fees published", `${FEE_PUBLISHED} of ${N}; ExcelR, Boston Institute of Analytics and FITA Academy show none`],
    ["Name AI agents in the syllabus", `${AGENTS} of ${N}: Learnbay, HCL GUVI and Boston Institute of Analytics; only Learnbay names MCP`],
    ["Taught fully online", "HCL GUVI; IIT Madras's BS also teaches online and meets in Chennai only for exams"],
    ["Guaranteed job", "None of the ten describes one; Imarticus states 10 guaranteed interviews"],
    ["Learnbay per live hour", "About ₹566 with GST (₹1,41,600 over 250+ live hours)"],
], `Read from each provider's official page on ${READ}.`, null);

const intro = [
    h2("How We Built This Chennai Shortlist", "How we built it"),
    p("Search for a data science course in this city and you get two kinds of results. First, a degree from an institution with a national name. Second, a branch institute offering placement help within a few months."),
    p("Both can be the right call. The trouble is that the two are rarely compared on the same terms, so a learner in Velachery or Anna Nagar ends up weighing a brochure against a prospectus."),
    p(`So we read ${N} programs that you can join in or from Chennai, module by module: two degrees, Learnbay, and seven certificate programs from institutes with a Chennai centre or a Chennai-based certifier.`),
    p("For each one we noted what the syllabus names, where in the city it meets, what it costs and what its career help says in writing. We also checked two more Chennai classrooms on 10 December 2026."),
    p("One test mattered more than the rest in 2027. Does the course reach generative AI and agents while still teaching statistics, SQL and machine learning properly? After all, Chennai employers now ask for both."),
];

const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `The ${N} Chennai programs in brief, before the tables.`,
    featured: {
        need: "Top pick for working professionals",
        name: "Learnbay Data Science and GenAI Program",
        why: "Statistics, ML, BI tools, big data, GenAI and MCP-based agents in one live program, with 8 to 15 industry projects, a dedicated project mentor and optional lab sessions at the Nungambakkam centre.",
        href: `#${rid(LB)}`,
        facts: ["9 months, 250+ live hours", "25 seats per batch", "No-cost EMI over 6, 9 or 12 months"],
        logos: [],
        cta: "Book Live Demo Session",
    },
    picks: [
        {
            need: "If you can study full time for a master's",
            name: "Chennai Mathematical Institute",
            why: "A two-year M.Sc. at Siruseri, heavy on mathematics, statistics and ML, at ₹2,50,000 a semester with income-based waivers.",
            href: `#${rid(by("CMI"))}`,
        },
        {
            need: "If you want an IIT Madras degree at your own pace",
            name: "IIT Madras BS in Data Science",
            why: "Online classes with exams at Chennai centres, and exits at foundation, diploma, BSc or BS level.",
            href: `#${rid(by("IIT Madras BS"))}`,
        },
    ],
    found: [
        `Only ${AGENTS} of the ${N} syllabi name AI agents, and only one (Learnbay's) names MCP. Most Chennai courses, in contrast, stop GenAI at prompting or an introduction to LLMs.`,
        "Three of the ten publish no fee at all, and two more state theirs with conditions attached.",
        "Placement wording ranges from interview commitments to general assistance. Still, none of the ten describes a guaranteed job.",
    ],
    foot: "Read each review for what to check with the institute before you pay.",
};

const roi = {
    type: "roiForm",
    eyebrow: "Data Science · Salary & ROI",
    title: "What could a data role pay you in Chennai?",
    stats: [
        { value: "₹11.7 LPA", label: "Average data scientist pay in Chennai on Indeed (18 salaries)" },
        { value: "₹20.6 LPA", label: "PayPal's average for Chennai data scientists on Indeed" },
    ],
    source: { text: "Indeed India, updated 20 Nov 2026", href: `#${slug(H_MARKET)}` },
};

/* ---------- side by side ---------- */

const sideBySide = [
    h2(H_LIST, `Top ${N} compared`),
    quick("Learnbay ranks first, the only program meeting all seven tests: GenAI and agents plus the full data science core, taught live beside a job. CMI ranks second for a full-time degree, HCL GUVI third online."),
    table(["#", "Program", "Where in Chennai", "Length", "Fee as listed", "Certificate", "Career help"], PROGS.map((pr, i) => [String(i + 1), `${pr.provider}: ${pr.program}`, pr.where, pr.length, pr.fee, pr.cert, pr.career]), `As listed on each official page, read on ${READ}. Fee notes and caveats are in each review.`),
    note("How the order was set", `each program was scored on seven tests, from GenAI depth to Chennai access. The order follows the number of tests met in full. <a href="#${slug(H_SCORE)}">The tests and the scorecard are below</a>.`),
    p("Three things stand out in the table. First, the two degrees, CMI and IIT Madras, are long and rigorous but light on GenAI. Second, the branch institutes are close to home but often quiet on fees and syllabus depth."),
    p("Third, Learnbay sits between them: a certificate program with degree-level breadth, taught live, with a centre in the city for the sessions that work better face to face."),
    {
        type: "topPick",
        badge: "#1 for 2027 · Learner Rated 4.7",
        title: "Learnbay Data Science and GenAI Program",
        html: "Built for <strong>graduates and working professionals</strong> who want statistics, machine learning, BI and big data alongside GenAI and AI agents, taught live, with industry projects and placement assistance.",
        points: [
            "250+ hours of live classes, 25 seats per batch",
            "Python, statistics, ML, NLP, Power BI, Tableau, SQL, Hadoop and Spark",
            "GenAI with RAG and fine-tuning; agents with MCP",
            "8 to 15 live industry projects and 2 to 3 capstones",
            "Course completion and capstone certificates",
            "Optional classroom labs in Nungambakkam",
        ],
        primary: "Book Live Demo Session",
        secondary: { label: "Chennai Fees & Nungambakkam Lab", href: CITY },
        rating: "4.7 on Google",
        download: "Download syllabus",
    },
];

/* ---------- scorecard ---------- */

const CRITERIA = ["GenAI and agents", "Core data science", "Data platform", "Live teaching", "Chennai access", "Fee transparency", "Projects and career help"];

const scorecard = [
    h2(H_SCORE, "How we scored"),
    quick(`Learnbay is the only program that fully meets all seven tests. The nearest, CMI, fully meets ${NEXT_YES}; it misses on GenAI and describes no placement service. Every verdict comes from the provider's own page, read on ${READ}.`),
    p("We scored what each page publishes, not what a counsellor might add on a call. The seven tests:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "GenAI and agents.", html: "LLMs, RAG and AI agents named as modules, not only as a line in the objectives.", cross: false },
            { title: "Core data science.", html: "Statistics, machine learning, deep learning and NLP all in the syllabus.", cross: false },
            { title: "Data platform.", html: "SQL, a BI or visualisation tool, and big data tools such as Spark or a cloud warehouse.", cross: false },
            { title: "Live teaching.", html: "Real-time classes with an instructor, rather than recordings with exams.", cross: false },
            { title: "Chennai access.", html: "A campus or centre in the city with a published address, for classes or labs.", cross: false },
            { title: "Fee transparency.", html: "A stated rupee price, with taxes made clear.", cross: false },
            { title: "Projects and career help.", html: "Named projects or capstones and a specific description of the support you get.", cross: false },
        ],
    },
    table(["Program", ...CRITERIA], PROGS.map((pr) => [pr.short, ...pr.score]), "Yes: fully met. Partly: some of it, or stated with conditions. No: not found on the official page. Ties are broken by the fewest No verdicts, then GenAI depth, then projects and career help, then the credential."),
    p("Two patterns explain most of the table. The degrees score well on depth, teaching and fees, but not on GenAI. The branch institutes, on the other hand, score well on access and live classes but often publish no fee."),
    p("If one test matters more to you, read down that column instead of across. For example, a full-time student can ignore live teaching, while a learner on OMR may care about Chennai access above all."),
    p("No test here relies on a university name. Instead, the credential is only the last tie-breaker, so a brand cannot stand in for missing syllabus depth."),
    note("Our method", "where a page contradicts itself on duration, projects or fees, we took the figure in the main section and flagged the conflict in that program's review."),
];

/* ---------- syllabus grid ---------- */

const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick("Every program teaches Python or R, statistics and machine learning. The gaps open further along: three syllabi name AI agents, two do not name generative AI at all, and three name no big data tool."),
    p("Read the grid from left to right. The left columns are the core every data scientist is tested on, while the right columns are where a 2027 syllabus separates from one written a few years ago."),
    table(["Program", "Python and SQL", "Statistics and ML", "Deep learning and NLP", "LLMs and RAG", "AI agents", "BI dashboards", "Big data", "Deployment"], PROGS.map((pr) => [pr.short, ...pr.grid]), `Taken from each published syllabus or module list, read on ${READ}. "Not named" means the official page does not list it.`),
    p("Four findings from the grid."),
    p("<strong>Agents are still rare.</strong> Learnbay, HCL GUVI and Boston Institute of Analytics name AI agents. But Learnbay alone names the frameworks and protocols behind them: AutoGen, CrewAI, LangGraph, MCP, ACP and A2A."),
    p("<strong>GenAI often stops early.</strong> At ExcelR, for example, the GenAI modules cover LLMs, transformers and the OpenAI API. At FITA Academy, GenAI sits in the objectives rather than the syllabus. SLA Institute and CMI do not name it."),
    p("<strong>The data platform splits the field.</strong> Learnbay, CMI, ExcelR and Boston Institute of Analytics teach a big data tool, and HCL GUVI and IIT Madras touch on it. upGrad and Imarticus, however, stop at Power BI and Tableau."),
    p("<strong>Deployment has moved.</strong> Older syllabi deploy a model with Flask. Newer ones also add LLMOps, Docker, FastAPI or a cloud AI service. So ask which one you will actually ship by the end."),
    h3("Depth, Not Topic Lists: Where Each Syllabus Stops"),
    p("A topic name says little about depth. So this table reads how far each syllabus goes in GenAI, how many live hours the page states, and how many projects it names."),
    table(["Program", "Where GenAI stops", "Live hours stated", "Projects and capstones stated"], [
        ["Learnbay", "RAG, fine-tuning, LLMOps, then agents with LangGraph, CrewAI, AutoGen and MCP", "250+ (program page)", "8 to 15 live industry projects, 2 to 3 capstones, a project mentor per group"],
        ["CMI", "Not named; NLP and vision electives", "Full-time M.Sc. (hours not comparable)", "An industry project among the electives"],
        ["HCL GUVI", "RAG and LangChain; agents inside the applied GenAI module", "Hours per module shown; live share not stated", "Eleven named projects"],
        ["Boston Institute of Analytics", "RAG and agentic AI named; no agent framework named", "200+ hours of learning; live share not stated", "15+ case studies and capstones"],
        ["Imarticus Learning", "One GenAI module for data professionals", "300+ hours of live sessions", "Project bootcamp; ten sample capstones"],
        ["ExcelR", "LLMs, transformers and the OpenAI API", "Not stated", "Five projects named"],
        ["FITA Academy", "GenAI and LLMs in the objectives only", "Not published", "Not published"],
        ["IIT Madras BS", "Intro to deep learning and GenAI; an LLM elective", "Partly pre-recorded; not stated", "Projects inside diploma courses"],
        ["upGrad Porur", "RAG and LLM workflows in the last module", "Not stated", "15+ or 8 to 12 live projects (page gives both)"],
        ["SLA Institute", "Not in the syllabus", "Not published", "A project list, including image classification"],
    ], `Read from each official page on ${READ}. "Not stated" means the page gives no figure.`),
    p("<strong>Why depth decides interviews.</strong> A Chennai panel will usually not stop at a definition of RAG. Instead, it often asks you to walk through one project: how you chunked the documents, how you measured retrieval, and what failed first."),
    p("That follow-up is where a one-session topic falls apart. In practice, a learner who built and debugged a RAG pipeline, then deployed it, can answer three levels of questions. A learner who watched a demo can answer one."),
    p("The same holds for the classic core. For instance, payments and logistics panels commonly still ask about hypothesis tests, class imbalance and time series. So a syllabus that adds GenAI by cutting statistics trades one round for another."),
    note("Quick tip", "ask any institute for the module list with hours against each module. HCL GUVI already publishes this. A module that gets two hours is an introduction, whatever its title says."),
    {
        type: "report",
        kind: "PDF",
        title: "See the Learnbay data science syllabus in full",
        text: "Every module of the Data Science and GenAI Program as a PDF, from Python and statistics to RAG, agents, Power BI, SQL and Spark.",
        cta: "Download syllabus",
    },
];

/* ---------- fees and time ---------- */

const fees = [
    h2(H_FEES, "Fees and duration"),
    quick("Published prices run from about ₹25,000 for a short starter to ₹10,00,000 in tuition for CMI's M.Sc. Most certificates cost ₹1,14,999 to ₹1,89,900. Learnbay is ₹1,20,000 + 18% GST for 9 months."),
    table(["Program", "Fee as listed", "Length", "Format"], [...PROGS].sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity)).map((pr) => [pr.short, pr.fee, pr.length, pr.format]), `Lowest published fee first; programs with no published fee last. IIT Madras is shown at its full-BS figure; its foundation level alone is ₹48,000. Read on ${READ}.`, null),
    p("The headline fee tells you less than what it buys. A 2-month starter and a 9-month program are not buying the same thing, so divide by the live hours, then check the topics."),
    p("Learnbay's fee comes to ₹1,41,600 with GST. Spread over 250+ live hours, projects and a 3-year Flexi Pass, that is in line with the six-month certificates here that cost about the same."),
    p("Watch the conditions too. For example, HCL GUVI shows a struck-through price beside its offer. upGrad says its fee depends on current offers, and SLA Institute gives a range in its FAQ, not a price."),
    p("For the degrees, however, waivers change the maths. IIT Madras offers 50% to 75% by category and family income. CMI offers 40% up to ₹8 lakh of family income and 25% up to ₹12 lakh."),
    h3("Why the Lowest Fee Can Cost More"),
    p("A low fee is only good value if the teaching, projects and support are still there. Otherwise you pay twice: once for the short course, then again for the program that fills its gaps."),
    p("Cost per live hour is the cleanest way to compare. So we divided each published fee by the live hours its page states, where it states both:"),
    table(["Program", "Fee with tax", "Live hours stated", "Cost per live hour"], [
        ["Learnbay", "₹1,41,600 (₹1,20,000 + 18% GST)", "250+ (program page)", "About ₹566 or less"],
        ["Imarticus Learning", "₹1,89,900, taxes included", "300+", "About ₹633 or less"],
        ["DataMites, Chennai (checked, not ranked)", "₹68,822 live virtual, ₹74,610 classroom (offer prices); GST not mentioned", "About 104 (13 weeks at 8 live hours)", "About ₹662 to ₹717"],
        ["HCL GUVI", "₹1,14,999, GST included", "Total live hours not stated", "Cannot be worked out"],
        ["Other ranked programs", "Fee or live hours not published", "Not stated", "Cannot be worked out"],
    ], "Fees and hours from each official page: Learnbay, Imarticus and HCL GUVI read 9 Dec 2026; DataMites read 10 Dec 2026. Learnbay's 250+ hours are from its program page."),
    p("Learnbay's figure is the lowest of the three that can be worked out. Even so, an hour is only worth what it teaches, so read this table beside the depth table above."),
    p("Four things a low fee can leave out, whoever runs the course:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Live teaching.", html: "Recorded videos cannot answer a question about your model. Ask what share of the hours is live.", cross: true },
            { title: "Projects and a mentor.", html: "Without named projects and someone who reviews them, you leave with notes, not a portfolio.", cross: true },
            { title: "Placement terms.", html: "Career help with no written terms is hard to hold anyone to.", cross: true },
            { title: "Access time.", html: "Short access means a busy quarter at work can cost you the course.", cross: true },
        ],
    },
    h3("What You Get for Learnbay's Fee"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "250+ live hours.", html: "Instructor-led classes on weekday evenings or weekend mornings, as the program page states.", cross: false },
            { title: "25 seats per batch.", html: "Small batches, so questions get answered in class.", cross: false },
            { title: "A dedicated project mentor.", html: "8 to 15 live industry projects and 2 to 3 capstones, reviewed in small groups.", cross: false },
            { title: "Domain electives and AI Co-Lab.", html: "BFSI, healthcare, supply chain and more, plus project work with AI startups.", cross: false },
            { title: "3-year Flexi Pass.", html: "Retake missed modules in a later batch if work gets heavy.", cross: false },
            { title: "Completion and capstone certificates.", html: "A course completion certificate and a capstone project certificate.", cross: false },
            { title: "Career services.", html: "Mock interviews, referrals and interview calls through 350+ hiring partners, after a 70% course score.", cross: false },
            { title: "No-cost EMI.", html: "Over 6, 9 or 12 months, on ₹1,20,000 + 18% GST.", cross: false },
        ],
    },
    note("Who should not pick Learnbay", "if you can study full time for two years and want research-level maths, CMI fits better. Likewise, if you only want to test your interest, a short starter course is enough."),
    p(`For a wider view of what programs charge across the country, see our guide to ${a(B("data-science-course-fees-in-india"), "data science course fees in India")}.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee shaping your shortlist?",
        text: "Learnbay's Data Science and GenAI Program is ₹1,20,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. Get your exact payable amount on a short call.",
        points: ["No-cost EMI", "Total with GST", "Scholarship check"],
        cta: "Get My EMI Plan",
    },
];

/* ---------- reviews ---------- */

const official = (pr) => p(`<span class="arc-official">${pr.page.internal ? "Program page" : "Official page"}: ${pr.page.internal ? a(pr.page.href, pr.page.label) : ext(pr.page.href, pr.page.label)}</span>`);

const labelled = (label, paras) => paras.map((t, i) => p(i === 0 ? `<strong>${label}</strong> ${t}` : t));

const reviewBlocks = (() => {
    const out = [
        h2(H_REVIEWS, `The ${N} reviews`),
        quick("Each review sets out what the syllabus covers, where the program stands out and what to confirm with the institute before you pay."),
        { type: "chips", label: "Go to a review", items: PROGS.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: `#${rid(pr)}` })) },
    ];
    PROGS.forEach((pr, i) => {
        out.push(h3(pr.title), official(pr));
        if (i === 0) {
            out.push({
                type: "takeaways",
                title: "Why Learnbay ranks first in Chennai",
                items: [
                    "The only program here that meets all seven of our tests.",
                    "250+ hours of live classes, as the program page states, with 25 seats per batch.",
                    "Statistics, ML, NLP, Power BI, Tableau, SQL, Hadoop and Spark in one syllabus, plus GenAI and agents.",
                    "The only syllabus on the list that names MCP, alongside AutoGen, CrewAI and LangGraph.",
                    "8 to 15 live industry projects, 2 to 3 capstones, a dedicated project mentor and domain electives.",
                    "Course completion and capstone certificates, and a 4.7 rating on Google.",
                    "Live online classes, with optional labs and counselling at the Nungambakkam centre.",
                ],
            });
        }
        out.push(...labelled("What the syllabus covers.", pr.syllabus), ...labelled("Where it stands out.", pr.edge), ...labelled("Check before you enrol.", pr.check), {
            type: "spec",
            items: [
                { k: "Suits", v: pr.spec.suits },
                { k: "Length", v: pr.spec.length },
                { k: "Fee", v: pr.spec.fee },
                { k: "Career help", v: pr.spec.career },
                { k: "In Chennai", v: pr.spec.chennai },
            ],
        });
        if (i === 0) {
            out.push({
                type: "cityCta",
                title: "Studying from Chennai?",
                text: "The Chennai page has this program's fee, EMI options and batch timings, plus directions to the Nungambakkam centre for lab sessions and counselling.",
                points: ["Live online, weekday or weekend", "No-cost EMI over 6, 9 or 12 months", "Optional labs on Haddows Road"],
                href: CITY,
                cta: "See Chennai fees, lab & demo",
            });
        }
        if (i === 2) {
            out.push({
                type: "demoCta",
                lead: "compare",
                title: "Torn between a degree and a live program?",
                text: "Name the two programs on your list. A counsellor sets them beside Learnbay on one call: syllabus, projects, fees and career support.",
                points: ["Module-by-module comparison", "Fees and EMI side by side", "About 15 minutes"],
                cta: "Compare My Shortlist",
            });
        }
        if (i === 5) {
            out.push({
                type: "skillGapCta",
                title: "Not sure which level suits you?",
                text: "A 10-minute online test shows where your skills stand against Chennai's data roles, so you can rule out courses that start too low or too high.",
                cta: "Check Your Skill Gap",
                formLocation: "blog_review_skillgap",
            });
        }
    });
    return out;
})();

/* ---------- degree or certificate ---------- */

const routes = [
    h2("Degree, Certificate or Short Course: Three Routes Through Chennai", "Three routes"),
    quick("Choose a degree if you have years and want the deepest maths. Choose a live certificate program if you need a job-ready skill set within a year while working. Choose a short course only to test your interest."),
    table(["Route", "Chennai examples", "Time", "Best for", "Watch out for"], [
        ["Full-time master's", "CMI M.Sc. in Data Science", "2 years", "Graduates with strong maths, aiming at research-heavy or quant roles", "No income for two years; GenAI not named"],
        ["Online degree", "IIT Madras BS in Data Science", "Several years, level by level", "Self-driven learners who want an IIT degree", "Partly pre-recorded; long timeline beside a job"],
        ["Live certificate program", "Learnbay, HCL GUVI, Imarticus, Boston Institute of Analytics", "4 to 10 months", "Working professionals and graduates switching roles", "Depth varies; check GenAI and projects"],
        ["Branch course", "ExcelR, FITA Academy, upGrad Porur", "4 to 6 months", "Learners who want a nearby classroom", "Fees and project counts often unpublished"],
        ["Short starter", "SLA Institute", "2 to 3 months", "Testing interest before a longer course", "Too narrow to carry an interview"],
    ], undefined, null),
    p("The degree routes buy credibility and depth, at the cost of time. A CMI graduate leaves with a rigorous M.Sc., while an IIT Madras BS graduate leaves with an IIT degree earned around a job."),
    p("Yet neither puts the 2027 stack first: RAG, agents, LLMOps and BI dashboards built for a business audience. So a degree holder may still need a short applied course on top."),
    p("A live certificate program reverses the trade. It is shorter and more applied, but its value depends on depth and projects. That is why this comparison reads every syllabus rather than the course title."),
    p(`Unsure whether you want data science at all, or analytics? Our guide to ${a(`${B("best-data-analytics-course-in-india")}#data-science-vs-data-analytics-which-should-you-start-with`, "data science vs data analytics")} sets out the difference in work and pay.`),
];

/* ---------- career help ---------- */

const placement = [
    h2(H_PLACEMENT, "Career help compared"),
    quick("No program here describes a guaranteed job. Imarticus comes closest with 10 guaranteed interviews. Learnbay offers interview calls through 350+ hiring partners, with mock interviews and referrals, once you score 70% in course tasks and projects."),
    table(["Program", "Label on the page", "What the page says you get"], PROGS.map((pr) => [pr.short, pr.career, pr.careerWhat]), `Wording as published on each official page, read on ${READ}.`),
    p("Career help comes in four grades, so the words on a page tell you which one you are buying."),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Training only.", html: "Resume workshops and mock interviews, with no introductions to employers.", cross: false },
            { title: "Referrals.", html: "Your profile goes to hiring partners; interviews depend on the partner.", cross: false },
            { title: "Interview commitments.", html: "A stated number of interviews, such as Imarticus's 10, or interview calls through a named partner network.", cross: false },
            { title: "Job guarantee.", html: "A promised offer, usually with conditions. None of the ten programs here describes one.", cross: false },
        ],
    },
    p("Wording such as \"100% placement assistance\" sits in the first or second grade. It means everyone gets the help, not that everyone gets placed. So ask for the help in writing, with its duration."),
    p("The degrees are different again. CMI's programme section and IIT Madras's main page describe no placement service, though both institutions run placement pages. As a result, graduates largely run their own search, helped by the institution's name."),
    p(`To rehearse for the rounds these programs prepare you for, work through our ${a(B("data-science-interview-questions"), "data science interview questions")} with model answers.`),
    {
        type: "demoCta",
        title: "See how Learnbay's career support works",
        text: "In a live demo, a counsellor walks you through mock interviews, referrals and the 350+ hiring partner network behind the interview calls.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];

/* ---------- market ---------- */

const market = [
    h2(H_MARKET, "Chennai data jobs"),
    quick("Global capability centres drive Chennai's data hiring; they took 38% of the city's 2025 office leasing. Indeed puts average data scientist pay here at about ₹11.7 LPA, highest at payments, research and banking firms."),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "400+",
                text: "global capability centres operate in Chennai, employing more than 2.1 lakh people.",
                source: `${ext(AIM, "Analytics India Magazine")}, Sep 2026`,
            },
            {
                value: "38%",
                text: "of the 9.1 million sq ft of office space leased in Chennai in 2025 went to capability centres; OMR Zone 1 took 36% of all leasing.",
                source: `${ext(SAVILLS, "Savills India")}, Office Year-End 2025`,
            },
            {
                value: "₹11.7 LPA",
                text: "average data scientist pay in Chennai, from 18 salaries reported to Indeed (₹11,71,226 a year).",
                source: `${ext(INDEED, "Indeed India")}, updated 20 Nov 2026`,
            },
            {
                value: "400+",
                text: "home-grown AI and ML models built at Ingram Micro, whose Chennai centre of 500+ people works as a hub for AI, data and engineering.",
                source: `${ext(INGRAM, "DT Next")}, Jun 2026`,
            },
        ],
    },
    p("The mix of employers matters for your course choice, because Chennai's data work is spread across payments, logistics, research, media and manufacturing, not concentrated in one sector."),
    table(["Employer", "Sector", "Average data scientist pay in Chennai"], [
        ["PayPal", "Payments", "₹20,58,333 a year"],
        ["Kantar", "Market research", "₹18,14,286 a year"],
        ["Société Générale", "Banking", "₹15,60,833 a year"],
        ["codemantra", "Publishing technology", "₹15,00,000 a year"],
        ["Condé Nast", "Media", "₹15,00,000 a year"],
        ["Verizon", "Telecom", "₹15,00,000 a year"],
    ], "Top-paying Chennai employers for data scientists on Indeed, from job postings over the past 36 months; read 9 December 2026. Market figures, not Learnbay outcomes.", null),
    p(`Data volumes can be large. Lloyd's List Intelligence runs a Chennai centre that cleans and delivers over one billion maritime data points a day, as ${ext(LLI, "DT Next reported in Nov 2025")}.`),
    p("That is why the data platform column in our grid matters here. For example, a learner who has only used Pandas on a laptop will struggle to talk about Spark, SQL performance or monitoring a feed in an interview."),
    p("It also explains the GenAI column. Capability centres such as Ingram Micro's build AI models in-house, so their data roles now include LLM work alongside classic ML."),
    p(`These are market figures for the whole city, not outcomes from any course. For national pay by role and experience, see our guide to the ${a(`${B("best-data-science-course-in-india")}#how-much-can-a-data-scientist-earn-in-india-in-2027`, "data scientist salary in India")}.`),
];

/* ---------- format ---------- */

const format = [
    h2(H_FORMAT, "Campus or online"),
    quick("Eight of the ten list a campus or centre in Chennai. HCL GUVI teaches fully online, and IIT Madras meets in Chennai only for exams. Learnbay teaches live online and runs optional labs and counselling in Nungambakkam."),
    table(["Program", "Where it meets in Chennai", "How classes run"], PROGS.map((pr) => [pr.short, pr.where, pr.format]), `From each official page, read on ${READ}.`),
    p("Geography decides more than people expect. Chennai's offices cluster on OMR, while many learners live in Anna Nagar, Porur, Tambaram or the north. So an evening class across town can cost two hours of travel."),
    p("That is the case for live online classes: you keep the instructor and the questions, but lose the commute. A classroom, on the other hand, offers discipline. Some learners only keep going with a room to walk into."),
    p("Learnbay splits the two. Classes run live online, Monday to Thursday from 8:00 PM IST or on weekend mornings. Meanwhile, the Nungambakkam centre on Haddows Road takes lab sessions and counselling visits by appointment."),
    p("The centre is about a kilometre from Thousand Lights metro on the Blue Line, which runs from the airport to Wimco Nagar. It opens 10 AM to 6 PM on weekdays and until 3 PM on Saturday."),
];

/* ---------- ratings ---------- */

const ratings = [
    h2("Learner Ratings: What Each Score Measures", "Learner ratings"),
    quick("Learnbay holds 4.7 on Google, and its Chennai listing shows 4.5 from 43 reviews. Several institutes display scores of 4.8 to 4.9 on their own pages, which you should check against the platform itself."),
    table(["Provider", "Rating as found"], PROGS.map((pr) => [pr.provider, pr.rating]), `Learnbay's Chennai listing read on 4 December 2026; other ratings as displayed on the official pages on ${READ}.`),
    p("A score shown on an institute's own website is a claim, not a listing. So open the Google listing for the branch you would attend and read the recent reviews about data science, not every course."),
    p("Review counts also matter as much as the average. A 4.9 from a few dozen reviews says less than a 4.5 from hundreds, especially since branch institutes collect reviews across all their courses."),
];

/* ---------- by background ---------- */

const background = [
    h2("Which Program Fits Your Background", "By background"),
    quick("Start from where you are now. A developer needs statistics and modelling; a business analyst needs Python and ML; a fresh graduate needs projects that prove the skills."),
    table(["Where you are now", "What you already have", "What to add first", "Programs that fit"], [
        ["Developer or tester in an OMR services firm", "Code, Git, SQL basics", "Statistics, ML, then RAG and agents", "Learnbay, HCL GUVI"],
        ["Business or MIS analyst", "Excel, reporting, domain sense", "Python, SQL depth, ML", "Learnbay, Imarticus, upGrad Porur"],
        ["Engineering or science graduate", "Maths, some programming", "Projects and a portfolio", "Learnbay, CMI, Boston Institute of Analytics"],
        ["Commerce or arts graduate", "Domain knowledge", "Python from scratch, statistics", "Learnbay, FITA Academy, SLA Institute"],
        ["Logistics or manufacturing professional", "Process and operations data", "Forecasting, time series, BI dashboards", "Learnbay, ExcelR"],
        ["School leaver or early graduate with time", "Fundamentals", "A degree-level foundation", "IIT Madras BS"],
    ], "Planning guidance based on each syllabus. No outcome is promised.", null),
    p("Domain matters in Chennai. For instance, a capstone built on payments, shipping or plant data reads far better to a local panel than a generic movie-recommendation project."),
    p("Learnbay's domain electives, including BFSI, supply chain and manufacturing, are built for this. So pick the one closest to the industry you know, and your capstone will draw on processes you can explain."),
    {
        type: "band",
        label: "LEARNBAY · DATA SCIENCE AND GENAI PROGRAM",
        title: "Statistics to agents,",
        accent: "taught live for Chennai learners.",
        text: "For graduates and working professionals who want the full data science core and the GenAI layer employers now ask for, without leaving their job.",
        tags: [
            "9 months and 250+ live hours, weekday or weekend",
            "Python, statistics, ML, NLP, Power BI, Tableau, SQL, Spark",
            "RAG, fine-tuning, LLMOps and agents with MCP",
            "8 to 15 live industry projects and 2 to 3 capstones",
            "Course completion and capstone certificates",
        ],
        links: [{ label: "See the Data Science and GenAI Program", href: PROGRAM }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "9 months", label: "live classes" },
            { value: "25", label: "seats per batch" },
            { value: "₹1,20,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];

/* ---------- questions to ask ---------- */

const questions = [
    h2("Eight Questions to Ask Any Chennai Institute Before You Pay", "Questions to ask"),
    quick("Most poor choices come from reading the course title instead of the module list. These eight questions take one call and expose most of the gaps."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Which modules cover RAG and AI agents, and how many hours does each get?", cross: false },
            { title: null, html: "Is Python taught, or R only? Where do SQL and a BI tool appear?", cross: false },
            { title: null, html: "How many hours are taught live, and how many are recorded?", cross: false },
            { title: null, html: "What is the full fee with GST, and is the price an offer?", cross: false },
            { title: null, html: "Can I see the list of project titles, not only a count?", cross: false },
            { title: null, html: "Who issues the certificate: the institute, a university or a technology hub?", cross: false },
            { title: null, html: "What does placement support include, for how long, and what are the conditions?", cross: false },
            { title: null, html: "Which Chennai address will I attend, and is my batch running there?", cross: false },
        ],
    },
    p(`Learnbay answers all eight on its ${a(PROGRAM, "Data Science and GenAI Program")} page and on a demo call. Then put the same questions to every institute on your list and compare the replies.`),
    p(`For a structured way to match a program to your goal, read ${a(B("how-to-choose-the-right-data-science-program-for-your-career-goals"), "how to choose the right data science program for your career")}.`),
    {
        type: "demoCta",
        title: "Put the eight questions to Learnbay",
        text: "Book a live demo and a counsellor answers each one for the Data Science and GenAI Program, with the syllabus open.",
        cta: "Book Live Demo Session",
    },
];

/* ---------- not ranked ---------- */

const notRanked = [
    h2("Chennai Options We Checked but Did Not Rank", "Not ranked"),
    quick("Some Chennai classrooms are outside the ten because we read them after the ranking was set, could not read an official page, or because the program is a different kind of degree."),
    p("Two Chennai classrooms were checked on 10 December 2026. Both teach in the city, so they belong on a local shortlist, but they were read after the ten were scored, so they are not ranked."),
    table(["Institute", "Chennai classroom", "Length and fee", "What the syllabus names", "Career wording"], [
        [
            ext(DATAMITES, "DataMites: Certified Data Scientist"),
            "Perungudi, Guindy Industrial Estate and Anna Nagar centres; classroom, live virtual or blended",
            "7 months (13 live weeks, then a 4-month internship and project phase); ₹40,460 to ₹74,610 by mode (offer prices), GST not mentioned",
            "Python, SQL and MongoDB, statistics, ML, intro deep learning, Flask deployment, Tableau, Power BI, Hadoop and PySpark; GenAI not in the syllabus",
            "Its FAQ states placement support and no job guarantee; IABAC and NASSCOM FutureSkills certificates",
        ],
        [
            ext(ACCIO, "AccioJob: Data Science and AI classroom program"),
            "Kottivakkam centre (2nd Link Road, Nehru Nagar); offline, mentor-led",
            "8 months; ₹80,000 including taxes, scholarships of up to ₹15,000",
            "Excel, SQL, Python, Power BI, GenAI with LangChain, vector databases and RAG, then ML; no NLP, agents or big data unit",
            "Placement assistance; its page states 500+ hiring partners and a ₹5 LPA median package, and its FAQ says no course can guarantee a job",
        ],
    ], "Read from each official page on 10 December 2026. Placement figures are as each page publishes them, by its own method.", null),
    p("Also note the page detail. DataMites gives different fee figures in its FAQ, and AccioJob gives two project counts (10+, and 5 to 10), so confirm both in writing."),
    {
        type: "ul",
        items: [
            `<strong>Credo Systemz.</strong> Runs data science training from Velachery and OMR. However, its official course page refused our automated read on ${READ} and again on 10 December 2026, so we could not verify the current syllabus and terms.`,
            "<strong>Besant Technologies.</strong> Listed in many Chennai searches, but its course page returned no readable text on 10 December 2026, so we could not confirm a data science program tied to a Chennai branch.",
            "<strong>University degrees.</strong> Loyola College, VIT Chennai, SRM and Sathyabama offer data science degrees. They are full-time admissions routes, so they are best compared on each university's own prospectus.",
            "<strong>National online platforms.</strong> Programs taught online for all of India are compared in our national ranking instead.",
        ],
    },
    p(`For the all-India picture, including online programs from national universities, read our ${a(INDIA_BLOG, "comparison of data science courses across India")}.`),
];

/* ---------- verdict ---------- */

const verdict = [
    h2(H_VERDICT, "Our verdict"),
    quick("For a working professional or graduate who wants a job-ready skill set within a year, Learnbay's Data Science and GenAI Program is our pick. For a full-time degree, CMI; for an online IIT degree, IIT Madras."),
    p("Chennai's options sort into three groups once you read past the titles."),
    p("The first is the degree group: CMI and IIT Madras. They are rigorous and respected, but they ask for years. Neither puts generative AI and agents at the centre of its syllabus."),
    p("The second is the branch group: institutes with centres across the city. They win on convenience, yet several publish no fee, no hours and no project list."),
    p("The third is the live program group. Its value depends on depth, which is why we read every module. In the end, Learnbay's is the only syllabus here that meets all seven of our tests."),
    p("Learnbay's program joins statistics, ML, NLP, BI, SQL and Spark to RAG, fine-tuning and MCP-based agents. It also adds 250+ live hours, 8 to 15 industry projects, domain electives, and course completion and capstone certificates."),
    p("At about ₹566 per live hour with GST, it also costs less per hour of live teaching than any other program here that publishes both figures."),
    p("<strong>Or start from your situation:</strong>"),
    table(["Your situation", "Start here", "Why"], [
        ["Working, and you want GenAI plus the full data science core", a(PROGRAM, "Learnbay Data Science and GenAI Program"), "Meets all seven tests; live classes beside a job; optional Nungambakkam labs"],
        ["You can study full time and enjoy maths", "CMI M.Sc. in Data Science", "Two rigorous years at Siruseri; waivers by income"],
        ["You want an IIT degree and have years to give", "IIT Madras BS", "Online, level by level, with exams in Chennai"],
        ["You want an online certificate with a technology-hub name", "HCL GUVI", "Published fee including GST; IITM Pravartak certificate"],
        ["You need a classroom close to home", "FITA Academy, ExcelR or upGrad Porur", "Branches across the city; confirm fee and syllabus first"],
        ["You only want to test your interest", "SLA Institute", "2 to 3 months; R and Tableau only"],
    ], undefined),
    {
        type: "cityCta",
        title: "Ready to compare fees and batches in Chennai?",
        text: "See the fee with GST, the no-cost EMI plans, weekday and weekend timings, and how to book a session at the Nungambakkam centre.",
        points: ["₹1,20,000 + 18% GST", "No-cost EMI over 6, 9 or 12 months", "Counselling in Nungambakkam"],
        href: CITY,
        cta: "See Chennai fees & batches",
    },
    p("Whichever you pick, judge it by what you can show at the end: a deployed model, a dashboard a manager can use, and a GenAI project built on real data. In short, that portfolio carries the interview."),
];

/* ---------- more guides ---------- */

const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Data science comparisons",
            items: [
                { label: "Best Data Science Courses in India", href: INDIA_BLOG },
                { label: "Best Data Science Courses in Hyderabad", href: B("best-data-science-course-in-hyderabad") },
                { label: "Best Data Science Courses in Pune", href: B("best-data-science-course-in-pune") },
                { label: "Best Data Science Courses in Delhi", href: B("best-data-science-course-in-delhi") },
                { label: "Best Data Science Courses in Mumbai", href: B("best-data-science-course-in-mumbai") },
            ],
        },
        {
            title: "Data science guides",
            items: [
                { label: "Data Science Projects", href: B("data-science-projects") },
                { label: "Data Science Interview Questions", href: B("data-science-interview-questions") },
                { label: "Data Scientist Salary in India", href: B("data-scientist-salary-in-india") },
                { label: "Data Science Roadmap", href: B("data-science-roadmap-beginner-to-specialist") },
                { label: "Will AI Replace Data Scientists?", href: B("will-ai-replace-data-scientists") },
            ],
        },
        {
            title: "More in Chennai",
            items: [
                { label: "AI Course in Chennai", href: AI_CHN },
                { label: "Machine Learning Course in Chennai", href: ML_CHN },
                { label: "Forward Deployed Engineer Course in Chennai", href: FDE_CHN },
                { label: "Best AI Courses in Chennai", href: B("best-ai-courses-in-chennai") },
                { label: "Best FDE Courses in Chennai", href: B("best-forward-deployed-engineer-courses-in-chennai") },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: PROGRAM },
                { label: "Data Science & GenAI Master Program", href: DS_MASTER },
                { label: "Data Science Course in India", href: DS_HUB },
            ],
        },
    ],
};

/* ---------- FAQ ---------- */

const FAQ = [
    {
        q: "Which is the best data science course in Chennai in 2027?",
        a: "For working professionals and graduates, Learnbay's Data Science and GenAI Program ranks first in our comparison. It offers 250+ live hours over 9 months, covering statistics, ML, BI, SQL, Spark, GenAI and MCP-based agents, with 8 to 15 industry projects. For a full-time degree, CMI's M.Sc. leads; for an online IIT degree, IIT Madras's BS.",
    },
    {
        q: "Does IIT Madras offer a data science course?",
        a: "Yes. IIT Madras runs an online BS Degree in Data Science and Applications, with exits at foundation, diploma, BSc and BS level. The full BS costs ₹3,86,000 to ₹4,50,000, with income-based waivers, and exams are held at centres including Chennai. HCL GUVI and ExcelR certificates carry the IITM Pravartak name; those are not IIT Madras degrees.",
    },
    {
        q: "What do the programs in this comparison cost?",
        a: "Published prices run from SLA Institute's ₹25,000 to ₹50,000 range to CMI's ₹2,50,000 a semester. HCL GUVI is ₹1,14,999 with GST, Learnbay ₹1,20,000 + 18% GST with no-cost EMI, upGrad Porur ₹1,49,000 per its FAQ, and Imarticus ₹1,89,900 with taxes. However, ExcelR, Boston Institute of Analytics and FITA Academy publish no fee.",
    },
    {
        q: "Is the lowest-fee data science course in Chennai the best value?",
        a: "Not always. Compare cost per live hour and what the fee includes. For example, Learnbay works out to about ₹566 per live hour (₹1,41,600 over 250+ live hours), with projects, a mentor and a 3-year Flexi Pass. A lower fee that drops live teaching, projects or placement terms can cost more later.",
    },
    {
        q: "Which data science programs have a classroom or campus in Chennai?",
        a: "CMI teaches at Siruseri. ExcelR has a centre in Kilpauk, upGrad in Porur, SLA Institute in KK Nagar and Navalur, and FITA Academy in seven areas. Boston Institute of Analytics lists Anna Nagar and Perungudi, and Imarticus Aminjikarai. Also, DataMites and AccioJob run Chennai classrooms. Learnbay teaches live online, with optional labs in Nungambakkam.",
    },
    {
        q: "Can I learn data science in Chennai while working full time?",
        a: "Yes, with a live evening or weekend program. Learnbay's weekday batch meets Monday to Thursday from 8:00 PM IST, and the weekend batch on Saturday and Sunday mornings, for about 8 to 10 hours a week over 9 months. Imarticus runs 10 months at weekends. CMI's M.Sc., however, is full time.",
    },
    {
        q: "Can a non-engineering graduate become a data scientist through these courses?",
        a: "Yes, if the course teaches Python from the start. Learnbay, HCL GUVI and Imarticus begin with programming basics, and Learnbay also adds coding support for non-technical learners. CMI needs a mathematics, statistics or computer science background, while IIT Madras's foundation level builds that base first.",
    },
    {
        q: "Does placement assistance mean a guaranteed job?",
        a: "No. None of the ten programs describes a guaranteed job. Imarticus states 10 guaranteed interviews, and Learnbay offers interview calls through 350+ hiring partners after a 70% course score. So \"100% placement assistance\" means everyone gets the help, not that everyone is placed.",
    },
    {
        q: "Is a CMI or IIT Madras degree better than a certificate program?",
        a: "It depends on your time and goal. The degrees give deeper mathematics and a strong credential over two years or more. A live certificate program is shorter and more applied; Learnbay's also adds GenAI, agents and industry projects the degree syllabi do not name. Some learners take a degree first, then an applied course.",
    },
    {
        q: "Should a data science course in 2027 include generative AI?",
        a: "Yes. Chennai's capability centres now build LLM features alongside classic ML, so a 2027 syllabus should cover RAG and ideally AI agents, as well as statistics and SQL. Yet in our grid only three of the ten name AI agents: Learnbay, HCL GUVI and Boston Institute of Analytics.",
    },
];

/* ---------- the article ---------- */

const body = [
    answer,
    quickFacts,
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: "Best data science course in Chennai for 2027: 10 programs ranked on GenAI, projects, live teaching and fees", width: 1200, height: 400 },
    roi,
    ...sideBySide,
    ...scorecard,
    ...syllabus,
    ...fees,
    ...reviewBlocks,
    ...routes,
    ...placement,
    ...market,
    ...format,
    ...ratings,
    ...background,
    ...questions,
    ...notRanked,
    ...verdict,
];

export const article = {
    slug: SLUG,
    layout: "v2",
    title: "Best Data Science Course in Chennai 2027: Top 10 Ranked",
    description: "Best data science courses in Chennai 2027: 10 programs compared, including CMI and IIT Madras, on GenAI, projects, fees and access.",
    canonical: URL,
    ogImage: COVER,
    keywords: "best data science course in chennai, top data science courses in chennai, best data science institute comparison chennai, iit madras data science, cmi msc data science",
    h1: "Best Data Science Course in Chennai (2027): 10 Programs Ranked",
    h1Highlight: "10 Programs Ranked",
    eyebrow: "Data science courses · Chennai · 2027",
    category: "Data science, Course comparison",
    standfirst: `We read ${N} data science programs open to Chennai learners, from CMI and IIT Madras to branch institutes, and scored each on seven tests. Only ${AGENTS} name AI agents, ${N - FEE_PUBLISHED} publish no fee, and none describes a guaranteed job.`,
    caption: null,
    facts: [
        { value: String(N), label: "programs compared", href: `#${slug(H_LIST)}` },
        { value: `${AGENTS} of ${N}`, label: "name AI agents in the syllabus", href: `#${slug(H_SYLLABUS)}` },
        { value: "400+", label: "GCCs operating in Chennai", href: `#${slug(H_MARKET)}` },
        { value: "₹11.7 LPA", label: "average data scientist pay, Indeed", href: `#${slug(H_MARKET)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-18T00:00:00+05:30",
    modified: "2026-12-18T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: "Best data science course in Chennai for 2027: 10 programs ranked on GenAI, projects, live teaching and fees", width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · 250+ live hours · Live online + Nungambakkam labs · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 4 }],
    finalCta: {
        title: "Have a Learnbay counsellor check your Chennai shortlist",
        text: "Name any two data science programs you are weighing; in 15 minutes a counsellor compares them module by module.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best Data Science Course in Chennai",
    disclosure: `Disclosure: Learnbay runs the #1 program. All ${N}, ours included, are described from their own official pages and scored on the same seven tests.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Scorecard", href: `#${slug(H_SCORE)}` },
        { label: "Syllabus", href: `#${slug(H_SYLLABUS)}` },
        { label: "Fees", href: `#${slug(H_FEES)}` },
        { label: "Top pick", href: `#${rid(LB)}` },
    ],
    itemList: {
        "@type": "ItemList",
        "@id": `${URL}#ranking`,
        name: `${N} Best Data Science Courses in Chennai (2027)`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: N,
        itemListElement: PROGS.map((pr, i) => ({ "@type": "ListItem", position: i + 1, name: `${pr.provider}: ${pr.program}`, url: `${URL}#${rid(pr)}` })),
    },
    liveLdTypes: [],
    related: ["best-data-science-course-in-india", "best-data-science-course-in-hyderabad", "best-data-science-course-in-pune"],
    next: null,
    blocks: [...body, panel],
    leads: {
        program: "Data Science and GenAI Program",
        compared: N,
        heroTitle: "Not sure which Chennai data science course fits you?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Data Science Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
            title: "Get your data science salary band & course ROI",
        },
    },
    faq: { heading: "Choosing a Data Science Course in Chennai: Your Questions", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
