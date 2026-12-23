import { ASSET } from "@/v3/lib/asset";
import { addInterlinks } from "../blog-interlinks";
import { LEADS, PARTNER_LOGOS } from "../comparison-blog-kit";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * /blogs/best-ai-courses-in-mumbai (new, 9 Dec 2026; course-city plan, seo-plan/COURSE-CITY-BLOG-PLAN-2026-12-09.md).
 * Brief: seo-plan/build/briefs/COURSE-BLOG-BRIEF.md. Structure after pilot/fde-pune-blog.ts, AI comparison voice after
 * compare-ai-pune.ts and data/best-ai-courses-in-pune.json; every line of prose is this blog's own.
 *
 * Keyword split: this blog owns "best ai courses in mumbai" (110/month, Keyword Owners sheet). The AI Mumbai city page
 * (CITY) owns "AI course / courses / training / institute / classes / fees in Mumbai"; no heading here uses those
 * phrases, and the city page is linked once near the top and once in the closing section with its own anchor.
 *
 * Local-first: the reviews are Learnbay and the institutes whose official pages show a Mumbai classroom for
 * an AI program. Mumbai institutions that teach AI online (IIT Bombay, IIM Mumbai) and C-DAC Mumbai are described in
 * their own section and not ranked; national online programs are left to the India comparison blog.
 *
 * Official pages read on 9 Dec 2026:
 * - Boston Institute of Analytics, Generative AI & Agentic AI Development (Andheri page; branch pages for Goregaon West,
 *   Vikhroli and Dombivli carry the same course): 4, 6 or 10 months, 200+ hours, no fee shown, no-cost EMI, classroom
 *   and blended online, dual certification, 360° career support, 350+ corporate partners, "Rated 4.9/5 by 15k+ Students".
 * - Imarticus Learning, Postgraduate Program in Data Science and Analytics with GenAI: 6 months weekdays / 10 months
 *   weekends, ₹1,89,900 incl. taxes, classroom / live online, NSDC certification, "100% Job Assurance", "10 guaranteed
 *   interviews"; Mumbai centre (imarticus.org/mumbai): 5th Floor, B-Wing, Kaledonia, Sahar Rd, Andheri East.
 * - DataMites, Artificial Intelligence course in Mumbai: 8 months (5 months training, 3 months internship and projects),
 *   160 classroom hours, classroom ₹1,00,598 (list ₹1,54,000), live virtual ₹94,809, blended ₹67,026, taxes not stated;
 *   centre at Crescent Plaza, Teli Gali, Andheri East; IABAC and NASSCOM certification; "4.9 (16,492) reviews".
 * - SevenMentor, Artificial Intelligence course in Mumbai: 2.5 to 3 months on weekdays (FAQ: 2-6 months), ₹45,000 to
 *   ₹50,000, Dadar East branch, classroom / live online / hybrid, classical AI syllabus, no guarantee.
 * - IIDE, AI courses in Mumbai: 3 months offline (Monday, Wednesday, Friday), ₹1,20,000 (taxes not stated), no coding,
 *   generative AI tools, agent workflows and vibe coding, IIDE + NASSCOM certification; campus (iide.co/contact-us):
 *   Andheri Girls' Education Society, S. V. Road, Andheri West.
 * - IIM Mumbai Open MDP, Agentic AI & LLMs for Strategic Impact: 5-day online MDP, 30 hours, weekends, fee not shown.
 * - C-DAC Mumbai centre page: PG-DAC and PG-DBDA at Juhu and Kharghar; no AI diploma listed.
 * - upGrad AI Pro (offline centres): Mumbai not among the listed cities.
 * - IIT Bombay Certificate in Generative AI (Technocraft Centre for Applied AI, with Great Learning): Deccan Chronicle,
 *   9 Jan 2026 (the Great Learning page refused automated reading on 9 Dec 2026, so no fee is given here).
 * Added on 10 Dec 2026 (audit, AUDIT-FIX-BRIEF.md), official pages read that day:
 * - ITvedant, Data Science & Analytics with AI (itvedant.com/data-science-and-ai): 6 months, 280+ live session hours,
 *   classroom and online; MMR centres incl. Andheri East, Dadar East, Borivali, Thane, Vashi, Kalyan, Panvel, Vasai;
 *   no fee shown; ITvedant, IBM and NSDC certificates; 3,500+ placed and 5,000+ hiring companies stated; its page says
 *   the internship does not by itself guarantee a job; batches capped at 20; 4.7 from 6,584 reviews (Google, per its
 *   FAQ); ML and deep learning (TensorFlow), no RAG, agents, fine-tuning, MCP or LLMOps named. Ranked 6th.
 * - Checked, not ranked: ExcelR Gen AI and Agentic AI (Mumbai page; no Mumbai address on it, 6 months, 240 hours of
 *   which 140 live, no fee); FITA Academy Generative AI (Mumbai page; no Mumbai branch listed, 60 days, no fee);
 *   360DigiTMG (Mumbai page shows a Hyderabad address only); Learners Ink GenAI and LLM certification (4 days, 40
 *   hours, ₹1,89,000 early bird / ₹2,19,000 + 18% GST, venue not named); QuasTech (no AI course page found); upGrad
 *   Mumbai offline centre URL returned 404. Zell Education and Henry Harvin refused automated reading (nothing stated).
 * - Competitor placement labels are now attributed flatly, not quoted; cost-per-live-hour and depth-for-interviews
 *   sections added; prose tightened for readability.
 * Learnbay facts: course-ai.ts, the AI Mumbai city page (ai-mumbai.ts) and the brief. Market facts: the sources the AI
 * Mumbai city page read on 9 Dec 2026 (listed in ai-mumbai.ts); they describe the market, never Learnbay outcomes.
 */
