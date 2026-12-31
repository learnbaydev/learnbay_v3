import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * /blogs/best-data-science-course-in-delhi (new, 9 Dec 2026; course-city plan, seo-plan/build/briefs/COURSE-BLOG-BRIEF.md).
 * A comparison of data science programs that teach in Delhi NCR (Delhi, Noida, Gurugram), in the redesigned template.
 *
 * Keyword split: this blog owns "best data science course in delhi" (Blogs sheet, 110/month). The city page
 * /datascience/delhi/data-science-course-training-in-delhi owns "data science course / courses / training / institute /
 * fees in Delhi" and the Gurgaon terms; the Noida page owns the Noida terms. Neither is targeted here; each is linked
 * with its own anchor (Delhi NCR: near the top and in the closing CTA; Noida: once).
 *
 * Learnbay facts: course-ds.ts, programs/data-science-genai-program.ts and cities/ds-delhi.ts (Data Science and GenAI
 * Program, ₹1,20,000 + GST, no-cost EMI over 6, 9 or 12 months with no monthly figure, 9 months, 3-year Flexi Pass,
 * 8 to 15 live industry projects and 2 to 3 capstones, course completion + capstone certificates, Noida Sector 3 lab,
 * batch timings, 70% eligibility for career services). course-ds.ts leaves the live-hour total out, but the program page
 * itself (programs/data-science-genai-program.ts, overview stats) states "250+ Hours of Live Instructor-Led Classes", so
 * the blog quotes 250+ live hours, attributed to the program page.
 *
 * Audit fixes (client, 10 Dec 2026; seo-plan/build/briefs/AUDIT-FIX-BRIEF.md): no IBM as a Learnbay partner or certificate (client,
 * 21 Dec 2026; release 26 Dec 2026); IIT Patna is not tied to this program anywhere. AnalytixLabs' own partner
 * credential list is summarised without naming individual IIT hubs. Competitor labels are quoted flatly, not reused as
 * hooks. Added: a depth table with live hours and an interview reading, a "fee per live hour" section, a "what the fee
 * buys" box, a "who should not pick Learnbay" note, and two NCR classrooms checked but not ranked (DUCAT Noida,
 * Techstack Academy Saket; official pages read 10 Dec 2026). Ranking order unchanged: no criterion used IIT Patna.
 *
 * Competitors: only programs that teach in Delhi NCR (a classroom or campus in the region, or a Delhi-based issuer).
 * Official pages read 9 Dec 2026:
 *  - AnalytixLabs: https://www.analytixlabs.co.in/data-science-course-in-delhi/
 *  - Boston Institute of Analytics: the Connaught Place and Janakpuri data science pages (URLs below)
 *  - ExcelR: https://excelr.com/data-science-course-training-in-delhi
 *  - Imarticus Learning: https://imarticus.org/postgraduate-program-in-data-science-analytics-delhi/
 *  - DataMites: https://datamites.com/data-science-course-training-gurgaon/
 *  - Uncodemy: https://uncodemy.com/course/data-science-training-course-in-noida
 *  - AccioJob: https://acciojob.com/data-science-course-noida-offline
 *  - IIT Delhi CEP + Emeritus: https://iitdelhi.emeritus.org/iitd-certificate-programme-in-data-science-machine-learning
 *  - IIT Delhi CEP, Applied Data Science and AI: no official course page could be read; facts from Careers360 reports
 *    of 27 Jul 2026 and 11 Aug 2026 (read 9 Dec 2026), and flagged as such in the review.
 *  - Not ranked (read 9 Dec 2026): Croma Campus, IMS Proschool, upGrad's Delhi offline centre page.
 * No batch dates or admission deadlines are shown (house rule), though several pages list them.
 *
 * Market and pay figures (all read 9 Dec 2026): Indeed counts for Gurugram, Noida and Delhi; foundit via Business
 * Today (1 Jul 2026); JLL Q2 2026 (14 Aug 2026); AIM on Noida (8 Jul 2026) and Haryana (26 Jun 2026); AmbitionBox city
 * averages via IIT Kharagpur Online (updated 8 Dec 2026); Jooble Gurgaon (as of 9 Dec 2026); Taggd (25 Nov 2025).
 * Market figures, never Learnbay outcomes.
 */
