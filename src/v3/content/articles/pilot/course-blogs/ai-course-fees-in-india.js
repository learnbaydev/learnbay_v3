import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * AI Course Fees in India (course-city plan, client 9 Dec 2026). Owns "ai course fees" and "ai course fees in india"
 * (Keyword Owners sheet). Covers AI, generative AI, agentic AI and AI/ML courses. Never targets a city fee term
 * ("ai course fees in {city}" belongs to the city pages) or "ai engineer salary" (the salary guide).
 *
 * Every third-party fee below was read on the program's official page (or official brochure) on 9 Dec 2026:
 * - IIT Madras AI and ML pathway (PG Diploma, MTech): study.iitm.ac.in/ds/academics.html
 * - BITS Pilani WILP M.Tech AI and ML: bits-pilani-wilp.ac.in; IISc CCE online M.Tech: cce.iisc.ac.in/fee
 * - IIT Guwahati BSc (Hons) Data Science and AI: iitg.ac.in/oes/odp/bsc
 * - IISc + TalentSprint (Agentic and GenAI; Deep Learning): talentsprint.com, iisc.talentsprint.com
 * - IIT Delhi CEP Generative AI (batch 3 brochure): home.iitd.ac.in; IITM Pravartak + Emeritus: iitmpravartak.emeritus.org
 * - IIIT Bangalore Executive Diploma in ML and AI: cpe.iiitb.ac.in; Simplilearn + IITM Pravartak: simplilearn.com;
 *   Scaler: scaler.com; Analytics Vidhya (two programs): analyticsvidhya.com; Coursera: coursera.org
 * - Codebasics: codebasics.io/bootcamps; Masai + Vishlesan i-Hub IIT Patna: masaischool.com; HCL GUVI: guvi.in
 * Market figures: Taggd, AI engineer salary (21 Apr 2026) and Naukri JobSpeak via The Tribune / ANI (8 Sep 2026),
 * both read 9 Dec 2026. Learnbay facts: the program pages and course-city/course-ai.ts.
 */
