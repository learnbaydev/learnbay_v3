import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Patna: the live URL /datascience/india/data-science-course-training-in-patna, kept indexed.
 * Built on the page's own live data (stories, support, fee block, domain electives, project cards). Learnbay has no
 * centre in Patna, so the page is live online only (centre: null) and never implies a local office; the nearest
 * optional lab named in the copy is Salt Lake Sector V, Kolkata (contact.ts labsSection).
 *
 * Certificates (client, 10 Dec 2026): this program's partner is IBM (course completion) plus a capstone project
 * certificate. IIT Patna is not named on data science pages, so the page has no IIT Patna line at all (the old
 * certificate block, FAQ and meta were replaced with IBM and Patna-local copy of similar length).
 *
 * Keywords (Semrush India, Keyword Owners sheet, 210/month): data science course in patna, data science courses in
 * patna, data science training in patna, data science institute in patna, data science course fees in patna.
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-patna.json, read 9 Dec 2026):
 * CARRIED
 *  - IBM course and project credentials ("IBM GenAI Certification"): kit certificates (IBM, capstone).
 *  - Bring Your Own Project (meta description): modes, kit projects block, local section.
 *  - GenAI-rich modules, AI-powered tools, ethical use of GenAI tools: genai section, syllabus bodies.
 *  - Live projects and case studies in domains (BFSI, HR, Marketing, Supply Chain, Manufacturing, Healthcare); domain
 *    electives: kit keeps the live list; domain intro; 10-12+ real-time projects carried as "8 to 15 live industry
 *    projects and 2 to 3 capstone projects".
 *  - Career Service Pro: resume building, 1:1 doubt and resume sessions, mock interviews, job calls / referrals:
 *    placement bullets; 350+ hiring partners.
 *  - "Designed for experienced working professionals"; CS, IT or non-technical graduates; prerequisites (basic maths,
 *    basic domain skills): who, fit.
 *  - 1000+ alumni working right after the course; 300+ data science leads/managers after the Data Science and AI
 *    program for Managers and Leaders: placement market paragraph.
 *  - Flexible weekday or weekend batches, hybrid facility: modes (live online; the optional lab is in Kolkata).
 *  - No-cost EMI, installments, zero-interest loans within 12 months: kit fee block, local fee FAQ.
 *  - Recorded sessions for missed classes, batch change and mentor change on request: modes, why intro.
 *  - 24/7 learner support, phone and WhatsApp, reviews, 9K+ / 175% band: kept by the kit (175% not repeated).
 * LEFT OUT
 *  - "Best" in title/H1 and "100% Placement Support" in the title: "best" belongs to the blogs; absolute promise.
 *  - Duration 9-13 months: this program is 9 months.
 *  - "Classroom and online instructor-led training" (FAQ): there is no Learnbay classroom in Patna.
 *  - "80% of the MNCs in the country rely on data-driven insights": no source given or found.
 *  - "INR 7-25 Lakhs per year in India": unsourced; replaced by Taggd's national table.
 *  - "IBM and MS-approved certifications", "two IBM credentials and one certification": Microsoft is not a certificate
 *    of this program (course-ds.ts); flagged for the client. The kit keeps the live collaboration artwork.
 *  - "Support until you find your ideal job", "job and placement services for three years": conflict with the published
 *    1-year job assistance term (hub FAQ).
 *  - "Six 1:1 mock interviews with 350+ MNCs", "more than 450 leading MNCs": counts not published for this program;
 *    kept as 1:1 mock interviews and Learnbay's 350+ hiring partners.
 *  - Early-bird 15-20% discount: superseded by up to 25% scholarship. 70% eligibility, 6 months' experience, group
 *    discount, refund: hub FAQ. "27/7 career support" (typo on the live page): kit support block keeps 24/7 support.
 */
