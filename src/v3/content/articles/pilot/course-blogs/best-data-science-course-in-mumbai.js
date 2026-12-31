import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * /blogs/best-data-science-course-in-mumbai (new, 9 Dec 2026, course-city plan; audit fixes 10 Dec 2026, see
 * seo-plan/build/briefs/AUDIT-FIX-BRIEF.md). A comparison of data science programs you can attend in the Mumbai region
 * (Mumbai, Thane and Navi Mumbai), in the structure of the FDE city blogs (pilot/fde-pune-blog.ts) and the voice of the
 * DS comparisons (compare-ds-pune.ts). All prose is written for this blog.
 *
 * Keyword owner (Blogs sheet, Learnbay-Course-City-Blog-Map-2026-12-09.xlsx): "best data science course in mumbai".
 * The DS Mumbai city page owns "data science course / courses / training / institute / fees in Mumbai" and "data
 * science course in Thane / Navi Mumbai"; no heading here uses those phrases, and the city page is linked once near the
 * top and once in the closing CTA (plus the lead blocks' buttons).
 *
 * Learnbay program: Data Science and GenAI Program (course-ds.ts, /datascience/data-science-and-ai-master-certification-program): 9 months, ₹1,20,000 + GST,
 * no-cost EMI over 6, 9 or 12 months (no monthly figure), IBM course completion + capstone project certificates (client,
 * 10 Dec 2026: data science content names Learnbay "Learnbay + IBM"; the DS and AI Master Program "Learnbay + IBM +
 * Microsoft"; IIT Patna belongs to the AI and data analytics programs only), 8 to 15 live industry projects and 2 to 3
 * capstones, 3-year Flexi Pass, 25 seats per batch, AI Co-Lab (program page FAQ). "250+ hours of live instructor-led
 * classes" is the program page's own overview figure (content/programs/data-science-genai-program.ts, re-checked
 * 10 Dec 2026), so cost per live hour = ₹1,41,600 / 250 = about ₹566 at most. Churchgate centre and timings:
 * locations/course-city/cities/ds-mumbai.ts.
 *
 * Official pages, each read on 9 Dec 2026:
 * - NMIMS NSoMASA M.Sc. (Data Science): mathematics.nmims.edu/academics/programs/msc-data-science (2 years, 30 seats,
 *   industry project, subjects); admission handout batch 2026 (fees p.a. for batch 2025: Rs.2,50,000, "for information
 *   only"; batch 2026 fee at admission; eligibility; 70-mark test + 30-mark PI; starts only with 10 eligible candidates)
 * - Somaiya SSBAS MSc Data Science: ssbas.somaiya.edu/en/programme/msc-data-science/ (Vidyavihar, 2 years, subjects,
 *   tracks, tools, internship, capstone, "placement assistance"; fee not on the page)
 * - Boston Institute of Analytics, Andheri: bostoninstituteofanalytics.org/india/mumbai/andheri/... (blended; 4, 6 or 10
 *   month paths; 200+ hours; GenAI, RAG, agentic AI; Docker, FastAPI, AWS; 15+ case studies; a 100% placement record
 *   header with no supporting text; 350+ corporate partners; fee not published, no-cost EMI)
 * - ExcelR: excelr.com/data-science-course-training-in-mumbai (Andheri East and Thane West addresses; 6 months; IITM
 *   Pravartak certificate with a 60% exam; optional 2-day IITM immersion; MLOps, LangChain basics; fee not stated)
 * - Itvedant: itvedant.com/data-science-and-ai-in-andheri (6 months, 280+ live hours, 20 seats; branches Andheri East,
 *   Borivali West, Dadar East, Thane West, Vashi, Old Panvel, Kalyan, Vasai; NSDC, Skill India, IBM; 30+ case studies;
 *   integrated internship; "A job offer is not automatic"; fee not stated)
 * - Imarticus: imarticus.org/postgraduate-program-in-data-science-analytics-thane and imarticus.org/mumbai (Andheri East
 *   address; Thane centre with phone only; ₹1,98,000 incl. taxes; 10 guaranteed interviews with conditions: 40% grades,
 *   pass mocks and capstone, 80% attendance; durations stated three ways)
 * - DataMites: datamites.com/data-science-course-training-mumbai/ (Andheri East, Crescent Plaza; 7 months; classroom
 *   ₹74,610 against ₹1,10,000 listed; live virtual ₹68,822; blended ₹40,460; IABAC, NASSCOM FutureSkills; "doesn't
 *   guarantee a job")
 * - IMS Proschool: proschoolonline.com/data-science-course/data-science-course-in-mumbai (Andheri, Churchgate, Thane,
 *   Borivali, Navi Mumbai by phone only; 6 months, 150+ hours; NSDC; FAQ fee range "INR 30,00 - INR 50,000", read as
 *   ₹30,000 to ₹50,000; 30+ case studies and projects)
 * Checked 10 Dec 2026, not ranked:
 * - SevenMentor, Dadar East: sevenmentor.com/data-science-courses-in-mumbai (Office No. 101, Civic Centre, MMGS Marg;
 *   classroom, live online, hybrid; 10 to 10.5 months on weekdays vs "3 to 6 months" in an FAQ; ₹60,000 to ₹70,000, GST
 *   not mentioned; GenAI a separate course; placement assistance, "any guarantees cannot be given")
 * - University of Mumbai (udcs.mu.ac.in, M.Sc. Data Science) and St. Xavier's College (xaviers.edu, M.Sc. Big Data
 *   Analytics): official pages would not open on 10 Dec 2026, so they are named, not compared.
 * Not compared: upGrad's Mumbai page shows no Mumbai centre or program, so it sits in the online table with the other
 * national programs (facts from the India DS blog, best-data-science-course-in-india.json).
 */
export const DS_MUMBAI_BLOG_SLUG = "best-data-science-course-in-mumbai";
const URL = `https://www.learnbay.co/blogs/${DS_MUMBAI_BLOG_SLUG}`;
const DATE = "9 December 2026";
const CHECKED = "10 December 2026";
const CITY = "/datascience/mumbai/data-science-course-training-in-mumbai";
const AI_CITY = "/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai";
const ML_CITY = "/datascience/mumbai/machine-learning-course-training-in-mumbai";
const PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
const DS_MASTER = "/datascience/data-science-and-ai-master-certification-program";
const GENAI_MASTER = "/genai-and-agentic-ai-master-program";
const ML_PROGRAM = "/datascience/artificial-intelligence-certification-course";
const BFSI = "/ai-course-for-bfsi-professionals";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const INDIA_BLOG = "/blogs/best-data-science-course-in-india";
const AI_BLOG = "/blogs/best-ai-courses-in-mumbai";
const COVER = `${ASSET}/images/blog/best-data-science-course-in-mumbai-cover-1200.webp`;
// Sources, each read on 9 Dec 2026
// Indeed: "400 Data Scientist Job Vacancies in Mumbai, Maharashtra"; page one: Tata Capital (Lower Parel), Mondelēz
// International, Crimson AI, Trium Info, Viridien (Airoli, Navi Mumbai), PCPL (Kandivali East), PCDS Infotech
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Savills Office Market Watch Mumbai H1 2026: ~6.0 mn sq ft Grade A; BFSI 26%, tech 13%; Central + Eastern + Western Suburbs 55%
const SAVILLS = "https://www.savills.co.uk/research_articles/256536/238390-1";
// Cushman & Wakefield Mumbai MarketBeat: 3.9 MSF in Q3 2026, record 14.6 MSF in 9M 2026; Thane-Belapur Road,
// Andheri-Kurla Road and Thane top Grade A submarkets; professional services and BFSI led
const CW = "https://www.cushmanwakefield.com/en/india/insights/marketbeat-india/mumbai-marketbeat";
// Colliers India via NBM&CW, 24 Jul 2026: Navi Mumbai an emerging GCC market; BFSI 22% of GCC demand since 2021; BFSI
// GCC leasing nearly threefold 2021-2025
const COLLIERS = "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html";
// Elets eGov, Oct 2025: Maharashtra GCC Policy 2025, ~400 new GCCs, Rs 50,600 crore, four lakh highly skilled jobs
const ELETS = "https://egov.eletsonline.com/2025/10/maharashtra-unveils-gcc-policy-2025-to-attract-50600-cr-investments-and-4-lakh-jobs/";
// Taggd, Jobs in Mumbai (1 Jan 2026): analyst freshers ₹4-7 LPA; data analysts and MIS 3-7 yrs ₹6-12 LPA; senior data
// scientists and analytics managers 8+ yrs ₹15-35 LPA; industries; JNPA SEZ warehouse, Navi Mumbai airport
const TAGGD_MUM = "https://taggd.in/blogs/jobs-in-mumbai/";
// Taggd, Data Science Jobs (Nov 2025): data scientist ₹4-28.9 lakhs, average ₹10-15 LPA; experienced ₹30+ LPA;
// data engineer ₹4-22.5 lakhs; ML engineer ~₹10 lakhs base + ~₹2 lakhs bonus; data analyst ₹2-14 lakhs
const TAGGD_DS = "https://taggd.in/blogs/data-science-jobs/";
// Official program pages (read 9 Dec 2026; SevenMentor read 10 Dec 2026)
const NMIMS = "https://mathematics.nmims.edu/academics/programs/msc-data-science";
const NMIMS_HANDOUT = "https://mscmaths.nmims.edu/docs/Admission-Handout-M.Sc-ASA&M.Sc-SDS-&M.Sc-DS-2026.pdf";
const SOMAIYA = "https://ssbas.somaiya.edu/en/programme/msc-data-science/";
const BIA = "https://bostoninstituteofanalytics.org/india/mumbai/andheri/school-of-technology-ai/data-science-and-artificial-intelligence/";
const EXCELR = "https://excelr.com/data-science-course-training-in-mumbai";
const ITVEDANT = "https://itvedant.com/data-science-and-ai-in-andheri";
const IMARTICUS = "https://imarticus.org/postgraduate-program-in-data-science-analytics-thane";
const IMARTICUS_MUM = "https://imarticus.org/mumbai";
const DATAMITES = "https://datamites.com/data-science-course-training-mumbai/";
const PROSCHOOL = "https://proschoolonline.com/data-science-course/data-science-course-in-mumbai";
const SEVENMENTOR = "https://www.sevenmentor.com/data-science-courses-in-mumbai";
const PROGRAMS = [
    {
        title: "1. Learnbay: Data Science and GenAI Program",
        short: "Learnbay",
        provider: "Learnbay",
        program: "Data Science and GenAI Program",
        where: "Live online across the region; optional project lab at Churchgate",
        length: "9 months, 250+ live hours, weekday or weekend batches",
        fee: "₹1,20,000 + 18% GST",
        cert: "Course completion and capstone project certificates",
        career: "Dedicated placement cell; job assistance for a year after the course",
    },
    {
        title: "2. NMIMS (Nilkamal School of Mathematics, Applied Statistics and Analytics): M.Sc. (Data Science)",
        short: "NMIMS",
        provider: "NMIMS, Mumbai campus",
        program: "M.Sc. (Data Science)",
        where: "NMIMS Mumbai campus, full-time",
        length: "2 years, 4 semesters",
        fee: "₹2,50,000 a year (batch 2025 rate)",
        cert: "M.Sc. degree from NMIMS (Deemed University)",
        career: "Industry project or internship; placement reports linked, no terms stated",
    },
    {
        title: "3. Boston Institute of Analytics: Data Science and AI (GenAI and Agentic AI Integrated)",
        short: "Boston Institute of Analytics",
        provider: "Boston Institute of Analytics",
        program: "Data Science and Artificial Intelligence (Generative AI and Agentic AI Integrated)",
        where: "Andheri centre; classroom, live online and e-learning",
        length: "4, 6 or 10 months by path; 200+ hours",
        fee: "Not published (no-cost EMI mentioned)",
        cert: "BIA dual certificate",
        career: "Career support; 350+ corporate partners stated",
    },
    {
        title: "4. ExcelR + IITM Pravartak: Data Science Course, Andheri East and Thane West",
        short: "ExcelR",
        provider: "ExcelR + IITM Pravartak",
        program: "Data Science Course",
        where: "Andheri East and Thane West centres; classroom, live online, recorded",
        length: "6 months",
        fee: "Not published",
        cert: "IITM Pravartak (60% online exam) plus an ExcelR certificate",
        career: "Placement support; 400+ placed and 150+ corporates stated",
    },
    {
        title: "5. Somaiya School of Basic and Applied Sciences: MSc Data Science, Vidyavihar",
        short: "Somaiya",
        provider: "Somaiya School of Basic and Applied Sciences",
        program: "MSc Data Science",
        where: "Vidyavihar campus, full-time",
        length: "2 years",
        fee: "Not on the program page",
        cert: "MSc degree",
        career: "Mandatory internship; resume help, mentoring, placement assistance",
    },
    {
        title: "6. Itvedant: Data Science and Analytics with AI, Six Branches Across the Region",
        short: "Itvedant",
        provider: "Itvedant",
        program: "Data Science and Analytics with AI",
        where: "Andheri East, Borivali West, Dadar East, Thane West, Vashi, Old Panvel",
        length: "6 months, 280+ live hours",
        fee: "Not published",
        cert: "Itvedant certificate, with NSDC, Skill India and IBM named",
        career: "Placement team and integrated internship; offer \"not automatic\"",
    },
    {
        title: "7. Imarticus Learning: Postgraduate Program in Data Science and Analytics",
        short: "Imarticus",
        provider: "Imarticus Learning",
        program: "Postgraduate Program in Data Science and Analytics",
        where: "Andheri East centre (Sahar Road); a Thane centre listed by phone",
        length: "5 months weekday or 10 months weekend (page varies)",
        fee: "₹1,98,000 including taxes",
        cert: "Imarticus Learning certificate",
        career: "10 interviews stated as guaranteed, with conditions",
    },
    {
        title: "8. DataMites: Certified Data Scientist, Andheri East",
        short: "DataMites",
        provider: "DataMites",
        program: "Certified Data Scientist",
        where: "Andheri East (Crescent Plaza); classroom, live virtual or blended",
        length: "7 months",
        fee: "₹74,610 classroom (₹1,10,000 listed); ₹40,460 to ₹68,822 online",
        cert: "IABAC and NASSCOM FutureSkills",
        career: "Placement support and internship; \"doesn't guarantee a job\"",
    },
    {
        title: "9. IMS Proschool: Certificate in Data Science",
        short: "IMS Proschool",
        provider: "IMS Proschool",
        program: "Certificate in Data Science",
        where: "Andheri, Churchgate, Borivali, Thane and Navi Mumbai (by phone)",
        length: "6 months, 150+ live faculty-led hours",
        fee: "About ₹30,000 to ₹50,000 (FAQ range; no exact fee)",
        cert: "NSDC and IMS Proschool",
        career: "Job portal and placement team; no guarantee stated",
    },
];
const N = PROGRAMS.length;
const rid = (i) => `#${slug(PROGRAMS[i].title)}`;
/* ---------- syllabus grid and depth (one source for both tables) ---------- */
const GRID_HEAD = ["Program", "Python + SQL", "Statistics + ML", "Deep learning + NLP", "GenAI + RAG", "AI agents", "Deployment", "BI dashboards", "Big data"];
/** every cell starts with Yes (taught as a named topic), Partly (touched on or named as a tool) or No (not named) */
const GRID = [
    ["Learnbay", "Yes", "Yes", "Yes, up to BERT and transformers", "Yes, RAG, LangChain, fine-tuning", "Yes, AutoGen, CrewAI, LangGraph, MCP", "Yes, LLMOps, Azure OpenAI, AWS Bedrock", "Yes, Power BI and Tableau", "Yes, Hadoop and Spark"],
    ["NMIMS", "Partly, databases and warehousing named", "Yes", "Yes, two deep learning courses", "No, not named", "No, not named", "Partly, cloud computing named", "No, not named", "Partly, data warehousing"],
    ["Boston Institute of Analytics", "Yes", "Yes", "Yes, transformers and Hugging Face", "Yes, embeddings, vector databases, RAG", "Yes, agentic workflows (MCP not named)", "Partly, Docker, FastAPI, AWS", "Yes, Tableau and Power BI", "Partly, BigQuery"],
    ["ExcelR", "Yes", "Yes", "Yes, ANN, RNN, CNN, NLP", "Partly, LLMs and LangChain basics", "No, not named", "Yes, MLOps, AWS, Azure", "Partly, Tableau", "Yes, Spark, Hadoop, Databricks"],
    ["Somaiya", "Yes, Python and R", "Yes", "Partly, NLP yes; deep learning not named", "No, not named", "No, not named", "Partly, data engineering and governance", "Yes, Power BI, Tableau, BI track", "Yes, Hadoop, Spark, big data track"],
    ["Itvedant", "Yes, plus Excel", "Yes", "Partly, Keras, TensorFlow, OpenCV", "No, AI tools used, not taught as a module", "No, not named", "No, not named", "Yes, Power BI and Tableau", "No, not named"],
    ["Imarticus", "Yes, plus Excel", "Yes", "Yes, CNN, RNN, NLP", "No, not on this program page", "No, not named", "Partly, AWS, SageMaker, Flask", "Yes, Tableau and Power BI", "Partly, Spark listed"],
    ["DataMites", "Yes, plus MongoDB", "Yes", "Partly, an introduction", "No, not a module", "No, not a module", "Partly, Flask, AWS or Azure", "Yes, Tableau and Power BI", "Yes, Hadoop, PySpark"],
    ["IMS Proschool", "Partly, Python, R and SAS", "Partly, 50 hours of AI and ML", "Partly, TensorFlow named", "No, not named", "No, not named", "No, not named", "Partly, Tableau", "No, not named"],
];
const full = (r) => r.slice(1).filter((c) => c.startsWith("Yes")).length;
const partly = (r) => r.slice(1).filter((c) => c.startsWith("Partly")).length;
if (GRID.filter((r) => full(r) === GRID_HEAD.length - 1).length !== 1 || full(GRID[0]) !== GRID_HEAD.length - 1)
    throw new Error("ds-mumbai blog: syllabus grid no longer matches the ranking");
/** live hours and project load as each page states them, in PROGRAMS order */
const DEPTH = [
    ["250+ live, instructor-led (program page)", "8 to 15 live industry projects, 2 to 3 capstones, a dedicated project mentor"],
    ["Full-time degree; hours not stated", "Final-semester industry project and an internship"],
    ["200+ hours of learning; live share not stated", "15+ case studies and capstone projects (count not given)"],
    ["Not stated", "Named projects, ending in a deployment project"],
    ["Full-time degree; hours not stated", "Mandatory internship, plus a capstone or dissertation"],
    ["280+ live session hours", "30+ case studies and projects, integrated internship"],
    ["Not stated", "25+ projects and case studies, plus a capstone"],
    ["About 260 (13 live weeks at about 20 hours)", "10+ or 20+ projects (the page varies), plus an internship"],
    ["150+ live faculty-led hours", "30+ case studies and projects"],
];
/* ---------- headings (ids built from these so jump links can't drift) ---------- */
const H_GLANCE = `Best Data Science Course in Mumbai: All ${N} Programs at a Glance`;
const H_SYLLABUS = "GenAI, Agents and Deployment: Which Syllabi Go Past the Basics";
const H_FEES = "What Each Program Costs, From Lowest to Highest";
const H_REVIEWS = `The ${N} Programs Reviewed One by One`;
const H_MARKET = "Mumbai's Data Hiring in 2027: Finance Leads, Others Follow";
const H_PAY = "Data Scientist Pay in Mumbai, Read by Experience Level";
const H_FORMAT = "Degree, Classroom or Live Online: Planning Around the Commute";
const H_EAST = "Living in Thane or Navi Mumbai? Programs Within Reach";
const H_CAREER = "Career Support: What Each Provider Commits to in Writing";
const H_METHOD = `How We Ranked These ${N} Programs`;
const H_RATINGS = "Learner Ratings, and Why Most Cannot Be Compared";
const H_CHECKED = "Also Checked in Mumbai but Not Ranked";
const id = (h) => `#${slug(h)}`;
/* ---------- top of the article ---------- */
const answer = quick(`For most working professionals, the best data science course in Mumbai is the Learnbay Data Science and GenAI Program: 250+ live hours over 9 months, GenAI and agent modules, and an optional Churchgate lab. For a full-time degree, see NMIMS or Somaiya instead.`);
const intro = [
    p(`Mumbai's data work sits inside banks, insurers, consumer brands and media houses more than tech parks. For example, on ${DATE} ${ext(INDEED, "Indeed")} listed 400 data scientist vacancies, from Tata Capital in Lower Parel to Viridien in Airoli.`),
    p("The course market is just as spread out. Two universities run full-time M.Sc. degrees, and several institutes teach in Andheri, Dadar, Thane or Vashi."),
    p("Meanwhile, a few national brands publish Mumbai pages with no Mumbai classroom behind them."),
    p("So this comparison covers only programs you can attend in the Mumbai region, Thane and Navi Mumbai included."),
    p(`First, we read all ${N} official program pages on ${DATE}. Then we judged syllabus depth, live hours, projects, fees, format and written career support.`),
    p(`Want Learnbay's own fees, batch timings and the Churchgate lab address first? They sit on the ${a(CITY, "Data Science Course in Mumbai")} page. Otherwise, read on for the side-by-side view.`),
    {
        type: "table",
        head: ["Quick facts", "What we found"],
        rows: [
            ["Programs compared", `${N}, each with a centre or campus in Mumbai, Thane or Navi Mumbai`],
            ["Published fees", "From about ₹30,000 (IMS Proschool's FAQ range) to ₹2,50,000 a year (NMIMS, 2025 batch rate)"],
            ["Full GenAI and agent modules", "2 of 9: Learnbay and Boston Institute of Analytics"],
            ["Job guarantees published", "None. Imarticus states 10 guaranteed interviews, with conditions"],
            ["Learnbay's live teaching", "250+ live hours, 25 seats per batch, about ₹566 per live hour with GST"],
            ["Data scientist vacancies on Indeed", `400 in Mumbai on ${DATE}`],
            ["BFSI share of Grade A office absorption", "26% in H1 2026, the largest occupier group (Savills)"],
        ],
        caption: `Program facts from each official page, market figures from Indeed and Savills, all read on ${DATE}. Learnbay's live hours are from its program page.`,
    },
];
const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `What ${N} Mumbai-region syllabi told us, before the detail.`,
    featured: {
        need: "Our pick for Mumbai's working professionals",
        name: "Learnbay Data Science and GenAI Program",
        why: "The only program here that teaches all eight skill areas we checked, GenAI and agents included, in live evening or weekend classes. It also publishes its fee and placement terms, and needs no weekday train.",
        href: rid(0),
        facts: ["250+ live hours over 9 months", "Optional project lab at Churchgate", "₹1,20,000 + GST, no-cost EMI"],
        logos: [],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "If you can study full-time for two years", name: "NMIMS M.Sc. (Data Science)", why: "A 30-seat degree on the Mumbai campus with deep learning, NLP, cloud and an industry project. However, entry needs a computing or maths degree and an entrance test.", href: rid(1) },
        { need: "If you want GenAI taught in a classroom", name: "Boston Institute of Analytics", why: "Blended classes at its Andheri centre, with RAG and agentic AI on the syllabus. The fee, though, is not published.", href: rid(2) },
    ],
    found: [
        "Only two of nine syllabi teach retrieval and AI agents as full topics, though Mumbai job posts now ask for both.",
        "Four of nine publish no fee at all, so the only way to compare them is a phone call.",
        "Not one program publishes a job guarantee; one states guaranteed interviews, but only if you meet attendance and grade rules.",
    ],
    foot: "Fees, timings and the Churchgate address for the #1 pick are in its review below.",
};
/* ---------- the comparison ---------- */
const glance = [
    h2(H_GLANCE, `Top ${N} compared`),
    quick("Learnbay ranks first on breadth: statistics, machine learning, GenAI and agents in one live program that fits a working week. NMIMS and Somaiya lead for full-time degrees, Boston Institute of Analytics for GenAI in a classroom, and Itvedant for branch coverage."),
    {
        type: "table",
        head: ["#", "Program", "Provider", "Where in the region", "Length", "Listed fee", "Certificate", "Career support"],
        rows: PROGRAMS.map((x, i) => [String(i + 1), x.program, x.provider, x.where, x.length, x.fee, x.cert, x.career]),
        highlight: [0],
        caption: `As published on each official program page, read on ${DATE}. "Not published" means the page gives no figure.`,
    },
    note("How we ranked", `seven criteria, from GenAI depth to Mumbai access and fee transparency, applied to every program the same way. <a href="${id(H_METHOD)}">See the method and scorecard</a>.`),
    p("Reading the table from left to right tells you most of what matters. The two degrees ask for two years of your daytime, while the classroom institutes ask for weekly travel."),
    p("Learnbay, by contrast, asks for evenings or weekends, from wherever you are. So the first filter is your week, not the brand."),
    {
        type: "topPick",
        badge: "#1 Pick 2027 · 4.7 Learner Rating",
        title: "Learnbay Data Science and GenAI Program",
        html: "For <strong>Mumbai professionals and career switchers</strong> who want data science and GenAI skills without giving up their job or their evenings to a commute, with project work they can show in BFSI, media or retail interviews.",
        points: ["Statistics, ML, GenAI and agents in one track", "250+ live hours, 25 seats per batch", "Live weekday-evening or weekend classes", "8 to 15 live industry projects, 2 to 3 capstones", "Optional project lab at Churchgate", "Course completion and capstone certificates"],
        primary: "Book Live Demo Session",
        secondary: { label: "Mumbai Fees & Churchgate Lab", href: CITY },
        rating: "4.7 on Google · 2,604 reviews",
        download: "Download syllabus",
    },
];
const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick("Every program here teaches Python, statistics and core machine learning. After that the field splits: only Learnbay and Boston Institute of Analytics teach RAG and AI agents as full topics, and only Learnbay names MCP-based agents and LLMOps."),
    p("Five years ago a Mumbai data science syllabus could stop at regression, a dashboard and a churn model. Job posts, however, have moved on."),
    p("For instance, the Mondelēz opening on Indeed asks for an agentic engineer, and PCDS Infotech wants a GenAI engineer."),
    p("So we read each module list for eight skill areas. We marked what is taught as a named topic, what is only touched on, and what is missing."),
    {
        type: "table",
        head: GRID_HEAD,
        rows: GRID,
        highlight: [0],
        caption: `Graded from each published module or subject list, read on ${DATE}. "No, not named" means the page does not list it, so ask the provider before assuming it is absent.`,
    },
    p("Three things stand out once the grid is filled in."),
    p("<strong>The core is common ground.</strong> All nine teach Python and classical machine learning. So if a counsellor pitches regression and classification as a selling point, it is not one."),
    p("<strong>GenAI is where the list splits.</strong> Learnbay and Boston Institute of Analytics teach retrieval over documents and multi-step agents. ExcelR, by contrast, stops at LLM basics with LangChain."),
    p("Imarticus also advertises a separate GenAI variant elsewhere on its site. Still, the other five do not name generative AI in their module lists at all."),
    p("<strong>The degrees trade GenAI for depth elsewhere.</strong> For example, NMIMS gives deep learning two full courses and adds cloud computing, and Somaiya offers tracks in big data, BI and health analytics."),
    p("Neither degree, though, names generative AI on its program page."),
    h3("Depth, Not Topic Lists: Live Hours, Projects and Interview Readiness"),
    p("A topic list shows what a course mentions. Depth is different: it is how many skill areas are taught in full, how many hours are live, and how much graded project work exercises them."),
    {
        type: "table",
        head: ["Program", "Skill areas taught in full (of 8)", "Live hours stated", "Projects and capstones"],
        rows: PROGRAMS.map((x, i) => [x.short, `${full(GRID[i])} full, ${partly(GRID[i])} partly`, DEPTH[i][0], DEPTH[i][1]]),
        highlight: [0],
        caption: `Skill counts come from the syllabus grid above; hours and projects as each official page states them, read on ${DATE}. Learnbay's live hours are from its program page.`,
    },
    p("<strong>Why depth decides interviews.</strong> Data science interviews tend to test four layers: a SQL and statistics screen, a modelling case, a project deep-dive and, more and more often, a GenAI or retrieval question."),
    p("A course that only names a topic prepares you to define it. In contrast, a module with a graded project prepares you to defend your choices when the interviewer pushes back."),
    p("For example, a Mumbai bank may ask why your credit-risk model favours recall, or why your RAG answers degraded after you changed the chunk size. Only hands-on work in that layer prepares you for the follow-up."),
    p("That is why we count full modules, live hours and mentored projects together. In short, Learnbay is the only program here that covers all eight layers with 250+ live hours and mentor-reviewed projects."),
    note("Quick tip", "Ask every provider for the module list of the batch you will join, not the brochure. Then ask which module teaches retrieval-augmented generation, and what you build in it."),
    {
        type: "report",
        kind: "PDF",
        title: "Get the Data Science and GenAI Program syllabus",
        text: "Every module of Learnbay's 9-month program in one PDF, from Python and statistics to GenAI, agents, Power BI, SQL and Spark, with the domain electives.",
        cta: "Download syllabus",
    },
];
const fees = [
    h2(H_FEES, "Fees compared"),
    quick("Published fees run from about ₹30,000 at IMS Proschool to ₹2,50,000 a year at NMIMS (its 2025 rate). Learnbay is ₹1,20,000 + 18% GST, about ₹1,41,600 in all, on no-cost EMI. Four providers publish no fee."),
    {
        type: "table",
        head: ["Program", "Listed fee", "With taxes", "Length"],
        rows: [
            ["IMS Proschool: Certificate in Data Science", "About ₹30,000 to ₹50,000 (an average range in its FAQ)", "Taxes not stated", "6 months"],
            ["DataMites: Certified Data Scientist", "₹74,610 classroom (₹1,10,000 listed); ₹68,822 live virtual; ₹40,460 blended", "Taxes not stated", "7 months"],
            ["Learnbay: Data Science and GenAI Program", "₹1,20,000 + 18% GST", "₹1,41,600", "9 months"],
            ["Imarticus: PG Program in Data Science and Analytics", "₹1,98,000", "Including taxes", "5 to 10 months by batch"],
            ["NMIMS: M.Sc. (Data Science)", "₹2,50,000 a year (batch 2025, for information)", "Batch 2026 fee set at admission", "2 years"],
            ["Boston Institute of Analytics", "Not published; no-cost EMI mentioned", "Not published", "4, 6 or 10 months"],
            ["ExcelR + IITM Pravartak", "Not published", "Not published", "6 months"],
            ["Itvedant", "Not published; confirmed by admissions", "Not published", "6 months"],
            ["Somaiya: MSc Data Science", "Not on the program page", "Not published", "2 years"],
        ],
        highlight: [2],
        caption: `Lowest published figure first, then programs with no fee on their page. Read from each official page on ${DATE}. DataMites shows several conflicting fee ranges on the same page; the figures here are its course price cards.`,
    },
    h3("Why the Lowest Fee Can Cost More"),
    p("The sticker fee tells you what you pay, not what you get. So divide the fee by the live hours first, and then check what those hours actually cover."),
    {
        type: "table",
        head: ["Program", "Fee", "Live hours stated", "Fee per live hour", "RAG and agents in those hours"],
        rows: [
            ["Learnbay", "₹1,41,600 with GST", "250+", "About ₹566 or less", "Yes, both are modules"],
            ["DataMites (classroom)", "₹74,610, taxes not stated", "About 260", "About ₹287", "No, GenAI is a separate course"],
            ["IMS Proschool", "About ₹30,000 to ₹50,000", "150+", "About ₹200 to ₹333", "No, not named"],
            ["Itvedant", "Not published", "280+", "Cannot be worked out", "No, AI tools used only"],
        ],
        highlight: [0],
        caption: `Only programs whose pages state live hours are listed. Fees and hours read on ${DATE}; Learnbay's hours from its program page. Per-hour figures are our arithmetic.`,
    },
    p("Per hour, two analytics-first programs cost less than Learnbay. However, none of their published hours goes to RAG or AI agents, so a learner who needs those skills may end up paying for a second course."),
    p("In practice, a low fee often leaves out the parts that turn study into interview offers:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Recorded-only teaching.", html: "A video cannot tell you why your model overfits; a live mentor can.", cross: true },
            { title: "No named projects or mentor.", html: "A project count with no titles and no reviewer is hard to defend in an interview.", cross: true },
            { title: "No written placement terms.", html: "Support that is not described in writing cannot be checked later.", cross: true },
            { title: "Short access.", html: "Six to twelve months of access leaves no room for a heavy quarter at work.", cross: true },
            { title: "GenAI as an add-on.", html: "Retrieval and agents sold as a separate course mean a second fee.", cross: true },
        ],
    },
    h3("What ₹1,41,600 Buys at Learnbay"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "250+ live hours.", html: "Instructor-led classes, per the program page, at about ₹566 an hour or less.", cross: false },
            { title: "25 seats per batch.", html: "Small enough that you can ask questions in every class.", cross: false },
            { title: "A dedicated project mentor.", html: "8 to 15 live industry projects and 2 to 3 capstones, reviewed as you build them.", cross: false },
            { title: "Domain electives and AI Co-Lab.", html: "BFSI, healthcare, retail and more, plus AI Co-Lab work on real startup problems.", cross: false },
            { title: "Completion and capstone certificates.", html: "A course completion certificate and a capstone project certificate.", cross: false },
            { title: "3-year Flexi Pass.", html: "Rejoin later live batches for up to three years if work gets heavy.", cross: false },
            { title: "Placement support in writing.", html: "Mock interviews, resume review, referrals across 350+ hiring partners and a year of job assistance.", cross: false },
            { title: "No-cost EMI.", html: "Spread the fee over 6, 9 or 12 months.", cross: false },
        ],
    },
    p("Behind that list sit 35,000+ learners trained since 2015 and a 4.7 Google rating from 2,604 reviews."),
    p(`For the wider picture across India, see our ${a("/blogs/data-science-course-fees-in-india", "guide to data science course fees in India")}.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee what decides your shortlist?",
        text: "Learnbay's Data Science and GenAI Program is ₹1,20,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. A counsellor can take you through the exact plan and any scholarship you qualify for.",
        points: ["No-cost EMI over 6, 9 or 12 months", "Total with GST, line by line", "Scholarship check"],
        cta: "Get My EMI Plan",
    },
];
/* ---------- the reviews ---------- */
const official = (href, label, internal = false) => p(`<span class="arc-official">${internal ? "Program page" : "Official page"}: ${internal ? a(href, label) : ext(href, label)}</span>`);
const spec = (best, length, fee, access, career) => ({
    type: "spec",
    items: [
        { k: "Best for", v: best },
        { k: "Length", v: length },
        { k: "Fee", v: fee },
        { k: "Where", v: access },
        { k: "Career support", v: career },
    ],
});
const L = { syl: "<strong>Inside the syllabus.</strong>", edge: "<strong>Its edge.</strong>", check: "<strong>Worth checking first.</strong>" };
const reviews = [
    h2(H_REVIEWS, `All ${N} reviews`),
    quick("Each review covers what the syllabus teaches, where the program pulls ahead, and what to confirm before you pay. Facts come from the official pages as they read on 9 December 2026."),
    { type: "chips", label: "Go to a review", items: PROGRAMS.map((x, i) => ({ label: `${i + 1}. ${x.short}`, href: rid(i) })) },
    // 1. Learnbay
    h3(PROGRAMS[0].title),
    official(PROGRAM, "learnbay.co", true),
    {
        type: "takeaways",
        title: "Why Learnbay Is Our #1 Pick in Mumbai",
        items: [
            "One live program from Python and statistics through machine learning, NLP, GenAI and AI agents.",
            "250+ hours of live, instructor-led classes, with at most 25 learners in a batch.",
            "8 to 15 live industry projects and 2 to 3 capstones, chosen around a domain elective such as BFSI.",
            "Evening or weekend batches, so the Western or Central line never decides whether you attend.",
            "An optional project lab at Churchgate for capstone days, mock interviews or a counselling visit.",
            "Course completion and capstone certificates, a dedicated placement cell and a 3-year Flexi Pass.",
        ],
    },
    p(`${L.syl} Nine months, built in terms. It opens with Python for data work, then the foundations of machine learning, deep learning and NLP up to BERT.`),
    p("Generative AI follows: prompting, LLMs on Hugging Face, RAG with LangChain, fine-tuning, image models, LLMOps and Azure OpenAI. Next, the agent term covers AutoGen, CrewAI, LangGraph and MCP, with deployment on AWS Bedrock."),
    p("The second half then returns to statistics and machine learning in depth. After that come advanced NLP, Power BI and Tableau, SQL and MongoDB, and big data on Hadoop and Spark."),
    p("The program page puts live, instructor-led teaching at 250+ hours. Batches meet Monday to Thursday from 8:00 to 10:30 PM IST, or on Saturday and Sunday from 8:00 AM to 12:00 PM IST."),
    p("Each batch also has at most 25 learners, so questions get answered in class."),
    p(`${L.edge} Project work is shaped around the industry you want to join. Learners pick 8 to 15 live industry projects and finish 2 to 3 capstones under a dedicated project mentor.`),
    p("Domain electives cover BFSI, healthcare, supply chain and retail, manufacturing, HR and project management. As a result, the capstone can match the employer you are aiming at."),
    p("For Mumbai, the BFSI elective matters most. Banks and insurers are the city's largest office occupiers, so a credit-risk or fraud capstone gives you something specific to discuss with them."),
    p(`Bank staff can also look at Learnbay's ${a(BFSI, "data science program for BFSI professionals")}.`),
    p("Classes stay online, so a learner in Borivali, Ghatkopar or Kharghar studies from home. Project days, capstone reviews and mock interviews can still move to the Churchgate lab by appointment."),
    p("The lab is on the 2nd floor of Apeejay House, beside K.C. College."),
    p(`${L.check} This is a 9-month commitment of 8 to 10 hours a week, and recorded videos alone will not carry you through it. Also, job assistance needs 70% or more in course assessments.`),
    p(`The lab is optional, and visits need a booked slot. Learners wanting a longer track can look at the ${a(DS_MASTER, "Data Science and AI Master Program")} (Learnbay + Microsoft) instead.`),
    note("Who should not pick Learnbay", "anyone who wants a two-year degree with campus life, needs a weekly classroom, or cannot give 8 to 10 hours a week for 9 months. Then a degree or a nearby institute here fits better."),
    spec("Working professionals and career switchers, tech or non-tech, who want data science plus GenAI alongside a job", "9 months, 250+ live hours, weekday evenings or weekend mornings", "₹1,20,000 + 18% GST; no-cost EMI over 6, 9 or 12 months; scholarship of up to 25% on profile review", "Live online; optional project lab at Churchgate (Apeejay House, Dinshaw Vacha Road)", "Dedicated placement cell, 1:1 mock interviews, resume and portfolio review, referrals across 350+ hiring partners, job assistance for a year after the course"),
    {
        type: "cityCta",
        title: "Studying from Mumbai, Thane or Navi Mumbai?",
        text: "Learnbay's Mumbai page lists this program's fee, EMI options and batch timings, plus directions to the Churchgate lab if you want to meet a counsellor first.",
        points: ["Live online, weekday or weekend", "No-cost EMI over 6, 9 or 12 months", "Optional project lab at Churchgate"],
        href: CITY,
        cta: "See Mumbai fees & Churchgate lab",
    },
    // 2. NMIMS
    h3(PROGRAMS[1].title),
    official(NMIMS, "mathematics.nmims.edu"),
    p(`${L.syl} Two full-time years over four semesters at the NMIMS Mumbai campus. Named subjects include database concepts, data warehousing, cloud computing, machine learning, and two deep learning courses: neural networks and NLP.`),
    p(`${L.edge} It is a university degree with a small class: the program page lists 30 seats. The final semester also carries an industry project.`),
    p(`In addition, the ${ext(NMIMS_HANDOUT, "batch 2026 admission handout")} describes the two years as including an industry internship.`),
    p("Admission is selective. First, candidates sit a 70-mark entrance test (aptitude plus maths, statistics and core Python); then a 30-mark personal interview in Mumbai follows."),
    p("The merit list combines both scores."),
    p(`${L.check} Eligibility is narrow: a bachelor's in maths, computer science, IT, data science or AI, a BCA, or a matching BE or B.Tech, each with 50%.`),
    p("The handout lists ₹2,50,000 a year as the 2025 fee \"for information only\", and the 2026 fee is announced at admission."),
    p("The program also runs only if at least 10 eligible candidates are selected. GenAI is not named on the program page, and since classes are full-time, it does not suit anyone who must keep a job."),
    spec("Maths, computing and engineering graduates who can study full-time for two years", "2 years, 4 semesters, full-time", "₹2,50,000 a year at the 2025 rate; 2026 fee at admission", "NMIMS Mumbai campus", "Industry project and internship; placement documents linked, no terms on the page"),
    // 3. BIA
    h3(PROGRAMS[2].title),
    official(BIA, "bostoninstituteofanalytics.org"),
    p(`${L.syl} Python, SQL, statistics and machine learning come first, then deep learning, NLP, transformers and Hugging Face.`),
    p("The GenAI block then covers LLM APIs, prompt engineering, embeddings, vector databases, RAG and agentic AI workflows. Tableau and Power BI cover reporting."),
    p(`${L.edge} It is one of two programs here, and the only classroom one, that teaches retrieval and agents. Deployment tools also appear: Docker, FastAPI, Streamlit and AWS.`),
    p("GitHub and BigQuery round out the tool list, and the page names 15+ industry case studies alongside practical capstone projects."),
    p("Three paths share the syllabus: a 4-month certification, a 6-month diploma and a 10-month master diploma, with 200+ hours of learning. Classes blend sessions at the Andheri centre with live online classes and e-learning."),
    p(`${L.check} No fee is published, only a mention of no-cost EMI. Its page header also states a 100% placement record, but no figures or terms on the page support it.`),
    p("Its 4.9 rating names no source. Also, MCP is not named, and the number of capstones is not given."),
    p("Ask which of the three paths your batch follows, because the 4-month certification and the 10-month master diploma cannot cover the same depth."),
    spec("Beginners and early-career learners who want GenAI taught in an Andheri classroom", "4, 6 or 10 months by path; 200+ hours", "Not published; no-cost EMI mentioned", "Andheri centre, blended with live online and e-learning", "Career support: resume building, interview preparation, 350+ corporate partners stated"),
    {
        type: "demoCta",
        lead: "compare",
        title: "Comparing a classroom institute with a live program?",
        text: "Name the two programs on your list. A counsellor reads them side by side with you: syllabus, GenAI depth, projects, fees and EMI, and what career support says in writing.",
        points: ["Module-by-module comparison", "Fees and EMI side by side", "Career terms checked"],
        cta: "Compare My Shortlist",
    },
    // 4. ExcelR
    h3(PROGRAMS[3].title),
    official(EXCELR, "excelr.com"),
    p(`${L.syl} A wide tool list over 6 months: Python, statistics, machine learning, deep learning (ANN, RNN and CNN), NLP, MLOps, Tableau, MySQL, Spark, Hadoop, Databricks, AWS, Azure and R.`),
    p("Its GenAI coverage, however, is introductory: LLMs, ChatGPT, the OpenAI API and LangChain basics."),
    p(`${L.edge} Two Mumbai-region centres with long opening hours: Ashok Premises on Old Nagardas Road in Andheri East, and Pratibha Building on LBS Road, Pakhdi, in Thane West.`),
    p("The certificate comes from IITM Pravartak in association with ExcelR, after an online exam with 60% to pass."),
    p("An optional two-day immersion on the IIT Madras campus in Chennai is also offered. Named projects include loan default prediction, flight delay prediction and a final deployment project."),
    p(`${L.check} The fee is not on the page. RAG and AI agents are not named, and Power BI appears only inside an API module.`),
    p("One line also describes IITM Pravartak as a university \"in Germany\", which contradicts the rest of the page, so confirm the certificate wording in writing."),
    spec("Learners in Andheri or Thane who want a broad tool list and an IITM Pravartak certificate", "6 months", "Not published", "Andheri East and Thane West centres; classroom, live online and recorded", "Placement support; the page states 400+ participants placed and 150+ corporate partners"),
    // 5. Somaiya
    h3(PROGRAMS[4].title),
    official(SOMAIYA, "ssbas.somaiya.edu"),
    p(`${L.syl} A two-year full-time MSc on the Vidyavihar campus. Year one covers research methodology, statistical techniques, machine learning and data engineering.`),
    p("It also covers modern NLP, time series and forecasting, data governance and compliance, and data visualisation."),
    p(`${L.edge} Five specialisation tracks: big data analytics, AI and machine learning, business intelligence, health analytics and social network analysis.`),
    p("Tools named include Python, R, Power BI, Tableau, Hadoop, Spark, Informatica and Talend, so the BI and data engineering side is stronger than most."),
    p("A mandatory industry internship, a capstone or dissertation, hackathons and case-based teaching round it out. For learners on the Central line, Vidyavihar is also one of the easier campuses to reach."),
    p(`${L.check} The fee and eligibility are on a separate admissions page, not the program page. Generative AI and deep learning are not named.`),
    p("Career help, moreover, is described only as \"resume building, technical mentoring, and placement assistance\", with no figures."),
    spec("Graduates who want a two-year MSc with BI, big data or health analytics depth", "2 years, full-time", "Not on the program page", "Vidyavihar campus", "Mandatory internship; resume building, technical mentoring and placement assistance"),
    // 6. Itvedant
    h3(PROGRAMS[5].title),
    official(ITVEDANT, "itvedant.com"),
    p(`${L.syl} Six months and 280+ live session hours. The course moves from Excel, SQL and MySQL to Power BI and Tableau, then to Python and machine learning with scikit-learn.`),
    p("Keras, TensorFlow, NLTK and OpenCV then appear for deep learning, text and image work."),
    p(`${L.edge} It lists the most branches on this page: Andheri East near the metro, Borivali West opposite the station, Dadar East, Thane West on Gokhale Road, Vashi in Sector 30A and Old Panvel.`),
    p("Kalyan and Vasai branches are listed too. Batches have 20 seats, on weekdays or weekends."),
    p("The page names NSDC, Skill India and IBM as associates and lists 30+ case studies and projects. Finally, it closes with an integrated internship, and sample projects run from a retail sales dashboard to a banking database."),
    p(`${L.check} The fee is not published. The syllabus is also analytics-heavy: ChatGPT and Copilot are used as tools, but GenAI, RAG and agents are not taught as modules.`),
    p("Placement figures are the institute's own, and its FAQ states that \"A job offer is not automatic.\""),
    spec("Freshers and analysts who want a classroom close to home anywhere from Borivali to Panvel", "6 months, 280+ live hours", "Not published", "Andheri East, Borivali West, Dadar East, Thane West, Vashi, Old Panvel", "Placement team and integrated internship; no guarantee"),
    {
        type: "skillGapCta",
        title: "Not sure which level of program you need?",
        text: "Take a 10-minute online test and see how your skills compare with the data roles Mumbai employers are posting.",
        cta: "Check Your Skill Gap",
        formLocation: "blog_review_skillgap",
    },
    // 7. Imarticus
    h3(PROGRAMS[6].title),
    official(IMARTICUS, "imarticus.org"),
    p(`${L.syl} Excel and SQL first, then Python, statistics and probability, and machine learning from regression to clustering, PCA and time series.`),
    p("A cloud module then deploys models with AWS, SageMaker and Flask. Later modules add ensembles, RFM analysis, CNNs, RNNs and NLP, with Tableau and Power BI for reporting."),
    p(`${L.edge} Its page publishes the full fee next to an interview commitment: ₹1,98,000 including taxes, and 10 interviews stated as guaranteed.`),
    p(`The ${ext(IMARTICUS_MUM, "Mumbai page")} also gives the centre as the Kaledonia building on Sahar Road, Andheri East.`),
    p("The page lists 25+ projects and case studies, from property price prediction to taxi fares. It also adds a professional skills block on presentations and storytelling."),
    p(`${L.check} The interview commitment needs grades of 40% or more, a pass in every mock interview and the capstone, and 80% attendance.`),
    p("The same page gives the length as 5, 6 and 9 to 10 months. Similarly, it describes the audience both as fresh graduates and as professionals with up to 5 years."),
    p("The Thane centre is listed with a phone number only. GenAI, moreover, is not part of this program's module list; a separate GenAI variant is advertised."),
    spec("Recent graduates with a tech background who can attend weekday classes", "5 months on weekdays or 10 months on weekends (the page varies)", "₹1,98,000 including taxes", "Andheri East centre; Thane centre by phone; live online", "10 interviews stated as guaranteed, subject to grade, mock and attendance conditions"),
    // 8. DataMites
    h3(PROGRAMS[7].title),
    official(DATAMITES, "datamites.com"),
    p(`${L.syl} Seven months, with a 13-week live phase at about 20 hours a week. Topics run through Python, statistics, machine learning up to XGBoost, an introduction to deep learning, time series and NLP.`),
    p("Flask deployment, SQL and MongoDB, Git, Hadoop and PySpark, Tableau, Power BI and AWS or Azure then complete the list."),
    p(`${L.edge} Price cards in three formats: ₹74,610 for the classroom (against ₹1,10,000 listed), ₹68,822 for live virtual and ₹40,460 for blended.`),
    p("The Andheri East centre is on the 10th floor of Crescent Plaza, Teli Gali. IABAC and NASSCOM FutureSkills certify, and an internship is also included."),
    p(`${L.check} The same page quotes other fee ranges that do not match the cards. It also gives both 10+ and 20+ as the project count.`),
    p("GenAI and MLOps are sold as separate courses, not modules. Its FAQ states that \"DataMites doesn't guarantee a job\"."),
    spec("Beginners who want a classroom in Andheri East and a recognised certification body", "7 months, including a 13-week live phase", "₹74,610 classroom; ₹68,822 live virtual; ₹40,460 blended (taxes not stated)", "Andheri East centre, or online", "Placement support and an internship; no job guarantee"),
    // 9. IMS Proschool
    h3(PROGRAMS[8].title),
    official(PROSCHOOL, "proschoolonline.com"),
    p(`${L.syl} A 6-month certificate with 150+ hours of live faculty-led training, at 7+ hours a week. It covers Python, R, SAS, Tableau, TensorFlow and IMS's BA Plus module.`),
    p("Fifty hours go to AI and machine learning, and domain analytics covers finance, marketing and HR."),
    p(`${L.edge} Centres are named in five areas: Andheri, Churchgate, Borivali, Thane and Navi Mumbai, each with its own phone number.`),
    p("The certificate is joint with NSDC, and the page lists 30+ case studies and projects. A separate 9-month PG in Data Analytics also carries AICTE approval."),
    p(`${L.check} The page gives no street addresses and no exact fee, only an average range in its FAQ. Deep learning, GenAI and deployment are not named.`),
    p("Its page also describes the institute as top 5 in one place and top 10 in another, without naming a source."),
    spec("Commerce and finance graduates who want an analytics-first certificate near a local station", "6 months, 150+ live hours", "About ₹30,000 to ₹50,000 (FAQ range)", "Andheri, Churchgate, Borivali, Thane, Navi Mumbai (addresses not listed)", "Job portal and placement team; no guarantee stated"),
];
/* ---------- market, pay, format ---------- */
const market = [
    h2(H_MARKET, "Mumbai data jobs"),
    quick("Finance drives Mumbai's demand for data skills. BFSI took 26% of Grade A office absorption in H1 2026, the city leased a record 14.6 million sq ft in nine months, and Indeed showed 400 data scientist vacancies on 9 December 2026."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "400", text: "data scientist vacancies listed for Mumbai, including analyst and GenAI roles caught by the search.", source: `${ext(INDEED, "Indeed")}, Dec 2026` },
            { value: "26%", text: "of Mumbai's Grade A office absorption in H1 2026 came from BFSI firms, with tech at 13%.", source: `${ext(SAVILLS, "Savills")}, 2026` },
            { value: "14.6M sq ft", text: "of office space leased in Mumbai in the first nine months of 2026, a record, led by professional services and BFSI.", source: `${ext(CW, "Cushman & Wakefield")}, 2026` },
            { value: "~400", text: "new capability centres targeted by Maharashtra's GCC Policy 2025, with four lakh highly skilled jobs.", source: `${ext(ELETS, "Elets eGov")}, Oct 2025` },
        ],
    },
    p("Page one of that Indeed search shows how varied the work is. For example, Tata Capital wanted a data science manager in Lower Parel, and Mondelēz International an agentic engineer."),
    p("Meanwhile, Crimson AI and Trium Info were hiring data scientists, and Viridien, an energy geoscience firm, wanted one in Airoli."),
    p("Smaller firms fill the rest: PCPL was hiring a junior analyst in Kandivali East, and PCDS Infotech a GenAI engineer. Still, several listings carry analyst or AI engineer titles, which is normal for a keyword search."),
    p(`${ext(TAGGD_MUM, "Taggd's Mumbai jobs guide")} names the main hiring industries as BFSI, IT and digital services, media, retail and e-commerce, logistics, healthcare and manufacturing.`),
    p("Each of them, however, needs different projects in your portfolio."),
    {
        type: "table",
        head: ["Industry", "Problems it pays data people to solve", "Project worth building"],
        rows: [
            ["Banking and insurance", "Credit risk, fraud alerts, claims cost", "A default-risk model that explains its errors"],
            ["Capital markets and wealth", "Investor churn, SIP drop-off, portfolio reporting", "A churn model on investor behaviour"],
            ["Media and entertainment", "Viewership, ad yield, release timing", "A weekly viewership forecast"],
            ["Retail and e-commerce", "Demand, pricing, basket analysis", "A demand forecast with a Power BI view"],
            ["Logistics and ports", "Dwell time, routing, warehouse capacity", "A container dwell-time model"],
            ["Consumer goods", "Promotions, distribution, agentic reporting", "A GenAI assistant over sales reports"],
        ],
        caption: "Industries from Taggd's Mumbai guide (Jan 2026); the problems and project ideas are our guidance, not employer requirements.",
    },
    p(`Growth is also moving east. Thane-Belapur Road, Andheri-Kurla Road and Thane led Grade A leasing in Q3 2026 (${ext(CW, "Cushman & Wakefield")}).`),
    p(`Similarly, Colliers names Navi Mumbai as an emerging capability-centre market (${ext(COLLIERS, "Colliers via NBM&CW, Jul 2026")}).`),
    p("Colliers also reports that BFSI has made up 22% of India's GCC demand since 2021. In addition, BFSI GCC leasing nearly tripled between 2021 and 2025, and Mumbai, as the finance capital, sits close to that trend."),
    p(`If building GenAI products interests you more than analysing data, compare the ${a(AI_BLOG, "best AI courses in Mumbai")} instead.`),
];
const pay = [
    h2(H_PAY, "Mumbai salaries"),
    quick("Taggd's January 2026 Mumbai guide puts fresher analysts at ₹4-7 LPA, data analysts with 3-7 years at ₹6-12 LPA, and senior data scientists with 8+ years at ₹15-35 LPA. These are market bands, not course outcomes."),
    {
        type: "table",
        head: ["Role and experience", "Mumbai pay band", "Source"],
        rows: [
            ["Business or data analyst, fresher", "₹4-7 LPA", "Taggd, Jan 2026"],
            ["Data analyst or MIS, 3-7 years", "₹6-12 LPA", "Taggd, Jan 2026"],
            ["Senior data scientist or analytics manager, 8+ years", "₹15-35 LPA", "Taggd, Jan 2026"],
        ],
        caption: "Mumbai bands from Taggd's city guide. Market figures, not Learnbay outcomes.",
    },
    p("For a national comparison, Taggd's data science jobs guide gives these India-wide ranges by role:"),
    {
        type: "table",
        head: ["Role", "India range"],
        rows: [
            ["Data scientist", "₹4-28.9 lakhs; ₹10-15 LPA on average at entry to mid level"],
            ["Experienced data scientist", "₹30+ LPA"],
            ["Data engineer", "₹4-22.5 lakhs"],
            ["Machine learning engineer", "About ₹10 lakhs base, plus about ₹2 lakhs bonus"],
            ["Data analyst", "₹2-14 lakhs"],
        ],
        caption: "Taggd, Data Science Jobs (Nov 2025). Market figures, not Learnbay outcomes.",
    },
    p(`Sources: ${ext(TAGGD_MUM, "Taggd, Jobs in Mumbai, Jan 2026")} and ${ext(TAGGD_DS, "Taggd, Data Science Jobs, Nov 2025")}, both read on ${DATE}.`),
    p("The bands are wide because a capability centre, a startup and a services firm pay very differently for the same title."),
    p(`Seniority, in fact, moves pay more than any certificate: a fresher analyst and a senior data scientist in the same city sit roughly five times apart. For role-by-role detail, read our ${a("/blogs/data-scientist-salary-in-india", "data scientist salary guide")}.`),
    {
        type: "roiForm",
        eyebrow: "Data Science · Salary & ROI",
        title: "What could a data role pay you in Mumbai?",
        stats: [
            { value: "₹15-35 LPA", label: "Senior data scientists and analytics managers, 8+ years (Taggd, Mumbai)" },
            { value: "₹6-12 LPA", label: "Data analysts and MIS, 3-7 years (Taggd, Mumbai)" },
        ],
        source: { text: "Taggd, Jobs in Mumbai (Jan 2026)", href: id(H_PAY) },
    },
];
const format = [
    h2(H_FORMAT, "Online or classroom"),
    quick("Choose by your week, not the brochure. A two-year degree suits graduates who can study full-time, and a classroom works if a branch sits on your daily route. For working professionals, however, live online classes with optional lab days avoid the evening commute."),
    {
        type: "table",
        head: ["Provider", "Where you can attend", "How classes run"],
        rows: [
            ["Learnbay", "Anywhere in the region; Churchgate lab for optional project days", "Live online, weekday evenings or weekend mornings"],
            ["NMIMS", "Mumbai campus", "Full-time, on campus"],
            ["Boston Institute of Analytics", "Andheri", "Classroom, live online and e-learning, blended"],
            ["ExcelR", "Andheri East, Thane West", "Classroom, live online and recorded"],
            ["Somaiya", "Vidyavihar", "Full-time, on campus"],
            ["Itvedant", "Andheri East, Borivali West, Dadar East, Thane West, Vashi, Old Panvel", "Classroom or online, weekday or weekend"],
            ["Imarticus", "Andheri East; Thane by phone", "Classroom or live online"],
            ["DataMites", "Andheri East", "Classroom, live virtual or blended"],
            ["IMS Proschool", "Andheri, Churchgate, Borivali, Thane, Navi Mumbai", "Classroom or online"],
        ],
        highlight: [0],
        caption: `Centres as named on each official page, ${DATE}. Some pages list an area and phone number with no street address.`,
    },
    p("Mumbai adds a variable most cities do not: the train. An Andheri classroom at 7 PM is easy for someone who works in Andheri."),
    p("But it is hard for someone who works in Lower Parel and lives in Thane."),
    p("Two practical tests help. First, time the trip at the hour your class would start, not on a Sunday. Second, ask whether a missed classroom session can be joined live online the same evening."),
    p("Live online is also not the same as recorded. In a live class you can stop the mentor mid-example and ask why your model overfits."),
    p("Recorded libraries suit revision, but they rarely carry anyone through a whole program."),
    p("Learnbay therefore keeps every lecture live online and makes the Churchgate lab optional. The lab sits a short walk from Churchgate station, the southern end of the Western line, and Metro Line 3 also stops there."),
];
const east = [
    h2(H_EAST, "Thane and Navi Mumbai"),
    quick("Thane has classrooms at ExcelR (Pakhdi), Itvedant (Gokhale Road) and IMS Proschool, plus an Imarticus centre listed by phone. Navi Mumbai has Itvedant in Vashi and Old Panvel. Learnbay's live online classes, meanwhile, work from both without travel."),
    p("Office growth has shifted towards this side of the harbour. For instance, Thane-Belapur Road and Thane were two of the three busiest Grade A submarkets in Q3 2026."),
    p("The Indeed search also included a data scientist role at Viridien in Airoli."),
    p(`${ext(TAGGD_MUM, "Taggd")} also points to the JNPA SEZ in Navi Mumbai, with a warehouse it puts at 4.45 million sq ft, and the Navi Mumbai International Airport as sources of logistics hiring.`),
    p("Logistics, in turn, runs on forecasting and routing models."),
    p("For a learner in Kharghar or on Ghodbunder Road, the useful question is simple: is the classroom on your way home, or is it a detour? If it is a detour, a live online batch usually wins over nine months."),
    {
        type: "table",
        head: ["If you live or work in", "Closest classroom options on this list", "Without travel"],
        rows: [
            ["Thane West, Ghodbunder Road", "ExcelR (Pakhdi), Itvedant (Gokhale Road), IMS Proschool", "Learnbay live online"],
            ["Vashi, Airoli, Belapur", "Itvedant (Vashi, Sector 30A), IMS Proschool (by phone)", "Learnbay live online"],
            ["Panvel, Kharghar", "Itvedant (Old Panvel)", "Learnbay live online"],
            ["Kalyan, Dombivli", "Itvedant (Kalyan)", "Learnbay live online"],
        ],
        caption: `From the centre lists on each official page, ${DATE}. Confirm the exact branch and batch before enrolling.`,
    },
];
const career = [
    h2(H_CAREER, "Career support compared"),
    quick("No program here publishes a job guarantee. Imarticus states 10 guaranteed interviews if you meet grade, mock and attendance rules, and DataMites states that it does not guarantee a job. Learnbay offers a dedicated placement cell and a year of job assistance."),
    {
        type: "table",
        head: ["Provider", "What the page commits to", "Conditions or caveats on the page"],
        rows: [
            ["Learnbay", "Dedicated placement cell; 1:1 mock interviews, resume and portfolio review, referrals across 350+ hiring partners; job assistance for a year after the course", "70% or more in course assessments"],
            ["NMIMS", "Industry project or internship; placement documents linked", "No terms or figures on the program page"],
            ["Boston Institute of Analytics", "Career support: resume, interview preparation, 350+ corporate partners", "A 100% placement record stated in the header, with no figures on the page"],
            ["ExcelR", "Placement support until placement, per its page; 400+ placed, 150+ corporates", "No guarantee or disclaimer stated"],
            ["Somaiya", "Resume building, technical mentoring, placement assistance; mandatory internship", "No figures stated"],
            ["Itvedant", "Placement team, integrated internship", "\"A job offer is not automatic\""],
            ["Imarticus", "10 interviews stated as guaranteed; the page calls this job assurance", "40% grades, pass all mocks and the capstone, 80% attendance"],
            ["DataMites", "Placement support and an internship", "\"DataMites doesn't guarantee a job\""],
            ["IMS Proschool", "Job portal with 30+ companies; resume, mock interview and aptitude help", "No guarantee stated"],
        ],
        highlight: [0],
        caption: `Wording as published on each official page, read on ${DATE}. Placement counts are each provider's own claims.`,
    },
    p("Read the right-hand column before the left. Support only helps if you qualify for it, and three providers set clear thresholds on grades, attendance or assessments."),
    p("So ask for the terms in writing before you pay. A specific list (mock rounds, referrals, how long support lasts) is worth more than a large number in a banner."),
    {
        type: "demoCta",
        title: "See how Learnbay's placement support works",
        text: "In a live demo, a counsellor walks you through the mock interviews, resume review and referral process, and what the 70% eligibility rule means in practice.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];
/* ---------- method and scorecard ---------- */
const CRITERIA_HEAD = ["Program", "GenAI + agents", "Stats + ML core", "Fits a full-time job", "Projects + capstone", "Mumbai-region access", "Fee transparency", "Support in writing"];
/** Yes = fully met, Partly = in part, No = not met; every cell is read off this article's tables */
const CRITERIA = [
    ["Learnbay", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    ["NMIMS", "No", "Yes", "No", "Yes", "Yes", "Partly", "Partly"],
    ["Boston Institute of Analytics", "Yes", "Yes", "Partly", "Partly", "Yes", "No", "Partly"],
    ["ExcelR", "Partly", "Yes", "Partly", "Partly", "Yes", "No", "Partly"],
    ["Somaiya", "No", "Yes", "No", "Yes", "Yes", "No", "Partly"],
    ["Itvedant", "No", "Yes", "Yes", "Yes", "Yes", "No", "Partly"],
    ["Imarticus", "No", "Yes", "Partly", "Yes", "Yes", "Yes", "Yes"],
    ["DataMites", "No", "Yes", "Partly", "Yes", "Yes", "Partly", "Partly"],
    ["IMS Proschool", "No", "Partly", "Partly", "Partly", "Yes", "Partly", "Partly"],
];
const yesCount = (r) => r.slice(1).filter((c) => c === "Yes").length;
const runnerUp = Math.max(...CRITERIA.slice(1).map(yesCount));
const runners = CRITERIA.slice(1).filter((r) => yesCount(r) === runnerUp).map((r) => r[0]);
if (CRITERIA.filter((r) => yesCount(r) === CRITERIA_HEAD.length - 1).length !== 1 || yesCount(CRITERIA[0]) !== CRITERIA_HEAD.length - 1)
    throw new Error("ds-mumbai blog: scorecard no longer matches the ranking");
const method = [
    h2(H_METHOD, "How we ranked"),
    quick(`We ranked on published module lists and written terms, not marketing banners. Every fee, centre, format and career line comes from the official pages as they read on ${DATE}.`),
    p("The seven criteria:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "GenAI and agents.", html: "Retrieval (RAG) and AI agents taught as named topics, not a single lecture on ChatGPT.", cross: false },
            { title: "Statistics and ML core.", html: "Probability, testing, regression, classification and model evaluation in depth.", cross: false },
            { title: "Fits a full-time job.", html: "Evening or weekend live classes with a fixed timetable, or a clear part-time option.", cross: false },
            { title: "Projects and capstone.", html: "Projects named or counted on the page, with at least one capstone or industry project.", cross: false },
            { title: "Mumbai-region access.", html: "A centre or campus in Mumbai, Thane or Navi Mumbai that learners can actually use.", cross: false },
            { title: "Fee transparency.", html: "An exact rupee fee on the page, with the tax treatment stated.", cross: false },
            { title: "Support in writing.", html: "Career support described in specifics, with any conditions spelled out.", cross: false },
        ],
    },
    p("No criterion rests on a university or partner brand. So the certificates on Learnbay's program count as a credential, not as a score."),
    h3(`The Mumbai Scorecard: ${N} Programs, ${CRITERIA_HEAD.length - 1} Criteria`),
    p(`Learnbay is the only program that fully meets all seven. The closest, ${runners.join(" and ")}, fully meet ${runnerUp}. Each verdict comes from the syllabus, fee, format and career tables above:`),
    {
        type: "table",
        head: CRITERIA_HEAD,
        rows: CRITERIA,
        highlight: [0],
        caption: `Yes: fully met. Partly: met in part. No: not met, or not stated on the official page. Read on ${DATE}.`,
    },
    p("Where a page contradicts itself on fees, length or project counts, we used its headline figure and flagged the clash in the review."),
    p("Ratings, however, did not count towards the score, for reasons explained below."),
];
const ratings = [
    h2(H_RATINGS, "Learner ratings"),
    quick("Learnbay holds 4.7 on Google from 2,604 reviews. Most institutes here, however, show a rating on their own page without naming the platform, so those scores are listed for reference only and played no part in the ranking."),
    {
        type: "table",
        head: ["Provider", "Rating shown", "Where it comes from"],
        rows: [
            ["Learnbay", "4.7 (2,604 reviews)", "Google"],
            ["Boston Institute of Analytics", "4.9, \"by 15k+ students\"", "Its own page; platform not named"],
            ["ExcelR", "4.8", "Its own page, beside a Google logo"],
            ["Itvedant", "4.7 (6,584 reviews)", "Its own page; platform not named"],
            ["Imarticus", "4.7", "Its own page, labelled Google"],
            ["DataMites", "4.9 (26,680 reviews)", "Its own page; platform not named"],
            ["NMIMS, Somaiya, IMS Proschool", "None shown", "Program pages show no rating"],
        ],
        highlight: [0],
        caption: `As shown on ${DATE}. Ratings on a provider's own page could not be traced to a review listing and are not independently checked.`,
    },
    p("Two cautions apply to every number in this table. First, a rating usually covers the whole company, not one Mumbai centre or one program."),
    p("Second, a score with no review count, or no named platform, is hard to weigh at all."),
    p("A better check: ask to sit in on one live class before you pay. Then ask a recent learner what the projects were really like."),
];
/* ---------- fit, Learnbay by goal, checks, mistakes, online, verdict ---------- */
const fit = [
    h2("Which Program Fits Your Current Job", "By background"),
    quick("Start from what you already know. Bank and insurance staff bring domain sense, IT engineers bring code, and finance or media analysts bring reporting. So pick the program that fills the missing half, with projects from the industry you want."),
    {
        type: "table",
        head: ["Where you are now", "What you bring", "What to add first", "Programs to look at"],
        rows: [
            ["Bank, insurer or NBFC operations and MIS", "Credit, claims and compliance context", "Python, SQL, classification models", "Learnbay (BFSI elective), Imarticus, IMS Proschool"],
            ["Software developer or tester", "Coding, Git, APIs", "Statistics, ML, then RAG and agents", "Learnbay, Boston Institute of Analytics"],
            ["Finance, FP&A or equity research", "Excel, forecasting instinct", "Python, time series, dashboards", "Learnbay, ExcelR, IMS Proschool"],
            ["Media, retail or logistics analyst", "Reports and business questions", "Python, forecasting, a domain capstone", "Learnbay, Itvedant, DataMites"],
            ["Fresh graduate in maths, CS or IT", "Fundamentals", "A degree or a structured program with projects", "NMIMS, Somaiya, Itvedant"],
            ["Non-tech professional", "Business context", "Python from scratch, then statistics", "Learnbay (extra coding classes), Itvedant"],
        ],
        caption: "Our guidance, built from each program's published syllabus and audience. No outcome is implied.",
    },
    p("Learnbay runs separate programs for separate goals, so the Data Science and GenAI Program is not the only option:"),
    {
        type: "table",
        head: ["Your goal", "Learnbay program", "Key facts"],
        rows: [
            ["Data science plus GenAI alongside a job", a(PROGRAM, "Data Science and GenAI Program"), "9 months, 250+ live hours, ₹1,20,000 + GST, course completion and capstone certificates"],
            ["A longer data science and AI track", a(DS_MASTER, "Data Science and AI Master Program"), "13 months of live classes, Microsoft certificates"],
            ["Building GenAI and agentic AI systems", a(GENAI_MASTER, "GenAI and Agentic AI Master Program"), "400+ live hours, ₹1,59,000 + GST"],
            ["Tech professionals moving into ML (1+ year of experience)", a(ML_PROGRAM, "Generative AI and Machine Learning Program for Tech Professionals"), "9 months, ₹1,59,000"],
        ],
        highlight: [0],
    },
    p(`Leaning towards models more than analysis? Then Learnbay's ${a(ML_CITY, "Machine Learning Course in Mumbai")} and ${a(AI_CITY, "AI Course in Mumbai")} cover those paths for the same city.`),
    {
        type: "band",
        label: "LEARNBAY · DATA SCIENCE AND GENAI PROGRAM",
        title: "Data science and GenAI, live,",
        accent: "with an optional project lab at Churchgate.",
        text: "Keep your job, skip the evening commute, and finish with projects built around Mumbai's industries. For tech and non-tech learners; extra coding classes help if you have never programmed.",
        tags: [
            "9 months, 250+ hours of live, mentor-led classes",
            "Python, statistics, ML, NLP, GenAI and AI agents",
            "8 to 15 live industry projects and 2 to 3 capstones",
            "Domain electives: BFSI, healthcare, retail, manufacturing and more",
            "Course completion and capstone certificates; 3-year Flexi Pass",
        ],
        links: [{ label: "Data Science and GenAI Program details", href: PROGRAM }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "9 months", label: "live online + Churchgate lab" },
            { value: "8 to 15", label: "live industry projects" },
            { value: "₹1,20,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];
const checks = [
    h2("Eight Questions to Ask Any Mumbai Provider Before You Pay", "Questions to ask"),
    quick("Ask for answers in writing: the live hours, the module list for your batch, the project titles, the fee with tax, and the exact conditions on career support. A provider that answers all eight clearly is usually the safer choice."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "How many hours are taught live, and how many are recorded?", cross: false },
            { title: null, html: "Which module teaches RAG and AI agents, and what do I build in it?", cross: false },
            { title: null, html: "Can I see the project titles, not just a project count?", cross: false },
            { title: null, html: "What is the full fee including GST, and what does EMI cost?", cross: false },
            { title: null, html: "Which branch will my batch run at, and at what time?", cross: false },
            { title: null, html: "Can I join a missed classroom session live online?", cross: false },
            { title: null, html: "What grades or attendance do I need to get career support?", cross: false },
            { title: null, html: "Who issues the certificate, and what exactly does it say?", cross: false },
        ],
    },
    p(`For a fuller method, see ${a("/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals", "how to choose a data science program for your career goals")}. Then, for what to build, see our ${a("/blogs/data-science-projects", "data science projects guide")}.`),
    {
        type: "demoCta",
        title: "Put Learnbay through the same eight questions",
        text: "Book a live demo and ask a counsellor each question on this list about the Data Science and GenAI Program.",
        cta: "Book Live Demo Session",
    },
];
const mistakes = [
    h2("Five Mistakes Mumbai Learners Make When Picking a Program", "Common mistakes"),
    quick("Most poor choices in Mumbai start with geography or a banner: picking the nearest branch, or the biggest placement number, before reading the module list."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Trusting \"Mumbai\" in a page title.", html: "Some national pages rank for Mumbai with no centre in the city, so ask for the street address of your batch.", cross: true },
            { title: "Choosing by the nearest station alone.", html: "A short trip to a syllabus with no GenAI may cost you a second course later.", cross: true },
            { title: "Reading the banner, not the conditions.", html: "\"100% job assurance\" can mean guaranteed interviews after grade and attendance rules.", cross: true },
            { title: "Comparing fees without tax.", html: "₹1,20,000 + GST and ₹1,98,000 including taxes are not like-for-like until you add 18%.", cross: true },
            { title: "Skipping the domain.", html: "In a BFSI-heavy city, three projects on finance data beat ten generic demos.", cross: true },
        ],
    },
];
const checked = [
    h2(H_CHECKED, "Checked, not ranked"),
    quick(`SevenMentor runs a data science classroom in Dadar East, but its page gives conflicting course lengths and only a fee range. So we checked it on ${CHECKED} and did not rank it.`),
    {
        type: "ul",
        items: [
            `<strong>SevenMentor, Dadar East.</strong> The centre is at Office No. 101, Civic Centre, MMGS Marg, with classroom, live online and hybrid batches. Python, SQL, statistics, Power BI, Tableau, machine learning and basic neural networks are listed. (${ext(SEVENMENTOR, "sevenmentor.com")})`,
            "<strong>What to confirm there.</strong> Generative AI is a separate course, and NLP, RAG and agents are not listed. The fee is stated as ₹60,000 to ₹70,000 by batch, with GST not mentioned.",
            "<strong>Length and placement.</strong> The page gives 10 to 10.5 months for weekday batches, yet an FAQ says 3 to 6 months. It offers placement assistance and states that guarantees cannot be given.",
            `<strong>College M.Sc. degrees.</strong> The University of Mumbai and St. Xavier's College also list data-focused M.Sc. degrees. However, their official pages did not open when we checked on ${CHECKED}, so they are not compared here.`,
        ],
    },
];
const online = [
    h2("Online Programs Mumbai Learners Also Shortlist", "Online programs"),
    quick(`These national programs are taught online for learners anywhere in India and have no Mumbai classroom, so they are not ranked here. Each links to its full review in our India comparison.`),
    {
        type: "table",
        head: ["Program", "How it is taught", "Credential"],
        rows: [
            [a(`${INDIA_BLOG}#3-upgrad-with-iiit-bangalore-executive-diploma-in-data-science--ai`, "upGrad + IIIT Bangalore, Executive Diploma in Data Science and AI"), "12 months online, recorded videos plus live sessions", "Executive Diploma from IIIT Bangalore"],
            [a(`${INDIA_BLOG}#4-scaler-modern-data-science-and-ml-with-specialisation-in-ai`, "Scaler, Modern Data Science and ML"), "Live, three classes a week", "Scaler certificate"],
            [a(`${INDIA_BLOG}#5-bits-pilani-wilp-mtech-data-science--engineering`, "BITS Pilani WILP, M.Tech. Data Science and Engineering"), "2 years, live weekend classes, in-person exams", "M.Tech degree from BITS Pilani"],
            [a(`${INDIA_BLOG}#2-iit-madras-bs-degree-in-data-science-and-applications`, "IIT Madras, BS in Data Science and Applications"), "Recorded lectures plus some live sessions, in-person exams", "BS degree or diploma from IIT Madras"],
            [a(`${INDIA_BLOG}#7-great-learning-with-ut-austin-mccombs-pg-program-in-data-science-with-generative-ai`, "Great Learning + UT Austin, PG Program in Data Science with Generative AI"), "7 months, recorded content plus weekend live mentor sessions", "Certificate from Texas McCombs"],
        ],
        caption: `Facts as compared in our India data science comparison. upGrad's Mumbai page showed no Mumbai centre or program when we checked on ${DATE}.`,
    },
    p(`The full list, with syllabus, ratings and fees, is in our ${a(INDIA_BLOG, "comparison of data science courses across India")}. City comparisons for ${a("/blogs/best-data-science-course-in-pune", "Pune")} and ${a("/blogs/best-data-science-course-in-hyderabad", "Hyderabad")} also follow the same method.`),
];
const verdict = [
    h2("Our Verdict: Matching a Program to Your Situation", "Verdict"),
    quick("For a working professional, pick the Learnbay Data Science and GenAI Program. For a two-year degree, pick NMIMS or Somaiya; for GenAI in a classroom, Boston Institute of Analytics."),
    p("Mumbai's options sort into three groups. Two university degrees give depth and a campus, but need two full-time years. Classroom institutes give a seat near home, but most stop before GenAI."),
    p("A live program, in contrast, gives both depth and flexibility."),
    p(`So for a working professional, our recommendation is the ${a(PROGRAM, "Data Science and GenAI Program")} from Learnbay. It covers the statistics and ML core, then GenAI and agents, over 250+ live hours in 9 months.`),
    p("Along the way you complete 8 to 15 live industry projects and 2 to 3 capstones, built around a domain elective that fits Mumbai's employers."),
    p("It costs ₹1,20,000 + 18% GST on no-cost EMI, and it leaves your evenings or weekends to choose from. The Churchgate lab is also there for project days."),
    p("Learnbay has trained 35,000+ learners since 2015 and works with 350+ hiring partners."),
    p("Alumni report a 129%* average salary hike. *Self-reported by learners and indicative only; your outcome depends on your experience, effort and the market."),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["Working full-time and want data science plus GenAI", a(PROGRAM, "Learnbay Data Science and GenAI Program"), "250+ live hours on evenings or weekends, GenAI and agents, Churchgate lab optional"],
            ["Graduate who can study full-time for two years", "NMIMS or Somaiya", "University degrees with an industry project or internship"],
            ["Want GenAI taught in a classroom", "Boston Institute of Analytics", "RAG and agentic AI at its Andheri centre; fee not published"],
            ["Want a classroom near Thane or Andheri with an IITM Pravartak certificate", "ExcelR", "Two centres, broad tools; fee not published"],
            ["Want the nearest branch from Borivali to Panvel", "Itvedant", "Six branches, 280+ live hours, analytics-first"],
            ["Want a published fee with interviews promised", "Imarticus", "₹1,98,000 including taxes; 10 interviews with conditions"],
        ],
        highlight: [0],
    },
    p(`Before you decide, check the ${a(CITY, "Data Science Course in Mumbai")} page for Learnbay's batch timings, fee and EMI options. You can also book a slot at Churchgate if you would rather talk it through in person.`),
    p("Whichever program you choose, start a project on real data in the first month. After all, Mumbai interviewers ask what you built and why it worked, long before they ask where you studied."),
];
/* ---------- FAQ (People Also Ask, comparison intent; the city page answers the enrol questions) ---------- */
const FAQ = [
    {
        q: "Which is the best data science course in Mumbai for working professionals?",
        a: "We rank the Learnbay Data Science and GenAI Program first. It runs 250+ live hours over 9 months, covers statistics, ML, GenAI and agents, and costs ₹1,20,000 + GST on no-cost EMI.",
    },
    {
        q: "Which Mumbai universities offer an M.Sc. in Data Science?",
        a: "Two are compared here. NMIMS runs a two-year, full-time M.Sc. (Data Science) with 30 seats and an entrance test; its 2025 fee was ₹2,50,000 a year. Somaiya also runs a two-year MSc at Vidyavihar, with a mandatory internship.",
    },
    {
        q: "What do the programs on this list charge?",
        a: "Published fees run from about ₹30,000 at IMS Proschool to ₹2,50,000 a year at NMIMS. Learnbay is ₹1,20,000 + GST and Imarticus ₹1,98,000 including taxes. However, four providers publish no fee on their program pages.",
    },
    {
        q: "Can I attend classes in Thane or Navi Mumbai?",
        a: "Yes. ExcelR teaches in Thane West, and Itvedant has branches in Thane West, Vashi and Old Panvel. Learnbay's classes, meanwhile, are live online, so learners in Thane or Vashi join without travelling.",
    },
    {
        q: "Does any data science course in Mumbai guarantee a job?",
        a: "No. None of the nine publishes a job guarantee. Imarticus states 10 guaranteed interviews, but only with 40% grades, passed mocks and 80% attendance. Learnbay offers job assistance for a year to learners scoring 70% or more.",
    },
    {
        q: "Do Mumbai data science courses teach generative AI now?",
        a: "Only some. Learnbay and Boston Institute of Analytics teach RAG and AI agents as full topics, and Learnbay also covers MCP and LLMOps. ExcelR, by contrast, covers LLM basics, and the rest do not name GenAI.",
    },
    {
        q: "What do data scientists earn in Mumbai?",
        a: "Taggd's January 2026 Mumbai guide puts fresher analysts at ₹4-7 LPA and senior data scientists with 8+ years at ₹15-35 LPA. These are market figures, so your pay depends on employer, domain and seniority.",
    },
    {
        q: "Which companies hire data scientists in Mumbai?",
        a: "Indeed's Mumbai results on 9 December 2026 included Tata Capital, Mondelēz International, Crimson AI and Viridien in Airoli. BFSI firms are also the city's largest office occupiers, per Savills.",
    },
    {
        q: "Can a non-IT graduate learn data science in Mumbai?",
        a: "Yes, through a program that starts from Python basics. For example, Learnbay's program is open to non-tech learners and adds extra coding classes. The NMIMS M.Sc., by contrast, needs a maths, computing or engineering degree.",
    },
    {
        q: "Is classroom or live online better for Mumbai learners?",
        a: "It depends on your route. A classroom suits you if a branch sits on your daily commute. But if you work late or live far away, live online classes avoid the trip, and lab days add face time.",
    },
];
/* ---------- link panel ---------- */
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Data science comparisons",
            items: [
                { label: "Best Data Science Course in India", href: INDIA_BLOG },
                { label: "Best Data Science Course in Pune", href: "/blogs/best-data-science-course-in-pune" },
                { label: "Best Data Science Course in Hyderabad", href: "/blogs/best-data-science-course-in-hyderabad" },
                { label: "Best Data Science Course in Delhi", href: "/blogs/best-data-science-course-in-delhi" },
                { label: "Best Data Science Course in Chennai", href: "/blogs/best-data-science-course-in-chennai" },
            ],
        },
        {
            title: "Data science guides",
            items: [
                { label: "Data Science Course Fees in India", href: "/blogs/data-science-course-fees-in-india" },
                { label: "Data Scientist Salary in India", href: "/blogs/data-scientist-salary-in-india" },
                { label: "Data Science Projects", href: "/blogs/data-science-projects" },
                { label: "Data Science Interview Questions", href: "/blogs/data-science-interview-questions" },
                { label: "Data Science vs Data Analytics", href: "/blogs/data-science-vs-data-analytics" },
            ],
        },
        {
            title: "Courses in Mumbai",
            items: [
                { label: "AI Course in Mumbai", href: AI_CITY },
                { label: "Machine Learning Course in Mumbai", href: ML_CITY },
                { label: "Best AI Courses in Mumbai", href: AI_BLOG },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: PROGRAM },
                { label: "Data Science and AI Master Program", href: DS_MASTER },
                { label: "GenAI and Agentic AI Master Program", href: GENAI_MASTER },
                { label: "Data Science Course in India", href: DS_HUB },
            ],
        },
    ],
};
/* ---------- the article ---------- */
const COVER_ALT = `Best data science course in Mumbai for 2027: ${N} programs in Mumbai, Thane and Navi Mumbai ranked on GenAI depth, live hours, fees and job terms`;
const body = [
    answer,
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    ...glance,
    ...syllabus,
    ...fees,
    ...reviews,
    ...market,
    ...pay,
    ...format,
    ...east,
    ...career,
    ...method,
    ...ratings,
    ...fit,
    ...checks,
    ...mistakes,
    ...checked,
    ...online,
    ...verdict,
    panel,
];
export const article = {
    slug: DS_MUMBAI_BLOG_SLUG,
    layout: "v2",
    // 57 characters, 554px
    title: "Best Data Science Course in Mumbai 2027: 9 Options Ranked",
    // 144 characters, under 920px at 13px
    description: "Best data science course in Mumbai for 2027: 9 programs in Mumbai, Thane and Navi Mumbai ranked on GenAI depth, live hours, fees and job terms.",
    canonical: URL,
    ogImage: COVER,
    keywords: "best data science course in mumbai, best data science courses in mumbai, top data science courses in mumbai, data science institutes in mumbai compared, msc data science mumbai, data science classroom thane navi mumbai",
    h1: `Best Data Science Course in Mumbai (2027): ${N} Programs Ranked`,
    h1Highlight: `${N} Programs Ranked`,
    eyebrow: "Data science careers · Mumbai · 2027",
    category: "Data science, Course comparison",
    standfirst: `Syllabus, live hours, fees and career terms of ${N} data science programs in Mumbai, Thane and Navi Mumbai, read side by side. Two teach GenAI and agents in full, four publish no fee, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "400", label: "data scientist vacancies in Mumbai on Indeed", href: id(H_MARKET) },
        { value: "26%", label: "of Grade A office absorption from BFSI", href: id(H_MARKET) },
        { value: `2 of ${N}`, label: "teach GenAI and agents in full", href: id(H_SYLLABUS) },
        { value: "₹15-35 LPA", label: "senior data scientists in Mumbai", href: id(H_PAY) },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-23T00:00:00+05:30",
    modified: "2026-12-23T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · 250+ live hours · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 4 }],
    finalCta: {
        title: "Talk your Mumbai shortlist through with a counsellor",
        text: "Bring any two programs from this list. In a 15-minute call, a counsellor compares them with you on syllabus, projects, fees and career support.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best Data Science Course in Mumbai",
    disclosure: `Who wrote this list: Learnbay, rated 4.7 on Google, with 35,000+ learners since 2015. Our own program is ranked here, and all ${N}, ours included, were judged on the same 7 criteria from their official pages.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Compared", href: id(H_GLANCE) },
        { label: "Syllabus", href: id(H_SYLLABUS) },
        { label: "Fees", href: id(H_FEES) },
        { label: "Top pick", href: rid(0) },
    ],
    itemList: {
        "@type": "ItemList",
        "@id": `${URL}#ranking`,
        name: `Best Data Science Course in Mumbai (2027): ${N} Programs Ranked`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: N,
        itemListElement: PROGRAMS.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: `${x.provider}: ${x.program}`, url: `${URL}${rid(i)}` })),
    },
    liveLdTypes: [],
    related: ["best-data-science-course-in-india", "best-data-science-course-in-pune", "best-data-science-course-in-hyderabad"],
    next: null,
    blocks: body,
    leads: {
        program: "Data Science and GenAI Program",
        compared: N,
        heroTitle: "Not sure which Mumbai data science course fits you?",
        emiLead: "A counsellor calls you with the full fee, GST included, and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Data Science Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science pay band for your experience in Mumbai and the course ROI.",
            title: "See your data science salary band & course ROI",
        },
    },
    faq: { heading: "Best Data Science Course in Mumbai: Questions Readers Ask", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026; updated 10 Dec 2026", toc: "FAQs" },
};