const SLUG = "ai-course-fees-in-india";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const READ = "9 Dec 2026";
/* internal pages */
const PROGRAM = "/genai-and-agentic-ai-master-program";
const GENAI_SHORT = "/genai-agentic-ai-program";
const AI_ENG = "/ai-engineering-master-program";
const ML_PROGRAM = "/datascience/artificial-intelligence-certification-course";
const FDE = "/artificial-intelligence/forward-deployed-engineer-course";
const AI_HUB = "/datascience/india/artificial-intelligence-ai-course-training-india";
const DS_FEES = "/blogs/data-science-course-fees-in-india";
const AI_SALARY = "/blogs/ai-engineer-salary-in-india";
const DS_SALARY = "/blogs/data-scientist-salary-in-india";
const BEST_AI = "/blogs/best-ai-courses-in-india-compared";
const BEST_GENAI = "/blogs/best-generative-ai-agentic-ai-courses";
const BEST_ML = "/blogs/best-machine-learning-course-in-india";
const BEST_FDE = "/blogs/best-forward-deployed-engineer-courses-in-india";
/* official pages, read 9 Dec 2026 */
const IITM = "https://study.iitm.ac.in/ds/academics.html";
const BITS = "https://bits-pilani-wilp.ac.in/m-tech/artificial-intelligence-and-machine-learning.php";
const IISC_MTECH = "https://cce.iisc.ac.in/fee/";
const IITG = "https://www.iitg.ac.in/oes/odp/bsc";
const IISC_AGENTIC = "https://talentsprint.com/course/agentic-and-generative-ai-iisc";
const IISC_DL = "https://iisc.talentsprint.com/deeplearning/fee.html";
const IITD_GENAI = "https://home.iitd.ac.in/public/storage/uploads/Generative%20AI%20Batch%203%20Final_1785239982.pdf";
const IITMP = "https://iitmpravartak.emeritus.org/professional-certificate-programme-in-generative-ai-and-ml";
const IIITB = "https://cpe.iiitb.ac.in/executive-diploma-in-machine-learning-and-ai";
const SIMPLILEARN = "https://www.simplilearn.com/applied-generative-ai-course";
const SCALER = "https://www.scaler.com/ai-machine-learning-course/";
const AV_PINNACLE = "https://www.analyticsvidhya.com/genaipinnacle/";
const AV_AGENTIC = "https://www.analyticsvidhya.com/agenticaipioneer/";
const COURSERA_DL = "https://www.coursera.org/specializations/deep-learning";
const COURSERA_PLUS = "https://www.coursera.org/courseraplus";
const CODEBASICS = "https://codebasics.io/bootcamps";
const MASAI = "https://www.masaischool.com/program/iit-patna/ai-ml-advance";
const GUVI = "https://www.guvi.in/zen-class/artificial-intelligence-and-machine-learning-course/";
const TAGGD = "https://www.taggd.in/blogs/ai-engineer-salary/";
const JOBSPEAK = "https://www.tribuneindia.com/news/ai-roles/ai-ml-hiring-rises-31-pc-yoy-in-august-gcc-recruitment-grows-10-pc-naukri-jobspeak";
const COVER = `${ASSET}/images/blog/ai-course-fees-in-india-cover-1200.webp`;
const COVER_ALT = "AI course fees in India for 2027: GenAI, agentic AI and AI/ML courses compared on fee, GST, EMI and live hours";
/* headings */
const H_SHORT = "AI Course Fees in India: The Short Version";
const H_TYPE = "AI Course Fees by Course Type: 25 Published Fees";
const H_SPEC = "GenAI vs Agentic AI vs AI/ML: Why the Fees Differ";
const H_HOUR = "Cost per Live Hour: A Fairer Way to Compare";
const H_TIME = "How Long an AI Course Takes, and the Weekly Load";
const H_HIDDEN = "Costs Beyond the Fee: GST, Compute and Campus Days";
const H_PAY = "Paying for an AI Course: EMI, Employers and Loans";
const H_DISCOUNT = "Scholarships and Discounts on AI Courses";
const H_ROI = "What an AI Course Can Return";
const H_FLAGS = "Warning Signs on an AI Course Price Page";
const H_GOAL = "Matching the Fee to Your Goal";
/* ---------- top ---------- */
const intro = [
    quick("AI course fees in India start at ₹18,000 for a recorded bootcamp. Live GenAI and agentic AI programs cost ₹54,000 to ₹1.9 lakh. IIT and IISc certificates cost ₹1.95 lakh to ₹4.4 lakh with GST, and AI degrees then run ₹3.3 lakh to ₹9.6 lakh. Most career programs take 5 to 12 months."),
    p("We read the official pages of 25 AI, generative AI, agentic AI and AI/ML programs on 9 December 2026. Below, we list each fee by course type, what it buys in live hours and what else you pay."),
    p("One finding frames the rest: two programs with almost the same fee can differ fourfold in live teaching time. So this guide compares AI course fees per live hour, not by the headline alone."),
    {
        type: "table",
        head: ["At a glance", "Published figure"],
        rows: [
            ["Lowest live program fees", "₹54,000 (a Codebasics live bootcamp; Masai with IIT Patna, + GST)"],
            ["Typical GenAI or agentic AI career program", "₹1.4 lakh to ₹2 lakh with GST"],
            ["IIT and IISc certificates", "₹1.65 lakh to ₹3.72 lakh, plus 18% GST"],
            ["AI degrees (online)", "₹3,34,400 (BITS M.Tech) to ₹9,61,100 (IISc M.Tech)"],
            ["Duration", "8 weeks to 12 months for certificates; 2 to 4 years for degrees"],
            ["Learnbay GenAI and Agentic AI Master Program", "₹1,59,000 + GST, EMIs from ₹7,999 a month"],
        ],
        caption: `Fees as published on each official page, read ${READ}.`,
    },
];
const short = [
    h2(H_SHORT, "The short version"),
    quick("Expect ₹54,000 to ₹2 lakh for a live AI career program. An IIT or IISc certificate costs ₹1.95 lakh to ₹4.4 lakh with GST, and a degree ₹3.3 lakh or more. Self-paced subscriptions, however, cost least."),
    {
        type: "table",
        head: ["Course type", "Published fee range", "What the money mostly buys"],
        rows: [
            ["Self-paced specialisations", "From ₹2,099 a month (Coursera Plus)", "Video lessons and graded labs"],
            ["Bootcamps and short live courses", "₹18,000 to ₹63,720 with GST", "Weeks of live sessions on one skill"],
            ["Online platform programs", "₹69,999 to ₹3,99,000", "Longer syllabus, mentors, a partner certificate"],
            ["IIT and IISc executive certificates", "₹1,94,700 to ₹4,38,960 with GST", "An institute certificate and faculty sessions"],
            ["AI degrees", "₹3,34,400 to ₹9,61,100", "A formal M.Tech, BSc or PG diploma"],
            [`Learnbay (${a(PROGRAM, "GenAI and Agentic AI Master Program")})`, "₹1,59,000 + GST (₹1,87,620)", "400+ live hours, projects, placement support"],
        ],
        highlight: [5],
        caption: `Ranges built only from fees we could read on official pages on ${READ}. Where a page adds GST, the range shows the total at 18%.`,
    },
    p(`Still weighing AI against a data science route? Our ${a(DS_FEES, "data science course fees guide")} covers degrees, IIM programs and bootcamps on that side. It also gives the duration for each.`),
];
/* ---------- by course type ---------- */
const byType = [
    h2(H_TYPE, "Fees by course type"),
    quick("These are the fees of 25 named AI programs as their official pages showed them on 9 December 2026. We group them into degrees, IIT and IISc certificates, online platforms, bootcamps and Learnbay. So read the tax column before comparing rows."),
    p("Several of these cohorts had closed applications when we read them. Their fees, therefore, come from the latest published batch. Prices can also move between batches, so ask for the current figure in writing."),
    h3("AI Degrees: M.Tech, BSc and PG Diploma"),
    p("Online AI degrees from IITs, IISc and BITS cost ₹3 lakh to ₹10 lakh in total. But the cost spreads across two to four years. Most of these pages also do not mention GST."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Duration", "Format"],
        rows: [
            [`${ext(BITS, "BITS Pilani WILP")}: M.Tech Artificial Intelligence and Machine Learning`, "₹3,34,400 in all (₹78,600 a semester, plus ₹20,000 one-time)", "2 years", "Live online; exams at centres"],
            [`${ext(IITG, "IIT Guwahati")}: BSc (Hons) Data Science and AI`, "₹3,78,900 for 299 credits, including the ₹50,000 admission fee", "4 years (up to 8)", "Online, optional campus weeks"],
            [`${ext(IITM, "IIT Madras")}: PG Diploma in AI and ML`, "₹4,86,000 to ₹5,90,000, paid per course", "Variable", "Online, 12-week terms"],
            [`${ext(IITM, "IIT Madras")}: MTech in AI and ML`, "₹6,86,000 to ₹7,90,000, paid per course", "Within 8 years", "Online, 12-week terms"],
            [`${ext(IISC_MTECH, "IISc")}: Online M.Tech, AI stream`, "Anticipated ₹9,61,100 (₹22,500 a course credit)", "3 years", "Online"],
        ],
        caption: `Read on each official page on ${READ}. The IIT Madras figures apply to learners entering at the foundation level.`,
    },
    h3("IIT and IISc Executive Certificates in AI and GenAI"),
    p("These programs offer faculty time and an institute certificate. All four also add 18% GST, which on an IISc fee alone is more than ₹57,000."),
    {
        type: "table",
        head: ["Program", "Fee as published", "With 18% GST", "Duration and hours"],
        rows: [
            [`${ext(IITMP, "IITM Pravartak + Emeritus")}: Generative AI and ML`, "₹1,65,000 + GST", "₹1,94,700", "7 months, 8 to 10 hours a week"],
            [`${ext(IITD_GENAI, "IIT Delhi CEP")}: Certificate Programme in Generative AI`, "₹1,69,000 + 18% GST", "₹1,99,420", "6 months, 86 live hours"],
            [`${ext(IISC_AGENTIC, "IISc CCE + TalentSprint")}: Agentic and Generative AI`, "₹3,20,000 + GST (₹2,40,000 with waiver)", "₹3,77,600 (₹2,83,200)", "6 months, 105 hours, campus visits"],
            [`${ext(IISC_DL, "IISc + TalentSprint")}: Deep Learning`, "₹3,72,000 + GST", "₹4,38,960", "Not stated on the fee page"],
        ],
        caption: `Read on each official page or brochure on ${READ} (latest published batch).`,
    },
    h3("Online Platform Programs"),
    p("Platforms range from self-paced libraries to year-long live programs. Some quote prices with tax included, while others do not say. So convert everything to a tax-inclusive total first."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Duration", "Format"],
        rows: [
            [`${ext(COURSERA_DL, "Coursera")}: DeepLearning.AI Deep Learning Specialization`, `Through ${ext(COURSERA_PLUS, "Coursera Plus")}, ₹2,099 a month`, "3 months at 10 hours a week", "Self-paced"],
            [`${ext(AV_AGENTIC, "Analytics Vidhya")}: Agentic AI Pioneer Program`, "₹69,999 including taxes; EMI ₹6,999", "150+ hours", "Self-paced plus live workshops"],
            [`${ext(AV_PINNACLE, "Analytics Vidhya")}: GenAI Pinnacle Plus`, "₹94,999; GST not stated", "18 months of access", "Self-paced plus live workshops"],
            [`${ext(SIMPLILEARN, "Simplilearn + IITM Pravartak")}: Applied Generative AI`, "₹1,40,000 including taxes; EMI from ₹6,269", "5 months", "Live online weekends, 2-day campus visit"],
            [`${ext(IIITB, "IIIT Bangalore")}: Executive Diploma in ML and AI`, "₹3,10,000; EMI from ₹7,375; GST not stated", "12 months", "Live and recorded, online"],
            [`${ext(SCALER, "Scaler")}: AI and Machine Learning with Agentic AI`, "₹3,99,000; from ₹9,791 a month; GST not stated", "12 to 15 months", "Live sessions"],
        ],
        caption: `Read on each official page on ${READ}. Discount codes shown on some pages are left out.`,
    },
    h3("Bootcamps and Short Live Courses"),
    p("Bootcamps teach one job skill in weeks instead of months. They are the lowest-priced live option, so they work best for people who already code."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Duration", "Format"],
        rows: [
            [`${ext(CODEBASICS, "Codebasics")}: AI Engineering and Data Science Bootcamp 4.0`, "₹18,000 including taxes", "Not stated", "Recorded, lifetime access"],
            [`${ext(CODEBASICS, "Codebasics")}: Live AI Engineering Bootcamp`, "₹54,000 (tax not stated)", "12 weekends, 22 sessions", "Live cohort"],
            [`${ext(MASAI, "Masai + Vishlesan i-Hub, IIT Patna")}: Advanced Certification in AI and ML`, "₹54,000 + GST; EMI ₹7,631 x 9 including GST", "8 months", "Online"],
            [`${ext(CODEBASICS, "Codebasics")}: Live Forward Deployed Engineer Bootcamp`, "₹60,000 including taxes", "8 weeks, 16 live sessions", "Live cohort"],
            [`${ext(GUVI, "HCL GUVI")}: AI and Machine Learning Programme`, "Total not published; EMI from ₹11,585", "3 or 5 months, 120+ live hours", "Live online"],
        ],
        caption: `Read on each official page on ${READ}.`,
    },
    h3("Learnbay's AI Programs and Their Fees"),
    p(`Learnbay publishes every fee on its program pages. The ${a(PROGRAM, "GenAI and Agentic AI Master Program")} is the main AI track. The others, however, suit a narrower goal or a particular background.`),
    {
        type: "table",
        head: ["Learnbay program", "Fee", "With 18% GST", "Duration and teaching"],
        rows: [
            [a(PROGRAM, "GenAI and Agentic AI Master Program"), "₹1,59,000 + GST; EMIs from ₹7,999 a month", "₹1,87,620", "9 months, 400+ live hours, 3-year Flexi Pass"],
            [a(GENAI_SHORT, "GenAI and Agentic AI Program"), "₹1,20,000 + GST; no-cost EMI", "₹1,41,600", "5 months, 150+ live hours"],
            [a(AI_ENG, "AI Engineering Master Program"), "₹1,59,000 + GST; no-cost EMI", "₹1,87,620", "9 months, 300+ hours; 1 year of experience"],
            [a(ML_PROGRAM, "Generative AI and ML Program for Tech Professionals"), "₹1,59,000 + GST; no-cost EMI", "₹1,87,620", "9 months, 2-year Flexi Pass; 1 year of experience"],
            [a(FDE, "Forward Deployed AI Engineer Program"), "₹1,59,000 + GST; no-cost EMI", "₹1,87,620", "12 months, 400+ live hours"],
        ],
        highlight: [0],
        caption: "From the Learnbay program pages. No-cost EMI runs over 6, 9 or 12 months.",
    },
    p("The master program carries IBM, Microsoft and IIT Patna (Applied AI course completion) certificates. It also adds a capstone certificate, in batches of 25. So in comparisons we list it as Learnbay + IIT Patna + IBM."),
    {
        type: "demoCta",
        lead: "emi",
        title: "Is ₹1,59,000 + GST within your budget?",
        text: "EMIs on the master program start at ₹7,999 a month, with no-cost plans over 6, 9 or 12 months. So pick the plan that fits your salary cycle.",
        points: ["EMIs from ₹7,999 a month", "Total with GST in writing", "Scholarship check on your profile"],
        cta: "Get My EMI Plan",
    },
];
/* ---------- by specialisation ---------- */
const spec = [
    h2(H_SPEC, "GenAI vs agentic vs ML"),
    quick("Agentic AI and full AI/ML programs cost more than GenAI courses because they teach more engineering. Tool use, orchestration, evaluation and deployment take months. Prompt and RAG basics, by comparison, take weeks."),
    {
        type: "table",
        head: ["Specialisation", "What a full syllabus covers", "Published fees in this guide"],
        rows: [
            ["Generative AI", "LLMs, prompting, RAG, fine-tuning, image models", "₹1,40,000 (Simplilearn) to ₹1,99,420 (IIT Delhi, with GST)"],
            ["Agentic AI", "Agents, tool use, MCP, multi-agent systems, evaluation", "₹69,999 (Analytics Vidhya, self-paced) to ₹3,77,600 (IISc, with GST)"],
            ["AI and machine learning", "Statistics, ML, deep learning, then GenAI", "₹54,000 + GST (Masai) to ₹3,99,000 (Scaler)"],
            ["Forward deployed engineering", "Agents and deployment plus client delivery", "₹60,000 (Codebasics bootcamp) to ₹1,87,620 (Learnbay, with GST)"],
            ["AI degrees", "Theory, research methods and electives", "₹3,34,400 to ₹9,61,100"],
        ],
        caption: `Our grouping of the fees in this guide, read on official pages on ${READ}.`,
    },
    p("A short, low-priced GenAI course is often a good buy if you only use LLMs at work. However, it falls short if the goal is an AI engineer job, because interviews test agents, retrieval and deployment."),
    p(`For the difference in skills instead of price, read our explainer on ${a("/blogs/agentic-ai-vs-generative-ai", "agentic AI versus generative AI")}. The guide to ${a("/blogs/ai-vs-machine-learning", "how AI and machine learning differ")} also helps.`),
];
/* ---------- cost per live hour ---------- */
const perHour = [
    h2(H_HOUR, "Cost per live hour"),
    quick("Divide the tax-inclusive fee by the live hours in the timetable. On that measure, published AI programs range from under ₹500 to about ₹3,600 an hour. Price per hour also tracks the brand more than the syllabus."),
    {
        type: "table",
        head: ["Program", "Fee with GST", "Hours published", "Cost per hour"],
        rows: [
            ["Learnbay GenAI and Agentic AI Master Program", "₹1,87,620", "400+ live", "₹469 or less"],
            ["Learnbay Forward Deployed AI Engineer Program", "₹1,87,620", "400+ live", "₹469 or less"],
            ["Learnbay GenAI and Agentic AI Program", "₹1,41,600", "150+ live", "₹944 or less"],
            ["IIT Delhi CEP: Generative AI", "₹1,99,420", "86 live", "₹2,319"],
            ["IISc + TalentSprint: Agentic and Generative AI", "₹3,77,600", "105", "₹3,596"],
            ["Analytics Vidhya: Agentic AI Pioneer", "₹69,999", "150+, mostly self-paced", "₹467 or less, not live"],
        ],
        highlight: [0],
        caption: `Our arithmetic on fees and hours published on each official page, read ${READ}. Programs that publish no hour total are left out.`,
    },
    p("Live hours are not the only thing that matters. Still, they are the costliest thing a provider gives you, and the easiest to verify. So ask every provider for the timetable with hours, not the total hours of content."),
    p("Self-paced hours also belong in a separate column. For example, the Analytics Vidhya figure looks close to Learnbay's per hour. But most of those hours are self-paced, with live workshops on top instead of live classes throughout."),
    note("How to read this table", "A premium per hour can still be worth paying if the certificate itself moves your career, for example into research or senior management. For an engineering job, though, practice with feedback usually matters more."),
    h3("Why a Low Fee Is Not the Same as Value"),
    p("A lower fee can still cost you more. What matters is what the fee buys: live teaching, reviewed projects and career support with clear terms. So judge an AI course on cost per live hour and outcomes."),
    {
        type: "ul",
        items: [
            "<strong>Live help when you are stuck.</strong> Mostly recorded courses leave you alone with a broken agent at midnight.",
            "<strong>Projects someone reviews.</strong> Interviewers probe your project. Without a mentor's review, the weak spots show up there first.",
            "<strong>Career support in writing.</strong> Mock interviews, referrals and interview terms matter more than a logo on the certificate.",
            "<strong>Time to finish.</strong> Short access means a missed month is lost. A longer pass, by contrast, lets you rejoin a later batch.",
        ],
    },
    {
        type: "table",
        head: ["What the Learnbay fee buys", "GenAI and Agentic AI Master Program"],
        rows: [
            ["Live teaching", "400+ live hours over 9 months, about ₹469 an hour or less with GST"],
            ["Batch size", "25 seats per batch, with live mentors"],
            ["Projects", "A deployed GenAI app, a RAG assistant, AI agents, capstones and AI Co-Lab projects with 30+ AI startups"],
            ["Access", "3-year Flexi Pass to rejoin any live batch"],
            ["Certificates", "IBM, Microsoft, IIT Patna (Applied AI course completion) and a capstone certificate"],
            ["Career support", "Portfolio review, resume rebuild, mock interviews, referrals to 350+ hiring partners and assured AI job interviews, for 1 year after the course"],
            ["Payment", "₹1,59,000 + GST, EMIs from ₹7,999 a month"],
        ],
        caption: "From the Learnbay program page and course facts. No course can guarantee a job. Learnbay is rated 4.7 on Google, with 35,000+ learners since 2015.",
    },
    p("Learnbay alumni also report a 129%* average salary hike (*self-reported and indicative). Even so, Learnbay is not the right pick for everyone. For a research career, an M.Tech from an IIT, IISc or BITS fits better."),
    p("Likewise, if you only need to use GenAI tools at work, a shorter GenAI course will cost you less."),
];
/* ---------- duration ---------- */
const time = [
    h2(H_TIME, "Duration"),
    quick("AI bootcamps last 8 to 12 weeks, and GenAI certificates 5 to 7 months. Full AI/ML and agentic AI programs then take 8 to 15 months, and degrees 2 to 4 years. Budget 8 to 10 hours a week."),
    {
        type: "table",
        head: ["Length", "Examples from this guide", "Who it suits"],
        rows: [
            ["8 to 12 weeks", "Codebasics live bootcamps", "Developers adding one skill"],
            ["5 to 7 months", "Simplilearn Applied GenAI, IIT Delhi GenAI, IITM Pravartak, IISc Agentic AI, Learnbay GenAI and Agentic AI Program", "Professionals who need GenAI at work"],
            ["8 to 9 months", "Masai with IIT Patna, Learnbay GenAI and Agentic AI Master Program", "Career switchers into AI engineering"],
            ["12 to 15 months", "IIIT Bangalore, Scaler, Learnbay FDE Program", "Engineers moving into senior AI roles"],
            ["2 to 4 years", "BITS M.Tech, IISc M.Tech, IIT Guwahati BSc, IIT Madras", "Those who need a formal degree"],
        ],
        caption: `Durations as published on each official page, read ${READ}.`,
    },
    p(`Learnbay's master program runs weekday batches Monday to Thursday, 8:00 to 10:30 PM IST. Weekend batches run 8:00 AM to 12:00 PM IST. New to the field? Then our ${a("/blogs/how-to-become-an-ai-engineer", "AI engineer roadmap")} shows the order to learn things in.`),
];
/* ---------- hidden costs ---------- */
const hidden = [
    h2(H_HIDDEN, "Hidden costs"),
    quick("Budget for 18% GST where it applies, plus application fees and model API and GPU usage for projects. Then add optional campus days and the laptop you study on. On an IISc certificate, for example, GST alone is ₹57,600."),
    {
        type: "table",
        head: ["Cost", "Where it shows up", "Published example"],
        rows: [
            ["18% GST", "IIT, IISc and most private programs", "IIT Delhi: ₹30,420 on a ₹1,69,000 fee"],
            ["Application or test fee", "Institute programs", "IISc + TalentSprint ₹2,000; IIT Delhi ₹1,000 + GST; IIT Guwahati ₹1,000 plus a ₹3,000 qualifier"],
            ["Deposits and yearly fees", "Degrees", "IISc M.Tech: ₹3,700 a year and two refundable ₹7,500 deposits"],
            ["Campus immersion", "Executive certificates", "Optional visits at IIT Delhi and IITM Pravartak; travel and stay are yours"],
            ["Model APIs and GPUs", "GenAI and agentic projects", "Rarely priced on fee pages; ask who pays"],
        ],
        caption: `As published on each official page or brochure, read ${READ}.`,
    },
    p("Compute is the cost unique to AI courses. Calling a paid LLM API, fine-tuning a model or running a GPU notebook can cost money each month. So ask whether the course includes credits before you enrol."),
    p("A refund window also has a price. For example, IIT Delhi's GenAI brochure offers an 80% refund if you withdraw within 15 days. Learnbay also publishes its refund and cancellation policy. Read the terms before the first payment."),
];
/* ---------- paying ---------- */
const pay = [
    h2(H_PAY, "EMI and sponsorship"),
    quick("Most AI programs offer EMIs through lending partners, from about ₹6,000 to ₹11,600 a month. Employer sponsorship and education loans are also options."),
    {
        type: "table",
        head: ["Program", "Monthly figure as published"],
        rows: [
            ["Simplilearn + IITM Pravartak: Applied GenAI", "From ₹6,269"],
            ["Analytics Vidhya: Agentic AI Pioneer", "₹6,999"],
            ["IIIT Bangalore: Executive Diploma in ML and AI", "From ₹7,375"],
            ["Masai + Vishlesan i-Hub, IIT Patna", "₹7,631 for 9 months, GST included"],
            ["Learnbay: GenAI and Agentic AI Master Program", "From ₹7,999, no-cost over 6, 9 or 12 months"],
            ["Scaler: AI and ML with Agentic AI", "From ₹9,791"],
            ["IISc + TalentSprint: Agentic and Generative AI", "From ₹10,168"],
            ["HCL GUVI: AI and ML Programme", "From ₹11,585"],
        ],
        highlight: [4],
        caption: `As published on each official page, read ${READ}. Sorted by monthly figure; tenures differ, so compare totals too.`,
    },
    p("A monthly figure means little without the number of months. For instance, a lower EMI over a longer tenure can cost more once you add interest or processing fees. That holds unless the plan is genuinely no-cost."),
    h3("Getting Your Employer to Pay"),
    {
        type: "ol",
        items: [
            "First, find your company's learning or certification policy before you talk to anyone.",
            "Next, pick a program whose projects match a problem your team already has.",
            "Then show the tax-inclusive total and the weekly time it needs.",
            "Also offer a short write-up or demo of your capstone to the team.",
            "Finally, ask whether a service bond applies, and for how long.",
        ],
    },
    p("Education loans can also fund longer programs. Interest on a loan for higher education may qualify for a Section 80E deduction under the old tax regime. Still, check with your tax adviser whether a certificate course counts."),
    {
        type: "demoCta",
        lead: "emi",
        title: "Want a fee plan you can show your manager?",
        text: "Get the master program fee with GST, a no-cost EMI schedule and the weekly time commitment, ready to share.",
        points: ["Fee and GST breakdown", "No-cost EMI schedule", "Weekly hours in writing"],
        cta: "Get My Fee Breakdown",
    },
];
/* ---------- discounts ---------- */
const discount = [
    h2(H_DISCOUNT, "Scholarships"),
    quick("Few AI programs publish scholarships. IIT Madras offers income-based fee waivers, and IISc publishes a fee with waiver. Learnbay also offers up to 25% scholarship on profile review, plus group discounts. IIT Guwahati, however, says no waivers are available."),
    {
        type: "table",
        head: ["Provider", "What the page publishes"],
        rows: [
            ["IIT Madras", "Fee waivers of up to 75% by category and family income, for learners in India"],
            ["IISc + TalentSprint", "₹2,40,000 with waiver against ₹3,20,000 (both + GST)"],
            ["Analytics Vidhya", "20% off with published discount codes"],
            ["IIT Guwahati", "Scholarships and fee waivers not available"],
            ["Learnbay GenAI and Agentic AI Master Program", "Up to 25% scholarship on profile review; 15% to 20% early-bird; group discounts of 5% for 2, 8% for 3 and up to 10% for 4 or more"],
        ],
        highlight: [4],
        caption: `As published on each official page, read ${READ}.`,
    },
    p("Group discounts are the easiest saving to plan. When colleagues enrol together at Learnbay, each fee can drop by 5% to 10%. The study group then helps everyone finish."),
];
/* ---------- ROI ---------- */
const roi = [
    h2(H_ROI, "ROI"),
    quick("A ₹1.9 lakh AI course pays back in a year if it adds about ₹2 lakh to yearly pay. For context, Taggd puts mid-level AI engineers at ₹12-30 LPA and GenAI engineers at ₹18-35 LPA."),
    {
        type: "stats",
        cols: 3,
        items: [
            { value: "₹18-35 LPA", text: "GenAI or LLM engineer pay at 3 to 6 years' experience; ₹8-12 LPA for freshers.", source: `${ext(TAGGD, "Taggd")}, Apr 2026` },
            { value: "31%", text: "Year-on-year rise in AI/ML hiring in India in August 2026.", source: `Naukri JobSpeak, via ${ext(JOBSPEAK, "The Tribune")}, Sep 2026` },
            { value: "129%*", text: "Average salary hike reported by Learnbay alumni.", source: "Learnbay, self-reported and indicative" },
        ],
    },
    p("The Taggd and Naukri figures describe the market, not any course's results. The Learnbay figure, however, comes from alumni reports and is indicative. So past results do not guarantee yours."),
    {
        type: "table",
        head: ["Step", "Illustration"],
        rows: [
            ["Course cost with GST (Learnbay master program)", "₹1,87,620"],
            ["Salary before (example: a developer)", "₹10,00,000 a year"],
            ["Salary after a move into AI engineering (example)", "₹14,00,000 a year"],
            ["Extra pay a month before tax", "About ₹33,333"],
            ["Months to earn back the fee", "About 6"],
        ],
        caption: "Round numbers for illustration, not a Learnbay outcome. Use your own salary figures.",
    },
    p(`At the same raise, though, a ₹4.4 lakh certificate takes about 13 months to recover. Our ${a(AI_SALARY, "AI engineer salary guide")} breaks pay down by role, city tier and experience. The ${a(DS_SALARY, "data scientist salary guide")} then covers the data side.`),
];
/* ---------- warning signs ---------- */
const flags = [
    h2(H_FLAGS, "Warning signs"),
    quick("Be careful when an AI course charges career-program prices for prompt tips. The same goes for agents without tool use, a missing deployment module, or GPU and API costs left to you."),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Prompting sold as AI engineering.", html: "Prompt skills are useful, but they do not justify a ₹1.5 lakh fee on their own.", cross: true },
            { title: "\"Agentic\" in the title, no agents in the modules.", html: "So look for tool calling, MCP, multi-agent orchestration and agent evaluation by name.", cross: true },
            { title: "No deployment or LLMOps module.", html: "A model that never leaves a notebook will not survive an AI engineer interview.", cross: true },
            { title: "A tool list that stops before RAG.", html: "If retrieval, vector databases and evaluation are missing, then the syllabus is dated.", cross: true },
            { title: "Compute costs left to you.", html: "Ask who pays for API calls and GPUs in projects.", cross: true },
            { title: "Hours of content, not hours of teaching.", html: "Recorded libraries inflate hour counts, so ask for the live timetable.", cross: true },
            { title: "A job guarantee.", html: "No AI course can promise an offer. Instead, read what the support actually includes.", cross: true },
        ],
    },
    {
        type: "skillGapCta",
        title: "Which of these modules do you actually need?",
        text: "Take a 10-minute online test of your AI skills before you pay for a syllabus. That way, the fee goes on what you are missing.",
        cta: "Check Your AI Skill Gap",
        formLocation: "blog_ai_fees_skillgap",
    },
];
/* ---------- by goal ---------- */
const goal = [
    h2(H_GOAL, "Fee by goal"),
    quick("Managers can stop at a GenAI course. Developers and data professionals, however, get most from a ₹1.4 lakh to ₹2 lakh live program with agents and deployment. Only research careers need degree prices."),
    {
        type: "table",
        head: ["Your goal", "Sensible spend", "What to look for"],
        rows: [
            ["Use GenAI tools well at work", "Up to ₹1.4 lakh", "Hands-on prompting, RAG basics, automation"],
            ["Move from software development into AI engineering", "₹1.4 lakh to ₹2 lakh", "Agents, MCP, evaluation, LLMOps, deployment"],
            ["Move from data or analytics into AI", "₹1.4 lakh to ₹2 lakh", "ML foundations, GenAI, real projects"],
            ["Fresher starting AI", "₹54,000 to ₹1.9 lakh", "Python from zero, mentor support, structured projects"],
            ["Client-facing AI delivery", "About ₹1.9 lakh", "Deployment, security and client delivery modules"],
            ["Research or teaching", "₹3.3 lakh to ₹9.6 lakh", "An M.Tech or PG diploma from an IIT, IISc or BITS"],
        ],
        caption: "Our guidance, built on the published fees in this guide.",
    },
    p(`Before choosing on price, see how programs rank on syllabus and placement in our ${a(BEST_AI, "comparison of AI courses in India")}. The ${a(BEST_GENAI, "generative and agentic AI course rankings")} also help.`),
    p(`We also rank machine learning tracks in the ${a(BEST_ML, "machine learning course comparison")}. Client-facing roles then appear in the ${a(BEST_FDE, "FDE course comparison")}.`),
    p(`Finally, Learnbay's ${a(AI_HUB, "AI Course in India")} page has batch timings, the full syllabus and counselling options for the master program.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Ready to see your exact AI course fee?",
        text: "One call gives you the master program total with GST and the EMI from ₹7,999 a month. You also learn whether you qualify for a scholarship.",
        points: ["Exact total with GST", "EMI over 6, 9 or 12 months", "Scholarship eligibility"],
        cta: "Get My Fee & EMI Plan",
    },
];
/* ---------- interlinks panel ---------- */
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Guides",
            items: [
                { label: "AI Engineer Salary in India", href: AI_SALARY },
                { label: "Data Science Course Fees in India", href: DS_FEES },
                { label: "Data Scientist Salary in India", href: DS_SALARY },
                { label: "How to Become an AI Engineer", href: "/blogs/how-to-become-an-ai-engineer" },
                { label: "AI Projects", href: "/blogs/ai-projects" },
                { label: "Agentic AI vs Generative AI", href: "/blogs/agentic-ai-vs-generative-ai" },
                { label: "AI vs Machine Learning", href: "/blogs/ai-vs-machine-learning" },
            ],
        },
        {
            title: "Comparisons",
            items: [
                { label: "AI Courses in India, Compared", href: BEST_AI },
                { label: "Generative and Agentic AI Courses", href: BEST_GENAI },
                { label: "Machine Learning Courses in India", href: BEST_ML },
                { label: "FDE Courses in India", href: BEST_FDE },
                { label: "Choosing an AI Course with Placement", href: "/blogs/how-to-choose-best-ai-course-in-india-with-placement" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI and Agentic AI Master Program", href: PROGRAM },
                { label: "AI Engineering Master Program", href: AI_ENG },
                { label: "GenAI and ML for Tech Professionals", href: ML_PROGRAM },
                { label: "AI Course in India", href: AI_HUB },
            ],
        },
    ],
};
/* ---------- FAQ ---------- */
const FAQ = [
    {
        q: "What is the fee for an AI course in India?",
        a: "Live AI career programs cost about ₹54,000 to ₹2 lakh. IIT and IISc certificates, however, cost ₹1.95 lakh to ₹4.4 lakh with GST. Online AI degrees run ₹3.3 lakh to ₹9.6 lakh, and Learnbay's master program is ₹1,59,000 + GST.",
    },
    {
        q: "How much does a generative AI course cost in India?",
        a: "Live generative AI certificates cost ₹1,40,000 including taxes (Simplilearn with IITM Pravartak) to ₹1,69,000 + GST (IIT Delhi CEP). Shorter bootcamps cost less, and self-paced libraries less again. But they also teach fewer live hours.",
    },
    {
        q: "What does an agentic AI course cost?",
        a: "Published fees start at ₹69,999 for Analytics Vidhya's mostly self-paced Agentic AI Pioneer Program. They then rise to ₹3,20,000 + GST at IISc. Learnbay's master program, with 400+ live hours, costs ₹1,59,000 + GST.",
    },
    {
        q: "How long does an AI course take?",
        a: "Bootcamps take 8 to 12 weeks, and GenAI certificates 5 to 7 months. Full AI/ML or agentic AI programs then take 8 to 15 months, and degrees 2 to 4 years. Learnbay's master program, for instance, runs 9 months.",
    },
    {
        q: "Are IIT and IISc AI courses worth their higher fees?",
        a: "Yes, if the institute's name matters for your goal, such as research or leadership. Per live hour, however, they cost more: about ₹2,319 at IIT Delhi and ₹3,596 at IISc. Learnbay, by comparison, works out to ₹469 or less.",
    },
    {
        q: "What is the fee of Learnbay's AI course?",
        a: "The GenAI and Agentic AI Master Program costs ₹1,59,000 + 18% GST, or ₹1,87,620 in total. No-cost EMIs start at ₹7,999 a month over 6, 9 or 12 months. A profile review can also unlock up to 25% scholarship.",
    },
    {
        q: "Can I pay for an AI course in EMI?",
        a: "Yes. Most providers offer monthly plans through lending partners, from about ₹6,269 to ₹11,585 a month on published pages. Still, check the tenure, any processing fee and whether the plan is truly no-cost before signing.",
    },
    {
        q: "Do AI courses charge extra for GPUs or API credits?",
        a: "Fee pages rarely mention compute. Yet GenAI and agentic projects may call paid model APIs or need GPU time. So ask whether the course includes credits and who pays if you exceed them.",
    },
    {
        q: "Can a fresher or non-programmer join a paid AI course?",
        a: "Yes, if the course starts from Python basics. Learnbay's master program, for example, has no prerequisites and extra mentor support for freshers and non-IT learners. Others, such as Learnbay's AI Engineering Master Program, ask for a year of work experience.",
    },
];
/* ---------- the article ---------- */
const body = [...intro, ...short, ...byType, ...spec, ...perHour, ...time, ...hidden, ...pay, ...discount, ...roi, ...flags, ...goal, panel];
export const article = {
    slug: SLUG,
    layout: "v2",
    // 52 characters
    title: "AI Course Fees in India 2027: GenAI, Agentic AI & ML",
    // 155 characters
    description: "AI course fees in India for GenAI, agentic AI and AI/ML, from 25 official pages: IIT, IISc, platforms and bootcamps, plus cost per hour, EMI, GST and ROI.",
    canonical: URL,
    ogImage: COVER,
    keywords: "ai course fees, ai course fees in india, generative ai course fees, agentic ai course fees, ai ml course fees, artificial intelligence course cost",
    h1: "AI Course Fees in India (2027): GenAI, Agentic AI and AI/ML Compared",
    h1Highlight: "GenAI, Agentic AI and AI/ML",
    eyebrow: "Course guides · Fees · 2027",
    category: "Artificial intelligence, Course fees",
    standfirst: "We read the official pages of 25 AI programs on 9 December 2026, from IIT and IISc certificates to bootcamps. Here is every published fee, its cost per live hour and its payback time.",
    caption: null,
    facts: [
        { value: "25", label: "AI programs, fees read on 9 Dec 2026", href: `#${slug(H_TYPE)}` },
        { value: "₹469-3,596", label: "cost per live hour, with GST", href: `#${slug(H_HOUR)}` },
        { value: "5-12 months", label: "typical certificate length", href: `#${slug(H_TIME)}` },
        { value: "31%", label: "rise in AI/ML hiring, Aug 2026", href: `#${slug(H_ROI)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-17T00:00:00+05:30",
    modified: "2026-12-17T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "GenAI and Agentic AI Master Program",
        meta: "9 months · 400+ live hours · IBM, Microsoft and IIT Patna certification · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 4 }],
    finalCta: {
        title: "Get your AI course fee, EMI and scholarship check",
        text: "In one short call, a counsellor shares the total with GST and an EMI plan from ₹7,999 a month. You also learn if your profile qualifies for a scholarship.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "AI Course Fees in India",
    disclosure: "Learnbay publishes this guide and includes its own programs. Every other fee comes from the provider's official page or brochure as we read it on 9 December 2026.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fees by type", href: `#${slug(H_TYPE)}` },
        { label: "Per live hour", href: `#${slug(H_HOUR)}` },
        { label: "EMI", href: `#${slug(H_PAY)}` },
        { label: "ROI", href: `#${slug(H_ROI)}` },
    ],
    itemList: null,
    liveLdTypes: [],
    related: ["ai-engineer-salary-in-india", "data-science-course-fees-in-india", "best-ai-courses-in-india-compared"],
    next: null,
    blocks: body,
    leads: {
        program: "GenAI and Agentic AI Master Program",
        compared: 1,
        emiLead: "A counsellor calls you with the GenAI and Agentic AI Master Program fee, GST and a no-cost EMI plan from ₹7,999 a month.",
        roi: {
            submit: "Get My AI Salary & ROI",
            intent: "genai-salary-roi",
            formLocation: "blog_ai_fees_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI salary band for your experience and the course ROI.",
            title: "See your AI salary band and course ROI",
        },
        heroTitle: "Want the exact fee and EMI for your profile?",
    },
    faq: { heading: "AI Course Fees: Your Questions Answered", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