// Sources, each read on 9 Dec 2026
// PTI via Careers360, 13 Oct 2026: Bihar cabinet approves Patna's first tech park at Gardanibagh (MoU with NBCC), expected
// to draw about 100 firms and create over 5,000 direct jobs, under the Bihar IT Policy 2024 and the Bihar GCC Policy 2026
const TECHPARK = "https://news.careers360.com/bihar-cabinet-approves-establishment-of-patnas-first-tech-park-expects-5000-jobs-employment-opportunities-local-youth";
// KNN India, 20 Dec 2024: Bihar Business Connect: about Rs 4,000 crore of IT investment proposals from 40+ companies;
// Rs 70 crore incentive package for a Rs 100 crore investment (department secretary's claim); 10 lakh sq ft office space
const KNN = "https://knnindia.co.in/news/newsdetails/state/bihar/bihar-attracts-rs-4000-cr-in-it-investment-proposals-at-business-summit";
// TeamLease RegTech: Bihar GCC Policy 2026 approved 5 Feb 2026, valid five years; up to 30% capex assistance (cap Rs 50
// crore), 50% lease rental, 50% cloud reimbursement for five years, salary reimbursement for up to 200 staff for three
// years, extra 10% for units outside Patna and Danapur municipal areas
const GCC = "https://teamleaseregtech.com/updates/article/52546/govt-of-bihar-issued-the-approval-for-the-bihar-global-capability-centre-gcc-policy-2026/";
// Indeed India: "5 Data Scientist Jobs and Vacancies in Patna, Bihar": Codebucket Solutions (AI/ML Engineer, in office),
// Technix India Solutions (Data Engineer, Senior Data Engineer)
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India: "17 Data Analyst Jobs and Vacancies in Patna, Bihar": Plus91 Technologies, GeoTechnosoft, Codebucket,
// Technix among employers; one MIS Executive listing hybrid
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India, same day, for comparison: "200 Data Scientist Job Vacancies in Kolkata, West Bengal" and
// "800 Data Scientist Job Vacancies in Marathahalli, Bengaluru, Karnataka" (radius search)
const INDEED_KOL = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_BLR = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Projects-in-demand table, each read on 10 Dec 2026
// Government of Bihar, Department of IT, Bihar State Data Centre / cloud page (live, "Last Updated: 10-Dec-2026"): BELTRON
// is the nodal agency; services include "Providing user based data & Data Analytics to Departments of Bihar"
const BIHAR_CLOUD = "https://betastate.bihar.gov.in/dit/biharcloud.aspx";
// GoodReturns, Jul 2024: "HCLTech has announced the opening of its global delivery centre in Patna"
const HCL = "https://www.goodreturns.in/news/hcl-technologies-opens-global-delivery-centre-in-patna-011-1355203.html";
// PTI via Daily Pioneer, Oct 2023: "Tiger Analytics, headquartered in Santa Clara, has opened its first office in Patna"
const TIGER = "https://dailypioneer.com/2023/business/artificial-intelligence-company-from-silicon-valley-enters-bihar.html";
// BRLPS (JEEViKA) hiring notice, Aug 2025: JEEViKA NIDHI Credit Cooperative Union, Patna; duties include "dashboards, and MIS"
const JEEVIKA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Patna Press, Apr 2025: North and South Bihar Gramin Banks merge; "the head office of Bihar Gramin Bank will be located in Patna"
const BGB = "https://patnapress.com/north-and-south-bihar-gramin-banks-to-merge-into-bihar-gramin-bank-from-may-1-becomes-largest-rural-bank-in-state/";
// COMFED (Sudha) job description, May 2026: "Location: COMFED Headquarters, Patna"; "analyse procurement data to identify
// trends, seasonal variations, productivity gaps"
const COMFED = "https://sudha.coop/wp-content/uploads/2026/05/JD-1.pdf";
// NITI Aayog Frontier Tech, Dec 2025: DeHaat's AI-enabled agriculture network; "Starting in Bihar, it has expanded to serve
// 1.8 million farmers across 12 states"
const DEHAAT = "https://frontiertech.niti.gov.in/story/dehaats-ai-enabled-agriculture-network-driving-market-access-and-efficiency-for-1-8-million-farmers/";
// IGIMS official site (live): "Indira Gandhi Institute of Medical Sciences, IGIMS - Patna"
const IGIMS = "https://www.igims.org/";
// Paras Health official site (live): Paras HMRI Hospital, Patna
const PARAS = "https://www.parashospitals.com/hospitals/paras-hmri-hospital-patna";
// Taggd, 25 Nov 2025: the national data science salary table in course-ds.ts
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
const MANAGERS = "/datascience/data-science-ai-for-managers";
const MASTER = "/datascience/data-science-and-ai-master-certification-program";
const DS_INDIA_BLOG = "/blogs/best-data-science-course-in-india";
export const DS_PATNA_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-patna",
    city: "Patna",
    key: "patna",
    locality: "Patna",
    region: "Bihar",
    centre: null,
    // 58 characters
    title: "Data Science Course in Patna with Live Projects | Learnbay",
    description: "Data science course in Patna, live online: Python, ML and GenAI, 8-15 industry projects and IBM certification. ₹1,20,000 + GST with no-cost EMI.",
    ogDescription: "Bihar's learners join Learnbay's data science batches live from home: Python, statistics, ML and LLM projects with mentors, IBM and capstone certificates, and job-search support.",
    keywords: [
        "data science course in Patna",
        "data science courses in Patna",
        "data science training in Patna",
        "data science institute in Patna",
        "data science course fees in Patna",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Patna",
    h1Span: "Live Online, with Mentor-Reviewed Projects",
    reviewShuffle: 43,
};
const C = DS_PATNA_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online from Patna",
        lede: [
            "Learnbay's ",
            k("data science course in Patna"),
            " brings live, mentor-led classes to your laptop in Boring Road, Kankarbagh or Bailey Road. You learn Python, statistics, machine learning and LLM tools, then prove each skill on a project.",
        ],
    },
    answer: "Learnbay delivers its data science course in Patna through the Data Science and GenAI Program, a 9-month course taught entirely live online in weekday or weekend batches. The fee is ₹1,20,000 + GST, payable as no-cost EMI over 6, 9 or 12 months. You also receive an IBM course completion certificate and a capstone certificate.",
    about: {
        h2: "Data Science Course in Patna at a Glance",
        intro: [
            "Placement assistance backs both certificates. Patna learners sit in the same live batches as learners in Bengaluru or Pune. So in 9 months you go from Python to machine learning, LLM apps, dashboards and big data. Portfolio highlights:",
        ],
        outcomes: [
            { icon: "zap", title: "A credit risk model", body: "Scores loan applicants, then explains which factors drive each decision." },
            { icon: "brain", title: "A document Q&A tool", body: "RAG over policy or product documents, also tested for wrong answers." },
            { icon: "layers", title: "A big data pipeline", body: "Cleans and summarises large files with Spark before any analysis begins." },
        ],
        note: [
            k("Bihar's IT push:"),
            " the state cabinet has approved Patna's first tech park at Gardanibagh, expected to create over 5,000 direct jobs under the Bihar IT Policy 2024 and the Bihar GCC Policy 2026 (",
            src("PTI via Careers360, Oct 2026", TECHPARK),
            ").",
        ],
        careerH2: "How Realistic Is a Data Science Career from Patna?",
        career: [
            [
                "Yes, though most data roles still sit outside the city today. Indeed listed 5 data scientist vacancies in Patna on 9 December 2026, at Codebucket Solutions and Technix India Solutions (",
                src("Indeed, Dec 2026", INDEED),
                ").",
            ],
            [
                "But that is starting to change. At Bihar Business Connect in December 2024, more than 40 companies put forward IT investment proposals worth about ₹4,000 crore (",
                src("KNN India, Dec 2024", KNN),
                ").",
            ],
            ["Meanwhile, live online study lets you prepare for hybrid roles and for jobs in larger hubs without leaving Patna first. New to the field? Skim our list of ", link("data science trends worth tracking", "/blogs/latest-data-science-trends"), "."],
        ],
        stats: [
            { value: "5,000+", label: "direct jobs expected from Patna's first tech park (PTI)" },
            { value: "₹4,000 cr", label: "IT investment proposals at Bihar Business Connect 2024 (KNN)" },
            { value: "129%*", label: "average alumni hike, by their own reports" },
        ],
        statsNote: `${STAR_NOTE} Tech park and investment figures are government expectations and proposals, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Study Live Online from Patna: Two Batch Options",
        intro: "Patna has no Learnbay centre, so every session streams live. First choose the batch that fits around work or college.",
        weekday: ["Monday to Thursday evenings, roughly 10 hours", "Private doubt sessions with your mentor", "Every lecture saved, so a missed night is no loss"],
        weekend: ["Saturday and Sunday mornings, roughly 8 hours", "Bring Your Own Project, shaped with a mentor", "A 3-year Flexi subscription for repeat batches"],
        third: ["For learners in Patna and every district of Bihar", "Closest optional lab: Learnbay's Sector V centre in Kolkata"],
    },
    join: {
        h2: "Enrolling from Patna, Step by Step",
        steps: [
            [k("Try a live session:"), " join a demo class online, then speak with a counsellor about the fee, EMI and timings."],
            [k("Check your starting point:"), " ten minutes of online questions then show your current data skills against the roles you want."],
            [k("Review and plan:"), " a counsellor studies your profile, so your study plan and scholarship (up to 25%) fit you."],
            [k("Confirm your batch:"), " pay ₹1,20,000 + GST at once, or choose no-cost EMI across 6, 9 or 12 months."],
        ],
        hours: "Weekday learners meet from 8:00 PM to 10:30 PM IST, Monday to Thursday. Weekend learners instead log in on Saturdays and Sundays, 8:00 AM-12:00 PM IST. Projects also need a few hours more.",
    },
    why: {
        h2: "Why Patna Learners Pick Learnbay's Data Science Training",
        intro: [
            ["A certificate alone rarely gets anyone a data job. So Learnbay's ", k("data science training in Patna"), " makes you build: each module ends in a project, and a mentor signs it off."],
            ["Group projects come with an assigned mentor. Still, if you find a mentor's style hard to follow, you can ask to switch, and batch timings can change on request too."],
        ],
        cards: [
            { icon: "rocket", title: "Real projects, real data", body: "8 to 15 live industry projects, plus 2 to 3 capstones." },
            { icon: "brain", title: "From ML to LLMs", body: "Regression and classification first, then NLP, RAG and agents." },
            { icon: "users", title: "A mentor for your group", body: "Live classes, 1:1 doubt help and also a dedicated project mentor." },
            { icon: "infinity", title: "Flexi for three years", body: "Repeat a topic with any later live batch." },
            { icon: "briefcase", title: "Help with the job hunt", body: "Mock interviews, resume and LinkedIn reviews, then referrals." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone certificate." },
        ],
        whoH3: "Who Learns Data Science with Us from Patna?",
        who: [
            { icon: "cpu", title: "IT professionals", body: "Working in Patna or remotely, and ready for analytics or ML roles." },
            { icon: "briefcase", title: "Bank, government and business staff", body: "So the data you already handle every day starts to work for you." },
            { icon: "brain", title: "Graduates from any stream", body: "Engineering, commerce or science; Python is taught from zero." },
        ],
        whoMore: [
            "Managing people already? Consider ",
            link("Data Science and AI for Managers", MANAGERS),
            ". Want a broader program with more modules? See the ",
            link("Data Science and AI Master Program", MASTER),
            ".",
        ],
        fitH3: "Is This Course Right for You?",
        fit: {
            yes: ["You want a data career and will build projects to get it", "8-10 hours a week fits around your job or college", "You can handle basic maths and statistics", "You are happy to learn live online"],
            no: ["You need a job guarantee", "You want only recorded lessons", "You want classes in a Patna classroom"],
        },
        vsH3: "Learnbay or a Typical Data Science Program?",
    },
    domain: {
        h2: "Domain Electives for Patna Learners",
        intro: [
            "Data skills land faster when they match an industry you know. So compare ",
            k("data science courses in Patna"),
            " on this point: here you add an elective in banking, healthcare, marketing, supply chain, HR or manufacturing, and a mentor helps you choose.",
        ],
    },
    cert: { h2: "Data Science Certification with IBM", lead: "Two certificates are awarded at the end, so your CV shows both the course and the capstone:" },
    syllabus: {
        h2: "Patna Batch Syllabus: Ten Data Science Modules",
        intro: "Ten modules run across 9 months. First come orientation and Python; then ML foundations, generative AI and agents, followed by statistics, NLP, BI tools, databases and big data. Each module also lists its chapters when expanded.",
        bodies: [
            "Orientation: meet the mentors, install your tools, then agree a target role, whether in Patna or beyond.",
            "Python step by step: control statements, functions, classes and regex, then exception handling and NumPy and Pandas.",
            "The ideas behind modern models: first regression and classification, then deep learning, NLP fundamentals and BERT.",
            "Work with LLMs: prompts, Hugging Face models and RAG, then fine-tuning, GANs and VAEs, Stable Diffusion, Flux and LLMOps.",
            "Agentic AI: build agents in AutoGen, CrewAI and LangGraph, connect them over MCP or A2A, and test no-code builders safely.",
            "Statistics that hold up in interviews: probability, sampling and tests, then EDA, regression, clustering, ensembles and forecasting.",
            "Language data at depth: embeddings and transformers, then seq2seq, text classification, topic models and NLP metrics.",
            "Present your findings: analytics basics, Power BI with DAX, and also Tableau dashboards for decision makers.",
            "SQL fundamentals and analytics queries first, then MongoDB and NoSQL for records that do not sit in neat tables.",
            "Hadoop and Spark, with their ecosystems, so large government or retail datasets stay workable.",
        ],
    },
    local: {
        h2: "Learning Data Science from Patna: The Local Picture",
        blocks: [
            { k: "p", r: ["Patna is early in its tech journey, so an honest plan starts there. This section first sets out what the state is building. Then it shows where today's data jobs are, and how a week of study fits around work in the city."] },
            { k: "h3", t: "What Bihar is building for tech jobs" },
            {
                k: "ul",
                items: [
                    [k("A first tech park:"), " the state cabinet approved Patna's first technology park at Gardanibagh, with NBCC, expected to draw about 100 firms and over 5,000 direct jobs (", src("PTI via Careers360, Oct 2026", TECHPARK), ")."],
                    [k("GCC Policy 2026:"), " approved on 5 February 2026 for five years, with up to 30% capital assistance, lease and cloud reimbursements and salary support for up to 200 staff per unit (", src("TeamLease RegTech", GCC), ")."],
                    [k("IT Policy 2024:"), " the department secretary described a ₹70 crore incentive package for a ₹100 crore investment, and said the state has 10 lakh square feet of office space (", src("KNN India, Dec 2024", KNN), ")."],
                    [k("Investor interest:"), " IT investment proposals worth about ₹4,000 crore came from 40+ companies at Bihar Business Connect 2024 (", src("KNN India, Dec 2024", KNN), ")."],
                ],
            },
            {
                k: "p",
                r: ["One detail matters for Patna: the GCC policy adds 10% for units outside the Patna and Danapur municipal areas (", src("TeamLease RegTech", GCC), "). New centres may therefore appear around the city as well as in it."],
            },
            { k: "note", r: [k("Plans, not placements."), " These are policies, proposals and expected jobs. So none of them is a Learnbay outcome, and it will take time before they turn into openings."] },
            { k: "h3", t: "The Bihar GCC Policy 2026 in brief" },
            { k: "p", r: ["Global capability centres are the employers most likely to bring data teams to the state, so the incentives on offer are worth knowing."] },
            {
                k: "table",
                caption: "Selected incentives under the Bihar GCC Policy 2026, as summarised by TeamLease RegTech",
                head: ["Incentive", "What the policy offers"],
                rows: [
                    ["Capital assistance", "Up to 30% of capital spend, capped at ₹50 crore"],
                    ["Office lease", "50% reimbursement of lease rental"],
                    ["Cloud costs", "50% reimbursement for five years"],
                    ["Salaries", "Reimbursement for up to 200 employees for three years"],
                    ["Location bonus", "An extra 10% outside the Patna and Danapur municipal areas"],
                    ["Term", "Approved 5 February 2026, valid for five years"],
                ],
            },
            { k: "p", r: ["Source: ", src("TeamLease RegTech", GCC), ". Still, incentives do not guarantee that any company will open a centre, or that a centre will hire data staff in a given year."] },
            { k: "h3", t: "Data jobs advertised in Patna today" },
            { k: "p", r: ["Indeed's Patna searches on 9 December 2026 show a small local market. Most listings were in person, but one analyst-type listing was hybrid."] },
            {
                k: "table",
                caption: "What Indeed showed for Patna on 9 Dec 2026. Advertisers are job-board facts, not Learnbay placement results.",
                head: ["Indeed search", "Jobs listed", "Advertisers on page one", "Reference"],
                rows: [
                    ["Data Scientist", "5", "Codebucket Solutions (AI/ML Engineer), Technix India Solutions (Data Engineer)", [src("Indeed, Dec 2026", INDEED)]],
                    ["Data Analyst", "17", "Plus91 Technologies, GeoTechnosoft, Codebucket Solutions, Technix India Solutions", [src("Indeed, Dec 2026", INDEED_DA)]],
                ],
            },
            {
                k: "p",
                r: ["The local titles lean towards data engineering, MIS and database work. So they map onto the SQL, MongoDB, Hadoop and Spark modules, so a Patna learner can target local roles while building skills for larger hubs."],
            },
            { k: "h3", t: "Aiming beyond Bihar while you study in Patna" },
            {
                k: "p",
                r: ["With 5 data scientist listings in Patna against hundreds in larger hubs, a first data job may well be hybrid or in Bengaluru, Hyderabad, Kolkata or Delhi NCR. Studying online, however, lets you build the profile before deciding whether to move."],
            },
            {
                k: "ul",
                items: [
                    [k("Build for the target employer:"), " choose a domain elective and capstone that match the industry you want to join, so your projects speak its language."],
                    [k("Practise remote interviews:"), " Learnbay's mock interviews already run online, which mirrors how most first-round screens happen."],
                    [k("Keep a public portfolio:"), " a GitHub profile with your 8 to 15 projects, so a recruiter in another city can judge your work without meeting you."],
                ],
            },
            {
                k: "p",
                r: ["When you do apply out of state, say early in a cover note whether you can relocate or want a hybrid arrangement. That way, a clear answer up front can save a round of back-and-forth with the recruiter."],
            },
            { k: "h3", t: "A study week that fits Patna working hours" },
            {
                k: "ul",
                items: [
                    [k("Weekday batch:"), " live classes Monday to Thursday, 8:00-10:30 PM IST, after office or college. Then keep Saturday morning for the week's project."],
                    [k("Weekend batch:"), " live classes Saturday and Sunday, 8:00 AM-12:00 PM IST. Then spend two weekday evenings on assignments."],
                    [k("Missed a class?"), " Watch the recording first, post doubts in your batch group, and book a 1:1 session if you are stuck."],
                ],
            },
            { k: "p", r: ["You need a laptop, a stable broadband or 4G connection and 8-10 hours a week. Heavier notebooks run in Google Colab, so an older laptop still works."] },
            { k: "h3", t: "From a Patna job title to the right module" },
            {
                k: "table",
                caption: "How the roles in Patna's listings line up with the course, in Learnbay's own reading",
                head: ["Patna listing", "Core skill tested", "Module to prioritise"],
                rows: [
                    ["Data Engineer", "Moving and preparing data at volume", "Big Data (Hadoop, Spark) and DBMS"],
                    ["AI/ML Engineer", "Training and deploying models", "Foundation for GenAI; Statistics and ML"],
                    ["Data Analyst", "SQL queries and clear reports", "DBMS; Data Analytics and Visualization"],
                    ["MIS Executive", "Accurate recurring reports", "Power BI and DAX; SQL fundamentals"],
                ],
            },
            { k: "h3", t: "What the IBM certificate tells a Patna recruiter" },
            {
                k: "p",
                r: ["The program awards an IBM course completion certificate and a capstone project certificate. So a recruiter sees two signals: you finished a structured course, and a mentor signed off a full industry capstone."],
            },
            {
                k: "p",
                r: ["Still, certificates open the door and projects win the offer. So if you apply to hubs far from Bihar, put the capstone first on your CV, because it shows the work and not only the course."],
            },
            { k: "h3", t: "Project ideas with a Bihar angle" },
            { k: "p", r: ["Pick one for Bring Your Own Project, or instead shape it around your employer's data. Treat them as starting points we suggest; none describes a project a past learner built."] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Crop price forecaster", body: "Model mandi prices for a crop over time and flag likely spikes for traders." },
                    { icon: "file", title: "Public service dashboard", body: "Turn open government data on schools or health centres into a Power BI view by district." },
                    { icon: "chat", title: "Citizen feedback analyser", body: "Classify customer or citizen feedback by topic and sentiment with NLP." },
                ],
            },
            { k: "h3", t: "Localities across Patna, Danapur and Hajipur" },
            {
                k: "p",
                r: ["You can study from any part of the city: Boring Road, Kankarbagh, Rajendra Nagar, Patliputra and Danapur, or Hajipur across the river. Learners elsewhere in Bihar also follow the same live classes."],
            },
            {
                k: "p",
                r: ["There is no Learnbay centre in Patna. But anyone keen on in-person project time can book Learnbay's Kolkata lab in Salt Lake Sector V; the course never requires a visit."],
            },
            { k: "h3", t: "Where Bihar's own background fits a data career" },
            { k: "p", r: ["Your current work is often the shortest route into data. Still, these pairings are Learnbay's planning suggestions for common Patna backgrounds, not results of earlier batches."] },
            {
                k: "table",
                caption: "Background-to-target pairs suggested by Learnbay for Patna learners",
                head: ["Where you work now", "First data role to aim for", "Project that proves it"],
                rows: [
                    ["Government office or scheme MIS desk", "MIS or reporting analyst", "District-level dashboard from open government data"],
                    ["Bank branch or NBFC", "Credit analyst", "Repayment risk model with reasons per borrower"],
                    ["Family trading or retail business", "Business analyst", "Sales and stock forecast from your own ledgers"],
                    ["School or coaching teacher with maths", "Junior data analyst", "A results analysis using hypothesis tests"],
                    ["Engineering graduate preparing for jobs", "Trainee data engineer", "A Spark pipeline over a large public dataset"],
                ],
            },
            { k: "p", r: ["Choose one row, then keep your elective, projects and capstones pointing the same way. Recruiters remember a coherent story far more easily than a list of tools."] },
            { k: "h3", t: "Nine months in four stages (approximate)" },
            { k: "p", r: ["Timings shift a little from batch to batch, so treat these stages as a guide rather than a timetable."] },
            {
                k: "table",
                caption: "Approximate stages of the Data Science and GenAI Program for a Patna learner",
                head: ["Stage", "Approx. months", "Focus", "Checkpoint"],
                rows: [
                    ["Foundations", "1", "Orientation, Python, NumPy and Pandas", "A cleaned, charted dataset"],
                    ["Modern AI", "2-4", "Model foundations, generative AI, agents", "A RAG demo and a tool-using agent"],
                    ["Core data science", "5-7", "Statistics, ML, advanced NLP, Power BI and Tableau", "A tested model and a dashboard"],
                    ["Scale and finish", "8-9", "SQL, MongoDB, Hadoop, Spark, capstones", "2 to 3 capstones presented to mentors"],
                ],
            },
            { k: "h3", t: "Reading the Patna job ads correctly" },
            { k: "p", r: ["The Patna results on Indeed are few, so each one is worth reading closely. Three patterns stood out on 9 December 2026:"] },
            {
                k: "ul",
                items: [
                    [k("Titles cross over:"), " the 'data scientist' search returned AI/ML engineer and data engineer posts (", src("Indeed, Dec 2026", INDEED), "), so read the duties before deciding a post is not for you."],
                    [k("Most work is on-site:"), " the AI/ML engineer listings were in person, and only one analyst-type listing was hybrid (", src("Indeed, Dec 2026", INDEED_DA), ")."],
                    [k("Analyst posts lean on reporting:"), " so MIS titles reward strong SQL and dashboard skills more than advanced modelling."],
                ],
            },
            { k: "h3", t: "Interview preparation when employers are far away" },
            { k: "p", r: ["Many of your interviews may happen on video with companies in other cities. So prepare for that format deliberately:"] },
            {
                k: "ul",
                items: [
                    [k("Test your setup:"), " camera at eye level, a quiet room and a wired or stable connection for coding rounds."],
                    [k("Share your screen well:"), " keep one notebook open with a clean, commented version of your best project."],
                    [k("Rehearse a two-minute project story:"), " the problem, the data, the model, the result and then what you would improve."],
                    [k("Use the mocks:"), " Learnbay's 1:1 mock interviews already run online, so they are close to the real thing."],
                ],
            },
            { k: "h3", t: "Power and network cuts: a simple backup plan" },
            {
                k: "p",
                r: ["Any city can have an outage on a class night. So keep a phone hotspot ready, save work to the cloud as you go, and rely on the class recording if the connection drops."],
            },
            { k: "p", r: ["If an outage hits during a project deadline, message your mentor in the batch group early. A short delay agreed in advance is far better than a rushed submission."] },
            { k: "h3", t: "Staying in Patna or moving for the first job" },
            {
                k: "p",
                r: ["The numbers make the choice clear-eyed. For example, on 9 December 2026, Indeed listed 5 data scientist vacancies in Patna, compared with 200 in Kolkata (", src("Indeed, Dec 2026", INDEED_KOL), ") and 800 in a Bengaluru search centred on Marathahalli (", src("Indeed, Dec 2026", INDEED_BLR), ")."],
            },
            {
                k: "p",
                r: ["Patna's planned tech park and Bihar's GCC incentives could change that over time, but they are plans. A practical approach: apply locally and to hybrid roles first, then to the larger hubs."],
            },
            { k: "p", r: ["Kolkata is the nearest large market and also the city with Learnbay's closest optional lab, which some Bihar learners may find convenient later on."] },
            { k: "h3", t: "Working well with a mentor you meet online" },
            {
                k: "ul",
                items: [
                    ["Send your question with the code and the error message, not only a description."],
                    ["Book a 1:1 doubt session once you are stuck for more than a day."],
                    ["Ask for feedback on one thing at a time, for example feature choice or chart design."],
                    ["Keep a running log of mentor advice, so it becomes your revision sheet before interviews."],
                ],
            },
            { k: "h3", t: "Before you sign up: a Patna checklist" },
            {
                k: "ul",
                items: [
                    ["First join a live demo class from the room and connection you will actually use."],
                    ["Pick weekday nights or weekend mornings, then block nine months in your calendar."],
                    ["Decide on a domain elective linked to the job you want."],
                    ["Choose how to pay: in full, no-cost EMI over 6, 9 or 12 months, or a zero-interest loan."],
                    ["Accept that the course is fully online from Patna, so there is no local centre to visit."],
                ],
            },
            { k: "h3", t: "Picking an elective with Bihar's economy in mind" },
            { k: "p", r: ["Electives on this program cover banking and finance, HR, marketing, supply chain, manufacturing and healthcare. So choose the one where you already understand the data."] },
            {
                k: "table",
                caption: "Elective ideas for Patna backgrounds, prepared by Learnbay as suggestions",
                head: ["Your experience", "Elective to consider", "A question you could answer with data"],
                rows: [
                    ["Bank, NBFC or microfinance work", "BFSI", "Which loan accounts need follow-up this month?"],
                    ["Hospital, clinic or pharmacy chain", "Healthcare", "Which medicines run short before the month ends?"],
                    ["Distribution, FMCG or retail", "Supply chain", "Which routes deliver late, and why?"],
                    ["Recruitment or HR administration", "HR", "Which new hires are most likely to leave early?"],
                    ["Sales or field marketing", "Marketing", "Which campaigns brought customers who stayed?"],
                ],
            },
            { k: "h3", t: "Questions for your counsellor call" },
            {
                k: "ul",
                items: [
                    ["Who will my project mentor be, and how do I reach them between classes?"],
                    ["If my office hours change, can I move between the weekday and weekend batches?"],
                    ["How are online mock interviews and project reviews booked?"],
                    ["What decides the scholarship, and how much could apply to me?"],
                    ["How does placement assistance work for someone applying from Patna to other cities?"],
                ],
            },
            { k: "h3", t: "One week on the weekend batch" },
            {
                k: "table",
                caption: "An example weekend-batch week for a Patna learner; adapt it freely",
                head: ["Day", "Plan", "Approx. hours"],
                rows: [
                    ["Saturday morning", "Live class, 8:00 AM-12:00 PM IST", "4"],
                    ["Sunday morning", "Live class, 8:00 AM-12:00 PM IST", "4"],
                    ["Monday night", "Rewatch the hardest part of the recording", "1"],
                    ["Wednesday night", "Assignment and Bring Your Own Project work", "2"],
                ],
            },
            { k: "p", r: ["That comes to roughly 11 hours in a normal week. Lighter weeks happen, but capstone weeks ask for more."] },
            { k: "h3", t: "Bihar Business Connect 2024 in numbers" },
            { k: "p", r: ["The December 2024 investor meet gives a sense of how IT firms view the state. For example, KNN India reported these figures:"] },
            {
                k: "table",
                caption: "IT figures from Bihar Business Connect 2024, as reported by KNN India, 20 Dec 2024",
                head: ["Item", "Reported figure"],
                rows: [
                    ["IT investment proposals", "About ₹4,000 crore"],
                    ["Companies proposing", "More than 40"],
                    ["Industry representatives attending", "More than 200"],
                    ["Incentive example cited", "₹70 crore package for a ₹100 crore investment (department secretary's claim)"],
                    ["Office space in the state", "10 lakh square feet"],
                ],
            },
            { k: "p", r: ["Source: ", src("KNN India, Dec 2024", KNN), ". Still, proposals are intentions, not completed investments, and none of these figures describes Learnbay learners."] },
            { k: "h3", t: "A short glossary for Patna job ads" },
            {
                k: "ul",
                items: [
                    [k("Data engineer:"), " builds the pipelines that feed analysts; prepare with SQL, Hadoop and Spark."],
                    [k("AI/ML engineer:"), " trains and ships models; prepare with Python, ML foundations and generative AI."],
                    [k("MIS executive:"), " produces recurring reports; prepare with SQL, Power BI and DAX."],
                    [k("In person or hybrid:"), " whether you must attend an office, which the Patna listings state clearly."],
                    [k("Immediate joiner:"), " the employer wants someone who can start soon, so time applications near the end of the course."],
                ],
            },
            { k: "h3", t: "Chhath, weddings and exam season" },
            {
                k: "p",
                r: ["Chhath Puja, the wedding months and family exam seasons are busy times in many Patna homes. So note them before you pick a batch, and plan to use recordings for any classes you miss."],
            },
            { k: "p", r: ["If a family event swallows an entire module, retake it through your 3-year Flexi subscription when the next batch reaches that point."] },
            { k: "h3", t: "Checks before you apply outside Bihar" },
            {
                k: "ul",
                items: [
                    ["Your GitHub shows clean, documented notebooks that run without your laptop's local files."],
                    ["Your resume lists projects first, with the result of each in one line."],
                    ["You can share a live dashboard link instead of screenshots."],
                    ["You have practised at least two online mock interviews with screen sharing."],
                    ["Your notice period, relocation stance and hybrid preference are clear in your cover note."],
                ],
            },
            { k: "h3", t: "One learner from Kankarbagh" },
            { k: "note", r: ["Read the story as an illustration."] },
            {
                k: "p",
                r: ["Picture Neha, who handles MIS reports for a Patna distributor. She joins the weekday batch, rebuilds her monthly sales report in SQL and Power BI, then adds a demand forecast as her own project."],
            },
            {
                k: "p",
                r: ["Her capstones cover crop price forecasting and customer feedback analysis. Next, she applies for analyst roles in Patna and hybrid roles elsewhere, with three projects she can demonstrate live on a call."],
            },
            { k: "h3", t: "Bihar's own data: where public numbers become portfolio work" },
            {
                k: "p",
                r: ["Bihar's Department of IT names BELTRON as the nodal agency for the state cloud, and one listed service is data analytics for state departments (", src("Government of Bihar, read 10 Dec 2026", BIHAR_CLOUD), "). So public-sector data work is not only a Delhi or Bengaluru story."],
            },
            {
                k: "p",
                r: ["Agriculture shows the same pattern. For example, a COMFED (Sudha) job description based at its Patna headquarters asks for procurement data to be analysed for trends and seasonal gaps (", src("COMFED, May 2026", COMFED), ")."],
            },
            { k: "p", r: ["That is why the projects and electives below lean on text, forecasting and dashboards. They are also the skills these Bihar employers describe in their own words."] },
        ],
    },
    genai: {
        h2: "Language Models and Agents for Data Scientists",
        body: [
            ["Analysts now work with LLMs as much as with spreadsheets. So you learn to write prompts, store embeddings, retrieve documents through LangChain or LlamaIndex and fine-tune OpenAI GPT and Hugging Face models."],
            [
                "You then build agents that plan steps and call tools in LangGraph, CrewAI and AutoGen, wired together through MCP. A good primer is our ",
                link("generative AI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools Patna Learners Work With", lead: "tools and libraries, from Python and SQL to Tableau, MongoDB and AWS Bedrock." },
    placement: {
        h2: "Career Support for Data Science Learners in Patna",
        lead: ["From your first project, the career team works with you on:"],
        bullets: ["Resume rebuild and LinkedIn review", "One-to-one mock interviews in the style of MNC rounds", "Mentor feedback on your project portfolio", "Referrals to 350+ hiring partners across India"],
        jobsH2: "Data Science Jobs Open to Patna Learners",
        jobsLead: ["With the program behind you, you can apply for:"],
        market: [
            {
                k: "p",
                r: ["Patna's planned tech park in Gardanibagh is expected to draw about 100 firms (", src("PTI via Careers360, Oct 2026", TECHPARK), "). Until it fills, most data roles for Patna learners will be hybrid or in larger hubs."],
            },
            { k: "p", r: ["Learnbay's own numbers: upwards of 1,000 alumni had jobs the day their course ended, and 300+ took on data science lead or manager posts once they completed the Data Science and AI program for Managers and Leaders."] },
            { k: "p", r: ["The policy figures and listings on this page are market data, so they are not Learnbay placements."] },
        ],
        salaryH3: "Data Science Salary Ranges in India",
        salaryLead: ["There is no well-sampled salary series for Patna, so the table below gives Taggd's India-wide ranges for each role (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["Pay for first jobs is lower, and offers also vary by employer and city. Market data only, never Learnbay results."],
    },
    projects: {
        h2: "Industry Projects You Will Complete",
        intro: "Every project hands you a real dataset and a business question. Then, across 9 months, you finish 8 to 15 of them and 2 to 3 capstones, each defended in front of a mentor.",
        // Bihar hires for public data and citizen services, health and HR in new IT centres: review analysis (text), the
        // health monitor (healthcare) and IBM HR analytics show in full; the BMW pricing brief stays listed by title
        pick: [2, 0, 1],
        demand: {
            h3: "Data Science Projects Patna and Bihar Employers Hire For",
            lead: [
                "Patna's data work sits in public services, rural finance, agriculture, healthcare and a few new IT centres. So each row pairs a Bihar employer with the program project, module or elective that builds the matching skill. We read every source on 10 December 2026.",
            ],
            caption: "Local industries in Patna and Bihar, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Patna or Bihar", "What you build in the program"],
            rows: [
                [
                    "E-governance and state data",
                    [k("BELTRON"), ", the Bihar Department of IT's nodal agency, whose state cloud offers data analytics to departments (", src("Govt of Bihar", BIHAR_CLOUD), ")"],
                    "Amazon Customer Review Analysis (text and sentiment), then Power BI dashboards in Data Analytics and Visualization",
                ],
                [
                    "IT services and analytics",
                    [k("HCLTech"), "'s global delivery centre in Patna (", src("GoodReturns, Jul 2024", HCL), "); ", k("Tiger Analytics"), "' first Patna office (", src("PTI, Oct 2023", TIGER), ")"],
                    "IBM HR Analytics project; Statistics and Machine Learning module",
                ],
                [
                    "Rural banking and microfinance",
                    [k("Bihar Gramin Bank"), ", head office in Patna (", src("Patna Press, Apr 2025", BGB), "); ", k("JEEViKA NIDHI"), ", Patna, which asks for dashboards and MIS (", src("BRLPS, Aug 2025", JEEVIKA), ")"],
                    "BFSI domain elective; SQL in Database Management Systems; Power BI and DAX",
                ],
                [
                    "Agriculture and dairy",
                    [k("COMFED (Sudha)"), ", Patna headquarters, analysing procurement trends (", src("COMFED, May 2026", COMFED), "); ", k("DeHaat"), ", which started in Bihar (", src("NITI Aayog, Dec 2025", DEHAAT), ")"],
                    "Supply Chain domain elective; time series forecasting in Statistics and Machine Learning",
                ],
                [
                    "Healthcare",
                    [k("IGIMS"), ", Patna (", src("IGIMS", IGIMS), "); ", k("Paras HMRI Hospital"), ", Patna (", src("Paras Health", PARAS), ")"],
                    "Samsung Health Monitor App project; Healthcare domain elective",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work; they do not promise openings, and none of them is a Learnbay hiring partner unless stated elsewhere.",
            ],
        },
    },
    centre: {
        h2: "Learning Data Science Live Online from Patna",
        body: [
            ["Learnbay has no office or classroom in Patna. Instead, every class streams live in the evening or at the weekend, and each one is recorded in case you miss it."],
            ["Project reviews run on video with your mentor, and mock interviews happen online too. Doubts between classes then go to your batch group on the Learnbay app."],
            ["Optional labs run in Kolkata's Sector V and six other cities, for anyone who wants in-person project time. But nothing in the course requires a visit."],
        ],
    },
    guidesIntro: "Planning a switch into data from Patna? These Learnbay articles help you compare programs, plan the move and then prepare for technical rounds.",
    faq: [
        {
            q: "Data science course fees in Patna: what will I pay?",
            a: "₹1,20,000 plus 18% GST covers the full 9 months. Pay it at once, split it as no-cost EMI over 6, 9 or 12 months, or take a zero-interest loan. A profile-based scholarship can reach 25%.",
        },
        {
            q: "Which certificates does the Patna data science course award?",
            a: "Two. First, an IBM course completion certificate; then a capstone project certificate for your industry capstone. Both come with the same live online course, so Patna learners earn exactly what learners in other cities earn.",
        },
        {
            q: "Is there a data science institute in Patna with classroom training?",
            a: "Learnbay has no classroom in Patna. So its data science course runs live online for Patna learners, and optional classroom labs are in Salt Lake Sector V, Kolkata, and six other cities.",
        },
        {
            q: "Are there data science jobs in Patna?",
            a: "A few. Indeed showed 5 data scientist and 17 data analyst vacancies in Patna on 9 December 2026, at firms such as Codebucket Solutions, Technix India Solutions and Plus91 Technologies. But most data roles are still in larger hubs or hybrid.",
        },
        {
            q: "Which Patna employers work with data, beyond IT firms?",
            a: "Public bodies and co-operatives do too. For example, BELTRON runs the state cloud that offers data analytics to departments, and COMFED (Sudha) in Patna hires for procurement data analysis (sources read 10 December 2026).",
        },
        {
            q: "What does Bihar's IT and GCC policy mean for tech jobs in Patna?",
            a: "The state is offering incentives to IT firms and GCCs, and has approved Patna's first tech park at Gardanibagh, expected to create over 5,000 direct jobs (PTI, October 2026). Still, these are plans and expectations, not guaranteed openings.",
        },
        {
            q: "Can I learn data science online from Patna and still get placement support?",
            a: "Yes. Resume and LinkedIn reviews, mock interviews and referrals to 350+ hiring partners are all delivered online, so it works the same as in every city.",
        },
        {
            q: "What do I need to study online from Patna?",
            a: "A laptop, a stable broadband or 4G connection and 8-10 hours a week. Heavier code runs in Google Colab, so an older laptop still works; recordings also cover any class lost to a power or network cut.",
        },
    ],
    faqLabel: "Patna Questions",
    faqSub: "Patna answers: online classes, fees, IBM certification, local jobs and Bihar's IT plans",
    courseDescription: "Learnbay's Patna data science program is taught entirely online, live, for learners across Bihar. Across 9 months the syllabus runs from Python and statistics through machine learning, then generative AI and agents, Power BI dashboards, SQL databases and Hadoop or Spark. Expect 8 to 15 industry projects, 2 to 3 capstones, an IBM course completion certificate, a capstone certificate and placement assistance.",
    closing: {
        title: "Where do your skills stand? Find out in 10 minutes.",
        body: "Take a short online test against the data roles you want. Rather speak to a person? WhatsApp or call the Learnbay team.",
        related: ["Looking at other options? ", link("Compare data science courses in India", DS_INDIA_BLOG), "."],
    },
    areasLede: "Learners in Patna, Hajipur, Danapur and across Bihar join every class live online.",
    sources: [
        `${TECHPARK} | PTI: Patna's first tech park at Gardanibagh, ~100 firms, 5,000+ direct jobs, under Bihar IT Policy 2024 and GCC Policy 2026 (13 Oct 2026) | read 9 Dec 2026`,
        `${KNN} | Bihar Business Connect: ~Rs 4,000 cr IT proposals from 40+ companies; Rs 70 cr incentive for Rs 100 cr investment (secretary's claim); 10 lakh sq ft office space (20 Dec 2024) | read 9 Dec 2026`,
        `${GCC} | Bihar GCC Policy 2026: approved 5 Feb 2026, five years; 30% capex (cap Rs 50 cr), lease, cloud and salary support; +10% outside Patna and Danapur | read 9 Dec 2026`,
        `in.indeed.com/Data-Scientist-jobs-in-Patna,-Bihar | 5 data scientist vacancies in Patna; Codebucket Solutions, Technix India Solutions; in person | read 9 Dec 2026`,
        `in.indeed.com/Data-Analyst-jobs-in-Patna,-Bihar | 17 data analyst vacancies in Patna; Plus91, GeoTechnosoft, Codebucket, Technix; one hybrid listing | read 9 Dec 2026`,
        `in.indeed.com/Data-Scientist-jobs-in-Kolkata,-West-Bengal | 200 data scientist vacancies in Kolkata, comparison | read 9 Dec 2026`,
        `in.indeed.com/Data-Scientist-jobs-in-Marathahalli,-Bengaluru,-Karnataka | 800 data scientist vacancies in a Marathahalli-centred Bengaluru search, comparison | read 9 Dec 2026`,
        `${BIHAR_CLOUD} | BELTRON nodal agency; data analytics for Bihar departments | read 10 Dec 2026`,
        `${HCL} | HCLTech global delivery centre in Patna (Jul 2024) | read 10 Dec 2026`,
        `${TIGER} | Tiger Analytics' first Patna office (PTI, Oct 2023) | read 10 Dec 2026`,
        `${BGB} | Bihar Gramin Bank head office in Patna (Apr 2025) | read 10 Dec 2026`,
        `www.brlps.in/UplodFiles/Career/Detailed%20Advertisement%20for%20JEEViKA%20NIDHI.pdf | JEEViKA NIDHI, Patna: dashboards and MIS duties (Aug 2025) | read 10 Dec 2026`,
        `${COMFED} | COMFED HQ Patna: procurement data analysis role (May 2026) | read 10 Dec 2026`,
        `${DEHAAT} | DeHaat started in Bihar, 1.8 million farmers (Dec 2025) | read 10 Dec 2026`,
        `${IGIMS} | IGIMS Patna | read 10 Dec 2026`,
        `${PARAS} | Paras HMRI Hospital, Patna | read 10 Dec 2026`,
        `${TAGGD} | national data science salary bands (course-ds.ts table, 25 Nov 2025) | course file`,
    ],
};
export const applyPatnaDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