export const SLUG = "best-data-science-course-in-delhi";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM_PAGE = "/datascience/data-science-and-ai-master-certification-program";
const CITY = "/datascience/delhi/data-science-course-training-in-delhi";
const NOIDA = "/datascience/india/data-science-course-training-in-noida";
const AI_CITY = "/datascience/delhi/artificial-intelligence-ai-course-training-delhi";
const ML_CITY = "/datascience/delhi/machine-learning-course-training-in-delhi";
const FDE_CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-delhi";
const B = (s) => `/blogs/${s}`;
const COVER = `${ASSET}/images/blog/best-data-science-course-in-delhi-cover-1200.webp`;
const COVER_ALT = "Best data science course in Delhi NCR for 2027: 10 programs in Delhi, Noida and Gurugram compared on eight skill areas";
const READ = "9 December 2026";
/** the Uncodemy and DataMites fees were read again after both pages changed them (SEO check, 30 Dec 2026) */
const FEES_REREAD = "Uncodemy and DataMites fees read again on 30 December 2026";
/* ---------- sources, each read on 9 Dec 2026 ---------- */
const INDEED_GGN = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_NOIDA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_DEL = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Business Today, 1 Jul 2026, foundit Insights Tracker: 64% of new GCC roles in 2026 need AI, data science or
// intelligent automation skills; 510,452 GCC jobs projected for 2026; Delhi NCR 8% of GCC hiring
const FOUNDIT = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// JLL, Delhi NCR office market Q2 2026 (14 Aug 2026): Gurgaon 56%, Noida 30% of net absorption
const JLL_Q2 = "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/";
// Analytics India Magazine, 8 Jul 2026: Noida about 200-250 GCC companies; UP target 500 GCCs by 2031
const AIM_NOIDA = "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/";
// Analytics India Magazine, 26 Jun 2026: Haryana aims for 100+ new GCCs and 30,000+ jobs in five years
const AIM_HARYANA = "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution";
// IIT Kharagpur Online, updated 8 Dec 2026, city table sourced to AmbitionBox: Gurugram ₹17.6 LPA (16.7-18.5),
// New Delhi ₹16 LPA (15.2-16.8), Noida ₹15.6 LPA (14.8-16.4), Bengaluru ₹16.6, Pune ₹15.1
const IITKGP_PAY = "https://online.iitkgp.ac.in/blog/data-scientist-salary-in-india";
// Jooble, as of 9 Dec 2026: Gurgaon data scientist average ₹14,98,954 a year, range ₹10,82,232 to ₹19,17,432
const JOOBLE_GGN = "https://in.jooble.org/salary/data-scientist/Gurgaon";
// Taggd, 25 Nov 2025: data scientists ₹4-28.9 lakh; average ₹10-15 LPA; experienced ₹30+ LPA; analysts ₹2-14 lakh;
// data engineers ₹4-22.5 lakh
const TAGGD_DS = "https://taggd.in/blogs/data-science-jobs/";
// IIT Delhi CEP, Applied Data Science and AI: Careers360, 27 Jul 2026 (8 months, 75 live hours on Sundays 10-1,
// Rs 1.94 lakh + 18% GST, Rs 1,000 application fee, 40+ hours of tutorials, capstone, e-certificate) and 11 Aug 2026
// (full title, Centre for Applied Research in Electronics, 300+ hours of live and self-paced learning, topics)
const C360_IITD = "https://news.careers360.com/iit-delhi-launches-online-certificate-course-applied-data-science-ai-students-working-professionals-graduates-diploma-holders-cep";
const C360_IITD_4 = "https://news.careers360.com/indian-institute-of-technology-delhi-cep-opens-admissions-4th-batch-online-data-science-ai-certificate-programme-nine-module";
const BIA_CP = "https://bostoninstituteofanalytics.org/india/delhi/connaught-place/school-of-technology-ai/data-science-and-artificial-intelligence/";
const BIA_JP = "https://bostoninstituteofanalytics.org/india/delhi/janakpuri/school-of-technology-ai/data-science-and-artificial-intelligence/";
// not ranked
const CROMA = "https://www.cromacampus.com/courses/data-science-training-in-delhi";
const PROSCHOOL = "https://proschoolonline.com/data-science-course/delhi";
const UPGRAD_DEL = "https://www.upgrad.com/offline-centres/data-science-course-in-delhi-city";
// not ranked, official pages read 10 Dec 2026
const DUCAT = "https://www.ducatindia.com/data-science-training-in-noida";
const TECHSTACK = "https://www.techstack.in/data-science-course/";
const READ_NEW = "10 December 2026";
/* ---------- the ten programs ---------- */
/** Python + SQL, statistics + ML, deep learning + NLP, LLMs + RAG, agents, deployment + MLOps, BI, big data */
const SKILLS = ["Python + SQL", "Statistics + ML", "Deep learning + NLP", "LLMs + RAG", "AI agents", "Deployment + MLOps", "Power BI / Tableau", "Big data (Spark)"];
/** live teaching, GenAI depth, data science core, projects, placement terms, NCR access, fee clarity */
const CRITERIA = ["Live teaching", "GenAI depth", "Data science core", "Named projects", "Placement terms", "NCR access", "Fee clarity"];
const LEARNBAY = {
    key: "learnbay",
    name: "Learnbay: Data Science and GenAI Program",
    short: "Learnbay",
    provider: "Learnbay",
    program: "Data Science and GenAI Program",
    page: { href: PROGRAM_PAGE, label: "learnbay.co", internal: true },
    length: "9 months, 250+ live hours",
    fee: "₹1,20,000 + 18% GST",
    total: "₹1,41,600",
    feeSort: 141600,
    ncr: "Live online; optional classroom labs at Noida Sector 3",
    format: "Live online (weekday evenings or weekend mornings), with optional hybrid project days in Noida",
    cert: "Course completion and capstone project certificates",
    job: "Placement assistance, referrals across 350+ hiring partners",
    jobCalled: "Placement assistance (Career Services)",
    jobWhat: "Resume and portfolio rebuilt with a career mentor, company-specific mock interviews, referrals across 350+ hiring partners and job assistance for a year after the course; eligibility needs a 70% score in course tasks and projects",
    shown: "4.7 on Google",
    grid: [
        "Yes. Python from basics; SQL and MongoDB term",
        "Yes. Two months, then advanced ML",
        "Yes. BERT, transformers, topic models",
        "Yes. RAG with evaluation; LoRA, QLoRA",
        "Yes. LangGraph, CrewAI, AutoGen, MCP",
        "Yes. LLMOps, Azure OpenAI, AWS Bedrock",
        "Yes. Power BI with DAX, and Tableau",
        "Yes. Hadoop, Spark, Spark MLlib",
    ],
    crit: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    what: [
        "Ten modules run across 9 months, with 250+ hours of live instructor-led classes, per the program page. First comes a three-day induction; then Python for GenAI covers loops, functions, OOP and regex, NumPy, Pandas and charting in Colab.",
        "Foundation for GenAI teaches regression, classification, neural networks and BERT. Next, the Generative AI term adds Hugging Face, RAG with vector databases, graph RAG and RAG evaluation, LoRA and QLoRA fine-tuning, LLMOps and Azure OpenAI.",
        "A short Agentic AI term then builds agents in LangGraph, CrewAI and AutoGen, with the MCP, ACP and A2A protocols and AWS Bedrock. After that, two months of statistics and machine learning follow, time series forecasting included.",
        "Finally, the closing terms cover advanced machine learning and NLP, Power BI with DAX and Tableau, SQL with MongoDB, and Hadoop with Spark, Spark MLlib and streaming.",
    ],
    edge: [
        "Projects are run by domain. You pick 8 to 15 live industry projects in Learnbay's cloud lab, then 2 to 3 capstones, so the portfolio grows every month rather than in the final week.",
        "Batches are capped at 25 seats, and each project group gets a dedicated project mentor. That means a mentor who knows your code reviews your capstone, not a rotating doubt desk.",
        "Domain electives (BFSI, healthcare, manufacturing, and supply chain, e-commerce and retail among them) also let a Gurugram card-operations analyst or a Noida health-tech tester build work in a field they already know.",
    ],
    where: "Every class is live online: Monday to Thursday, 8:00 to 10:30 PM IST, or weekends, 8:00 AM to 12:00 PM IST. In addition, capstone reviews and mock interviews can move to the Noida Sector 3 lab.",
    keep: [
        "Deployment is taught through the LLMOps, Azure OpenAI and AWS Bedrock chapters, aimed at GenAI systems, so there is no standalone MLOps module for classical models.",
        "Budget 8 to 10 live hours a week plus project time. Career services also need a 70% score in course tasks and projects, and no job is guaranteed.",
        "Who should not pick it: anyone who wants a daily classroom, or a short course of a few weeks. In that case a Noida or Connaught Place classroom program below fits better.",
    ],
    best: "Graduates and working professionals across NCR who want data science, GenAI and agents in one live program",
};
const ANALYTIXLABS = {
    key: "analytixlabs",
    name: "AnalytixLabs: Data Science Certification Course with GenAI, Noida Sector 2 and Gurugram Sector 44",
    short: "AnalytixLabs",
    provider: "AnalytixLabs",
    program: "Data Science Certification Course with GenAI",
    page: { href: "https://www.analytixlabs.co.in/data-science-course-in-delhi/", label: "analytixlabs.co.in" },
    length: "6 to 8 months, 546 hours",
    fee: "₹53,100 to ₹87,320, taxes included",
    total: "₹53,100 to ₹87,320",
    feeSort: 53100,
    ncr: "Classroom at Noida Sector 2 and Gurugram Sector 44",
    format: "Classroom and bootcamp, interactive live online, or blended eLearning",
    cert: "AnalytixLabs, plus a partner credential (an IIT technology hub or NASSCOM FutureSkills Prime)",
    job: "Placement support, described in general terms",
    jobCalled: "Placement support",
    jobWhat: "Placement assistance described in general terms; the page also mentions a separate job guarantee program with no terms given, and says outcomes depend on the candidate as well as the institute",
    shown: "No rating score shown",
    grid: [
        "Yes. Python and advanced SQL",
        "Yes. Statistics and machine learning",
        "Partly. Named; detail in the brochure",
        "Partly. GenAI and prompting; RAG not named",
        "Partly. No-code agents with n8n",
        "Partly. MLOps as a module heading",
        "Yes. Power BI",
        "No. Spark is a separate course",
    ],
    crit: ["Yes", "Partly", "Partly", "Yes", "Partly", "Yes", "Yes"],
    what: [
        "The Delhi page lists 546 hours over 6 to 8 months, but it does not say how many are live.",
        "Excel, advanced SQL on MS SQL Server (joins, window functions, CTEs), Power BI and basic statistics are set out topic by topic.",
        "Data science, machine learning and text mining, MLOps and generative AI appear as module headings, with detail left to the brochure. The page also mentions deep learning, NLP, prompt engineering and no-code agentic AI.",
    ],
    edge: [
        "The page lists 41 industry projects in 5 project modules, for example SQL retail analysis, Power BI dashboards, churn and credit-risk models, and no-code agents built with n8n and Google Gemini.",
        "Fees are stated with taxes included. You also choose a partner credential at enrolment: an IIT technology innovation hub (two are named) or NASSCOM FutureSkills Prime at a lower fee.",
    ],
    where: "Classroom batches run at two NCR centres: A78, A Block, Sector 2, Noida, near Metro Gate 3, and Sidhartha House, Sector 44, Gurugram. Live online and blended eLearning modes are also sold.",
    keep: [
        "Live hours are not stated and RAG is not named on the page. Spark is also sold as a separate course.",
        "The page mentions a job guarantee program but gives no terms for it on this course, so ask for the conditions in writing first.",
    ],
    best: "Learners who want a classroom in Noida or Gurugram and a large, analytics-heavy project list",
};
const EXCELR = {
    key: "excelr",
    name: "ExcelR + IITM Pravartak: Data Science Course, Connaught Place",
    short: "ExcelR",
    provider: "ExcelR + IITM Pravartak",
    program: "Data Science Course with IITM Pravartak certification",
    page: { href: "https://excelr.com/data-science-course-training-in-delhi", label: "excelr.com" },
    length: "6 months",
    fee: "Not published on the Delhi page",
    total: "Not published",
    feeSort: null,
    ncr: "Classroom at Connaught Circus, Connaught Place",
    format: "Blended: classroom, instructor-led online and recorded e-learning under one enrolment",
    cert: "IITM Pravartak (60% in an online exam) and an ExcelR completion certificate",
    job: "Placement cell; 150+ corporate partners stated",
    jobCalled: "Placement cell",
    jobWhat: "Partnerships with 150+ corporates and a Placement Incubation Program with interview preparation and mock interviews; no guarantee stated",
    shown: "4.8 next to a Google logo",
    grid: [
        "Yes. Python and MySQL",
        "Yes. Supervised and unsupervised",
        "Yes. ANN to LSTM, plus NLP",
        "Partly. LLM concepts, LangChain basics",
        "No. Not named",
        "Yes. MLOps module, deployed final project",
        "Partly. Tableau; Power BI not taught",
        "Yes. Spark, PySpark, Hadoop, Databricks",
    ],
    crit: ["Partly", "Partly", "Yes", "Partly", "Yes", "Yes", "No"],
    what: [
        "A 6-month course that starts with Python, MySQL and descriptive and inferential statistics. Then it moves through supervised and unsupervised learning, deep learning (ANN, CNN, RNN, LSTM) and NLP.",
        "Later modules add Tableau, an MLOps module, AWS and Azure, and big data with Spark, PySpark, Hadoop and Databricks. GenAI, however, covers LLM concepts, Hugging Face transformers, the OpenAI API and LangChain basics only.",
    ],
    edge: [
        "Its classical coverage is wide: deployment, MLOps and big data are each modules, and the final project ends in a deployment.",
        "The IITM Pravartak certificate needs 60% in an online exam. In addition, an optional 2-day immersion of 15+ hours at the IITM Research Park campus is offered.",
    ],
    where: "The Delhi centre is at ABL Work Space, M 130-131, Connaught Circus, open 10 AM to 8 PM all week. Teaching mixes classroom, instructor-led online sessions and recordings.",
    keep: [
        "No fee appears on the Delhi page. RAG and AI agents are not named, Power BI is not taught as a topic, and only five project topics are listed.",
        "One line on the page describes IITM Pravartak as a university in Germany. In fact it is a technology innovation hub hosted by IIT Madras in Chennai, so read the certificate wording carefully.",
    ],
    best: "Learners near Connaught Place who want deployment and big data alongside classical machine learning",
};
const UNCODEMY = {
    key: "uncodemy",
    name: "Uncodemy: Data Science with AI, Laxmi Nagar and Noida Sector 1",
    short: "Uncodemy",
    provider: "Uncodemy",
    program: "Data Science with AI (Training and Placement Program)",
    page: { href: "https://uncodemy.com/course/data-science-training-course-in-noida", label: "uncodemy.com" },
    length: "8 to 9 months, 90+ live sessions",
    fee: "₹25,370 total fee",
    total: "₹25,370; GST not mentioned",
    feeSort: 25370,
    ncr: "Classroom at Laxmi Nagar and Noida Sector 1",
    format: "Classroom or live online, weekday or weekend batches, with recordings",
    cert: "Uncodemy's own certificates",
    job: "Placement assistance; outcomes vary by learner",
    jobCalled: "Placement assistance",
    jobWhat: "Interview opportunities through placement assistance; the page says outcomes vary by learner and lists past placements with salaries",
    shown: "4.7 on Google, 500+ reviews",
    grid: [
        "Yes. Python and SQL",
        "Yes. Statistics, hypothesis tests, ML",
        "Yes. ANN, CNN, RNN and NLP",
        "Partly. LLM and RAG basics",
        "No. Not in the syllabus",
        "No. Not in the syllabus",
        "Yes. Tableau and Power BI",
        "No. Not in the syllabus",
    ],
    crit: ["Yes", "Partly", "Partly", "Yes", "Partly", "Yes", "Yes"],
    what: [
        "An 8 to 9-month course with 150+ hours of content and 90+ live sessions; the page does not give the length of a session.",
        "It covers Python, statistics and hypothesis testing, machine learning, deep learning, NLP, SQL, Excel, Tableau and Power BI.",
        "GenAI is taught at a basic level: LLM basics, prompt engineering, RAG basics and working with AI tools.",
    ],
    edge: [
        "It has the lowest published fee in this comparison, a total fee of ₹25,370. Also, two classes can be attended before you pay.",
        "Projects are named: for example topic modelling on BBC news, Netflix show clustering, bankruptcy prediction, tweet sentiment, a book recommender, retail sales and credit card default prediction, plus a capstone.",
    ],
    where: "Classroom and online batches run at Laxmi Nagar (Madhuban Road, Shakarpur Extension) and at Udhyog Marg, Noida Sector 1, near the Sector 15 metro station.",
    keep: [
        "Agents, deployment and big data are not in the syllabus. The certificates are also Uncodemy's own rather than a university's or vendor's.",
        "The page offers interview opportunities, not a job, and says placement outcomes vary by learner.",
    ],
    best: "East Delhi and Noida learners who want a classroom start in analytics and machine learning at a modest fee",
};
const IMARTICUS = {
    key: "imarticus",
    name: "Imarticus Learning: Postgraduate Program in Data Science and Analytics, Delhi",
    short: "Imarticus",
    provider: "Imarticus Learning",
    program: "Postgraduate Program in Data Science and Analytics",
    page: { href: "https://imarticus.org/postgraduate-program-in-data-science-analytics-delhi/", label: "imarticus.org" },
    length: "5 months (weekdays) or 10 months (weekends)",
    fee: "₹1,98,000, taxes included",
    total: "₹1,98,000",
    feeSort: 198000,
    ncr: "A Delhi classroom, address not given on the page",
    format: "Classroom and live online, with recordings for revision",
    cert: "Program certificate; issuer not named on the page",
    job: "Job assurance per its page: 10 interviews, with conditions",
    jobCalled: "Job assurance (its label)",
    jobWhat: "Its page states 10 guaranteed interviews with partner organisations, on conditions: at least 40% grades, 80% attendance in each module, and a pass in every mock interview and the capstone evaluation",
    shown: "Google 4.7",
    grid: [
        "Yes. Python and SQL",
        "Yes. ML with time series",
        "Yes. CNN, RNN and NLP",
        "No. Not on this page's syllabus",
        "No. Not on this page's syllabus",
        "Partly. ML models deployed on AWS EC2",
        "Yes. Tableau and Power BI",
        "No. Not named",
    ],
    crit: ["Yes", "No", "Partly", "Yes", "Yes", "Partly", "Yes"],
    what: [
        "The program runs 5 months on weekdays or 10 months on weekends. It covers Excel, SQL, Python, statistics and probability, machine learning with time series, ensembles, deep learning, CNNs, RNNs and NLP.",
        "Tableau and Power BI are taught, and a cloud section deploys ML models on AWS EC2. However, GenAI, RAG and agents do not appear in this Delhi page's syllabus.",
    ],
    edge: [
        "It is the only page here that puts interview numbers in writing: it states 10 guaranteed interviews under a job assurance label, alongside 25+ projects and case studies.",
        "The conditions are also written down: at least 40% grades, 80% attendance in each module, and a pass in every mock interview and the capstone evaluation.",
    ],
    where: "Classroom and live online training, with recorded lectures for revision. The page says the program runs in Delhi but gives no street address, so confirm the centre before you visit.",
    keep: [
        "At ₹1,98,000 including taxes, it is one of the two highest fees here. One FAQ quotes a 9-month weekend format, but the course grid says 10 months.",
        "Eligibility also reads two ways: fresh graduates with a tech background in one place; up to 5 years of experience and a CTC below ₹9 LPA in another.",
    ],
    best: "Recent graduates and early-career professionals who want interview guarantees in writing",
};
const BIA = {
    key: "bia",
    name: "Boston Institute of Analytics: Data Science and AI (GenAI and Agentic AI Integrated), Connaught Place and Janakpuri",
    short: "Boston Institute of Analytics",
    provider: "Boston Institute of Analytics",
    program: "Data Science and Artificial Intelligence (GenAI and Agentic AI Integrated)",
    page: { href: BIA_CP, label: "bostoninstituteofanalytics.org" },
    length: "4, 6 or 10 months; 200+ hours",
    fee: "Not published; no-cost EMI offered",
    total: "Not published",
    feeSort: null,
    ncr: "Classroom at Connaught Place and Janakpuri",
    format: "Classroom, or blended with instructor-led online sessions and e-learning",
    cert: "Dual certification; issuing body not named",
    job: "Career support; 350+ corporate partners stated",
    jobCalled: "Career support",
    jobWhat: "Resume building, interview preparation including 1:1 in-person sessions, a job opportunities portal and 350+ corporate partners; the page title states a 100% placement record, and no method is shown",
    shown: "4.9/5 from 15k+ students (institute's own figure)",
    grid: [
        "Yes. Python and SQL",
        "Yes. Statistics and machine learning",
        "Yes. Deep learning, NLP, transformers",
        "Yes. LLMs, embeddings and RAG",
        "Partly. Agentic AI and workflows; no MCP",
        "Partly. FastAPI, Streamlit, Docker",
        "Yes. Power BI and Tableau",
        "No. BigQuery named as a tool only",
    ],
    crit: ["Partly", "Partly", "Partly", "Partly", "Partly", "Yes", "No"],
    what: [
        "Three lengths share one syllabus: a 4-month certification, a 6-month diploma and a 10-month master diploma, with 200+ hours of learning and practical exercises.",
        "Topics run from Python, SQL, statistics, machine learning, deep learning and NLP to transformers, LLMs, prompt engineering, embeddings, RAG, agentic AI and AI workflows. Tools include Power BI, Tableau, BigQuery, AWS, FastAPI, Streamlit and Docker.",
    ],
    edge: [
        "Among the NCR classroom options it names the most GenAI topics, RAG and agentic workflows included. It also pairs them with deployment tools such as FastAPI and Docker.",
        `Two Delhi campuses give a choice of side of the city: ${ext(BIA_CP, "Connaught Place")} for central Delhi and ${ext(BIA_JP, "Janakpuri")} for the west.`,
    ],
    where: "Learning is classroom-based or blended, so it mixes classroom sessions, instructor-led online sessions and e-learning modules, with live doubt-clearing sessions on top.",
    keep: [
        "No fee is published. The certificate's issuing body is not named, and projects are given as 15+ case studies and assignments.",
        "The page title states a 100% placement record, but the body describes placement assistance and 350+ corporate partners. So ask what the figure measures.",
    ],
    best: "Learners in central or west Delhi who want a classroom route into GenAI-integrated data science",
};
const ACCIOJOB = {
    key: "acciojob",
    name: "AccioJob: Data Science and AI Classroom Program, Noida Sector 2",
    short: "AccioJob",
    provider: "AccioJob",
    program: "Data Science and AI (classroom program)",
    page: { href: "https://acciojob.com/data-science-course-noida-offline", label: "acciojob.com" },
    length: "8 months",
    fee: "₹80,000, taxes included",
    total: "₹80,000",
    feeSort: 80000,
    ncr: "Classroom at D Block, Noida Sector 2",
    format: "Offline mentor-led sessions in Noida, with recordings for revision",
    cert: "Not described on the page",
    job: "Placement assistance, 500+ hiring partners",
    jobCalled: "Placement Assistance",
    jobWhat: "500+ hiring partners and published placement figures (highest ₹12.6 LPA, average ₹5.7 LPA, median ₹5 LPA, data analytics and data science placements to Nov 2026, by its own method); the FAQ says no course can guarantee a job",
    shown: "No rating score shown",
    grid: [
        "Yes. Python and SQL",
        "Partly. ML from foundations; no statistics unit",
        "No. Not named",
        "Yes. LLMs, vector databases, RAG",
        "No. Not named",
        "No. Not named",
        "Yes. Power BI",
        "No. Not named",
    ],
    crit: ["Yes", "Partly", "Partly", "Partly", "Yes", "Yes", "Yes"],
    what: [
        "An 8-month classroom course in six units: first Excel, SQL, Python and Power BI from beginner to advanced, then generative AI, then machine learning through reinforcement learning and EDA.",
        "The GenAI unit is specific: LLM fundamentals, prompt engineering, LangChain fundamentals, vector databases and RAG.",
    ],
    edge: [
        "It publishes a placement spread rather than one figure: a highest package of ₹12.6 LPA, an average of ₹5.7 LPA and a median of ₹5 LPA, for placements up to November 2026.",
        "The fee is ₹80,000 including taxes, with scholarships of up to ₹15,000 and a 12-month zero-cost EMI.",
    ],
    where: "Mentor-led sessions are held offline at the Noida centre, 2nd Floor, D-69, D Block, Sector 2, with recordings available for revision.",
    keep: [
        "Deep learning, NLP, agents, deployment and big data are not among the six units, so treat it as an analytics-first program with a GenAI unit.",
        "The project count also differs between sections (10+ against 5 to 10), and the placement figures follow the institute's own counting method.",
    ],
    best: "Freshers and analysts near Noida who want daily classroom contact and an analytics-first path",
};
const DATAMITES = {
    key: "datamites",
    name: "DataMites: Certified Data Scientist, Gurugram Sector 45",
    short: "DataMites",
    provider: "DataMites",
    program: "Certified Data Scientist",
    page: { href: "https://datamites.com/data-science-course-training-gurgaon/", label: "datamites.com" },
    length: "7 months: 13 weeks live, then internship",
    fee: "₹42,483 to ₹78,341 by mode (offer); GST not mentioned",
    total: "GST not mentioned",
    feeSort: 42483,
    ncr: "Gurugram centre in Sector 45; mainly online, per its FAQ",
    format: "Live virtual, blended or classroom; one FAQ says offline sessions are on request",
    cert: "IABAC and NASSCOM FutureSkills",
    job: "Placement assistance team; no job promised",
    jobCalled: "Placement Assistance Team",
    jobWhat: "Resume building, mock interviews, an internship and an experience certificate; the page states that the team does not promise a job",
    shown: "4.9 from 25,680 reviews (institute's own figure)",
    grid: [
        "Yes. Python, SQL, MongoDB",
        "Yes. Through boosting and ARIMA",
        "Partly. Intro deep learning; sentiment NLP",
        "No. Not in the syllabus",
        "No. Not in the syllabus",
        "Partly. Flask deployment, AWS, Azure",
        "Yes. Tableau and Power BI",
        "Yes. Hadoop, PySpark, Hive",
    ],
    crit: ["Partly", "No", "Partly", "Yes", "Yes", "Partly", "Partly"],
    what: [
        "The course runs 7 months: first two weeks of preparation, then 13 weeks of live training at about 8 live hours a week, then about four months of internship and project work.",
        "The syllabus covers Python, statistics, machine learning through boosting, ARIMA, sentiment analysis, Flask deployment, AWS and Azure, introductory deep learning, SQL, MongoDB, Git, Hadoop, PySpark, Hive, Tableau and Power BI.",
    ],
    edge: [
        "The internship phase sets it apart: project work and an experience certificate follow the live weeks. The page also counts 20 capstone projects and 3 client projects.",
        "Certification comes from IABAC and NASSCOM FutureSkills.",
    ],
    where: "The Gurugram centre is at Green Wood Plaza, Block B, Greenwood City, Sector 45. Delhi and Noida pages exist without street addresses, and one FAQ says Gurgaon training is mainly online.",
    keep: [
        "GenAI, RAG and agents are not in the syllabus, and deep learning stops at an introduction. Several different fee figures also appear on one page, and GST is not mentioned.",
        "The page states that its placement team does not promise a job.",
    ],
    best: "Learners who want certification, Spark and an internship phase, and can study mostly online from Gurugram",
};
const IITD_EMERITUS = {
    key: "iitd-dsaiml",
    name: "IIT Delhi CEP + Emeritus: Certificate Programme in Data Science, AI and Machine Learning",
    short: "IIT Delhi CEP (Emeritus)",
    provider: "IIT Delhi CEP + Emeritus",
    program: "Certificate Programme in Data Science AI and Machine Learning",
    page: { href: "https://iitdelhi.emeritus.org/iitd-certificate-programme-in-data-science-machine-learning", label: "iitdelhi.emeritus.org" },
    length: "6 months, about 3 live hours a week",
    fee: "Not shown on the page; GST at checkout",
    total: "Not shown",
    feeSort: null,
    ncr: "Online; no campus visit mentioned",
    format: "Online, live on Sundays 10:00 AM to 1:00 PM, with recordings during the program",
    cert: "E-certificate from CEP, IIT Delhi",
    job: "Emeritus career services for 3 months",
    jobCalled: "Career services (Emeritus)",
    jobWhat: "15 recorded career sessions, sourced openings, virtual hiring drives and a job portal for 3 months from the start, aimed at 0 to 5 years of experience; IIT Delhi and Emeritus promise no job",
    shown: "No rating shown",
    grid: [
        "Partly. Python; SQL not named",
        "Yes. ML, plus optimisation for ML",
        "Partly. Deep learning; no NLP module",
        "Partly. LLMs and RAG in one module",
        "Partly. Agentic AI named in that module",
        "No. Named only as a skill",
        "Partly. Storytelling and dashboards",
        "No. Not in the syllabus",
    ],
    crit: ["Partly", "Partly", "Partly", "Yes", "Partly", "No", "No"],
    what: [
        "Six modules over six months: data science foundations (Python, linear algebra, probability, EDA, hypothesis testing), data storytelling and dashboards, optimisation for ML, machine learning, deep learning with transformers, and generative AI.",
        "The last module names VAEs, GANs, diffusion models, LLMs, agentic AI and RAG.",
    ],
    edge: [
        "The certificate is issued by CEP, IIT Delhi. Five self-learning projects are named, for example churn prediction, a land-use CNN and multi-objective stock optimisation, plus a group capstone.",
        "The optimisation module (linear, quadratic and non-linear programming) is rare in a data science certificate, so it suits learners headed for operations research or pricing work.",
    ],
    where: "It is taught online. Live sessions run on Sundays, 10:00 AM to 1:00 PM, about 3 hours a week, and the page does not mention a campus visit.",
    keep: [
        "The fee is not shown on the page. Tools are also taught to a foundational level, per the page, and SQL, deployment and big data are not modules.",
        "Completion needs 70% attendance and 50% in two of three quizzes. Career services then run 3 months from the start, aimed at 0 to 5 years of experience.",
    ],
    best: "Professionals who want an IIT Delhi certificate and a theory-strong overview on Sunday mornings",
};
const IITD_APPLIED = {
    key: "iitd-applied",
    name: "IIT Delhi CEP: Certificate Programme in Applied Data Science and AI, From Fundamentals to Deployment",
    short: "IIT Delhi CEP (Applied)",
    provider: "IIT Delhi CEP",
    program: "Certificate Programme in Applied Data Science and Artificial Intelligence: From Fundamentals to Deployment",
    page: { href: C360_IITD_4, label: "Careers360 report, Aug 2026" },
    length: "8 months, 75 live hours",
    fee: "₹1.94 lakh + 18% GST, as reported",
    total: "About ₹2.29 lakh, plus ₹1,000 to apply",
    feeSort: 228920,
    ncr: "Online; no campus visit reported",
    format: "Online, live on Sundays 10 AM to 1 PM, with self-paced work",
    cert: "E-certificate from CEP, IIT Delhi",
    job: "Not mentioned in the reports",
    jobCalled: "Not mentioned",
    jobWhat: "Neither report mentions placement or career support",
    shown: "No rating found",
    grid: [
        "Partly. Python; SQL not named",
        "Yes. ML, plus reinforcement learning",
        "Yes. Deep learning and NLP",
        "No. Not named in the reports",
        "No. Not named in the reports",
        "Yes. Docker, cloud and MLOps",
        "No. Not named",
        "No. Not named",
    ],
    crit: ["Partly", "No", "Partly", "Partly", "No", "No", "Yes"],
    what: [
        "An 8-month online certificate from CEP, IIT Delhi, run with its Centre for Applied Research in Electronics. Reports list Python, EDA, deep learning, reinforcement learning, NLP, deployment with Docker and cloud platforms, MLOps and responsible AI.",
        "Industry case studies cover healthcare, finance, VLSI and e-commerce, with 40+ hours of hands-on tutorials and a capstone project.",
    ],
    edge: [
        "Of the two IIT Delhi options here, this is the one that names deployment and MLOps. Its 75 live hours are also taught by IIT Delhi faculty.",
        "Reports describe 300+ hours of live and self-paced learning in total, so most of the work happens outside the Sunday sessions.",
    ],
    where: "It is online. Live sessions run on Sundays, 10 AM to 1 PM; no campus component was reported.",
    keep: [
        `We could not read a full module list on an official page. The facts come from ${ext(C360_IITD, "Careers360, Jul 2026")} and ${ext(C360_IITD_4, "Careers360, Aug 2026")}.`,
        "The reported fee is ₹1.94 lakh + 18% GST, plus a ₹1,000 application fee, the highest here. Neither report mentions placement support.",
    ],
    best: "Graduates from CS, IT, electronics or physics who want IIT Delhi's name on a deployment-aware certificate",
};
/* ---------- scoring: Yes = 1, Partly = 0.5, anything else = 0 ---------- */
const pts = (cells) => cells.reduce((s, c) => s + (c.startsWith("Yes") ? 1 : c.startsWith("Partly") ? 0.5 : 0), 0);
/** readiness out of 10: half from the 7 criteria, half from the 8 skill areas */
const readiness = (pr) => Math.round(((pts(pr.crit) / CRITERIA.length) * 5 + (pts(pr.grid) / SKILLS.length) * 5) * 10) / 10;
const RANKED = [LEARNBAY, ANALYTIXLABS, EXCELR, UNCODEMY, IMARTICUS, BIA, ACCIOJOB, DATAMITES, IITD_EMERITUS, IITD_APPLIED];
// the order is the readiness order; Learnbay must be the only all-Yes row on both grids
for (let i = 1; i < RANKED.length; i++)
    if (readiness(RANKED[i]) > readiness(RANKED[i - 1]))
        throw new Error(`ds-delhi blog: ${RANKED[i].key} outranks ${RANKED[i - 1].key}`);