const SLUG = "best-ai-courses-in-mumbai";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/genai-and-agentic-ai-master-program";
const CITY = "/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai";
const INDIA_BLOG = "/blogs/best-ai-courses-in-india-compared";
const FDE_INDIA_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-india";
const FDE_INDIA_PAGE = "/artificial-intelligence/forward-deployed-engineer-course-in-india";
const DS_MUMBAI = "/datascience/mumbai/data-science-course-training-in-mumbai";
const ML_MUMBAI = "/datascience/mumbai/machine-learning-course-training-in-mumbai";
const COVER = `${ASSET}/images/blog/best-ai-courses-in-mumbai-cover-1200.webp`;
const COVER_ALT = "Comparing AI programs taught in Mumbai on syllabus, fees, placement and classroom access";
const READ = "9 December 2026";
// official program pages, read 9 Dec 2026
const BIA = "https://bostoninstituteofanalytics.org/india/mumbai/andheri/school-of-technology-ai/generative-ai-agentic-ai-development/";
const IMARTICUS = "https://imarticus.org/postgraduate-program-in-data-science-analytics/";
const IMARTICUS_MUMBAI = "https://imarticus.org/mumbai";
const DATAMITES = "https://datamites.com/artificial-intelligence-course-training-mumbai/";
const SEVENMENTOR = "https://www.sevenmentor.com/artificial-intelligence-course-in-mumbai";
const IIDE = "https://iide.co/ai-courses/mumbai/";
const IIDE_CONTACT = "https://iide.co/contact-us/";
const IIM_MUMBAI = "https://iimmumbai.ac.in/open-mdp/program-details/125";
const CDAC_MUMBAI = "https://www.cdac.in/index.aspx?id=MB";
const UPGRAD_OFFLINE = "https://www.upgrad.com/offline-centres/advanced-certificate-in-generative-ai-and-agentic-ai";
const IITB_NEWS = "https://www.deccanchronicle.com/education/iit-bombay-launches-certificate-in-generative-ai-1929440";
// read 10 Dec 2026 (audit pass)
const ITVEDANT = "https://www.itvedant.com/data-science-and-ai";
const EXCELR_MUM = "https://www.excelr.com/gen-ai-and-agentic-ai-course-in-mumbai";
const FITA_MUM = "https://www.fita.in/generative-ai-course-in-mumbai/";
const LEARNERSINK = "https://www.learnersink.com/data-ai/generative-ai-and-llm-applied-certification-training-course-mumbai-india";
// market sources (read 9 Dec 2026 for the AI Mumbai city page; see ai-mumbai.ts)
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
const ZINNOV = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
const JPM = "https://www.outlookbusiness.com/corporate/jpmorgan-to-add-1000-tech-roles-at-india-gcc-despite-ai-driven-workforce-gains";
const ANAROCK = "https://anarock.com/blogs/gcc-india-how-global-capability-centres-are-reshaping-commercial-real-estate-demand";
const WMEDIA = "https://w.media/?p=38648";
const COLT = "https://indianinfrastructure.com/2026/10/16/colt-dcs-and-rmz-begin-construction-of-third-data-centre-in-mumbai/";
const MAHA = "https://analyticsindiamag.com/ai-news/maharashtra-approves-ai-policy-2026-with-10000-crore-investment-targets-15-lakh-jobs";
const METRO3 = "https://www.freepressjournal.in/mumbai/mumbai-metro-line-3-becomes-fully-operational-promises-faster-sustainable-commute-across-city";
const APNA = "https://cxotoday.com/media-coverage/apna-report-satellite-markets-drive-44-of-mmrs-bfsi-jobs-in-fy26/";
const SEBI = "https://yourstory.com/2026/11/sebi-issue-ai-usage-guidelines-investor-protection";
const FLEXIPLE = "https://flexiple.com/salary/artificial-intelligence-engineer/mumbai";
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
const LEARNBAY = {
    title: "1. Learnbay + IIT Patna: GenAI and Agentic AI Master Program",
    short: "Learnbay",
    provider: "Learnbay + IIT Patna",
    program: "GenAI and Agentic AI Master Program",
    page: { href: PROGRAM, label: "learnbay.co", internal: true },
    duration: "9 months, 400+ live hours",
    fee: "₹1,59,000 + GST",
    total: "₹1,87,620 with 18% GST",
    feeSort: 159000,
    centre: "Churchgate (Apeejay House): optional classroom labs and counselling visits",
    format: "Live online, weekday evenings or weekend mornings, plus optional lab sessions",
    cert: "Microsoft, IIT Patna (Applied AI course completion) and a capstone certificate",
    placement: "Assured AI job interviews, referrals to 350+ hiring partners",
    placementWhat: "Assured AI job interviews, referrals across 350+ hiring partners, mock interviews, a resume rebuild and a mentor-reviewed portfolio, for 1 year after the course; no job guarantee",
    grid: ["Yes, ML, deep learning, NLP", "Yes, multimodal and Graph RAG", "Yes, LoRA and QLoRA", "Yes, AutoGen, CrewAI, LangGraph", "Yes, MCP, ACP and A2A", "Yes", "Yes, a 1-month module", "Yes, a 2-week module"],
    rating: "4.7 on Google (2,599 reviews); 4.5 on Course Report (165); 4.69 on SwitchUp (101)",
    spec: {
        best: "Working professionals and career switchers who want ML, GenAI, agents and deployment in one live track",
        duration: "9 months, 400+ live hours; weekday or weekend batch",
        fee: "₹1,59,000 + 18% GST; no-cost EMI from ₹7,999 a month over 6, 9 or 12 months",
        placement: "Assured AI job interviews and referrals to 350+ hiring partners; no job guarantee",
    },
};
const BIA_P = {
    title: "2. Boston Institute of Analytics: Generative AI and Agentic AI Development",
    short: "Boston Institute of Analytics",
    provider: "Boston Institute of Analytics",
    program: "Generative AI & Agentic AI Development",
    page: { href: BIA, label: "bostoninstituteofanalytics.org" },
    duration: "4, 6 or 10 months; 200+ hours",
    fee: "Not published (no-cost EMI mentioned)",
    total: "Not published",
    feeSort: null,
    centre: "Andheri, with the same course listed for Goregaon West, Vikhroli and Dombivli",
    format: "Classroom, or classroom blended with instructor-led online sessions",
    cert: "BIA dual certification (Generative AI and Agentic AI)",
    placement: "360° career support, 350+ corporate partners",
    placementWhat: "Resume building, interview preparation, 1:1 in-person career mentorship and access to 350+ corporate partners; no guarantee is stated",
    grid: ["Not in this course", "Yes, multimodal RAG", "Not named", "Yes, LangChain, AutoGen, CrewAI, LangGraph", "Not named", "Yes", "Partly, deployment and AgentOps", "Partly, guardrails"],
    rating: "4.9/5 from 15k+ students (its own page)",
    spec: {
        best: "Learners with basic Python who want agent building in a suburban classroom",
        duration: "Certification 4 months, Diploma 6 months, Master Diploma 10 months",
        fee: "Not published on the course page",
        placement: "Career support with 350+ corporate partners; no guarantee stated",
    },
};
const IMARTICUS_P = {
    title: "3. Imarticus Learning + NSDC: PG Program in Data Science and Analytics with GenAI",
    short: "Imarticus Learning",
    provider: "Imarticus Learning + NSDC (Skill India)",
    program: "Postgraduate Program in Data Science and Analytics with GenAI",
    page: { href: IMARTICUS, label: "imarticus.org" },
    duration: "6 months (weekdays) or 10 months (weekends)",
    fee: "₹1,89,900 incl. taxes",
    total: "₹1,89,900",
    feeSort: 189900,
    centre: "Andheri East (Kaledonia, Sahar Road)",
    format: "Classroom or live online",
    cert: "NSDC certification, backed by Skill India",
    placement: "Job assurance and 10 interviews, per its page",
    placementWhat: "The page states 100% job assurance and 10 guaranteed interviews; its placement counts differ between sections (1000+ a year, 1400+ in FY2026, 15000+ overall)",
    grid: ["Yes, with explainable AI", "Partly, one RAG chatbot", "Not named", "Not named", "No", "Not named", "Partly, Flask, Gradio, SageMaker", "Partly, SHAP and LIME"],
    rating: "No score shown on its page",
    spec: {
        best: "Graduates who want a classroom data science route with a GenAI layer",
        duration: "6 months on weekdays or 10 months on weekends",
        fee: "₹1,89,900 inclusive of taxes, in four parts",
        placement: "10 guaranteed interviews, per the program page",
    },
};
const DATAMITES_P = {
    title: "4. DataMites + IABAC: Artificial Intelligence Course, Andheri East",
    short: "DataMites",
    provider: "DataMites + IABAC + NASSCOM",
    program: "Artificial Intelligence Course (Artificial Intelligence Engineer)",
    page: { href: DATAMITES, label: "datamites.com" },
    duration: "8 months: 5 months of training, 3 of internship and projects",
    fee: "₹1,00,598 classroom (list ₹1,54,000)",
    total: "Taxes not stated",
    feeSort: 100598,
    centre: "Andheri East (Crescent Plaza, Teli Gali)",
    format: "Classroom, live virtual or blended",
    cert: "IABAC and NASSCOM certification, plus an internship certificate",
    placement: "Internship and job assistance; no job promised",
    placementWhat: "An internship certificate, real-time projects and job assistance; its FAQ says the placement team does not promise a job",
    grid: ["Yes, deep learning, CV, NLP", "No", "No", "No", "No", "No", "Partly, Flask deployment", "Partly, AI ethics"],
    rating: "4.9 from 16,492 reviews (its own page)",
    spec: {
        best: "Beginners who want classical AI and deep learning taught in a classroom",
        duration: "8 months, with 160 classroom hours",
        fee: "₹1,00,598 classroom, ₹94,809 live virtual, ₹67,026 blended (taxes not stated)",
        placement: "Internship and job assistance; no job promised",
    },
};
const SEVEN_P = {
    title: "5. SevenMentor: Artificial Intelligence Course, Dadar East",
    short: "SevenMentor",
    provider: "SevenMentor",
    program: "Artificial Intelligence Course in Mumbai",
    page: { href: SEVENMENTOR, label: "sevenmentor.com" },
    duration: "2.5 to 3 months on weekdays (2 to 6 months per its FAQ)",
    fee: "₹45,000 to ₹50,000",
    total: "Taxes not stated",
    feeSort: 45000,
    centre: "Dadar East branch",
    format: "Classroom, live online or hybrid",
    cert: "SevenMentor's own certificate",
    placement: "Placement assistance, no guarantee",
    placementWhat: "Placement assistance with dedicated support; its FAQ says it does not guarantee job placements",
    grid: ["Yes, ML, deep learning, NLP", "No", "No", "No", "No", "No", "Partly, model deployment and MLOps", "Not named"],
    rating: "No review score shown",
    spec: {
        best: "Budget-minded learners who want a short classical AI course near Dadar",
        duration: "2.5 to 3 months on weekdays",
        fee: "₹45,000 to ₹50,000 (taxes not stated)",
        placement: "Placement assistance; no guarantee",
    },
};
const ITVEDANT_P = {
    title: "6. ITvedant + IBM: Data Science and Analytics with AI, Andheri East and MMR",
    short: "ITvedant",
    provider: "ITvedant + IBM + NSDC",
    program: "Data Science & Analytics with AI",
    page: { href: ITVEDANT, label: "itvedant.com" },
    duration: "6 months, 280+ live session hours",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    centre: "Andheri East and Dadar East, plus Borivali, Thane, Vashi, Kalyan, Panvel and Vasai",
    format: "Classroom or online, batches of up to 20",
    cert: "ITvedant, IBM and NSDC certificates",
    placement: "Placement support; no job promised by the internship",
    placementWhat: "Placement support with 3,500+ learners placed and 5,000+ hiring companies stated; its page says the internship does not by itself guarantee a job",
    grid: ["Yes, ML and deep learning (TensorFlow)", "No", "No", "No", "No", "Not named", "Not named", "Not named"],
    rating: "4.7 from 6,584 reviews (Google, per its FAQ)",
    spec: {
        best: "Beginners who want classical ML in a classroom close to home, from Andheri to Panvel",
        duration: "6 months, 280+ live session hours",
        fee: "Not published on the course page",
        placement: "Placement support; no job guarantee stated",
    },
};
const IIDE_P = {
    title: "7. IIDE: Advanced AI Program with Dual Certification, Andheri West",
    short: "IIDE",
    provider: "IIDE + NASSCOM",
    program: "Advanced AI Courses in Mumbai with Dual Certifications",
    page: { href: IIDE, label: "iide.co" },
    duration: "3 months, offline on Monday, Wednesday and Friday",
    fee: "₹1,20,000",
    total: "Taxes not stated",
    feeSort: 120000,
    centre: "Andheri West campus (S. V. Road, near Gokhale Bridge)",
    format: "Offline, on campus",
    cert: "IIDE and NASSCOM (NSQF) certification",
    placement: "Not stated on the course page",
    placementWhat: "No placement or career service is described on the Mumbai course page",
    grid: ["No", "No", "No", "Partly, no-code agent workflows", "No", "No", "No", "Not named"],
    rating: "No score shown on the course page",
    spec: {
        best: "Marketers, founders and students who want AI tools without coding",
        duration: "3 months, three weekdays a week on campus",
        fee: "₹1,20,000 (taxes not stated); EMI through NBFC partners",
        placement: "Not stated",
    },
};
const PROGRAMS = [LEARNBAY, BIA_P, IMARTICUS_P, DATAMITES_P, SEVEN_P, ITVEDANT_P, IIDE_P];
const N = PROGRAMS.length;
const rid = (pr) => `#${slug(pr.title)}`;
const yesCount = (pr) => pr.grid.filter((c) => c.startsWith("Yes")).length;
/* ---------- headings (ids built from the text) ---------- */
const H_START = "Best AI Courses in Mumbai: How This Shortlist Was Built";
const H_SIDE = `The ${N} Mumbai Programs Side by Side`;
const H_STACK = "Which Mumbai Syllabus Covers the 2027 AI Stack?";
const H_REVIEWS = `All ${N} Programs Reviewed, Module by Module`;
const H_DEPTH = "How Deep Each Mumbai Syllabus Goes, and What Bank Panels Ask";
const H_ONLINE = "Mumbai Institutions That Teach AI Online";
const H_OTHERS = "Mumbai Names We Checked but Did Not Rank";
const H_FEES = "What AI Programs Cost in Mumbai: ₹45,000 to ₹1.9 Lakh";
const H_VALUE = "Why the Lowest Fee Can Cost More: Price Per Live Hour";
const H_PLACE = "Placement Promises, Read Line by Line";
const H_MARKET = "Where Mumbai's AI Jobs Sit: Banks, GCCs and Data Centres";
const H_PAY = "AI Pay in Mumbai: Local Median and National Bands";
const H_FIT = "Banker, Engineer, Fresher or Marketer: Which Program Fits";
const H_FORMAT = "Classroom, Live Online or Hybrid Across the MMR";
const H_RATINGS = "Ratings, and How Much Weight They Deserve";
const H_SCORE = "The Seven-Point Scorecard";
const H_ASK = "Twelve Questions for Any Mumbai Counsellor";
const H_TRAPS = "Five Shortlisting Errors Mumbai Learners Make";
const H_ROLE = "Learnbay's AI Tracks by Role";
const H_VERDICT = "Final Verdict: Matching a Program to Your Goal";
const id = (h) => `#${slug(h)}`;
/* ---------- top of the article ---------- */
const top = [
    quick(`Among the best AI courses in Mumbai for 2027, Learnbay's GenAI and Agentic AI Master Program ranks first. It runs 400+ live hours across ML, GenAI, agents, LLMOps and responsible AI, with IIT Patna and Microsoft certificates and an optional Churchgate lab. Boston Institute of Analytics and Imarticus then lead the classroom options.`),
    {
        type: "table",
        head: ["Quick fact", "What we found"],
        rows: [
            ["Programs ranked", `${N}, each with a Mumbai classroom or lab named on its official page`],
            ["Published fee range", "₹45,000 (SevenMentor) to ₹1,89,900 (Imarticus); two providers show no fee"],
            ["Teach all 8 skills of the 2027 stack", `1 of ${N} (Learnbay)`],
            ["Teach AI agents with a named framework", `2 of ${N} (Learnbay, Boston Institute of Analytics)`],
            ["Lowest fee per live hour, where both are published", "Learnbay, about ₹469 with GST"],
            ["Mumbai classroom localities", "Churchgate, Andheri East, Andheri West, Dadar East, Goregaon West, Borivali, Vikhroli, Thane, Vashi, Dombivli, Kalyan, Panvel, Vasai"],
            ["Job guarantee", "None as a job; Imarticus states 10 guaranteed interviews"],
            ["Mumbai AI engineer median pay", "₹8.5 LPA (Flexiple, Aug 2026)"],
        ],
        caption: `Read from each official program page on ${READ} (ITvedant on 10 December 2026). Pay is market data, not a course outcome.`,
    },
    h2(H_START, "Why this guide"),
    quick("We kept only programs that name a Mumbai address for an AI course. Then we read each published syllabus against the eight skills that AI hiring panels test in 2027."),
    p(`Search for the <strong>best AI courses in Mumbai</strong>, and the first page mixes three things: Mumbai institutes, national online brands, and listicles written by the institutes being ranked. Yet few of them say where a class is actually taught.`),
    p("So this guide applies one filter first. A program is ranked only if its own page names a Mumbai classroom, campus or lab for the AI course in question."),
    p(`Seven programs passed, after a second check on 10 December 2026 added ITvedant. Mumbai institutions that teach AI online, such as IIT Bombay and IIM Mumbai, also get their own section.`),
    p(`Programs taught online for all of India, in contrast, are compared in our ${a(INDIA_BLOG, "India-wide comparison of AI courses")}. Names we checked but could not rank are listed further down, with the reason.`),
    p(`Fees, EMI options and the Churchgate lab for Learnbay's program are on the ${a(CITY, "AI Course in Mumbai")} page. This article, however, stays with the comparison.`),
    note("What counts as an AI course here", "a program that teaches you to build with machine learning, large language models or AI agents. So tool-only workshops of a few hours are left out."),
];
const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `${N} Mumbai syllabi, read one module at a time. The summary comes first, and then the evidence follows.`,
    featured: {
        need: "Top pick for Mumbai's working professionals",
        name: "Learnbay GenAI and Agentic AI Master Program",
        why: "The only Mumbai option here that covers classical ML, RAG, fine-tuning, agents with MCP and A2A, LLMOps and responsible AI as named modules. Classes run live online, and the Churchgate lab is optional.",
        href: rid(LEARNBAY),
        facts: ["9 months, 400+ live hours", "25 seats per batch", "No-cost EMI from ₹7,999 a month"],
        logos: [PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "If you want agents in a suburban classroom", name: "Boston Institute of Analytics", why: "A 200+ hour GenAI and agentic course with Andheri, Goregaon West, Vikhroli and Dombivli pages. No fee is published.", href: rid(BIA_P) },
        { need: "If written interview terms matter most", name: "Imarticus Learning", why: "A data science program with a GenAI layer at Andheri East, ₹1,89,900 with taxes, and 10 guaranteed interviews stated on its page.", href: rid(IMARTICUS_P) },
    ],
    found: [
        `Only two of the ${N} syllabi teach AI agents with a named framework, and four teach no agents at all.`,
        "Fine-tuning and MCP appear by name in one Mumbai syllabus, Learnbay's.",
        "Learnbay also has the lowest fee per live hour where both figures are published, about ₹469 with GST.",
        "IIT Bombay and IIM Mumbai both run AI programs, but the ones we found are taught online.",
    ],
    foot: `Joining from Mumbai, Thane or Navi Mumbai? The <a href="${id(H_FORMAT)}">classroom and commute section</a> maps every centre in this list.`,
};
/* ---------- side by side ---------- */
const priced = PROGRAMS.filter((pr) => pr.feeSort !== null).sort((x, y) => x.feeSort - y.feeSort);
const feeRank = new Map(priced.map((pr, i) => [pr.short, i / (priced.length - 1)]));
const side = [
    h2(H_SIDE, `Top ${N} compared`),
    quick("Learnbay leads on syllabus depth and live hours. Boston Institute of Analytics is the strongest classroom option for agents. Imarticus, DataMites, SevenMentor and ITvedant then teach classical ML across the MMR, while IIDE teaches AI tools to non-coders."),
    {
        type: "table",
        head: ["#", "Program", "Provider", "Mumbai location", "Duration", "Listed fee", "Certificate", "Placement"],
        rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.program, pr.provider, pr.centre, pr.duration, pr.fee, pr.cert, pr.placement]),
        highlight: [0],
        caption: `As published on each official page, read on ${READ}.`,
    },
    note("How we ranked", `syllabus coverage first, then production depth, live teaching, Mumbai access, fee clarity, placement detail and the certificate. <a href="${id(H_SCORE)}">See the scorecard</a>.`),
    h3("Fee Order Against Syllabus Coverage"),
    p("The chart sets each program's place in the fee order against how many of the eight 2027 skills its syllabus teaches in full. The cheapest sits on the left, with no figures shown."),
    {
        type: "scatter",
        title: "Mumbai AI programs: fee order against skills taught",
        xLabel: "Fee order (not to scale)",
        yLabel: "Skills taught in full /8",
        yMax: 8,
        points: PROGRAMS.map((pr, i) => ({ n: i + 1, label: pr.short === "Learnbay" ? "Learnbay + IIT Patna" : pr.short, x: feeRank.get(pr.short) ?? null, y: yesCount(pr), hl: pr.short === "Learnbay" || undefined })),
        caption: "Boston Institute of Analytics and ITvedant publish no fee, so they sit in the unpriced lane. DataMites is placed by its classroom fee. Counts come from the syllabus grid below.",
    },
    {
        type: "bars",
        items: [...PROGRAMS].sort((x, y) => yesCount(y) - yesCount(x)).map((pr) => ({ label: pr.short === "Learnbay" ? "Learnbay + IIT Patna" : pr.short, value: `${yesCount(pr)} / 8`, pct: (yesCount(pr) / 8) * 100, hl: pr.short === "Learnbay" || undefined })),
    },
    p("Price and coverage do not move together in Mumbai. For example, the highest published fee here, Imarticus, buys one of the eight skills in full. Learnbay, by contrast, sits second on price and is the only program at eight."),
    p("Boston Institute of Analytics covers three skills in full and two in part. It also has the agent work most other Mumbai classrooms lack. The four classical programs, however, each reach one skill in full: machine learning itself."),
    {
        type: "topPick",
        badge: "#1 Pick for Mumbai, 2027 · 4.7 Learner Rating",
        title: "Learnbay GenAI and Agentic AI Master Program",
        html: "For <strong>Mumbai professionals and career switchers</strong> who want ML foundations, GenAI, agents and deployment in one live program. It adds mentors, 25 seats per batch and an optional lab at Churchgate.",
        points: ["400+ live hours over 9 months", "RAG, fine-tuning, MCP and A2A by name", "LLMOps and responsible AI as modules", "IIT Patna and Microsoft certificates", "Assured AI job interviews"],
        primary: "Book Live Demo Session",
        secondary: { label: "Mumbai Fees & Churchgate Lab", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];
/* ---------- syllabus ---------- */
const stack = [
    h2(H_STACK, "Syllabus compared"),
    quick("Only Learnbay names all eight skills. Boston Institute of Analytics covers RAG, agents and vector databases. The four classical programs, however, stop at machine learning and deep learning, and IIDE teaches AI tools without code."),
    p("The 2027 stack runs in a line: Python, machine learning, LLMs, retrieval (RAG), fine-tuning, agents, agent protocols (MCP and A2A), deployment with monitoring, and guardrails."),
    p("Each column below was graded from the published module list, not the brochure headline. So a topic that appears only in a page title does not count."),
    {
        type: "table",
        head: ["Program", "Classical ML", "RAG", "Fine-tuning", "AI agents", "MCP / A2A", "Vector DBs", "LLMOps / deployment", "Responsible AI"],
        rows: PROGRAMS.map((pr) => [pr.short, ...pr.grid]),
        highlight: [0],
        caption: `Graded from each program's published syllabus on ${READ}. "Not named" means the page does not list the topic; "Partly" means it appears without a module of its own.`,
    },
    p("Four patterns stand out."),
    p("<strong>Agents split the field.</strong> Learnbay and Boston Institute of Analytics teach agents on LangGraph, CrewAI and AutoGen. IIDE also covers agent workflows, but with no-code tools. Imarticus, DataMites, SevenMentor and ITvedant do not list agents in their syllabi."),
    p("<strong>Fine-tuning and protocols are rare.</strong> LoRA and QLoRA fine-tuning, MCP and A2A appear by name only in Learnbay's modules. Boston Institute of Analytics, for instance, does not name them on its course page."),
    p("<strong>Classical depth sits with the older programs.</strong> DataMites teaches CNNs, RNNs, reinforcement learning and GANs. SevenMentor, Imarticus and ITvedant also cover ML, deep learning and NLP. Boston Institute of Analytics, in contrast, skips classical ML and expects basic Python."),
    p("<strong>Deployment is where most stop.</strong> Imarticus deploys with Flask, Gradio and SageMaker, and DataMites with Flask. However, only Learnbay gives LLM deployment a full month, covering serving, rollback, and latency and token-cost monitoring."),
    note("Quick tip", "ask each institute which module teaches you to watch a live LLM app's token cost and roll it back. If the answer is a tool name rather than a module, the course ends at the notebook."),
    {
        type: "skillGapCta",
        title: "Which of the eight skills are you missing?",
        text: "A 10-minute online test on SkillsNxt checks your current skills against the columns in this grid.",
        cta: "Check Your Skill Gap",
        formLocation: "blog_review_skillgap",
    },
    {
        type: "report",
        kind: "PDF",
        title: "Compare the full Learnbay module list",
        text: "Every chapter of the GenAI and Agentic AI Master Program, from Python to responsible AI, to check line by line against your Mumbai shortlist.",
        cta: "Download syllabus",
    },
];
/* ---------- depth and interviews (10 Dec 2026 audit) ---------- */
const depth = [
    h2(H_DEPTH, "Depth and interviews"),
    quick("A Mumbai GenAI interview usually climbs four rungs: ML basics, LLM applications, agents and governed production. So each rung a syllabus skips becomes a round you answer from theory. Only Learnbay's syllabus names all four in full."),
    {
        type: "table",
        head: ["Rung", "What the module list must name", "What a bank or GCC panel then probes", "Programs here that name it in full"],
        rows: [
            ["1. ML base", "Regression, trees, neural networks, NLP", "How you chose, validated and explained a model", "Learnbay, Imarticus, DataMites, SevenMentor, ITvedant"],
            ["2. LLM applications", "RAG with evaluation, plus LoRA or QLoRA tuning", "When to retrieve and when to fine-tune", "Learnbay only (Boston Institute of Analytics teaches RAG, not tuning)"],
            ["3. Agents", "A named framework, plus MCP or A2A", "How an agent calls tools and hands work over", "Learnbay only (Boston Institute of Analytics names frameworks, not protocols)"],
            ["4. Governed production", "LLMOps with monitoring, plus guardrails and audit logs", "How you track cost, catch bad output and keep a human in the loop", "Learnbay only"],
        ],
        highlight: [0],
        caption: `Read from the syllabus grid above, ${READ}. The probes are examples of what each rung prepares you to explain.`,
    },
    p("Why does this ladder matter in Mumbai? Because banks, insurers and capital-market firms drive much of its AI hiring. Their panels rarely stop at accuracy. Instead, they ask who signs off an answer, and where the audit trail sits."),
    p("Classical courses still teach real skills. For example, the first rung is enough for a risk or fraud model role. However, if your target role builds document Q&A or agents over policies, rungs two to four decide the offer."),
    p("Depth also shows in your portfolio. A notebook proves rung one, while a RAG assistant with evaluation proves rung two. Then an agent calling tools over MCP proves rung three, and a monitored, guarded app proves rung four."),
    p("Finally, depth needs time. Four rungs, each with a graded project, do not fit into a 3-month course. Learnbay therefore spreads them over 400+ live hours, from a RAG assistant to workflow agents and a deployed capstone."),
];
/* ---------- reviews ---------- */
const official = (pr) => p(`<span class="arc-official">${pr.page.internal ? "Program page" : "Official page"}: ${pr.page.internal ? a(pr.page.href, pr.page.label) : ext(pr.page.href, pr.page.label)}</span>`);
const spec = (pr) => ({
    type: "spec",
    items: [
        { k: "Best for", v: pr.spec.best },
        { k: "Duration", v: pr.spec.duration },
        { k: "Fee", v: pr.spec.fee },
        { k: "Placement", v: pr.spec.placement },
    ],
});
const verdict = (best, trade) => ({
    type: "verdict",
    cells: [
        { label: "SUITS", tone: "positive", html: best },
        { label: "WATCH FOR", tone: "caution", html: trade },
    ],
});
const reviewLearnbay = [
    h3(LEARNBAY.title),
    official(LEARNBAY),
    {
        type: "takeaways",
        title: "Why Learnbay Tops the Mumbai List",
        items: [
            "The only Mumbai syllabus here that names all eight skills, from classical ML to A2A agents and guardrails.",
            "400+ live hours with mentors, the most published by any program in this list, in batches of 25.",
            "LLMOps and responsible AI are full modules, the controls Mumbai's banks and insurers ask about.",
            "An optional lab at Churchgate for capstone work and interview practice; everything else is live online.",
            "IIT Patna and Microsoft certificates, plus assured AI job interviews through 350+ hiring partners.",
        ],
    },
    p("<strong>The syllabus, in order.</strong> First, a 3-day induction maps your target role. Then seven stages run across 9 months:"),
    {
        type: "ul",
        items: [
            "<strong>Python for GenAI (1.5 months).</strong> Core Python, OOP, regex, NumPy, Pandas and charts, taught from the first line.",
            "<strong>Foundation for GenAI (1 month).</strong> Regression, classification, deep learning, attention, NLP and BERT.",
            "<strong>Advanced Generative AI (2 months).</strong> Prompting, GPT-4o, LLaMA and Claude, Hugging Face, RAG with vector databases, multimodal and Graph RAG, RAG evaluation, LoRA and QLoRA, Stable Diffusion and Azure OpenAI.",
            "<strong>Agentic AI and Automation (1.5 months).</strong> Single and multi-agent systems on AutoGen, CrewAI and LangGraph, MCP, ACP and A2A, no-code agents and AWS Bedrock.",
            "<strong>LLMOps and Production Deployment (1 month).</strong> FastAPI, containers, inference serving, RAG and agent pipelines, latency and token-cost monitoring, rollback.",
            "<strong>Ethics, Guardrails and Responsible AI (2 weeks).</strong> Bias, hallucination checks, input and output validation, human approval and audit logs.",
        ],
    },
    p("The remaining months then go to capstones and interview preparation. Projects come from sectors such as banking, insurance and retail. They are also done in small groups, each with a project mentor."),
    p("<strong>Where it stands out for Mumbai.</strong> The responsible AI module covers human sign-off and audit trails. That matters in a city where Sebi is preparing guidelines on AI use in capital markets, and banks drive much AI hiring."),
    p("Domain electives include BFSI, healthcare, manufacturing, energy and supply chain at no extra charge. In addition, AI Co-Lab adds projects with 30+ AI startups, and Bring Your Own Project lets you solve a problem from your own desk."),
    p("<strong>How Mumbai learners attend.</strong> Weekday classes run Monday to Thursday, 8:00 to 10:30 PM IST. The weekend batch, meanwhile, meets Saturday and Sunday, 8:00 AM to 12:00 PM IST. Missed weeks are also rejoined through the 3-year Flexi Pass."),
    p("The Churchgate centre, at Apeejay House on Dinshaw Vacha Road, is about an 8-minute walk from the station. So learners book lab sessions there for capstones or mock interviews, or come for a counselling visit."),
    p("<strong>Keep in mind.</strong> Nine months of live classes need 8 to 10 hours a week alongside a job. Also, job assistance runs for 1 year after the course and needs a 70% assessment score, the assignments and the recommended projects."),
    verdict("Working professionals and career switchers in Mumbai who want one live track from Python to deployed agents, with an optional Churchgate lab.", "A steady weekly time commitment for 9 months. Still, the Flexi Pass helps when quarter-end work takes over."),
    spec(LEARNBAY),
];
const reviewBia = [
    h3(BIA_P.title),
    official(BIA_P),
    p("<strong>The syllabus, in order.</strong> It has six roadmap steps. First come agent design, then prompting, planning and memory. Next is RAG across text, image, video and structured data, followed by LangChain, AutoGen, CrewAI and LangGraph."),
    p("Finally, multi-agent, event-driven systems lead into deployment with guardrails, monitoring and a capstone. Supporting topics also include vector database management and Deployment and AgentOps."),
    p("The course lists 15+ agentic projects and one enterprise capstone. It also names tools such as Docker, GitHub, Git and Jenkins."),
    p("<strong>Where it stands out.</strong> Apart from Learnbay's lab, it is the only Mumbai classroom here that teaches agents on named frameworks. The same course also appears on BIA's Andheri, Goregaon West, Vikhroli and Dombivli pages."),
    p("Career support includes 1:1 in-person mentorship and interview preparation. In addition, the page states access to 350+ corporate partners."),
    p("<strong>Keep in mind.</strong> No fee is published, and the page mentions only no-cost EMI. Fine-tuning, MCP and A2A are not named, and responsible AI appears only as guardrails. Entry also expects basic Python and some familiarity with LLMs."),
    p("The certificate is BIA's own dual certification. The 4.9/5 rating from 15k+ students, however, is shown on BIA's page and is not an independent review count."),
    verdict("Learners who already write basic Python and want to build agents in a classroom near Andheri, Goregaon, Vikhroli or Dombivli.", "Ask for the fee in writing, and for the module that covers fine-tuning or MCP, before you enrol."),
    spec(BIA_P),
];
const reviewImarticus = [
    h3(IMARTICUS_P.title),
    official(IMARTICUS_P),
    p("<strong>The syllabus, in order.</strong> A data science core comes first: supervised and unsupervised learning, deep learning and explainable AI with SHAP and LIME. Then a GenAI layer adds an introduction to LLMs and a dataset chatbot built with RAG."),
    p("Deployment is also taught, on Flask, Gradio, AWS SageMaker and EC2, and Streamlit with Hugging Face."),
    p(`<strong>Where it stands out.</strong> It puts a number on its interview offer: the page states 100% job assurance and 10 guaranteed interviews. The fee, ₹1,89,900, is also published with taxes included and split into four parts.`),
    p(`Imarticus is headquartered in Mumbai. Its ${ext(IMARTICUS_MUMBAI, "Mumbai page")} lists the centre in the Kaledonia building on Sahar Road, Andheri East.`),
    p("<strong>Keep in mind.</strong> It is a data science program with GenAI added, not an AI engineering program. So agents, fine-tuning, MCP and vector databases are not named. Placement figures also differ between sections of the same page."),
    p(`The page shows no review score in text. At ₹1,89,900, it is also the highest published fee among the ${N}.`),
    verdict("Graduates who want a classroom data science route at Andheri East, with an interview count stated.", "Thin GenAI coverage for the fee. So confirm which centre runs your batch and how the interview terms apply."),
    spec(IMARTICUS_P),
];
const reviewDatamites = [
    h3(DATAMITES_P.title),
    official(DATAMITES_P),
    p("<strong>The syllabus, in order.</strong> It starts with neural networks and deep learning on TensorFlow, then CNNs and computer vision, RNN and LSTM. Next come NLP through Transformers, BERT and GPT, prompt engineering, reinforcement learning, GANs and autoencoders."),
    p("Finally, it covers Flask deployment and AI ethics. A Gen AI module also covers GANs, GPT and a Hugging Face question-answer bot. After 5 months of training, 3 months of internship and project mentoring follow."),
    p("<strong>Where it stands out.</strong> It offers classical AI breadth: computer vision, reinforcement learning and generative models are all named. The Andheri East centre at Crescent Plaza also runs 160 classroom hours, with IABAC and NASSCOM certification."),
    p("<strong>Keep in mind.</strong> RAG, agents, MCP and MLOps are not in the syllabus text, and agentic AI appears only in titles and the FAQ. The fee tables and the FAQ also give different figures, and taxes are not stated."),
    p("The page says the placement team does not promise a job. The 4.9 rating from 16,492 reviews, meanwhile, is the institute's own figure."),
    verdict("Beginners who want deep learning, computer vision and NLP in a classroom, with an internship phase.", "No LLM application or agent work. So confirm the current fee and whether it includes GST."),
    spec(DATAMITES_P),
];
const reviewSeven = [
    h3(SEVEN_P.title),
    official(SEVEN_P),
    p("<strong>The syllabus, in order.</strong> It opens with an AI introduction, maths and statistics, and Python or R. Then come data wrangling, machine learning, deep learning and neural networks, and NLP. Finally, model deployment, MLOps and end-to-end projects close it."),
    p("<strong>Where it stands out.</strong> It has the lowest published fee here, ₹45,000 to ₹50,000, with a 6-month payment plan. The Dadar East branch also offers classroom, live online and hybrid modes."),
    p("<strong>Keep in mind.</strong> Generative AI, LLMs, RAG and agents are not in this syllabus, because SevenMentor sells them as separate courses. Also, the page gives a Dadar East branch name, map link and phone number, but no street address."),
    p("The certificate is SevenMentor's own. Its FAQ also says placement assistance does not guarantee a job."),
    verdict("Learners on a tight budget who want classical AI fundamentals in a Dadar classroom.", "Plan a second course for GenAI and agents. At that point, the combined cost and time rise."),
    spec(SEVEN_P),
];
const reviewItvedant = [
    h3(ITVEDANT_P.title),
    official(ITVEDANT_P),
    p("<strong>The syllabus, in order.</strong> It is a data science and analytics program first. Its AI part then centres on machine learning and deep learning on TensorFlow, with 30+ case studies along the way."),
    p("However, RAG, fine-tuning, agents, MCP and LLMOps are not named on the program page we read. So it sits with the classical programs on the syllabus grid."),
    p("<strong>Where it stands out.</strong> It has the widest classroom spread in the region: Andheri East and Dadar East, plus Borivali, Thane, Vashi, Kalyan, Panvel and Vasai. Batches are also capped at 20, and the page states 280+ live session hours."),
    p("The certificates come from ITvedant, IBM and NSDC. In addition, the page states 3,500+ learners placed and 5,000+ hiring companies."),
    p("<strong>Keep in mind.</strong> No fee is published, so ask for the total with GST. The page also says the internship does not by itself guarantee a job. Its 4.7 rating from 6,584 reviews is attributed to Google in its FAQ."),
    verdict("Beginners who want classical ML and deep learning in a classroom near home, from Borivali to Panvel.", "No LLM application or agent work. So plan for a second course if your goal is a GenAI role."),
    spec(ITVEDANT_P),
];
const reviewIide = [
    h3(IIDE_P.title),
    official(IIDE_P),
    p("<strong>The syllabus, in order.</strong> It has three parts. First, generative AI for image, video, sound and campaign creation. Second, agentic AI, covering agent workflow foundations and multi-agent systems. Third, vibe coding, where you build and publish websites and apps."),
    p("The page says no coding is required. Three projects and a paid Google AI Pro subscription are also included."),
    p(`<strong>Where it stands out.</strong> It is built for non-coders: students, freshers, founders and marketers. Classes are offline on Monday, Wednesday and Friday at IIDE's ${ext(IIDE_CONTACT, "Andheri West campus")} on S. V. Road, near Gokhale Bridge.`),
    p("<strong>Keep in mind.</strong> With no Python, machine learning, RAG, fine-tuning or deployment on the page, it does not prepare you for engineering roles. Placement is also not described, and the page does not say whether the ₹1,20,000 fee includes taxes."),
    verdict("Marketers, founders and freshers in Mumbai who want to use AI tools at work without coding.", "Not a route into AI engineering. So compare it with tool workshops before paying ₹1,20,000."),
    spec(IIDE_P),
];
const reviews = [
    h2(H_REVIEWS, `The ${N} reviews`),
    quick("Each review covers the syllabus in order and where the program stands out. It then lists what to keep in mind, and finally who it suits."),
    { type: "chips", label: "Jump to a review", items: PROGRAMS.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: rid(pr) })) },
    ...reviewLearnbay,
    {
        type: "cityCta",
        title: "Studying from Mumbai, Thane or Navi Mumbai?",
        text: "Learnbay's Mumbai page lists this program's fee, EMI plans and the Churchgate centre, if you would rather meet a counsellor first.",
        points: ["Live online, weekday evenings or weekend mornings", "No-cost EMI from ₹7,999 a month", "Optional lab sessions at Churchgate"],
        href: CITY,
        cta: "See Mumbai fees & Churchgate lab",
    },
    ...reviewBia,
    ...reviewImarticus,
    {
        type: "demoCta",
        lead: "compare",
        title: "Weighing a classroom course against a live program?",
        text: "On one call, a counsellor sets your shortlist beside Learnbay's program: modules, live hours, fees, EMI and placement terms.",
        points: ["Syllabus checked module by module", "Total fee with GST, side by side", "About 15 minutes"],
        cta: "Compare My Shortlist",
    },
    ...reviewDatamites,
    ...reviewSeven,
    ...reviewItvedant,
    ...reviewIide,
    {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee shaping your shortlist?",
        text: "The GenAI and Agentic AI Master Program is ₹1,59,000 + 18% GST, with no-cost EMI from ₹7,999 a month over 6, 9 or 12 months. A counsellor shares the plan for your budget.",
        points: ["No-cost EMI", "Every fee item listed", "Scholarship checked on profile review"],
        cta: "Get My EMI Plan",
    },
];
/* ---------- Mumbai institutions teaching online ---------- */
const online = [
    h2(H_ONLINE, "Mumbai institutions online"),
    quick("IIT Bombay and IIM Mumbai both run AI programs, but the ones we found are taught online. So they are not ranked against the classroom options. C-DAC Mumbai, meanwhile, lists no AI diploma at its campuses."),
    {
        type: "table",
        head: ["Institution", "Program", "Format", "What we could confirm"],
        rows: [
            ["IIT Bombay (Technocraft Centre for Applied AI) + Great Learning", "Certificate in Generative AI", "Online, 5 months", "LLMs, prompt design, adapting models with company data, copilots and multi-step workflows, deploying and securing GenAI; any graduate with 50% marks"],
            ["IIM Mumbai, Open MDP (Powai)", "Agentic AI & LLMs for Strategic Impact", "Online, 5 days, 30 hours on weekends", "For mid to senior managers: agent architectures, RAG with vector databases, Copilot Studio, LangChain, LangGraph and CrewAI, governance"],
            ["C-DAC Mumbai (Juhu and Kharghar)", "PG-DAC and PG-DBDA", "6-month diplomas", "No AI diploma is listed on the Mumbai centre page"],
        ],
        caption: `IIM Mumbai and C-DAC from their official pages, ${READ}. IIT Bombay from Deccan Chronicle, Jan 2026; the partner page could not be read, so no fee is given.`,
    },
    p(`The IIT Bombay certificate was announced in ${ext(IITB_NEWS, "Deccan Chronicle, Jan 2026")}. Its topics sit close to applied GenAI. However, no agent frameworks or campus sessions were named in what we could read.`),
    p(`The ${ext(IIM_MUMBAI, "IIM Mumbai MDP")} is a short management program for leaders who direct AI work rather than build it. Also, the page shows no fee and no physical venue.`),
    p(`${ext(CDAC_MUMBAI, "C-DAC Mumbai")} runs PG-DAC and PG-DBDA diplomas at Juhu and Kharghar. Neither is an AI program, though both suit freshers aiming at software or data roles.`),
    p(`One national classroom brand is absent. upGrad's ${ext(UPGRAD_OFFLINE, "AI Pro classroom course")} lists ten cities, from Gurugram to Coimbatore, but Mumbai is not among them.`),
    p(`University-branded online programs from IIIT Bangalore, IISc and the IITs are also reviewed in our ${a(INDIA_BLOG, "national ranking of AI programs")}, with fees and syllabus grids.`),
];
/* ---------- checked, not ranked (10 Dec 2026) ---------- */
const others = [
    h2(H_OTHERS, "Checked, not ranked"),
    quick("On 10 December 2026 we checked eight more names that surface in Mumbai searches. None is ranked, because its own page shows no Mumbai address for the AI course, or the page could not be read."),
    {
        type: "table",
        head: ["Name", "What its page showed", "Why it is not ranked"],
        rows: [
            [ext(EXCELR_MUM, "ExcelR, Gen AI and Agentic AI"), "6 months, 240 hours of which 140 live; LoRA, MCP and agents named; no fee", "No Mumbai address on the course page; a third-party listing gives an Andheri address we could not confirm"],
            [ext(FITA_MUM, "FITA Academy, Generative AI"), "60 days; RAG, LoRA, CrewAI and LangGraph named; no fee; states 100% placement support with no terms", "No Mumbai branch listed"],
            ["360DigiTMG, Mumbai page", "A course page for Mumbai with a Hyderabad address", "No Mumbai address"],
            [ext(LEARNERSINK, "Learners Ink, GenAI and LLM certification"), "4 days, 40 hours; ₹1,89,000 early bird or ₹2,19,000 + 18% GST", "A short workshop, and no venue named"],
            ["upGrad, Mumbai offline centre", "The Mumbai centre page returned an error", "No Mumbai centre listed"],
            ["Zell Education, Henry Harvin", "Pages refused automated reading", "Nothing could be confirmed"],
        ],
        caption: "Official pages, read 10 December 2026. QuasTech was also searched, but no AI course page was found.",
    },
    p("A missing address does not make a course weak. Still, it means you cannot count on a Mumbai classroom, so judge it as an online course. Then compare it with the national programs in our India-wide ranking."),
];
/* ---------- fees ---------- */
const fees = [
    h2(H_FEES, "Fees compared"),
    quick("Published fees run from ₹45,000 (SevenMentor) to ₹1,89,900 (Imarticus, with taxes). Learnbay is ₹1,59,000 + GST, or ₹1,87,620 in all, with no-cost EMI from ₹7,999 a month. Boston Institute of Analytics and ITvedant publish no fee."),
    {
        type: "table",
        head: ["Program", "Listed fee", "With taxes", "Duration"],
        rows: [...priced, ...PROGRAMS.filter((pr) => pr.feeSort === null)].map((pr) => [`${pr.short}: ${pr.program}`, pr.fee, pr.total, pr.duration]),
        caption: `Lowest to highest, then the programs with no published fee. As listed on each official page, ${READ} (ITvedant, 10 December 2026). "Taxes not stated" means the page does not say.`,
    },
    h3("Price Per Skill, Not Price Per Month"),
    p("A lower-fee course that stops at classical ML often leads to a second course for GenAI and agents. So add both fees and both durations before you compare them with a single program that covers the full stack."),
    {
        type: "table",
        head: ["Program", "Published fee", "Skills taught in full (of 8)", "Live or classroom hours stated"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.fee, String(yesCount(pr)), pr.short === "Learnbay" ? "400+ live" : pr.short === "Boston Institute of Analytics" ? "200+ in all" : pr.short === "DataMites" ? "160 classroom" : pr.short === "ITvedant" ? "280+ live sessions" : pr.short === "Imarticus Learning" ? "300+ (program page)" : "Not stated"]),
        highlight: [0],
    },
    h3("What a Mumbai Fee Should Cover"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "The total with GST, in writing, not just the base figure.", cross: false },
            { title: null, html: "Every certificate named on the page, with no exam fee added later.", cross: false },
            { title: null, html: "Cloud credits or API costs for projects, or a note that you pay them.", cross: false },
            { title: null, html: "Placement support for a stated period after the course.", cross: false },
            { title: null, html: "A way to rejoin missed classes without paying again.", cross: false },
            { title: null, html: "The refund policy, read before the registration payment.", cross: false },
        ],
    },
    h3("Pricing Signals to Question"),
    p("Three patterns showed up on Mumbai pages. First, a list price with a large standing discount (DataMites: ₹1,54,000 listed, ₹1,00,598 charged) makes the list figure meaningless. Second, a page with no fee at all leaves you negotiating blind."),
    p("Third, some fees differ between a page's tables and its FAQ. So ask for one written quote and keep it."),
    p("Learnbay's quote has two lines: ₹1,59,000 plus 18% GST. Scholarships of up to 25% are then fixed at profile review. A zero-interest loan can also be arranged against Aadhaar, PAN and three months of salary slips."),
];
/* ---------- value per live hour (10 Dec 2026 audit) ---------- */
const value = [
    h2(H_VALUE, "Cost per live hour"),
    quick("Divide each fee by its published teaching hours, and the order changes. With GST included, Learnbay works out about ₹469 per live hour, the lowest of the Mumbai programs that publish both a fee and an hours figure."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Teaching hours published", "Fee per hour"],
        rows: [
            ["Learnbay", "₹1,87,620 with GST", "400+ live", "About ₹469 with GST (under ₹400 before it)"],
            ["DataMites", "₹1,00,598 classroom; ₹94,809 live virtual", "160 classroom", "₹593 to ₹629, taxes not stated"],
            ["Imarticus Learning", "₹1,89,900 incl. taxes", "300+ on its program page", "Up to ₹633 with taxes"],
            ["SevenMentor", "₹45,000 to ₹50,000", "Not stated", "Cannot be worked out"],
            ["IIDE", "₹1,20,000", "Not stated (3 days a week, 3 months)", "Cannot be worked out"],
            ["Boston Institute of Analytics, ITvedant", "Not published", "200+ in all; 280+ live sessions", "Cannot be worked out"],
        ],
        highlight: [0],
        caption: `Fee divided by the hours each official page publishes, read ${READ} and 10 December 2026. A live hour is a mentor teaching in real time, in a room or online.`,
    },
    p("Why look at the hour, not the headline? Because a live hour is when you can ask why your retrieval missed or your agent looped. So a lower fee spread over fewer hours can cost more per answer you get."),
    h3("Four Ways a Low Fee Ends Up Costing More"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Most hours are recorded.", html: "Videos help with revision, but no one answers your question inside them.", cross: true },
            { title: "No graded project or mentor.", html: "Then your portfolio stays at notebooks, while a bank panel asks about deployed, audited work.", cross: true },
            { title: "A placement label with no terms.", html: "If a page states 100% but shows no rules, there is nothing to hold it to.", cross: true },
            { title: "The syllabus stops before GenAI.", html: "Then a second course follows, and you pay twice in fees and months.", cross: true },
        ],
    },
    p("The second course is the biggest hidden cost. For example, ₹45,000 for classical AI plus a later GenAI and agents course can end up near a single full-stack fee. It also adds months before you can apply for GenAI roles."),
    h3("What Learnbay's Fee Includes"),
    {
        type: "table",
        head: ["Included in ₹1,59,000 + GST", "What it changes for you"],
        rows: [
            ["400+ live hours, 25 seats per batch", "More mentor time per learner"],
            ["Project mentors, AI Co-Lab work with 30+ AI startups, Bring Your Own Project", "Portfolio work built on real briefs"],
            ["BFSI and other domain electives at no extra charge", "A capstone that speaks a Mumbai bank's language"],
            ["3-year Flexi Pass", "A missed module is rejoined, not repaid"],
            ["IIT Patna and Microsoft certificates, plus a capstone certificate", "Named issuers on the certificate"],
            ["Assured AI job interviews, 350+ hiring partners, 1 year of job assistance", "Placement terms in writing"],
            ["No-cost EMI from ₹7,999 a month", "Zero interest over 6, 9 or 12 months"],
        ],
        highlight: [0],
        caption: "From Learnbay's program page, read 10 December 2026. Learnbay alumni report a 129%* average salary hike (*self-reported and indicative).",
    },
    p("<strong>Who should look elsewhere?</strong> If you only want AI tools without code, or you cannot give 8 to 10 hours a week for 9 months, a shorter Mumbai classroom course will fit better."),
];
/* ---------- placement ---------- */
const placement = [
    h2(H_PLACE, "Placement compared"),
    quick("No program here guarantees a job. Learnbay offers assured AI job interviews and 350+ hiring partners, and Imarticus states 10 guaranteed interviews. Boston Institute of Analytics, DataMites, SevenMentor and ITvedant offer assistance, while IIDE's page describes none."),
    {
        type: "table",
        head: ["Program", "What the page includes", "In short"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.placementWhat, pr.placement]),
        highlight: [0],
        caption: `Wording and inclusions copied from each official program page, ${READ}.`,
    },
    p("<strong>Guaranteed interviews are not guaranteed jobs.</strong> So read who sets the interview, at which company and level, and what you must score to qualify. Learnbay's job assistance, for example, needs a 70% assessment score and completed projects."),
    p("<strong>Partner counts are hard to compare.</strong> Learnbay and Boston Institute of Analytics both cite 350+ partners, and ITvedant states 5,000+ hiring companies. Instead of counts, ask any institute for the last batch's interview list, by company."),
    p("<strong>Mumbai interviews lean towards finance.</strong> Banks and capability centres ask how a model is monitored, audited and explained. Therefore a portfolio with a governed, deployed project answers that better than a certificate."),
    {
        type: "demoCta",
        title: "See how Learnbay's placement support works",
        text: "A live demo walks through the mock interviews, the portfolio review and the referrals across 350+ hiring partners.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];
/* ---------- market ---------- */
const market = [
    h2(H_MARKET, "Mumbai AI jobs"),
    quick("Mumbai carries 19.2% of India's AI-tagged job postings, third after Bengaluru and Delhi NCR. Banking capability centres, global banks and a fast-growing data centre base also drive the demand."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "19.2%", text: "of India's AI-tagged job postings were for Mumbai, in an analysis of 64,500+ Naukri listings.", source: `CBRE Research, via ${ext(CBRE, "Business Today")}, Feb 2026` },
            { value: "56", text: "of India's 333 BFSI capability-centre units are in Mumbai, second only to Bengaluru.", source: `${ext(ZINNOV, "Zinnov")}, Jun 2026` },
            { value: "64%", text: "of new GCC roles in 2026 ask for AI, data science or automation skills; Mumbai takes 11% of GCC hiring.", source: `foundit, via ${ext(FOUNDIT, "Business Today")}, Jul 2026` },
            { value: "768 MW", text: "of operational data centre capacity in Mumbai at the end of 2025, about half of India's total.", source: `Cushman & Wakefield, via ${ext(WMEDIA, "W.Media")}, Mar 2026` },
        ],
    },
    {
        type: "roiForm",
        eyebrow: "Mumbai · Salary & ROI",
        title: "What could an AI role pay you in Mumbai?",
        stats: [
            { value: "₹8.5 LPA", label: "Median pay for AI engineers in Mumbai (Flexiple)" },
            { value: "₹18-35 LPA", label: "Mid-level GenAI and LLM engineers in India (Taggd)" },
        ],
        source: { text: "Flexiple (Aug 2026) and Taggd (2026)", href: id(H_PAY) },
    },
    h3("Finance Sets the Tone"),
    p(`Global banks are adding AI work here. For example, JPMorgan plans about 1,000 India GCC tech hires, AI data pipelines included. It also plans a Mumbai campus for some 30,000 people by 2029 (${ext(JPM, "Outlook Business, Jul 2026")}).`),
    p(`Capability centres are arriving fast. GCC leasing in the Mumbai region nearly tripled to 2.7 million sq ft in the first half of 2026. As a result, its national share rose from 5% to 14% (${ext(ANAROCK, "Anarock, Aug 2026")}).`),
    p(`Hiring is also spreading out. Navi Mumbai and Thane carried 44.1% of the region's BFSI postings in FY26, nearly level with the core city's 44.8% (${ext(APNA, "CXOToday on apna data, Sep 2026")}).`),
    h3("Rules Shape the Work"),
    p(`Sebi's chairman has said detailed guidelines on responsible AI in capital markets are coming. They will cover disclosure, accountability and a human-in-the-loop approach (${ext(SEBI, "YourStory, Nov 2026")}).`),
    p(`For a learner, that turns guardrails, audit logs and human review into interview topics. Yet of the ${N} syllabi, Learnbay's is the only one with responsible AI as a full module.`),
    h3("Infrastructure and State Policy"),
    p(`Colt DCS and RMZ are building a 64 MW AI-ready facility on their Navi Mumbai campus, with a hyperscale customer signed (${ext(COLT, "Indian Infrastructure, Oct 2026")}). So serving and monitoring models is a growing job family here.`),
    p(`Meanwhile, Maharashtra's AI Policy 2026 targets ₹10,000 crore of investment, 1.5 lakh jobs, six AI centres of excellence and 2,000 shared GPUs (${ext(MAHA, "Analytics India Magazine, Apr 2026")}).`),
    {
        type: "table",
        head: ["Employer type", "What they build", "Skills the course must give you"],
        rows: [
            ["Bank and insurer GCCs", "Document Q&A over policies and circulars, fraud and credit models", "RAG with citations, classical ML, guardrails"],
            ["Capital-market firms", "Research summaries, surveillance alerts, reconciliation agents", "Agents with human approval, audit logs"],
            ["Data centre and cloud teams", "Model serving at scale", "LLMOps, monitoring, cost control"],
            ["Fintech and AI startups", "Customer agents, underwriting tools", "Agents, MCP, fast deployment"],
        ],
        caption: "Typical work by employer type in the Mumbai region; an editorial summary, not a hiring survey.",
    },
    p("These figures describe the market, though, never Learnbay results."),
];
/* ---------- pay ---------- */
const pay = [
    h2(H_PAY, "AI salaries"),
    quick("Flexiple puts the median AI engineer in Mumbai at ₹8.5 LPA, with the middle half at ₹6-15.9 LPA and the top tenth above ₹20 LPA. National bands for mid-level GenAI engineers, however, run ₹18-35 LPA."),
    {
        type: "table",
        head: ["Role (India)", "Mid-level (3-6 years)", "Senior (7-10 years)"],
        rows: [
            ["Generative AI / LLM Engineer", "₹18-35 LPA", "₹35-60 LPA"],
            ["AI Architect", "₹25-45 LPA", "₹45-75 LPA"],
            ["MLOps Engineer", "₹16-30 LPA", "₹30-55 LPA"],
            ["NLP Specialist", "₹15-28 LPA", "₹28-45 LPA"],
            ["AI / ML Engineer", "₹12-25 LPA", "₹25-40 LPA"],
        ],
        caption: "India-wide bands by role and experience (Taggd, 2026). Market data, not course outcomes.",
    },
    p(`Sources: ${ext(FLEXIPLE, "Flexiple, Aug 2026")} (36 Mumbai records) and ${ext(TAGGD, "Taggd, 2026")}. A Mumbai median across all levels sits well below national mid-level bands, because it includes juniors and renamed roles.`),
    p("The bands also rise with production work: GenAI, MLOps and architect roles pay above generic ML roles. That is why deployment and agents weigh heavily in the ranking above."),
    p("Separately, Learnbay alumni report a 129%* average salary hike. *Self-reported and indicative; past results do not guarantee future outcomes."),
    {
        type: "demoCta",
        title: "Aiming for these AI salary bands?",
        text: "A live demo shows which modules of the GenAI and Agentic AI Master Program lead to GenAI, LLMOps and agent roles.",
        cta: "Book Live Demo Session",
    },
];
/* ---------- by background ---------- */
const fit = [
    h2(H_FIT, "By background"),
    quick("Pick by what you already have. Banking and operations staff need Python and a governed capstone, while developers need agents and LLMOps. Freshers, however, need foundations first, and marketers may need tools rather than engineering."),
    {
        type: "table",
        head: ["Your background", "What you already bring", "What to add first", "Closest match here"],
        rows: [
            ["Banking, insurance or operations", "Process knowledge, controls, audit habits", "Python, ML basics, RAG on policy documents, guardrails", "Learnbay (BFSI elective, non-programmer support)"],
            ["Software or GCC engineer", "Code, APIs, deployment", "LLMs, RAG, agents with MCP, LLMOps", "Learnbay; Boston Institute of Analytics for a classroom"],
            ["Data analyst", "SQL, Python, dashboards", "ML, LLM apps, evaluation", "Learnbay; Imarticus for a data science route"],
            ["Fresher or graduate", "Fundamentals only", "Python and ML first, then GenAI", "Learnbay (Python from scratch); DataMites, SevenMentor or ITvedant for classical AI"],
            ["Marketer, founder or freelancer", "Business use cases", "AI tools and no-code agents", "IIDE"],
        ],
        highlight: [0],
    },
    p("Take a credit operations analyst in Lower Parel. A capstone that reads loan files, checks them against policy and drafts a note for human approval shows both the business and the system. So that story carries a bank interview."),
    p("A Java developer at a Powai GCC, in contrast, starts from the other side. Retrieval, agents and token-cost monitoring are the gaps. Then a deployed agent with a monitoring dashboard becomes the portfolio piece."),
    p(`If your goal is deploying AI inside client systems, also read our ${a(FDE_INDIA_BLOG, "comparison of forward deployed engineer courses in India")}. The ${a(FDE_INDIA_PAGE, "Forward Deployed Engineer course in India")} is taught live online.`),
    {
        type: "band",
        label: "LEARNBAY · GENAI AND AGENTIC AI MASTER PROGRAM",
        title: "From Python to deployed agents,",
        accent: "live online, with a lab at Churchgate.",
        text: "Keep your job and build GenAI apps, RAG assistants and agent pipelines that a Mumbai hiring panel can open and test.",
        tags: [
            "9 months and 400+ hours of live classes",
            "RAG, fine-tuning, agents with MCP and A2A",
            "LLMOps and responsible AI modules",
            "BFSI and other domain electives at no extra charge",
            "Microsoft and IIT Patna certificates",
        ],
        links: [{ label: "GenAI and Agentic AI Master Program details", href: PROGRAM }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "9 months", label: "400+ live hours" },
            { value: "25", label: "seats per batch" },
            { value: "₹1,59,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];
/* ---------- format ---------- */
const format = [
    h2(H_FORMAT, "Classroom or online"),
    quick(`${N - 1} of the ${N} teach in a Mumbai classroom, while Learnbay teaches live online and adds an optional Churchgate lab. So choose a classroom if you need a fixed place to study, and live online if your commute runs long.`),
    {
        type: "table",
        head: ["Provider", "Where in Mumbai", "How classes run"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.centre, pr.format]),
        highlight: [0],
    },
    p("Most classrooms here sit in the western suburbs: Andheri East, Andheri West and Goregaon West, with Dadar in the middle. Boston Institute of Analytics also lists Vikhroli and Dombivli on the Central Line side."),
    p("ITvedant reaches furthest, with centres from Borivali and Vasai to Thane, Vashi, Kalyan and Panvel. So if a classroom near home matters most, check its nearest branch first."),
    p(`Metro Line 3 also changed the trip to South Mumbai and BKC. It runs 33.5 km and 27 stations from Cuffe Parade to Aarey JVLR, through Churchgate, every five minutes at peak (${ext(METRO3, "FPJ, Oct 2025")}).`),
    p("Still, a weekday class after a 7:30 PM arrival home is hard to reach in person from Thane, Kalyan or Vasai. That is the case for live online teaching, with a lab visit only for capstones and mock interviews."),
    p("Live online is not the same as recorded, though. In a live session you can stop the mentor and ask why a retrieval step failed, but a video library cannot answer back."),
];
/* ---------- ratings ---------- */
const ratings = [
    h2(H_RATINGS, "Learner ratings"),
    quick("Learnbay holds 4.7 on Google from 2,599 reviews. Boston Institute of Analytics and DataMites show 4.9 on their own pages, and ITvedant cites 4.7 from Google in its FAQ. The other three show no score, so weigh each figure by its source."),
    {
        type: "table",
        head: ["Provider", "Rating found, with the base behind it"],
        rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
        highlight: [0],
        caption: `Learnbay's ratings as shown on Google, Course Report and SwitchUp; the others as shown on their own pages, ${READ}. A provider's own figure is not an independent review count.`,
    },
    p("Read the lowest reviews first, because repeated complaints about batch delays, changed mentors or placement terms say more than an average score."),
    p("Also, most ratings cover a whole company, not the AI course. So ask for reviews from the last two batches of the exact program."),
];
/* ---------- scorecard ---------- */
const CRIT = ["Program", "2027 stack", "Production depth", "Live teaching", "Mumbai access", "Fee clarity", "Placement detail", "Third-party certificate"];
const SCORES = {
    Learnbay: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    "Boston Institute of Analytics": ["Partly", "Partly", "Yes", "Yes", "No", "Yes", "No"],
    "Imarticus Learning": ["Partly", "Partly", "Yes", "Yes", "Yes", "Yes", "Yes"],
    DataMites: ["Partly", "Partly", "Yes", "Yes", "Partly", "Partly", "Yes"],
    SevenMentor: ["Partly", "Partly", "Yes", "Yes", "Partly", "Partly", "No"],
    ITvedant: ["No", "No", "Yes", "Yes", "No", "Partly", "Yes"],
    IIDE: ["No", "No", "Yes", "Yes", "Partly", "No", "Yes"],
};
const yesScore = (pr) => SCORES[pr.short].filter((c) => c === "Yes").length;
const runnerUp = Math.max(...PROGRAMS.slice(1).map(yesScore));
const score = [
    h2(H_SCORE, "How we scored"),
    quick(`Learnbay meets all seven criteria in full. The nearest, Imarticus, meets ${runnerUp}. Each cell also comes from the tables above, read from official pages on ${READ} or 10 December 2026.`),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "2027 stack.", html: "RAG, fine-tuning, agents, MCP or A2A, and vector databases named in the syllabus.", cross: false },
            { title: "Production depth.", html: "Deployment with monitoring and cost control, plus responsible AI.", cross: false },
            { title: "Live teaching.", html: "Mentor-led classes, in a room or live online, not only recordings.", cross: false },
            { title: "Mumbai access.", html: "A Mumbai address you can visit for this course.", cross: false },
            { title: "Fee clarity.", html: "A rupee figure with the tax treatment stated.", cross: false },
            { title: "Placement detail.", html: "Named inclusions, not a single line of assistance.", cross: false },
            { title: "Third-party certificate.", html: "A university, industry or national skills body on the certificate.", cross: false },
        ],
    },
    {
        type: "table",
        head: CRIT,
        rows: PROGRAMS.map((pr) => [pr.short, ...SCORES[pr.short]]),
        highlight: [0],
        caption: "Yes: met in full. Partly: met in part. No: not met. Imarticus's NSDC, DataMites's IABAC and NASSCOM, ITvedant's IBM and NSDC, and IIDE's NASSCOM certificates count as third-party.",
    },
    p("The ranking is not a straight count of Yes cells. Instead, syllabus coverage carries the most weight, because interviews test it. That is why SevenMentor sits above ITvedant and IIDE despite fewer full marks."),
    p("Where a page contradicts itself, on fees or placement counts, we used its headline figure. We then flagged the clash in the review."),
];
/* ---------- questions to ask ---------- */
const ask = [
    h2(H_ASK, "Questions to ask"),
    quick("Twelve questions sort a strong AI program from a weak one in one counselling call. So ask for every answer in writing."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Which module teaches RAG, and how is retrieval quality measured?", cross: false },
            { title: null, html: "Do I build agents on a named framework, with MCP or A2A?", cross: false },
            { title: null, html: "Is fine-tuning (LoRA or QLoRA) taught hands-on?", cross: false },
            { title: null, html: "Where do I deploy, and how is cost and latency monitored?", cross: false },
            { title: null, html: "Is responsible AI a graded module or a single lecture?", cross: false },
            { title: null, html: "How many hours are taught live, not recorded?", cross: false },
            { title: null, html: "How many learners are in a batch?", cross: false },
            { title: null, html: "What is the total fee with GST, and is there an exam fee?", cross: false },
            { title: null, html: "What happens if I miss three weeks for a quarter-end?", cross: false },
            { title: null, html: "Which Mumbai address runs my batch?", cross: false },
            { title: null, html: "Who issues each certificate?", cross: false },
            { title: null, html: "What exactly does placement support include, and for how long?", cross: false },
        ],
    },
    p(`Learnbay's answers are on the ${a(PROGRAM, "GenAI and Agentic AI Master Program")} page: named modules for all eight skills, 400+ live hours, 25 seats, a 3-year Flexi Pass and 1 year of job assistance.`),
    {
        type: "demoCta",
        title: "Put the twelve questions to Learnbay",
        text: "Book a live demo session and test the GenAI and Agentic AI Master Program against each one.",
        cta: "Book Live Demo Session",
    },
];
/* ---------- traps ---------- */
const traps = [
    h2(H_TRAPS, "Five errors"),
    quick("Most poor choices start with a page title and end before the module list. These five also catch Mumbai learners most often."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Taking \"Mumbai\" in a title at face value.", html: "Some AI pages that surface for Mumbai searches show no Mumbai address, and one national classroom brand lists no Mumbai centre. So confirm where your batch meets.", cross: true },
            { title: "Buying classical AI as GenAI.", html: "Four Mumbai syllabi here teach no agents. If the modules end at CNNs and Flask, it is a 2021 course.", cross: true },
            { title: "Choosing on a famous name alone.", html: "The IIT Bombay and IIM Mumbai programs we found are online and short; check depth, hours and support.", cross: true },
            { title: "Reading \"guaranteed interviews\" as a job.", html: "No program here guarantees employment. Read the eligibility terms behind every interview promise.", cross: true },
            { title: "Comparing base fees.", html: "Some fees include GST and some do not. Compare totals, and add the cost of a second course if the first stops short.", cross: true },
        ],
    },
];
/* ---------- Learnbay by role ---------- */
const role = [
    h2(H_ROLE, "Learnbay by role"),
    quick("Learnbay builds separate tracks for separate roles. Most Mumbai learners start with the GenAI and Agentic AI Master Program. Developers, cloud engineers and client-facing engineers, however, have their own."),
    {
        type: "table",
        head: ["Where you are", "Learnbay program", "Length"],
        rows: [
            ["Working professional or career switcher", a(PROGRAM, "GenAI and Agentic AI Master Program"), "9 months"],
            ["Software developer or SDE", a("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program, GenAI and Agentic AI"), "7 to 8 months"],
            ["Platform or AI systems engineer", a("/ai-engineering-master-program", "AI Engineering Master Program"), "See program page"],
            ["IT professional moving into client-facing AI delivery", a("/artificial-intelligence/forward-deployed-engineer-course", "Forward Deployed AI Engineer Program"), "12 months"],
            ["Manager or team lead", "GenAI and Agentic AI for Managers and Leaders", "6 to 7 months"],
        ],
        highlight: [0],
    },
    p(`Prefer models and analysis to AI apps? Learnbay also teaches the ${a(DS_MUMBAI, "Data Science Course in Mumbai")} and the ${a(ML_MUMBAI, "Machine Learning Course in Mumbai")}.`),
    {
        type: "lineup",
        pills: [`${N} Mumbai programs compared`, "Seven-point scorecard"],
        cards: [
            {
                href: PROGRAM,
                cohort: "Live Cohort",
                name: "GenAI & Agentic AI Certification",
                certified: "IIT PATNA & MICROSOFT CERTIFIED",
                meta: "9 MONTHS • LIVE + HYBRID",
                pitch: "For professionals building GenAI apps and AI agents",
                points: ["Python and ML up to agents and LLMOps.", "Domain electives, BFSI among them.", "Optional lab sessions at Churchgate."],
                cta: "View Program",
                accent: "#5b4ae8",
            },
            {
                href: "/artificial-intelligence/forward-deployed-engineer-course",
                cohort: "Live Cohort",
                name: "Forward Deployed AI Engineer",
                certified: "IIT PATNA & MICROSOFT CERTIFIED",
                meta: "12 MONTHS • LIVE ONLINE",
                pitch: "For engineers taking AI into client systems",
                points: ["Enterprise RAG and agentic engineering.", "Graded client delivery projects.", "Three specialisation tracks."],
                cta: "View Program",
                accent: "#0f9788",
            },
            {
                href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
                cohort: "Live Cohort",
                name: "AI-Powered Cloud & DevOps",
                certified: "MICROSOFT CERTIFIED",
                meta: "9 MONTHS • LIVE + HYBRID",
                pitch: "For engineers running AI infrastructure",
                points: ["Pipelines, reliability and cost at scale.", "Role-based cloud and DevOps tracks.", "Microsoft certification."],
                cta: "View Program",
                accent: "#048aca",
            },
            {
                href: "/artificial-intelligence/sde-master-program-genai-agentic-ai",
                cohort: "Live Cohort",
                name: "SDE Master Program, GenAI & Agentic AI",
                certified: "MICROSOFT CERTIFIED",
                meta: "8 MONTHS • LIVE + HYBRID",
                pitch: "For developers adding GenAI to their stack",
                points: ["GenAI inside your existing code.", "Autonomous agents, built hands-on.", "DSA and system design for SDE rounds."],
                cta: "View Program",
                accent: "#0e7490",
            },
        ],
        stats: [
            { value: "₹45K-₹1.9L", label: "Published fee range in this list" },
            { value: "8", label: "Syllabus skills checked" },
            { value: "7", label: "Scorecard criteria" },
            { value: `1 of ${N}`, label: "Teach all eight skills" },
        ],
    },
];
/* ---------- verdict ---------- */
const final = [
    h2(H_VERDICT, "Bottom line"),
    quick("For most Mumbai professionals, the GenAI and Agentic AI Master Program is the complete route, at the lowest published fee per live hour. So pick a classroom alternative only if a fixed room matters more than syllabus depth."),
    p("Mumbai's AI programs fall into three groups. First, classical programs (DataMites, SevenMentor, Imarticus, ITvedant) teach machine learning well but stop before agents. Second, tool programs (IIDE) teach AI use without code."),
    p("Third, one group teaches the 2027 stack: Boston Institute of Analytics in part, and Learnbay in full, from Python and ML to RAG, fine-tuning, agents, LLMOps and responsible AI."),
    p(`Our recommendation for a working professional is therefore the ${a(PROGRAM, "Learnbay GenAI and Agentic AI Master Program")}: 400+ live hours, 25 seats per batch, IIT Patna and Microsoft certificates, and assured AI job interviews.`),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["Working, and you want the full AI stack with live mentors", a(PROGRAM, "Learnbay GenAI and Agentic AI Master Program"), "All eight skills, 400+ live hours, optional Churchgate lab"],
            ["You know Python and want agents in a classroom", "Boston Institute of Analytics", "Agent frameworks at Andheri and three other branch pages; fee not published"],
            ["You want data science with a stated interview count", "Imarticus Learning", "Andheri East classroom, ₹1,89,900 with taxes, 10 guaranteed interviews stated"],
            ["You want deep learning and an internship phase", "DataMites", "Andheri East, 8 months, IABAC and NASSCOM certificates"],
            ["Your budget is under ₹50,000", "SevenMentor", "Classical AI in Dadar East; GenAI is a separate course"],
            ["You want classical ML in a classroom near Thane, Vashi or Panvel", "ITvedant", "Eight MMR centres, 280+ live session hours; fee not published"],
            ["You want AI tools without coding", "IIDE", "Andheri West campus, 3 months, no code"],
        ],
        highlight: [0],
    },
    p("Whichever you choose, deploy something early and keep the link. After all, a working system with a monitoring view answers more interview questions than any certificate."),
    p(`Ready to compare fees and batch options? Then see the ${a(CITY, "AI Course in Mumbai")} page, or book a demo and bring your shortlist.`),
];
/* ---------- FAQ (answers Google's questions for the main keyword) ---------- */
const FAQ = [
    {
        q: "Which are the best AI courses in Mumbai for 2027?",
        a: "We rank Learnbay's GenAI and Agentic AI Master Program first. It runs 9 months and 400+ live hours, and only its syllabus has all eight 2027 skills. Boston Institute of Analytics and Imarticus Learning then lead the classroom options.",
    },
    {
        q: "Which Mumbai institutes teach AI in a classroom?",
        a: "Boston Institute of Analytics (Andheri and three branch pages), Imarticus Learning and DataMites (both Andheri East), SevenMentor (Dadar East), ITvedant (eight MMR centres) and IIDE (Andheri West). Learnbay, meanwhile, teaches live online with optional Churchgate labs.",
    },
    {
        q: "How much do AI programs cost in Mumbai?",
        a: "Published fees run from ₹45,000 at SevenMentor to ₹1,89,900 with taxes at Imarticus. Learnbay is ₹1,59,000 + GST, with no-cost EMI from ₹7,999 a month. That is ₹469 per live hour with GST, the lowest where both figures are published.",
    },
    {
        q: "Does IIT Bombay offer an AI course for working professionals?",
        a: "Yes. IIT Bombay's Technocraft Centre for Applied AI offers a 5-month Certificate in Generative AI with Great Learning, taught online. IIM Mumbai also runs a short online program on agentic AI for managers. However, neither is a Mumbai classroom course.",
    },
    {
        q: "Which AI course in Mumbai suits a beginner with no coding?",
        a: "If you want to build AI, Learnbay starts Python from the first line and gives non-programmers extra mentor support. If you only want to use AI tools at work, however, IIDE's 3-month no-code program in Andheri West fits better.",
    },
    {
        q: "Does any AI program in Mumbai guarantee a job?",
        a: "No program in this list guarantees a job. Imarticus states 10 guaranteed interviews, and Learnbay offers assured AI job interviews and referrals across 350+ hiring partners. So read the eligibility terms behind any interview promise.",
    },
    {
        q: "What do AI engineers earn in Mumbai?",
        a: "Flexiple's August 2026 data puts the Mumbai median at ₹8.5 LPA, and the top tenth above ₹20 LPA. Mid-level GenAI engineers in India, meanwhile, earn ₹18-35 LPA (Taggd, 2026). These are market figures, though, not course outcomes.",
    },
    {
        q: "Can I learn AI in three months?",
        a: "Three months covers AI tools or one layer of the stack, but not the skills of a job-ready AI engineer. Building and deploying RAG apps and agents, with projects to show, usually takes 6 to 9 months alongside a job.",
    },
    {
        q: "Should I choose a generative AI course or an AI/ML course?",
        a: "Choose one that covers both, because Mumbai interviews test classical ML for risk and fraud work and GenAI for document and agent work. Only one program in this list, however, teaches both in full with deployment.",
    },
    {
        q: "Can I study AI from Thane or Navi Mumbai while working?",
        a: "Yes. Live online suits a long commute, so Learnbay's weekday batch runs 8:00 to 10:30 PM IST, Monday to Thursday. The weekend batch meets on Saturday and Sunday mornings. ITvedant also has Thane and Vashi centres.",
    },
];
/* ---------- link panel ---------- */
const B = (s) => `/blogs/${s}`;
const PANEL = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "AI course comparisons",
            items: [
                { label: "AI Courses in India, Compared", href: INDIA_BLOG },
                { label: "Best AI Courses in Pune", href: B("best-ai-courses-in-pune") },
                { label: "Best AI Courses in Delhi NCR", href: B("best-ai-courses-in-delhi") },
                { label: "Best AI Courses in Bangalore", href: B("best-ai-courses-in-bangalore-with-placement-assistance") },
                { label: "Best AI Courses in Hyderabad", href: B("best-ai-courses-in-hyderabad") },
                { label: "Best AI Courses in Chennai", href: B("best-ai-courses-in-chennai") },
                { label: "Forward Deployed Engineer Courses, Compared", href: FDE_INDIA_BLOG },
            ],
        },
        {
            title: "AI career guides",
            items: [
                { label: "AI Course Fees in India", href: B("ai-course-fees-in-india") },
                { label: "AI Engineer Salary in India", href: B("ai-engineer-salary-in-india") },
                { label: "How to Become an AI Engineer", href: B("how-to-become-an-ai-engineer") },
                { label: "AI Projects", href: B("ai-projects") },
                { label: "Agentic AI vs Generative AI", href: B("agentic-ai-vs-generative-ai") },
                { label: "Highest-Paying AI Jobs in India", href: B("ai-jobs-in-india") },
                { label: "Agentic AI Frameworks Guide", href: B("agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics") },
            ],
        },
        {
            title: "More in Mumbai",
            items: [
                { label: "Best Data Science Course in Mumbai", href: B("best-data-science-course-in-mumbai") },
                { label: "Data Science Course in Mumbai", href: DS_MUMBAI },
                { label: "Machine Learning Course in Mumbai", href: ML_MUMBAI },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI and Agentic AI Master Program", href: PROGRAM },
                { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
                { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                { label: "Forward Deployed AI Engineer Program", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            ],
        },
    ],
};
/* ---------- the article ---------- */
const body = [
    ...top,
    overview,
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    ...side,
    ...stack,
    ...depth,
    ...reviews,
    ...online,
    ...others,
    ...fees,
    ...value,
    ...placement,
    ...market,
    ...pay,
    ...fit,
    ...format,
    ...ratings,
    ...score,
    ...ask,
    ...traps,
    ...role,
    ...final,
];
const programLinks = JSON.stringify(body).split(`href=\\"${PROGRAM}\\"`).length - 1;
export const article = {
    slug: SLUG,
    layout: "v2",
    title: `Best AI Courses in Mumbai 2027: ${N} Programs Compared`,
    description: `The best AI courses in Mumbai for 2027: ${N} programs with a Mumbai classroom or lab, compared on syllabus, live hours, fees, placement and certificates.`,
    canonical: URL,
    ogImage: COVER,
    keywords: "best ai courses in mumbai, top ai courses in mumbai, best ai programs mumbai compared, generative ai and agentic ai courses mumbai compared",
    h1: `Best AI Courses in Mumbai (2027): ${N} Programs Compared`,
    h1Highlight: `${N} Programs Compared`,
    eyebrow: "AI careers · Mumbai · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We read the syllabus, hours, fees, placement terms and certificates of ${N} AI programs with a Mumbai classroom or lab. Only one teaches all eight skills of the 2027 stack, and none guarantees a job.`,
    caption: null,
    facts: [
        { value: "19.2%", label: "Mumbai's share of India's AI job postings", href: id(H_MARKET) },
        { value: "56", label: "BFSI capability-centre units in Mumbai", href: id(H_MARKET) },
        { value: `1 of ${N}`, label: "syllabi teach all 8 skills of the 2027 stack", href: id(H_STACK) },
        { value: "₹8.5 LPA", label: "median AI engineer pay in Mumbai", href: id(H_PAY) },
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
        title: "GenAI and Agentic AI Master Program",
        meta: "9 months · 400+ live hours · IIT Patna and Microsoft certified · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: programLinks }],
    finalCta: {
        title: "Talk your Mumbai AI shortlist through with a counsellor",
        text: "Name any two programs from this list, and in a 15-minute call a counsellor compares them with you, module by module and fee by fee.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best AI Courses in Mumbai",
    disclosure: `Who wrote this list: Learnbay, an AI training institute rated 4.7 on Google, with 35,000+ learners since 2015. The #1 program is our own; all ${N}, ours included, were scored on the same seven criteria.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Side by side", href: id(H_SIDE) },
        { label: "Syllabus", href: id(H_STACK) },
        { label: "Fees", href: id(H_FEES) },
        { label: "Top pick", href: rid(LEARNBAY) },
    ],
    itemList: {
        "@type": "ItemList",
        "@id": `${URL}#ranking`,
        name: `Best AI Courses in Mumbai (2027): ${N} Programs Compared`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: N,
        itemListElement: PROGRAMS.map((pr, i) => ({ "@type": "ListItem", position: i + 1, name: `${pr.provider}: ${pr.program}`, url: `${URL}${rid(pr)}` })),
    },
    liveLdTypes: [],
    related: ["best-ai-courses-in-india-compared", "best-ai-courses-in-pune", "best-forward-deployed-engineer-courses-in-india"],
    next: null,
    blocks: addInterlinks(body, [], PANEL),
    leads: { ...LEADS.ai(N), heroTitle: `Not sure which of these ${N} Mumbai AI programs fits you?` },
    faq: { heading: "Best AI Courses in Mumbai: Questions Readers Ask", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026; updated 10 Dec 2026", toc: "FAQs" },
};