if (RANKED.filter((pr) => pts(pr.crit) === CRITERIA.length).length !== 1 || pts(LEARNBAY.crit) !== CRITERIA.length)
    throw new Error("ds-delhi blog: scorecard no longer matches the ranking");
if (RANKED.filter((pr) => pts(pr.grid) === SKILLS.length).length !== 1)
    throw new Error("ds-delhi blog: skill grid no longer matches the ranking");
const N = RANKED.length;
const title = (pr, i) => `${i + 1}. ${pr.name}`;
const rid = (pr) => slug(title(pr, RANKED.indexOf(pr)));
const id = (t) => `#${slug(t)}`;
const FULL_SKILLS = RANKED.filter((pr) => pts(pr.grid) === SKILLS.length).length;
const CLASSROOMS = [ANALYTIXLABS, EXCELR, UNCODEMY, IMARTICUS, BIA, ACCIOJOB, DATAMITES].length;
/* ---------- headings (ids are their slugs) ---------- */
const H_GLANCE = `Best Data Science Course in Delhi NCR for 2027: The ${N} Programs at a Glance`;
const H_SKILLS = "Eight Skill Areas, Ten Syllabi: Who Teaches What";
const H_FEES = "What the Ten Programs Cost, With Tax Shown";
const H_WHERE = "Classroom, Blended or Live Online: Where Each Program Meets You";
const H_REVIEWS = `The ${N} Delhi NCR Data Science Programs, Reviewed`;
const H_PLACE = "Placement Promises Decoded: Assistance, Guaranteed Interviews and Job Assurance";
const H_MARKET = "Who Hires Data Scientists in Gurugram, Noida and Delhi?";
const H_PAY = "How Much Do Data Scientists Earn in Delhi NCR?";
const H_METHOD = "How We Ranked the Programs: Seven Criteria and a Readiness Score";
const H_RATINGS = "Ratings the Providers Display, and How Much to Trust Them";
const H_OTHERS = "Seen in Delhi Searches but Not Ranked";
const H_FIT = "Which Program Fits Your Starting Point?";
const H_ASK = "Eight Questions to Ask Any NCR Institute Before You Pay";
const H_TRAPS = "Six Traps in Data Science Course Marketing Around Delhi";
const H_PREP = "A 12-Week Head Start Before Your Course Begins";
const H_VERDICT = `Final Verdict: Which of the ${N} Programs Should You Pick?`;
/* ---------- tables built from RANKED ---------- */
const glanceTable = {
    type: "table",
    head: ["#", "Program", "Provider", "Length", "Listed fee", "Where in Delhi NCR", "Certificate", "Job help"],
    rows: RANKED.map((pr, i) => [String(i + 1), pr.program, pr.provider, pr.length, pr.fee, pr.ncr, pr.cert, pr.job]),
    highlight: [0],
};
const skillGrid = {
    type: "table",
    head: ["Program", ...SKILLS],
    rows: RANKED.map((pr) => [pr.short, ...pr.grid]),
    highlight: [0],
    caption: `Read from each published syllabus on ${READ} (IIT Delhi CEP's Applied programme from Careers360 reports). “Partly” means named but thin, or named only as a heading or tool.`,
};
const feeTable = {
    type: "table",
    head: ["Program", "Listed fee", "With tax, where stated", "Length"],
    rows: [...RANKED].sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity)).map((pr) => [`${pr.short}: ${pr.program}`, pr.fee, pr.total, pr.length]),
    caption: `Lowest figure with tax first, then the programs that publish no fee. Fees as listed on each official page on ${READ}; ${FEES_REREAD}; IIT Delhi CEP's Applied programme as reported by Careers360.`,
};
const whereTable = {
    type: "table",
    head: ["Provider", "Where in Delhi NCR", "How classes run"],
    rows: RANKED.map((pr) => [pr.short, pr.ncr, pr.format]),
    highlight: [0],
};
const placementTable = {
    type: "table",
    head: ["Program", "What the page calls it", "What it includes, and the conditions"],
    rows: RANKED.map((pr) => [pr.short, pr.jobCalled, pr.jobWhat]),
    highlight: [0],
    caption: `Our summary of each official page, read ${READ}. Where a page uses a label for its job help, the middle column quotes it.`,
};
const scorecard = {
    type: "table",
    head: ["Program", ...CRITERIA, "Readiness (of 10)"],
    rows: RANKED.map((pr) => [pr.short, ...pr.crit, readiness(pr).toFixed(1)]),
    highlight: [0],
    caption: `Yes: met in full. Partly: met in part. No: not met or not stated. Readiness adds the seven criteria (half the score) to the eight skill areas (half). Read from official pages on ${READ}.`,
};
const ratingsTable = {
    type: "table",
    head: ["Provider", "What its own page shows"],
    rows: RANKED.map((pr) => [pr.provider, pr.shown]),
    highlight: [0],
    caption: `As displayed on each provider's page on ${READ}. Learnbay's figure is its Google rating; the others are quoted as each page shows them and were not checked against a review site.`,
};
/* ---------- depth: live hours and projects as each page states them (read 9 Dec 2026; Learnbay from its program page) ---------- */
const DEPTH = {
    learnbay: { stops: "Agents with MCP, ACP and A2A; RAG evaluation; LoRA fine-tuning", live: "250+ live hours (program page)", projects: "8 to 15 live projects, 2 to 3 capstones, project mentor" },
    analytixlabs: { stops: "Prompting and no-code agents; RAG not named", live: "546 hours in all; live share not stated", projects: "41 industry projects in 5 project modules" },
    excelr: { stops: "LLM concepts and LangChain basics", live: "Not stated", projects: "5 project topics listed; deployed final project" },
    uncodemy: { stops: "LLM and RAG basics", live: "90+ live sessions; session length not stated", projects: "7 named projects plus a capstone" },
    imarticus: { stops: "No GenAI on the Delhi page", live: "Not stated", projects: "25+ projects and case studies" },
    bia: { stops: "LLMs, embeddings, RAG; agentic workflows without MCP", live: "200+ hours in all; live share not stated", projects: "15+ case studies and assignments" },
    acciojob: { stops: "LLMs, vector databases, RAG", live: "Not stated (offline sessions)", projects: "10+ projects (5 to 10 in another section)" },
    datamites: { stops: "No GenAI on the page", live: "About 104 (13 weeks at about 8 hours)", projects: "20 capstone and 3 client projects, plus internship" },
    "iitd-dsaiml": { stops: "LLMs, RAG and agentic AI inside one module", live: "About 78 (3 Sunday hours a week, our estimate)", projects: "5 self-learning projects, group capstone" },
    "iitd-applied": { stops: "No LLMs or RAG named in the reports", live: "75 live hours (Careers360)", projects: "Capstone and case studies" },
};
const full = (pr) => pr.grid.filter((c) => c.startsWith("Yes")).length;
const NEXT_FULL = Math.max(...RANKED.slice(1).map(full));
const depthTable = {
    type: "table",
    head: ["Program", "Skill areas taught in full (of 8)", "How far GenAI goes", "Live hours stated", "Projects stated"],
    rows: RANKED.map((pr) => [pr.short, String(full(pr)), DEPTH[pr.key].stops, DEPTH[pr.key].live, DEPTH[pr.key].projects]),
    highlight: [0],
    caption: `“In full” counts the Yes cells in the skill grid above. Hours and projects as each official page states them, read ${READ}; Learnbay's live hours from its program page; DataMites and the IIT Delhi CEP and Emeritus figures are our arithmetic from weekly hours.`,
};
/** fee per live hour, only where a page states both a fee and live hours (our arithmetic) */
const perHourTable = {
    type: "table",
    head: ["Program", "Fee with tax", "Live hours stated", "Fee per live hour", "RAG and agents in those hours?"],
    rows: [
        ["Learnbay", "₹1,41,600", "250+", "About ₹566", "Yes, both taught in full"],
        ["DataMites", "₹42,483 to ₹78,341 (GST not mentioned)", "About 104", "About ₹408 to ₹753", "No"],
        ["IIT Delhi CEP (Applied)", "About ₹2,28,920, as reported", "75", "About ₹3,052", "Not named in the reports"],
        ["Others", "Fee or live hours not published", "Not stated", "Cannot be worked out", "See the skill grid"],
    ],
    highlight: [0],
    caption: `Our arithmetic from figures on each official page (IIT Delhi CEP from Careers360), read ${READ}; DataMites fees read again on 30 December 2026. A lower figure per hour is not better or worse on its own; it depends on what the hours teach.`,
};
/** fee order (0 lowest to 1 highest, by the figure with tax), against readiness */
const priced = RANKED.filter((pr) => pr.feeSort !== null).sort((x, y) => x.feeSort - y.feeSort);
const scatter = {
    type: "scatter",
    title: "Delhi NCR data science programs: fee order against readiness",
    xLabel: "Fee order, lowest to highest",
    yLabel: "Readiness score",
    yMax: 10,
    points: RANKED.map((pr, i) => ({
        n: i + 1,
        label: pr.short,
        x: pr.feeSort === null ? null : priced.indexOf(pr) / Math.max(1, priced.length - 1),
        y: readiness(pr),
        ...(i === 0 ? { hl: true } : {}),
    })),
    caption: `ExcelR, Boston Institute of Analytics and the IIT Delhi CEP and Emeritus certificate publish no fee, so they sit in the right-hand lane. Uncodemy and DataMites do not say whether their figures include GST. Scores from official pages read ${READ}.`,
};
/* ---------- blocks ---------- */
const top = [
    quick(`The best data science course in Delhi for most working professionals in 2027 is Learnbay's Data Science and GenAI Program: 250+ live hours over 9 months, all eight skill areas we checked, 8 to 15 live projects, 25 seats per batch and optional labs at Noida Sector 3. For a classroom, AnalytixLabs ranks second.`),
    p("Delhi NCR has more data science institutes than any learner can visit. Laxmi Nagar, Connaught Place, Noida's sector grid and Gurugram's office towers are all full of course signboards."),
    p("So the useful question is narrower: which program teaches what a Gurugram bank, a Noida product company or a Delhi consulting firm actually tests in a 2027 interview, at a fee and a commute you can sustain?"),
    p(`To answer it, we read the syllabus, fee and placement terms of ${N} programs that teach in the region: Learnbay, ${CLASSROOMS} institutes with a classroom in Delhi, Noida or Gurugram, and two certificates from IIT Delhi's Continuing Education Programme.`),
    p("Each one was then scored on eight skill areas and seven buying criteria. Learner reviews, addresses and fee pages were read on the same day, so the comparison reflects one consistent snapshot."),
    {
        type: "table",
        head: ["Quick facts", "Delhi NCR, December 2026"],
        rows: [
            ["Programs compared", `${N}, each teaching in Delhi NCR or issued by a Delhi institute`],
            ["Programs with an NCR classroom", `${CLASSROOMS}, plus Learnbay's optional lab at Noida Sector 3`],
            ["Published fees", "₹25,370 (Uncodemy, GST not mentioned) to about ₹2.29 lakh (IIT Delhi CEP, as reported)"],
            ["Programs teaching all 8 skill areas", `${FULL_SKILLS} of ${N} (Learnbay)`],
            ["Written interview guarantee", "1 of 10 (Imarticus, with conditions)"],
            ["Data scientist pay, city averages", "₹15.6 LPA (Noida) to ₹17.6 LPA (Gurugram), AmbitionBox"],
            ["Learnbay's fee", "₹1,20,000 + GST, no-cost EMI over 6, 9 or 12 months"],
            ["Learnbay's fee per live hour", "About ₹566 (₹1,41,600 with GST over 250+ live hours)"],
        ],
        caption: `Program facts from official pages and pay figures from ${ext(IITKGP_PAY, "IIT Kharagpur Online, Dec 2026")} (AmbitionBox data), read ${READ}; ${FEES_REREAD}. Pay figures are market data, not course outcomes.`,
    },
];
const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `What ${N} Delhi NCR syllabi showed us, before the detail.`,
    featured: {
        need: "Our pick for working professionals",
        name: "Learnbay Data Science and GenAI Program",
        why: "The only program here that teaches all eight skill areas, from SQL, statistics and Spark to RAG and agents. Every class is live, and project labs at Noida Sector 3 are optional.",
        href: `#${rid(LEARNBAY)}`,
        facts: ["250+ live hours over 9 months", "8 to 15 live projects, 2 to 3 capstones", "25 seats per batch, a project mentor per group"],
        logos: [],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "Classroom with a big project list", name: "AnalytixLabs", why: "Centres in Noida Sector 2 and Gurugram Sector 44, 41 industry projects, fees from ₹53,100 with tax.", href: `#${rid(ANALYTIXLABS)}` },
        { need: "Lowest published fee", name: "Uncodemy", why: "₹25,370 total fee, classrooms at Laxmi Nagar and Noida Sector 1; agents and deployment are not taught.", href: `#${rid(UNCODEMY)}` },
    ],
    found: [
        "Only one of the ten syllabi covers all eight skill areas, because most stop at LLM basics or skip agents entirely.",
        "Agents are the rarest skill. Also, RAG, deployment and Spark each appear as full topics in only three of the ten syllabi.",
        "Placement wording runs from “does not promise a job” to a job assurance label, so the terms matter more than the label.",
    ],
    foot: `Studying in Delhi NCR? Fees, batch timings and the Noida lab are on the ${a(CITY, "Data Science Course in Delhi NCR")} page.`,
};
const roi = {
    type: "roiForm",
    eyebrow: "Data Science · Salary & ROI · Delhi NCR",
    title: "What could a data science role pay you in NCR?",
    stats: [
        { value: "₹17.6 LPA", label: "Average data scientist pay in Gurugram (AmbitionBox)" },
        { value: "64%", label: "Share of new GCC roles in 2026 needing AI, data science or automation (foundit)" },
    ],
    source: { text: "Sources: AmbitionBox via IIT Kharagpur Online (Dec 2026); foundit via Business Today (Jul 2026)", href: id(H_PAY) },
};
const glance = [
    h2(H_GLANCE, `Top ${N} compared`),
    quick(`Learnbay ranks first with a 10 of 10 readiness score and a 4.7 Google rating. AnalytixLabs and ExcelR follow on classical depth and NCR classrooms, while Uncodemy has the lowest fee and Imarticus puts interview numbers in writing.`),
    glanceTable,
    note("Scoring in brief", `each official page, as read on ${READ}, was checked against eight skill areas and seven criteria, and the two halves were added into a readiness score out of 10. <a href="${id(H_METHOD)}">See the full method</a>.`),
    h3("Fee Order Against Readiness"),
    p("A ranking by fee alone rewards the shortest course. So this chart sets each program's place in the fee order (lowest left, highest right, no figures) against its readiness score out of 10."),
    scatter,
    p("Learnbay sits alone at the top, mid-way along the fee order. Meanwhile, the classroom programs cluster between 6.0 and 7.1."),
    p("The two IIT Delhi certificates sit lowest, because short live hours and thin syllabus detail hold them back."),
    {
        type: "topPick",
        badge: "Top-Rated #1 Pick for Delhi NCR, 2027",
        title: "Learnbay Data Science and GenAI Program",
        html: "Built for <strong>graduates and working professionals across Delhi, Noida and Gurugram</strong> who want statistics, machine learning, GenAI and agents in one live program, with projects mentored in batches of 25.",
        points: ["All eight skill areas, SQL to agents", "250+ live hours, weekday evening or weekend batches", "Optional labs at Noida Sector 3", "Course completion and capstone certificates", "Referrals across 350+ hiring partners"],
        primary: "Book Live Demo Session",
        secondary: { label: "See the Program Page", href: PROGRAM_PAGE },
        rating: "4.7 on Google",
        download: "Get the syllabus",
    },
];
const skills = [
    h2(H_SKILLS, "Skills by program"),
    quick(`Only Learnbay covers all eight skill areas in full. AI agents are the rarest skill (one full module, three partial); RAG, deployment and Spark each appear as full topics in only three syllabi.`),
    p("Every program here calls itself a data science course, but the module lists tell different stories. So the grid reads each syllabus against the eight areas a 2027 data science interview in NCR is likely to touch."),
    skillGrid,
    p("Four patterns stand out."),
    p("<strong>The classical core is common.</strong> Python, SQL, statistics and machine learning appear in nearly every syllabus. That baseline no longer separates one institute from another, so do not pay a premium for it alone."),
    p("<strong>GenAI depth splits the field.</strong> Learnbay, Boston Institute of Analytics and AccioJob teach RAG as a topic of its own. By contrast, Uncodemy and the IIT Delhi CEP and Emeritus certificate mention it in passing."),
    p("ExcelR, meanwhile, stops at LangChain basics."),
    p("Imarticus and DataMites list no GenAI at all on the pages we read, so ask either one directly whether a GenAI module has since been added."),
    p("<strong>Agents are almost absent.</strong> Learnbay teaches LangGraph, CrewAI, AutoGen and MCP. Boston Institute of Analytics and the IIT Delhi CEP and Emeritus certificate name agentic AI inside a broader module, while AnalytixLabs teaches no-code agents with n8n instead."),
    p("<strong>Big data is the quiet gap.</strong> Spark appears at Learnbay, ExcelR and DataMites only. Yet Gurugram's payment and telecom teams run data volumes that do not fit on a laptop, so the gap shows up in interviews."),
    h3("Depth, Not Topic Lists: Hours, Projects and Where GenAI Stops"),
    p("A topic list says what is mentioned; depth is what you practise. So this table adds what a module list hides: skill areas taught in full, live hours stated, and project work named."),
    depthTable,
    p(`Two figures carry most of the signal. First, full coverage: Learnbay teaches all eight areas in full, and no other program here teaches more than ${NEXT_FULL}.`),
    p("Second, stated live hours: Learnbay's 250+ is the highest live figure any NCR page here publishes."),
    p("Total hours are a different measure. For instance, AnalytixLabs lists 546 hours and Boston Institute of Analytics 200+, but neither says how many of those are live with an instructor."),
    h3("What This Depth Means in an Interview"),
    p("NCR data science interviews usually run in three layers. First come fundamentals: SQL joins, a hypothesis test, bias and variance. Then comes an applied round on your own project."),
    p("Finally, product companies and GCCs often add a GenAI or deployment round."),
    p("Topic lists only prepare you for the first layer. The second and third reward depth, because the panel asks why you chose a chunk size for your RAG pipeline, or how you would monitor a credit model after launch."),
    p("In practice, you can only defend work you built and had reviewed. So the useful test of depth is simple: count the graded projects that touch RAG, agents or deployment, then check that a mentor reviews them."),
    note("One question for every institute", "“Where do I build a RAG pipeline on my own documents, and where do I deploy a model others can call?” If both answers point to a lecture, the skill is not taught."),
    {
        type: "report",
        kind: "PDF",
        title: "Get the full Learnbay data science syllabus",
        text: "Every module of the Data Science and GenAI Program, from Python for GenAI to Spark, with the agent and RAG chapters listed topic by topic.",
        cta: "Download syllabus",
    },
];
const fees = [
    h2(H_FEES, "Fees compared"),
    quick("Published fees run from ₹25,370 at Uncodemy (GST not mentioned) to about ₹2.29 lakh for IIT Delhi CEP's Applied programme. Learnbay is ₹1,20,000 + 18% GST (₹1,41,600) with no-cost EMI, and three of the ten publish no fee."),
    feeTable,
    p("Read the tax line before comparing. AnalytixLabs, Imarticus and AccioJob quote fees that include tax, but Learnbay and IIT Delhi add 18% GST on top. Uncodemy and DataMites do not mention GST."),
    h3("Why the Lowest Fee Can Cost More"),
    p("A low fee is not the same as low cost. If a course skips GenAI or deployment, you often pay again a year later, and you also lose months you could have spent applying."),
    p("A fairer yardstick is the fee per live hour, because a live hour is time an instructor can correct you. Only three pages here state both a fee and live hours, so the table covers those three."),
    perHourTable,
    p("Learnbay works out at about ₹566 per live hour. DataMites can come in lower per hour; however, none of its live hours cover RAG or agents, which NCR GenAI rounds now test."),
    p("So read the per-hour figure together with the skill grid. An hour on SQL basics and an hour building a graded RAG pipeline cost the same, but they do not prepare you for the same interview."),
    h3("What a Low Fee Often Leaves Out"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Live teaching.", html: "Recorded videos instead of an instructor who answers you in the session.", cross: true },
            { title: "Mentored projects.", html: "A project list with no mentor to review your code or capstone.", cross: true },
            { title: "Placement terms.", html: "Job help described in one line, with no eligibility rules or scope written down.", cross: true },
            { title: "Access time.", html: "Access that ends with the course, so a busy quarter at work means starting again.", cross: true },
        ],
    },
    h3("What ₹1,41,600 Buys at Learnbay"),
    p("Learnbay's fee is ₹1,20,000 + 18% GST, or ₹1,41,600 in all, and it is payable through no-cost EMI over 6, 9 or 12 months. Here is what that figure covers, from the program page:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "250+ live hours.", html: "Instructor-led classes on weekday evenings or weekend mornings, in batches of 25 seats.", cross: false },
            { title: "A project mentor.", html: "8 to 15 live industry projects and 2 to 3 capstones, reviewed by a dedicated project mentor.", cross: false },
            { title: "Domain electives.", html: "BFSI, healthcare, manufacturing, supply chain and retail, plus AI Co-Lab work on startup problems.", cross: false },
            { title: "Certificates.", html: "A course completion certificate and a capstone project certificate.", cross: false },
            { title: "A 3-year Flexi Pass.", html: "Access to live classes for 3 years, so you can join a later batch if work gets heavy.", cross: false },
            { title: "Career services.", html: "Mock interviews, resume work and referrals across 350+ hiring partners, for learners who score 70% in course work.", cross: false },
        ],
    },
    p("Learnbay also has a 4.7 rating on Google and 35,000+ learners since 2015. Its learners report a 129%* average salary hike (*self-reported and indicative, not a promise)."),
    h3("What the Fee Should Cover"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Live teaching time.", html: "Hours with an instructor, stated as a number, not “immersive learning”.", cross: false },
            { title: "Project review.", html: "A named mentor who marks your projects and capstone, not only a doubt forum.", cross: false },
            { title: "Certificate costs.", html: "Exam or partner-credential fees included, or listed separately.", cross: false },
            { title: "Repeat access.", html: "Whether you can rejoin a later batch if work gets heavy, and at what cost.", cross: false },
            { title: "Career services.", html: "Mock interviews, resume work and referrals, with the eligibility rules attached.", cross: false },
            { title: "The tax line.", html: "Whether 18% GST is inside the figure or added on top.", cross: false },
        ],
    },
    {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee deciding your shortlist?",
        text: "Learnbay's Data Science and GenAI Program is ₹1,20,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. Get your exact fee and plan on one call.",
        points: ["No-cost EMI", "Full fee breakdown", "Scholarship check"],
        cta: "Get My EMI Plan",
    },
];
const where = [
    h2(H_WHERE, "Where classes run"),
    quick(`${CLASSROOMS} of the ten programs list an NCR classroom: Connaught Place, Janakpuri, Laxmi Nagar, Noida Sectors 1 and 2, and Gurugram Sectors 44 and 45. Learnbay teaches live online, with an optional lab at Noida Sector 3.`),
    whereTable,
    p("A classroom helps only if you can reach it after work. For example, crossing from Cyber City to Noida for an evening class is rarely realistic after a full day, so many working learners in NCR study online."),
    p("Still, classrooms suit freshers and learners who live near a centre, because the routine of a room keeps them going. Working professionals, on the other hand, usually do better with live online evenings and an occasional lab day."),
    h3("Reaching a Centre by Metro"),
    p("Most NCR centres sit near a metro line. So use this table to check your commute before choosing a classroom program, then confirm current timings with DMRC before you travel."),
    {
        type: "table",
        head: ["Centre area", "Programs there", "Nearest lines"],
        rows: [
            ["Connaught Place, Delhi", "ExcelR, Boston Institute of Analytics", "Yellow and Blue Lines (Rajiv Chowk)"],
            ["Janakpuri, Delhi", "Boston Institute of Analytics", "Blue and Magenta Lines"],
            ["Laxmi Nagar, Delhi", "Uncodemy", "Blue Line"],
            ["Noida Sectors 1, 2 and 3", "Uncodemy, AnalytixLabs, AccioJob, Learnbay's optional lab", "Blue Line (Noida Sector 15 and 16)"],
            ["Noida Sector 16 and Saket", "DUCAT and Techstack Academy (checked, not ranked)", "Blue Line (Sector 16); Yellow Line (Saket)"],
            ["Gurugram Sectors 44 and 45", "AnalytixLabs, DataMites", "Rapid Metro and Yellow Line; road for the last stretch"],
        ],
        caption: "Centre areas from each official page; nearest lines are our general guidance, not walking times.",
    },
    p(`Living or working in Noida? Then Learnbay's ${a(NOIDA, "Data Science Course in Noida")} page covers the Sector 3 lab, Noida employers and the Blue Line stops in detail.`),
];
/** the reviews, with lead blocks after #1, #3, #6 and the last */
const afterFirst = {
    type: "demoCta",
    title: "Want to see a live class before you decide?",
    text: "Sit in on one live data science session, then ask a counsellor about batches, the Noida lab and your elective.",
    points: ["A real live class", "Batch timings", "Elective advice"],
    cta: "Book Live Demo Session",
};
const afterThird = {
    type: "demoCta",
    lead: "compare",
    title: "Weighing a classroom program against a live one?",
    text: "A counsellor compares your shortlist with Learnbay on one call: syllabus, projects, fees and career support, module by module.",
    points: ["Module-by-module comparison", "Fees and EMI side by side", "About 15 minutes"],
    cta: "Compare My Shortlist",
};
const afterSixth = {
    type: "skillGapCta",
    title: "Unsure which of these fits your profile?",
    text: "Check your data science skill gap against these NCR syllabi in 10 minutes, with a short online test.",
    cta: "Check Your Skill Gap",
    formLocation: "blog_review_skillgap",
};
const afterLast = {
    type: "demoCta",
    lead: "emi",
    title: "Comparing totals, tax included?",
    text: "Learnbay's fee is ₹1,20,000 + 18% GST, payable through no-cost EMI over 6, 9 or 12 months. A counsellor gives you the exact figure and any scholarship on one call.",
    points: ["No-cost EMI", "Itemised fee", "Scholarship on profile review"],
    cta: "Get My EMI Plan",
};
function reviews() {
    const out = [
        h2(H_REVIEWS, "The 10 reviews"),
        quick("Each review covers the syllabus, what sets the program apart, where it meets you in NCR and what to check before paying."),
        { type: "chips", label: "Jump to a review", items: RANKED.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: `#${rid(pr)}` })) },
    ];
    RANKED.forEach((pr, i) => {
        const link = pr.page.internal ? a(pr.page.href, pr.page.label) : ext(pr.page.href, pr.page.label);
        out.push(h3(title(pr, i)), p(`<span class="arc-official">${pr.page.internal ? "Program page" : i === N - 1 ? "Source" : "Official page"}: ${link}</span>`));
        if (i === 0) {
            out.push({
                type: "takeaways",
                title: "Why Learnbay ranks #1 in Delhi NCR",
                items: [
                    "The only program here that teaches all eight skill areas, from SQL and Spark to RAG and agents.",
                    "250+ hours of live classes, the highest live figure any NCR page here states, so about ₹566 per live hour.",
                    "8 to 15 live industry projects and 2 to 3 capstones, in batches of 25 seats with a project mentor per group.",
                    "Every class live, on weekday evenings or weekend mornings, with a 3-year Flexi Pass.",
                    "Course completion and capstone certificates, plus optional labs at Noida Sector 3.",
                ],
            });
        }
        out.push(...pr.what.map((t, j) => p(j === 0 ? `<strong>Syllabus.</strong> ${t}` : t)), ...pr.edge.map((t, j) => p(j === 0 ? `<strong>What sets it apart.</strong> ${t}` : t)), p(`<strong>In Delhi NCR.</strong> ${pr.where}`), ...pr.keep.map((t, j) => p(j === 0 ? `<strong>Check before you pay.</strong> ${t}` : t)), {
            type: "spec",
            items: [
                { k: "Best for", v: pr.best },
                { k: "Length", v: pr.length },
                { k: "Fee", v: pr.fee },
                { k: "Job help", v: pr.job },
                { k: "Readiness", v: `${readiness(pr).toFixed(1)} of 10` },
            ],
        });
        if (i === 0)
            out.push(afterFirst);
        if (i === 2)
            out.push(afterThird);
        if (i === 5)
            out.push(afterSixth);
        if (i === N - 1)
            out.push(afterLast);
    });
    return out;
}
const placement = [
    h2(H_PLACE, "Placement terms"),
    quick("No program here guarantees a job without conditions. Imarticus's page states 10 guaranteed interviews under strict rules; Learnbay, AnalytixLabs, ExcelR and AccioJob offer placement assistance; DataMites says its team does not promise a job."),
    p("Institutes around Delhi use four different labels for job help. So the table puts each label beside what the page actually describes."),
    placementTable,
    p("Three findings matter for an NCR shortlist."),
    p("<strong>A guarantee comes with a rulebook.</strong> Imarticus's 10 guaranteed interviews depend on 40% grades, 80% attendance per module and passing every mock interview. Read those rules as carefully as the label itself."),
    p("<strong>An IIT name does not bring placements.</strong> The IIT Delhi reports mention none for the Applied programme. Similarly, the Emeritus certificate offers 3 months of career services aimed at 0 to 5 years of experience."),
    p("<strong>Ask for the spread, not the top figure.</strong> AccioJob publishes highest, average and median packages, but most others quote a top salary or a percentage. A median tells you far more about a typical outcome."),
    p("Learnbay's terms are written down too: a career mentor rebuilds your resume and portfolio, then mock interviews and referrals across 350+ hiring partners follow."),
    p("Job assistance also runs for a year after the course, for learners who score 70% in course work."),
    {
        type: "demoCta",
        title: "Want to see Learnbay's career services up close?",
        text: "In a live demo, a counsellor shows how referrals across 350+ hiring partners work, what the mock interviews cover and the eligibility rules.",
        cta: "Book Live Demo Session",
        formLocation: "blog_placement",
    },
];
const market = [
    h2(H_MARKET, "Who is hiring"),
    quick("Gurugram and Noida each listed about 400 data scientist openings on Indeed on 9 December 2026, and Delhi about 200. Banks, card companies, consultancies, health insurers and global capability centres do most of the hiring."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "~400", text: "Data scientist vacancies listed in Gurugram, with as many again in Noida, on 9 December 2026.", source: `${ext(INDEED_GGN, "Indeed Gurugram")} and ${ext(INDEED_NOIDA, "Indeed Noida")}, Dec 2026` },
            { value: "64%", text: "Share of new GCC roles created in India in 2026 that need AI, data science or intelligent automation skills.", source: `foundit, via ${ext(FOUNDIT, "Business Today")}, Jul 2026` },
            { value: "56%", text: "Gurugram's share of Delhi NCR Grade A office net absorption in Q2 2026, with Noida at 30%.", source: `${ext(JLL_Q2, "JLL")}, Aug 2026` },
            { value: "200-250", text: "GCC companies already in Noida, as Uttar Pradesh targets 500 GCCs by 2031.", source: `${ext(AIM_NOIDA, "Analytics India Magazine")}, Jul 2026` },
        ],
    },
    p(`The same foundit tracker also put Delhi NCR at 8% of India's GCC hiring in 2026 (${ext(FOUNDIT, "Business Today, Jul 2026")}).`),
    p(`In addition, Haryana's 2026 GCC policy aims for 100+ new centres and 30,000+ jobs within five years (${ext(AIM_HARYANA, "Analytics India Magazine, Jun 2026")}).`),
    h3("Employers on Page One, by Hub"),
    p("Page one of each Indeed search on 9 December 2026 showed a distinct mix of employers in each hub. Note that these are live listings, not Learnbay placements, so they change daily."),
    {
        type: "table",
        head: ["Hub", "Openings listed", "Employers on page one", "What the work tends to be"],
        rows: [
            ["Gurugram", "About 400", "American Express, PayU, EXL Service, Bain & Co., Cars24, Maruti Suzuki, Evalueserve, McCormick", "Fraud and credit models, consulting analytics, pricing, demand forecasting"],
            ["Noida", "About 400", "Moody's, Optum, myKaarma, Amity University, Gujarat Fluorochemicals", "Credit and risk analytics, healthcare data, product analytics"],
            ["Delhi", "About 200", "Gap Inc., Bain & Company, HCLTech, WinZO, KPMG, ERM Group, PATH", "Retail and consumer analytics, consulting, gaming, public health"],
        ],
        caption: `Sources: ${ext(INDEED_GGN, "Indeed Gurugram")}, ${ext(INDEED_NOIDA, "Indeed Noida")} and ${ext(INDEED_DEL, "Indeed Delhi")}, read ${READ}. The last column is our reading of the employer mix, not a description of any listing.`,
    },
    p("Several listings carried analyst, GenAI engineer or ML engineer titles rather than data scientist. So read past the title: verbs like build, deploy and monitor point to engineering work, while report, track and present point to analytics."),
    p("The hub you target should also shape your projects. For example, a Gurugram card company asks about imbalanced fraud data, and a Noida health insurer asks about claims."),
    p("A Delhi consultancy, by contrast, asks you to explain a model to a client in five minutes."),
    {
        type: "skillGapCta",
        title: "Ready for these NCR interview rounds?",
        text: "See which data skills you already have and which ones these employers will test, in a 10-minute online test.",
        cta: "Check Your Skill Gap",
    },
];
const pay = [
    h2(H_PAY, "Salaries"),
    quick("AmbitionBox data puts average data scientist pay at ₹17.6 LPA in Gurugram, ₹16 LPA in New Delhi and ₹15.6 LPA in Noida. Jooble's Gurgaon average is about ₹15 LPA; all are market figures, not course outcomes."),
    {
        type: "bars",
        items: [
            { label: "Gurugram", value: "₹17.6 LPA", pct: 98, hl: true },
            { label: "Bengaluru", value: "₹16.6 LPA", pct: 92 },
            { label: "New Delhi", value: "₹16 LPA", pct: 89 },
            { label: "Noida", value: "₹15.6 LPA", pct: 87 },
            { label: "Pune", value: "₹15.1 LPA", pct: 84 },
        ],
    },
    p(`Average data scientist pay by city, from AmbitionBox data published by ${ext(IITKGP_PAY, "IIT Kharagpur Online, Dec 2026")}. In fact, Gurugram leads every city in that table, Bengaluru included.`),
    {
        type: "table",
        head: ["Source", "What it measures", "Figure"],
        rows: [
            ["AmbitionBox, via IIT Kharagpur Online (Dec 2026)", "City average, Gurugram", "₹17.6 LPA (typical ₹16.7-18.5 LPA)"],
            ["AmbitionBox, via IIT Kharagpur Online (Dec 2026)", "City average, New Delhi", "₹16 LPA (typical ₹15.2-16.8 LPA)"],
            ["AmbitionBox, via IIT Kharagpur Online (Dec 2026)", "City average, Noida", "₹15.6 LPA (typical ₹14.8-16.4 LPA)"],
            ["Jooble (9 Dec 2026)", "Gurgaon average from job listings", "About ₹15 LPA (₹10.8-19.2 LPA)"],
            ["Taggd (Nov 2025)", "Data scientists in India", "₹4-28.9 LPA; ₹10-15 LPA on average; ₹30+ LPA when experienced"],
            ["Taggd (Nov 2025)", "Data analysts and data engineers in India", "₹2-14 LPA and ₹4-22.5 LPA"],
        ],
    },
    p(`Sources: ${ext(IITKGP_PAY, "IIT Kharagpur Online")}, ${ext(JOOBLE_GGN, "Jooble")} and ${ext(TAGGD_DS, "Taggd")}, all read ${READ}. City averages blend every experience level, so a first data role usually starts well below them.`),
    p("The spread matters more than the average. For instance, a switcher with three years in MIS reporting and a strong capstone lands differently from a fresher with a certificate."),
    p(`Our ${a(B("data-scientist-salary-in-india"), "data scientist salary guide")} then breaks pay down by role and experience.`),
    {
        type: "demoCta",
        title: "Aiming for these NCR pay bands?",
        text: "In a live demo session, a counsellor maps these salary bands to the modules and projects that build the matching skills.",
        cta: "Book Live Demo Session",
    },
];
const method = [
    h2(H_METHOD, "Our method"),
    quick(`Published syllabi, fee pages and placement terms decided every score, read on ${READ}. Half the readiness score comes from eight skill areas, half from seven buying criteria.`),
    p("Seven criteria decide the buying half of the score. None of them rewards a university or partner brand; instead, each one measures what you are taught and given:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Live teaching.", html: "Classes taught live by an instructor, not mainly recordings or self-paced study.", cross: false },
            { title: "GenAI depth.", html: "LLMs, RAG and agents taught as modules, not one introductory session.", cross: false },
            { title: "Data science core.", html: "Statistics, machine learning, deep learning and NLP, SQL, BI tools and big data.", cross: false },
            { title: "Named projects.", html: "Projects and capstones listed by name or count, with a mentor attached.", cross: false },
            { title: "Placement terms.", html: "Career support described in writing, with what it includes and who qualifies.", cross: false },
            { title: "NCR access.", html: "A classroom, lab or campus in Delhi NCR that learners can use.", cross: false },
            { title: "Fee clarity.", html: "A fee in rupees on the page, with the tax position stated.", cross: false },
        ],
    },
    h3(`Delhi NCR Scorecard: ${N} Programs on ${CRITERIA.length} Criteria`),
    p(`Learnbay alone meets all ${CRITERIA.length} criteria in full. No other program meets more than ${Math.max(...RANKED.slice(1).map((pr) => pr.crit.filter((c) => c === "Yes").length))}. Every verdict comes from the tables above:`),
    scorecard,
    p("Where a page contradicts itself on fees, length or projects, we used the figure it leads with. We then named the conflict in that program's review."),
];
const ratings = [
    h2(H_RATINGS, "Ratings"),
    quick("Learnbay holds a 4.7 rating on Google. Five other pages display their own figure, from 4.7 to 4.9, so read the reviews behind each score before giving it weight."),
    ratingsTable,
    p("Weigh the sample before the score. A rating on an institute's own page is selected by the institute, and a company-wide score also says little about one centre or one course."),
    p("So read the three-star reviews on Google Maps for the centre you would attend. That is where learners describe batch changes, mentor turnover and how career support worked in practice."),
];
const others = [
    h2(H_OTHERS, "Not ranked"),
    quick(`These programs surface in Delhi searches but were left out of the ranking, because their pages lack the fee, syllabus or certificate detail needed to score them fairly. The first three were read on ${READ}; DUCAT and Techstack Academy on ${READ_NEW}.`),
    {
        type: "ul",
        items: [
            `<strong>Croma Campus, Noida Sector 3.</strong> A 28 to 32-week data science program with ten modules, from Python with LangChain to Power BI, Tableau and deep learning. Sessions are live and recorded; no fee or certificate issuer is named. (${ext(CROMA, "Croma Campus")})`,
            `<strong>IMS Proschool, Connaught Place and Pitampura.</strong> A 6-month certificate with 50 hours of AI and ML and an NSDC certification, plus a 9-month PG in Data Analytics. No fee and no detailed syllabus appear on the page. (${ext(PROSCHOOL, "IMS Proschool")})`,
            `<strong>upGrad's Delhi offline centre.</strong> A blended course running from SQL and Python to machine learning and a capstone, with a Pay After Placement option. No program name, fee, length or address is given. (${ext(UPGRAD_DEL, "upGrad")})`,
            "<strong>Online-only national programs.</strong> Many national brands rank for Delhi searches but teach online with no NCR classroom. They are compared in our India-wide guide instead.",
        ],
    },
    h3("Two More NCR Classrooms, Checked on 10 December 2026"),
    p("We also read the official pages of two classroom institutes that the first pass missed. Both have a real NCR address, but neither page states a fee clearly enough to score, so they sit here rather than in the ranking."),
    {
        type: "table",
        head: ["Institute", "Classroom", "Length and fee", "Syllabus depth", "Job help, as the page states it"],
        rows: [
            [
                `DUCAT, Data Science Course in Noida (${ext(DUCAT, "ducatindia.com")})`,
                "Noida Sector 16, Sector 63 and Noida Extension; no street address on the page",
                "6 months; fee not published (“contact admissions”)",
                "12 modules from Python, SQL and statistics to ML and model deployment basics; deep learning, NLP and GenAI only as optional add-ons",
                "Placement assistance, stated as not a job guarantee; referrals to 500+ hiring partners",
            ],
            [
                `Techstack Academy, Data Science Course in Delhi (${ext(TECHSTACK, "techstack.in")})`,
                "Behind Saket Metro Gate 2, Westend Marg, New Delhi",
                "3 months in one place and 5 months in another; fee given as ₹11,000 a month and as ₹35,000 to ₹45,000",
                "Python, statistics, ML, deep learning and NLP across 31 modules; SQL, GenAI, RAG and agents not on the page",
                "Its page states 100% job placement assistance; no terms are shown. Certificate from Orangus India and Techstack Academy",
            ],
        ],
        caption: `Official pages read ${READ_NEW}. Both pages show figures that conflict with each other, and we report them as shown.`,
    },
    p("So both suit a learner who wants a nearby classroom for the classical core. However, neither page names RAG or agents as taught modules, which is where NCR GenAI rounds now go."),
    p(`For those national options, read our ${a(B("best-data-science-course-in-india"), "comparison of data science courses across India")}.`),
];
const fit = [
    h2(H_FIT, "Your starting point"),
    quick("Freshers do best with a classroom and a strong analytics base; working professionals with live evening classes and domain projects; engineers with a program that adds GenAI and deployment."),
    p("Picture three NCR learners: an MIS executive at a Gurugram shared-services centre, a Java tester at a Noida IT firm, and a commerce graduate in Laxmi Nagar. Each one, however, needs a different first year."),
    {
        type: "table",
        head: ["Where you are now", "What you already have", "What to add first", "Programs that fit"],
        rows: [
            ["MIS or reporting executive", "Excel, business context, stakeholders", "SQL, statistics, Python, then ML", "Learnbay, AnalytixLabs, AccioJob"],
            ["Software developer or tester", "Coding, Git, debugging", "Statistics, ML, then GenAI and agents", "Learnbay, ExcelR"],
            ["Finance, audit or consulting professional", "Domain depth, reporting", "Python, ML and a BFSI capstone", "Learnbay (BFSI elective), Imarticus"],
            ["Fresh graduate, any stream", "Time and fundamentals", "Python, SQL, BI, a classroom routine", "Uncodemy, AccioJob, AnalytixLabs"],
            ["Engineer wanting an IIT certificate", "Maths, programming", "Theory with an IIT Delhi credential", "IIT Delhi CEP certificates"],
        ],
        highlight: [0],
    },
    p("Not sure data science is the right track at all? Then these Learnbay programs cover nearby goals:"),
    {
        type: "table",
        head: ["Your goal", "Learnbay program", "Length and fee"],
        rows: [
            ["Data science with GenAI and agents", a(PROGRAM_PAGE, "Data Science and GenAI Program"), "9 months, ₹1,20,000 + GST"],
            ["Building GenAI and agentic AI systems", a("/genai-and-agentic-ai-master-program", "GenAI and Agentic AI Master Program"), "400+ live hours, ₹1,59,000 + GST"],
            ["Machine learning for tech professionals (1+ years)", a("/datascience/artificial-intelligence-certification-course", "Generative AI and Machine Learning Program"), "9 months, ₹1,59,000 + GST"],
        ],
        highlight: [0],
    },
    p(`More drawn to AI products than to analysis? Then compare the ${a(B("best-ai-courses-in-delhi"), "best AI courses in Delhi")}, or see the ${a(AI_CITY, "AI Course in Delhi")} and the ${a(ML_CITY, "Machine Learning Course in Delhi NCR")}.`),
    p(`Torn between modelling and reporting? Instead of guessing, read our guide to ${a(B("data-science-vs-data-analytics"), "data science vs data analytics")}, which sets the two careers side by side.`),
    {
        type: "band",
        label: "LEARNBAY · DATA SCIENCE AND GENAI PROGRAM",
        title: "Statistics to agents,",
        accent: "live for all of Delhi NCR.",
        text: "Built for graduates and working professionals: keep your job, learn in live evening or weekend classes, and build a portfolio in your own domain.",
        tags: [
            "9 months, 250+ live hours",
            "Python, SQL, ML, NLP, Power BI, Tableau and Spark",
            "RAG, fine-tuning and agents with LangGraph and MCP",
            "8 to 15 live projects and 2 to 3 capstones",
            "Course completion and capstone certificates; optional Noida labs",
        ],
        links: [{ label: "See the program in full", href: PROGRAM_PAGE }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "9 months", label: "live, weekday or weekend" },
            { value: "8 to 15", label: "live industry projects" },
            { value: "₹1,20,000", label: "+ 18% GST; no-cost EMI" },
        ],
    },
];
const ask = [
    h2(H_ASK, "Questions to ask"),
    quick("Ask for live hours as a number, the project list by name, the placement terms in writing and the fee with tax. Any institute that cannot answer these four on one call is not ready for your money."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "How many hours are live?", html: "Total hours often include recordings and self-study, so ask for the live figure alone.", cross: false },
            { title: "Which projects, by name?", html: "A count without titles tells you little. So ask for last batch's project list.", cross: false },
            { title: "Who reviews my capstone?", html: "A named mentor, with industry experience, should mark it and question you on it.", cross: false },
            { title: "Is RAG built or demonstrated?", html: "Ask whether you build a retrieval pipeline on your own data, graded.", cross: false },
            { title: "What do placement terms require?", html: "Grades, attendance and mock-interview rules decide who qualifies.", cross: false },
            { title: "Is GST included?", html: "The same course can differ by 18% depending on the answer.", cross: false },
            { title: "Can I switch batches?", html: "NCR quarter-ends are heavy, so ask what happens if you miss weeks.", cross: false },
            { title: "Can I sit in first?", html: "One live class tells you more than any brochure.", cross: false },
        ],
    },
    p("Learnbay answers all eight on a demo call: 250+ live hours, a named project list, a project mentor, graded RAG work, written career-service rules, GST shown, a 3-year Flexi Pass and a live demo class."),
    p(`Our guide to ${a(B("how-to-choose-the-right-data-science-program-for-your-career-goals"), "choosing a data science program for your goals")} also goes deeper on matching a course to a role.`),
];
const traps = [
    h2(H_TRAPS, "Six traps"),
    quick("Most poor choices start with the signboard, the brand or the fee, and leave the module list for last."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "A GenAI label on a 2021 syllabus.", html: "If RAG and agents are absent from the module list, then the GenAI in the course title is a word, not a skill.", cross: true },
            { title: "A brand standing in for support.", html: "A university or IIT name on the certificate does not bring placements, so check who runs career services.", cross: true },
            { title: "Total hours sold as teaching.", html: "546 or 300+ hours can include self-study. Also, recorded video cannot review your model.", cross: true },
            { title: "A centre that never teaches your batch.", html: "A Delhi address does not always mean a classroom batch for your course. So ask where your sessions will run.", cross: true },
            { title: "“100%” without a definition.", html: "A 100% placement record or job assurance needs a denominator and conditions. Ask for both.", cross: true },
            { title: "A fee without its tax line.", html: "Compare totals with GST, not headline figures.", cross: true },
        ],
    },
];
const prep = [
    h2(H_PREP, "Before day one"),
    quick("Twelve weeks of steady preparation (Python, SQL, statistics and one small project) makes any of these programs easier to follow and leaves more time for the GenAI and deployment modules."),
    {
        type: "ol",
        items: [
            "<strong>Weeks 1 to 3: Python basics.</strong> First variables, loops, functions and lists, then Pandas on one public dataset, for example Delhi air quality readings.",
            "<strong>Weeks 4 to 6: SQL.</strong> Joins, group by and window functions on a sample sales database, until you can answer a business question in one query.",
            "<strong>Weeks 7 to 9: statistics.</strong> Distributions, sampling, confidence intervals and an A/B test, worked in a notebook.",
            "<strong>Weeks 10 to 12: one small project.</strong> Clean a dataset, chart it, fit one regression and then write a one-page summary a manager could read.",
        ],
    },
    p(`Want project ideas at each level? Our ${a(B("data-science-projects"), "data science project ideas")} list datasets and difficulty. Then, for the order to learn skills in, see the ${a(B("data-science-roadmap-beginner-to-specialist"), "data science roadmap")}.`),
];
const verdict = [
    h2(H_VERDICT, "Final verdict"),
    quick(`For most working professionals in Delhi NCR, the best data science course in Delhi is Learnbay's Data Science and GenAI Program. Classroom seekers should look at AnalytixLabs or Uncodemy, and IIT Delhi seekers at the two CEP certificates.`),
    p("NCR learners are really choosing between three kinds of program. First, short classroom courses at modest fees build an analytics base. Second, brand-led certificates put a well-known name on a resume."),
    p("Third, full programs teach the classical core, GenAI and agents with live projects. Interview offers in 2027 mostly come from this third kind, because Gurugram and Noida employers now test RAG, agents and deployment alongside statistics and SQL."),
    p(`So our recommendation for a working professional is the ${a(PROGRAM_PAGE, "Learnbay Data Science and GenAI Program")}: all eight skill areas, 250+ live hours, 8 to 15 projects and 2 to 3 capstones, with course completion and capstone certificates.`),
    p("<strong>Or start from your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Our suggestion", "Why"],
        rows: [
            ["Working professional who wants the full skill set", a(PROGRAM_PAGE, "Learnbay Data Science and GenAI Program"), "All eight skill areas, 250+ live hours, evening or weekend classes, optional Noida labs"],
            ["You want a classroom and a large project list", "AnalytixLabs", "Noida or Gurugram classroom, 41 projects, fees with tax"],
            ["You want deployment and Spark near Connaught Place", "ExcelR", "MLOps and big data modules; fee not published"],
            ["You need the lowest fee and a classroom", "Uncodemy", "₹25,370 total fee; no agents or deployment"],
            ["You want interview numbers in writing", "Imarticus", "Its page states 10 guaranteed interviews, with conditions"],
            ["You want an IIT Delhi certificate", "IIT Delhi CEP certificates", "Online, about 3 live hours a week; limited career support"],
        ],
        highlight: [0],
    },
    p(`Ready to compare the details? Fees, timings and the Noida lab are on the ${a(CITY, "Data Science Course in Delhi NCR")} page.`),
    {
        type: "cityCta",
        title: "Studying from Delhi, Noida or Gurugram?",
        text: "The Delhi NCR page has the fee, EMI options and batch timings for this program, plus how to book a visit to the Noida Sector 3 lab.",
        points: ["Live online, weekday or weekend", "No-cost EMI over 6, 9 or 12 months", "Optional labs at Noida Sector 3"],
        href: CITY,
        cta: "See Delhi NCR fees & demo",
    },
    p("Treat any ranking of the <strong>best data science course in Delhi</strong>, ours included, as a shortlist, not a verdict. Then open each module list, ask the eight questions above, and pick the program that makes you build real work."),
];
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Data science comparisons",
            items: [
                { label: "Data Science Courses in India, Compared", href: B("best-data-science-course-in-india") },
                { label: "Best Data Science Courses in Pune", href: B("best-data-science-course-in-pune") },
                { label: "Best Data Science Courses in Hyderabad", href: B("best-data-science-course-in-hyderabad") },
                { label: "Best Data Science Courses in Chennai", href: B("best-data-science-course-in-chennai") },
                { label: "Best Data Science Courses in Mumbai", href: B("best-data-science-course-in-mumbai") },
            ],
        },
        {
            title: "Data science guides",
            items: [
                { label: "Data Science Course Fees in India", href: B("data-science-course-fees-in-india") },
                { label: "Data Scientist Salary in India", href: B("data-scientist-salary-in-india") },
                { label: "Data Science Projects", href: B("data-science-projects") },
                { label: "Data Science Interview Questions", href: B("data-science-interview-questions") },
                { label: "Data Science vs Data Analytics", href: B("data-science-vs-data-analytics") },
            ],
        },
        {
            title: "More comparisons in Delhi NCR",
            items: [
                { label: "Best AI Courses in Delhi", href: B("best-ai-courses-in-delhi") },
                { label: "Best FDE Courses in Delhi", href: B("best-forward-deployed-engineer-courses-in-delhi") },
            ],
        },
        {
            title: "Courses in Delhi NCR",
            items: [
                { label: "AI Course in Delhi", href: AI_CITY },
                { label: "Machine Learning Course in Delhi NCR", href: ML_CITY },
                { label: "Forward Deployed Engineer Course in Delhi NCR", href: FDE_CITY },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: PROGRAM_PAGE },
                { label: "Data Science & GenAI Master Program", href: "/datascience/data-science-and-ai-master-certification-program" },
                { label: "GenAI and Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
            ],
        },
    ],
};
/* ---------- FAQ: comparison intent (the city page answers the enrolment questions) ---------- */
const FAQ = [
    {
        q: "Which is the best data science course in Delhi in 2027?",
        a: "For most working professionals, Learnbay's Data Science and GenAI Program: 250+ live hours over 9 months, all eight skill areas we checked, 8 to 15 live projects and optional Noida labs, for ₹1,20,000 + GST. For a classroom, AnalytixLabs ranks second.",
    },
    {
        q: "Is the cheapest data science course in Delhi the best value?",
        a: "Not always. Compare the fee per live hour and what those hours teach. Learnbay works out at about ₹566 per live hour (₹1,41,600 over 250+ live hours), with RAG, agents, mentored projects and written career-service terms included.",
    },
    {
        q: "How much do the ranked Delhi NCR data science programs cost?",
        a: "Published fees run from ₹25,370 (Uncodemy, GST not mentioned) to about ₹2.29 lakh (IIT Delhi CEP's Applied programme, as reported). Learnbay is ₹1,41,600 (₹1,20,000 + GST) with no-cost EMI. However, ExcelR, Boston Institute of Analytics and the IIT Delhi CEP and Emeritus certificate publish no fee.",
    },
    {
        q: "Does IIT Delhi offer a data science certificate, and is it worth it?",
        a: "Yes, two through its Continuing Education Programme: a 6-month certificate with Emeritus, and an 8-month Applied Data Science and AI certificate with 75 live hours. Both are online with about 3 live Sunday hours a week and limited career support, so they suit learners who can run their own job search.",
    },
    {
        q: "Which programs have a classroom in Delhi, Noida or Gurugram?",
        a: "ExcelR and Boston Institute of Analytics teach at Connaught Place (BIA also at Janakpuri); Uncodemy at Laxmi Nagar and Noida Sector 1; AnalytixLabs at Noida Sector 2 and Gurugram Sector 44; AccioJob at Noida Sector 2; DataMites in Gurugram Sector 45. Learnbay teaches live online, with an optional lab at Noida Sector 3.",
    },
    {
        q: "Does any of these programs guarantee a job?",
        a: "No program guarantees a job without conditions. Imarticus's page states 10 guaranteed interviews, subject to 40% grades, 80% attendance and passing every mock interview. The others, Learnbay included, offer placement assistance, and DataMites states that its team does not promise a job.",
    },
    {
        q: "What does a data scientist earn in Delhi NCR?",
        a: "AmbitionBox data puts the average at ₹17.6 LPA in Gurugram, ₹16 LPA in New Delhi and ₹15.6 LPA in Noida (December 2026). Jooble's Gurgaon average is about ₹15 LPA. However, those averages blend all experience levels, so first data roles usually start lower.",
    },
    {
        q: "Can I learn data science while working a full-time job in Gurugram or Noida?",
        a: "Yes. Learnbay's batches run Monday to Thursday, 8:00 to 10:30 PM IST, or weekend mornings, 8:00 AM to 12:00 PM IST, with a 3-year Flexi Pass if work gets heavy. The IIT Delhi certificates also meet on Sunday mornings.",
    },
    {
        q: "Do I need a coding background to start?",
        a: "No. Most programs here start Python from the basics, and Learnbay also adds extra coding classes for non-programmers. The IIT Delhi Applied programme, however, prefers computer science, IT, electronics and physics graduates.",
    },
    {
        q: "Is data science still a good career in Delhi NCR with GenAI around?",
        a: "Yes, for people with applied skills. foundit found that 64% of new GCC roles in India in 2026 need AI, data science or automation skills. Indeed also listed about 400 data scientist openings each in Gurugram and Noida on 9 December 2026, and interviews now test RAG and agents too.",
    },
];
/* ---------- the article ---------- */
const body = [
    ...top,
    overview,
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    roi,
    ...glance,
    ...skills,
    ...fees,
    ...where,
    ...reviews(),
    ...placement,
    ...market,
    ...pay,
    ...method,
    ...ratings,
    ...others,
    ...fit,
    ...ask,
    ...traps,
    ...prep,
    ...verdict,
];
const programLinks = JSON.stringify(body).split(`href=\\"${PROGRAM_PAGE}\\"`).length - 1;
export const article = {
    slug: SLUG,
    layout: "v2",
    // 57 characters
    title: `Best Data Science Course in Delhi NCR (2027): ${N} Compared`,
    description: "Best data science course in Delhi NCR for 2027: 10 programs compared on syllabus depth, live hours, fees with tax, classrooms and placement terms.",
    canonical: URL,
    ogImage: COVER,
    keywords: "best data science course in delhi, best data science courses in delhi ncr, top data science courses in delhi, data science course comparison delhi ncr, iit delhi data science certificate",
    h1: `Best Data Science Course in Delhi NCR (2027): ${N} Programs Compared`,
    h1Highlight: `${N} Programs Compared`,
    eyebrow: "Data science careers · Delhi NCR · 2027",
    category: "Data science, Course comparison",
    standfirst: `We read the syllabus, fees and placement terms of ${N} data science programs that teach in Delhi NCR, from Laxmi Nagar to Gurugram. Only one covers all eight skill areas we checked, and none guarantees a job without conditions.`,
    caption: null,
    facts: [
        { value: "~400", label: "data scientist openings listed in Gurugram (Indeed)", href: id(H_MARKET) },
        { value: "64%", label: "of new GCC roles in 2026 need AI or data skills", href: id(H_MARKET) },
        { value: "₹17.6 LPA", label: "average data scientist pay in Gurugram", href: id(H_PAY) },
        { value: `${FULL_SKILLS} of ${N}`, label: "programs teach all 8 skill areas", href: id(H_SKILLS) },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-26T00:00:00+05:30",
    modified: "2026-12-30T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · 250+ live hours + optional Noida labs · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM_PAGE,
    },
    bodyProgramLinks: [{ href: PROGRAM_PAGE, count: programLinks }],
    finalCta: {
        title: "Walk a Learnbay counsellor through your Delhi NCR shortlist",
        text: "Bring the two programs you are torn between and get a 15-minute, module-by-module comparison, fees and tax included.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best Data Science Courses in Delhi",
    disclosure: `Disclosure: Learnbay publishes this guide and runs the program ranked first. All ${N} programs, ours included, were scored from their own published pages on the same criteria.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Top 10", href: id(H_GLANCE) },
        { label: "Skills", href: id(H_SKILLS) },
        { label: "Fees", href: id(H_FEES) },
        { label: "Top pick", href: `#${rid(LEARNBAY)}` },
    ],
    itemList: {
        "@type": "ItemList",
        "@id": `${URL}#ranking`,
        name: `${N} Best Data Science Courses in Delhi NCR (2027)`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: N,
        itemListElement: RANKED.map((pr, i) => ({ "@type": "ListItem", position: i + 1, name: `${pr.provider}: ${pr.program}`, url: `${URL}#${rid(pr)}` })),
    },
    liveLdTypes: [],
    related: ["best-data-science-course-in-india", "best-ai-courses-in-delhi", "best-forward-deployed-engineer-courses-in-delhi"],
    next: null,
    blocks: [...body, panel],
    leads: {
        program: "Data Science and GenAI Program",
        compared: N,
        heroTitle: "Not sure which Delhi NCR data science course fits you?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Data Science Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
            title: "Get your data science salary band & course ROI",
        },
    },
    faq: { heading: "Questions About the Best Data Science Courses in Delhi NCR", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026; updated 10 Dec 2026", toc: "FAQs" },
};
