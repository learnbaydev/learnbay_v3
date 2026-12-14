import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Jaipur: the LIVE URL (/datascience/india/data-science-course-training-in-jaipur), rebuilt on
 * the course-city kit. Online only: Learnbay has no centre in Jaipur (centre: null). Keywords (Keyword Owners sheet,
 * 720/month): data science course / courses / training / institute / course fees in Jaipur.
 *
 * Live claims carried (datascience__india__data-science-course-training-in-jaipur.json):
 * - IBM collaboration and IBM course completion certificate; capstone project certificate (kit cert list)
 * - fee ₹1,20,000 + 18% GST, up to 25% scholarship on profile review, no-cost EMI (kit fee block, join steps, FAQ)
 * - six domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain: kept from the live list),
 *   electives updated with industry trends, 1:1 counselling before choosing (domain intro)
 * - live projects and capstones, group projects under a mentor, choose your own capstone (why, projects intro);
 *   the live FAQ's "10-12+ real-time projects" sits inside the course file's "8 to 15 live industry projects"
 * - 1:1 doubt sessions, live instructor-led classes, recorded sessions, batch or timing change, mentor change on
 *   request, Learnbay app with batch and mentors (modes, centre section)
 * - weekday or weekend batches (modes); hybrid project sessions are kept only as "online" (no Jaipur centre)
 * - Career Service Pro: 70% in course tasks and exams to qualify, six 1:1 mock interviews, resume building,
 *   LinkedIn profile review, 350+ hiring partners (placement)
 * - 6+ months of work experience for the job placement program (fit list, FAQ)
 * - 1000+ alumni started working after the course; 300+ moved to data science project lead or manager roles after
 *   the Data Science and AI program for Managers (placement lead, whoMore)
 * - CS, IT and non-technical learners can enroll; basic maths / statistics as a prerequisite (who, fit)
 * - GenAI tools such as ChatGPT used with ethical practice; AWS and Azure deployment; Excel, Python, SQL, Power BI,
 *   Tableau, big data, ML, NLP, deep learning (genai, tools)
 * - the "9K+ / 175%" stories band and the live project cards (Samsung, IBM HR, Amazon, BMW) come from the base data
 *   and are untouched; the 175% figure is not repeated in this copy
 *
 * Live claims dropped, with the reason:
 * - "Best" in title/H1: the city blog owns "best" (brief)
 * - "9-13 months": the course file's duration is 9 months
 * - "classroom and online / offline sessions": Learnbay has no Jaipur centre; the copy must not imply one
 * - "IBM and MS" / "two IBM certifications (project and course)": the DS program's certificates are IBM course
 *   completion and a capstone project certificate (course-ds.ts); Microsoft is not on this program
 * - IIT Patna (client, 10 Dec 2026): not named on data science pages; IBM is this program's partner (audit fix)
 *
 * Projects by local demand (10 Dec 2026): COPY.projects.pick shows BMW, Amazon and Samsung in full (automotive tenants
 * at Mahindra World City, tourism reviews, healthcare products); COPY.projects.demand maps Jaipur industries to them.
 * - "R" and "data structures and algorithms": not in the program's current module list
 * - "INR 7-25 lacs" for data scientists: no source on the page; replaced with sourced figures (Indeed, Taggd)
 * - "15%-20% early-bird discount", "group discount", "interest-free loans": time-bound offers not on the program page;
 *   the fee block keeps up to 25% scholarship and no-cost EMI. FLAG for client if these offers still run
 * - job assistance length: the live page says both "three years" and "1 year after completion"; left out until the
 *   client confirms which is current. FLAG
 * - "24/7 mentors on call/chat": the base data's "24X7 Learner's Support" band stays; not restated in copy
 *
 * Sources read 9 Dec 2026 are listed in COPY.sources.
 */
const RAJ_GCC = "https://www.legal500.com/intelligence/india/employment-and-hr/impetus-to-gccs-in-india-rajasthan-releases-its-gcc-policy";
const MWC = "https://www.mahindra.com/news-room/press-release/en/mahindra-world-city-jaipur-now-home-to-north-india-s-largest-multi-product-sez";
const ANSR = "https://pr.timesofsandiego.com/article/Private-Equity-Backed-Enterprises-Drive-64percent-of-New-GCCs-in-Indias-Emerging-Tier-II-Cities-ANSR-Report-Reveals/6a19b0b72c0fec000268d745";
const INDEED = "https://in.indeed.com/career/data-scientist/salaries/Jaipur--Rajasthan";
const INDEED_DA = "https://in.indeed.com/career/data-analyst/salaries/Jaipur--Rajasthan";
const RAJ_AI = "https://www.etvbharat.com/en/state/rajasthan-digifest-tie-global-summit-2026-state-launches-ai-and-machine-learning-policy-enn26010604298";
const NSEZ = "https://nsez.gov.in/Performance.aspx";
const OUTLOOK_T = "https://www.outlooktraveller.com/whats-new/rajasthan-tourism-boom-over-109-million-tourist-visits-in-six-months-here-are-the-top-destinations";
const RISL = "https://cca.gov.in/rajcomp.html";
const RAJ_AIP = "https://www.outlookbusiness.com/policy/rajasthan-unveils-ai-machine-learning-policy-2026-employment-policy-to-integrate-ai";
const NOIDA = "/datascience/india/data-science-course-training-in-noida";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_JAIPUR_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-jaipur",
    city: "Jaipur",
    key: "jaipur",
    locality: "Jaipur",
    region: "Rajasthan",
    centre: null,
    title: "Data Science Course in Jaipur with Placement - Learnbay",
    description: "Data science course in Jaipur, live online: 9 months of Python, ML and GenAI projects with an IBM certificate. ₹1,20,000 + GST on no-cost EMI.",
    ogDescription: "Jaipur's online data science program: mentor-led Python, ML and GenAI classes, projects matched to local industry, IBM certification and Career Service Pro.",
    keywords: [
        "data science course in Jaipur",
        "data science courses in Jaipur",
        "data science training in Jaipur",
        "data science institute in Jaipur",
        "data science course fees in Jaipur",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Jaipur",
    h1Span: "Live Online, with IBM Certification",
    reviewShuffle: 57,
};
const C = DS_JAIPUR_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Jaipur",
        lede: [
            "Our ",
            k("data science course in Jaipur"),
            " runs live online, so a desk in Malviya Nagar or Vaishali Nagar becomes your classroom. Learn Python, SQL, machine learning and GenAI, then prove it on live industry projects.",
        ],
    },
    answer: "Learnbay's data science course in Jaipur is the Data Science and GenAI Program: 9 months of live online classes on Python, statistics, machine learning, generative AI and Power BI. The fee is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. You also earn an IBM course completion certificate and a capstone project certificate, with placement assistance.",
    about: {
        h2: "Data Science Course in Jaipur: What You Get",
        intro: [
            "Jaipur has no Learnbay classroom, but the course does not need one. Mentors teach live on weekday evenings or weekend mornings, so your portfolio grows as you go. By the end you can show three pieces of work:",
        ],
        outcomes: [
            { icon: "layers", title: "A Power BI dashboard", body: "Built on a messy real dataset that you clean in Python and SQL first." },
            { icon: "brain", title: "A tested ML model", body: "Trained, tuned and explained, with the metrics a hiring panel asks about." },
            { icon: "rocket", title: "A GenAI data assistant", body: "An LLM app that answers questions from documents, using RAG." },
        ],
        note: [
            k("Local context:"),
            " Rajasthan's GCC Policy 2025 aims for more than 200 global capability centres in the state by 2030, with jobs for 150,000 professionals (",
            src("Khaitan & Co via Legal500, Dec 2025", RAJ_GCC),
            ").",
        ],
        careerH2: "Is Data Science a Good Career Choice in Jaipur?",
        career: [
            [
                "Yes, because the employer base already exists. Mahindra World City, a 1,500-acre SEZ, names Deutsche Bank, Infosys and Metlife among its tenants and reported more than 35,000 people employed (",
                src("Mahindra press release, Apr 2018", MWC),
                ").",
            ],
            [
                "Investors are looking past the metros too. ANSR lists Jaipur among the tier 2 cities where new GCCs are opening (",
                src("ANSR, May 2026", ANSR),
                "). Many data roles are also hybrid or remote, so living in Jaipur is no barrier.",
            ],
        ],
        stats: [
            { value: "200+", label: "GCCs Rajasthan targets by 2030" },
            { value: "35,000+", label: "people employed at Mahindra World City (2018)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Market figures come from the sources above and are not Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options for Jaipur Learners",
        intro: "One syllabus and one mentor team serve both slots. So choose whichever suits your work hours; if those change, the 3-year Flexi Pass lets you move to a later batch.",
        weekday: ["Monday to Thursday evenings, around 10 live hours a week", "1:1 doubt sessions after class", "Every class recorded, in case you miss one"],
        weekend: ["Saturday and Sunday mornings, around 8 live hours a week", "Project work in your mentor group", "Suits shift work or weekday travel"],
        third: ["Classes, reviews and mock interviews reach you online in Jaipur", "Learnbay app chat with your batch and mentors"],
    },
    join: {
        h2: "How Do You Enroll from Jaipur?",
        steps: [
            [k("Talk to a counsellor:"), " on a call or WhatsApp, about the syllabus, the fee and which batch fits your job."],
            [k("Take the skill-gap test:"), " next, spend ten minutes online to see where you stand today."],
            [k("Get your profile reviewed:"), " this then sets your learning plan and any scholarship, up to 25% of the fee."],
            [k("Reserve a seat:"), " pick weekday or weekend and pay ₹1,20,000 + GST, or spread it on no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday classes run 8:00 to 10:30 PM IST, Monday to Thursday. Weekend classes run 8:00 AM to 12:00 PM IST on Saturday and Sunday. Also plan a few more hours a week for projects.",
    },
    why: {
        h2: "Why Pick Learnbay's Data Science Training in Jaipur?",
        intro: [
            [
                "Short answer: you learn by doing real work, with a mentor checking it. This ",
                k("data science training in Jaipur"),
                " runs 8 to 15 live industry projects and 2 to 3 capstone projects, chosen around your domain.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Industry projects", body: "Live projects plus 2 to 3 capstones, each reviewed by a mentor." },
            { icon: "layers", title: "Domain electives", body: "BFSI, healthcare, supply chain, manufacturing, HR or marketing." },
            { icon: "users", title: "1:1 doubt sessions", body: "Ask mentors directly, instead of a forum that replies days later." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Rejoin live batches for three years to revise any module." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six 1:1 mock rounds, a stronger resume and LinkedIn feedback." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone project certificate." },
        ],
        whoH3: "Who Joins This Program from Jaipur?",
        who: [
            { icon: "cpu", title: "IT and software staff", body: "Developers and testers adding data and ML skills to their role." },
            { icon: "briefcase", title: "Finance and operations", body: "Analysts in banking, accounts or MIS who want to model, not just report." },
            { icon: "brain", title: "Non-IT graduates", body: "Coding starts at zero, so added classes help non-coders keep pace." },
        ],
        whoMore: [
            "Leading a team instead? The ",
            link("Data Science and AI for Managers", MANAGERS),
            " program is built for leads; 300+ of its learners went on to data science project lead or manager posts.",
        ],
        fitH3: "Will This Course Suit You?",
        fit: {
            yes: ["You know basic maths and statistics, or will learn them", "8-10 spare hours a week are realistic for you", "You want projects to show recruiters", "You want placement support (it needs 6+ months of work experience)"],
            no: ["You want a certificate without projects", "You want recorded videos only", "You expect a job guarantee"],
        },
        vsH3: "Learnbay Compared with a Typical Program",
    },
    domain: {
        h2: "Which Domain Should You Pair with Data Science?",
        intro: ["Choose the industry you know best, because projects in that field make your experience count in interviews. The electives are also updated as hiring shifts. A counsellor helps you pick one, 1:1, before you enroll."],
    },
    cert: { h2: "Certificates You Earn", lead: "Two certificates come with this data science program, and the second one is tied to your own capstone project:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "The modules run from Python basics through statistics and machine learning to GenAI, agents, Power BI, SQL and big data. Each one opens to show its chapter list.",
        bodies: [
            "Meet your mentors, set up Python and map the data roles open to Jaipur learners, local and remote.",
            "Python from scratch: loops, functions, regex and OOP, then NumPy, Pandas and charts on real business tables.",
            "Machine learning from first principles: regression, classification, neural nets and language models through BERT.",
            "Prompting, LLMs, Hugging Face, RAG, LangChain and fine-tuning, plus image models and LLMOps on Azure OpenAI.",
            "Build agents with AutoGen, CrewAI and LangGraph, connect them through MCP and run them on AWS Bedrock.",
            "Statistics for real decisions: probability, sampling, hypothesis tests and EDA, then models up to seasonal forecasting.",
            "Text in depth: preprocessing, embeddings, transformers, sequence-to-sequence models, topic modelling and NLP metrics.",
            "Excel analytics first, then DAX-driven Power BI reports and Tableau views a manager can act on.",
            "SQL fundamentals and advanced analytics queries, then MongoDB for flexible NoSQL data.",
            "Hadoop and its ecosystem, then Spark, for datasets too large for a single laptop.",
        ],
    },
    local: {
        h2: "Studying Data Science from Jaipur: Employers, Policy and Your Week",
        blocks: [
            { k: "p", r: ["You can train for data roles from Jaipur without relocating. The city already has a working IT SEZ and a state policy that chases GCCs. It also has room for analysts who can handle GenAI tools."] },
            { k: "h3", t: "Who Hires Data Talent in and around Jaipur" },
            { k: "p", r: ["The list is shorter than Bengaluru's, but it is real. Banks, insurers and IT services firms run teams at Mahindra World City, and attracting GCCs is now written state policy."] },
            {
                k: "table",
                caption: "Jaipur's data job landscape (public sources; market facts, not Learnbay placements)",
                head: ["Cluster", "What the source reports", "Source"],
                rows: [
                    ["Mahindra World City SEZ", "1,500-acre multi-product SEZ; Deutsche Bank, Infosys and Metlife among 80+ companies; 35,000+ people employed", [src("Mahindra, Apr 2018", MWC)]],
                    ["Rajasthan GCC Policy 2025", "Over 200 GCCs targeted by 2030, with employment for 150,000 professionals", [src("Legal500, Dec 2025", RAJ_GCC)]],
                    ["Emerging GCC corridors", "Jaipur named with Coimbatore, Indore, Kochi and Lucknow among tier 2 cities drawing new centres", [src("ANSR, May 2026", ANSR)]],
                    ["Pay benchmarks", "Average base pay: data scientist ₹7,92,743 (7 salaries); data analyst ₹5,85,268 (6 salaries)", [src("Indeed, Oct 2026", INDEED), "; ", src("Indeed, Sep 2025", INDEED_DA)]],
                ],
            },
            { k: "p", r: ["Read the salary samples with care, because a handful of reports can swing an average. They show the range of local pay, not what any Learnbay learner earned."] },
            { k: "p", r: ["What do these teams need? First, reporting roles lean on SQL, Excel and dashboards. Data science roles then add Python modelling and statistics. Newer GenAI roles also add LLMs and retrieval. The syllabus covers all three layers, in that order."] },
            { k: "h3", t: "What Rajasthan's GCC Policy Changes" },
            {
                k: "p",
                r: [
                    "The policy pays companies to hire and train inside the state. Its standard track offers a training incentive of 50%, up to ₹10,000 per person per month for a year (",
                    src("Legal500, Dec 2025", RAJ_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The first ten eligible GCCs per threshold can also claim 30% salary reimbursement for three years and upskilling support of up to ₹30,000 per employee. The policy runs until 31 March 2029 (",
                    src("Khaitan & Co, Dec 2025", RAJ_GCC),
                    ").",
                ],
            },
            { k: "p", r: ["For a learner, that points to more analyst and data science roles opening in Rajasthan over the next few years. Still, the 200-GCC figure is a target, not hiring that has already happened."] },
            { k: "h3", t: "Should You Wait to Move to a Metro?" },
            { k: "p", r: ["Not to start learning. Every class, review and mock interview is online, so the course is identical in Jaipur and Bengaluru. Build the portfolio first; decide on a move only when an offer asks for one."] },
            { k: "p", r: ["Many data teams hire for hybrid or remote work, so your first role may not need a move at all. Even when it does, a finished portfolio and certificates travel with you."] },
            { k: "h3", t: "Domain Electives That Match Jaipur's Employers" },
            { k: "p", r: ["The tenants of Mahindra World City show which electives have local relevance. In fact, the SEZ's own release names companies across finance, healthcare products and manufacturing (", src("Mahindra, Apr 2018", MWC), ")."] },
            {
                k: "table",
                caption: "Electives mapped to sectors present at Mahindra World City (tenant names from the 2018 release; not Learnbay hiring partners)",
                head: ["Elective", "Tenants named in that sector", "A project angle"],
                rows: [
                    ["BFSI", "Deutsche Bank, Metlife", "Policy lapse prediction or transaction anomaly scoring"],
                    ["Healthcare", "Poly Medicure, TTK Healthcare", "Demand forecasting for medical consumables"],
                    ["Manufacturing", "JCB, Ball Corporation, Gravita", "Machine downtime prediction from sensor logs"],
                ],
            },
            { k: "p", r: ["A tenant list is not a hiring list, though. Use it to aim your capstone at an industry with a local presence, then check current openings on company career pages."] },
            { k: "h3", t: "Fitting Classes Around a Jaipur Workday" },
            { k: "p", r: ["Most learners keep their job and study around it. For example, a weekday-batch week often looks like this:"] },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday nights:"), " live classes from home, once the evening commute is done."],
                    [k("Friday:"), " watch any recording you missed, then post doubts on the Learnbay app."],
                    [k("Saturday:"), " two or three hours on your current project, plus a 1:1 doubt slot if you are stuck."],
                    [k("Sunday:"), " rest, or revise the statistics behind the next module."],
                ],
            },
            { k: "p", r: ["Prefer weekends? That batch instead keeps weekday evenings for work and family."] },
            { k: "h3", t: "Project Ideas with a Rajasthan Angle" },
            { k: "p", r: ["Your capstone can follow your domain elective. So here are directions you could take, using public or synthetic data:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Tourism footfall forecast", body: "Predict seasonal visitor numbers for hotels or monuments with time series models." },
                    { icon: "layers", title: "Gold and gem price board", body: "Track price movements and present them in a Power BI dashboard." },
                    { icon: "file", title: "Loan default scoring", body: "Classify credit risk for a BFSI elective, with features a manager can follow." },
                    { icon: "brain", title: "Textile review insights", body: "Group online reviews of block prints with NLP topic models." },
                    { icon: "cpu", title: "Rooftop solar output", body: "Forecast generation from weather data using regression and ensembles." },
                    { icon: "rocket", title: "Scheme document assistant", body: "A RAG chatbot that answers questions from public government documents." },
                ],
            },
            { k: "h3", t: "Where You Can Join From" },
            { k: "p", r: ["Location inside the city does not matter for an online course. So you can log in from Malviya Nagar, Vaishali Nagar, Mansarovar, Jagatpura, C-Scheme, Sitapura or the Mahindra World City side, or from Ajmer, Kota and Udaipur."] },
            { k: "p", r: ["All you need is a laptop for Python and reliable internet. Your mentors then walk you through installing the tools during orientation."] },
            { k: "h3", t: "Before You Enroll: Three Checks" },
            {
                k: "ul",
                items: [
                    [k("Your hours:"), " block the batch slot in your calendar for a month before you commit, and see if it holds."],
                    [k("Your domain:"), " list the industry you know best; that decides your elective and the shape of your capstone."],
                    [k("Your target:"), " pick two or three job titles from the roles list below and read current postings for them."],
                ],
            },
            { k: "p", r: ["Got all three? Then book a demo class and see one live session before you decide. It is the quickest way to judge the pace, the mentors and whether the slot fits your Jaipur routine."] },
            { k: "p", r: ["Still unsure after that, take the skill test or talk the plan through with a counsellor."] },
            { k: "h3", t: "Rajasthan's AI and ML Policy: Why It Matters to You" },
            {
                k: "p",
                r: [
                    "Rajasthan now has an AI and ML policy of its own. It was unveiled in Jaipur in January 2026, at a regional AI conference held with the DigiFest and TiE Global Summit (",
                    src("ETV Bharat, Jan 2026", RAJ_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The plan includes AI training for more than 50,000 young people and 20,000 government officials, plus special incentives for industries that adopt AI (",
                    src("ETV Bharat, Jan 2026", RAJ_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Union Minister Ashwini Vaishnaw also said an advanced AI data centre will be set up in Jaipur (",
                    src("ETV Bharat, Jan 2026", RAJ_AI),
                    "). It is an announcement, not a working facility yet, so treat it as a direction of travel.",
                ],
            },
            { k: "p", r: ["What does that mean for a learner? Firms that take up AI incentives must hire staff who prepare data, train models and judge whether an AI output is right. That is exactly the skill set this course builds, so the timing helps."] },
            { k: "h3", t: "Turning a Jaipur Job into a Data Career" },
            { k: "p", r: ["Your past work is not wasted. Most Jaipur professionals already hold a piece of the data puzzle, and the course fills in the rest. For instance, this table shows common starting points:"] },
            {
                k: "table",
                caption: "Typical moves from a current role (illustrative paths, not guaranteed outcomes)",
                head: ["Where you are now", "A realistic first target", "What to add in the course"],
                rows: [
                    ["Bank or insurance operations at an SEZ", "Risk or operations analyst", "SQL, statistics, classification models, BFSI elective"],
                    ["Software developer or tester", "ML engineer or data engineer", "Statistics, model tuning, Spark, MLOps on cloud"],
                    ["Accounts, MIS or Excel reporting", "Business or data analyst", "Python, Power BI with DAX, hypothesis testing"],
                    ["Export house or handicraft trade", "Supply chain or demand analyst", "Time series forecasting, dashboards, supply chain elective"],
                    ["Hotel, travel or tourism operations", "Marketing or customer analyst", "Segmentation, clustering, review mining with NLP"],
                    ["Teacher, researcher or fresh graduate", "Junior data analyst", "Python from zero, SQL, two portfolio projects"],
                ],
            },
            { k: "p", r: ["To use placement support you need six or more months on the job. Fresh graduates still learn the full syllabus; they simply build a longer project record before applying."] },
            { k: "h3", t: "The Nine Months, Module by Module" },
            { k: "p", r: ["The table follows the module order in the syllabus above. However, treat the month bands as a rough guide, because each batch publishes its own calendar."] },
            {
                k: "table",
                caption: "An approximate module path (month bands are a guide, not a fixed timetable)",
                head: ["Roughly", "Modules", "What you can show at the end"],
                rows: [
                    ["Month 1", "Induction, Python for GenAI", "Clean scripts that load and reshape a business table"],
                    ["Months 2-3", "Foundation for GenAI", "A first classifier and a small neural network"],
                    ["Months 3-4", "Generative AI", "A retrieval-based assistant built on your own documents"],
                    ["Month 5", "Agentic AI", "A small multi-agent workflow with tool calls"],
                    ["Months 6-7", "Statistics and ML, advanced ML for text", "A tested forecast and a text-mining notebook"],
                    ["Months 8-9", "Analytics and BI, SQL and MongoDB, Hadoop and Spark, capstones", "A dashboard and a capstone in your elective"],
                ],
            },
            { k: "p", r: ["Projects run alongside the modules, not after them. As a result, by month nine you should have several reviewed pieces of work, not one rushed final project."] },
            { k: "h3", t: "How to Read a Jaipur Data Job Post" },
            { k: "p", r: ["Job ads in the city often mix analyst, MIS and data science duties under one title. So read past the title to the tasks."] },
            {
                k: "ul",
                items: [
                    [k("Tools line:"), " SQL and Excel point to reporting; Python, scikit-learn or PyTorch point to modelling; LangChain or \"LLM\" points to GenAI work."],
                    [k("Verbs:"), " \"maintain reports\" is analyst work, while \"build and deploy models\" is data science."],
                    [k("Domain words:"), " claims, underwriting or credit mean BFSI; batch, yield or downtime mean manufacturing."],
                    [k("Must versus nice-to-have:"), " apply when you meet the core list, even if a few extras are missing."],
                ],
            },
            { k: "p", r: ["Copy three posts you like into a sheet and mark each skill. Then, within a month, you will see which modules matter most for the jobs you want."] },
            { k: "h3", t: "Interview Practice for SEZ, GCC and Services Panels" },
            { k: "p", r: ["Panels at banks, insurers and IT services firms tend to test three things: SQL under time pressure, how you explain a model, and how you handled messy data."] },
            {
                k: "ol",
                items: [
                    ["First, write SQL by hand for joins, window functions and group-by questions, then check it."],
                    ["Next, explain one model to a non-technical manager in two minutes, using a business outcome."],
                    ["Tell the story of a project problem: what broke, what you tried, what you learned."],
                    ["Finally, prepare a short answer on responsible GenAI use, because many teams now ask it."],
                ],
            },
            { k: "p", r: ["Career Service Pro's six 1:1 mock interviews let you rehearse each of these with feedback before the real panel."] },
            { k: "h3", t: "Stay in Jaipur or Relocate?" },
            { k: "p", r: ["Start where you are. The course costs the same and runs the same from Jaipur, and you also keep your income while you study."] },
            { k: "p", r: ["Consider relocating only for a specific offer. Bengaluru, Hyderabad, Pune and Delhi NCR have larger data teams, but rent and travel eat into a higher salary."] },
            { k: "p", r: ["If you want to stay, aim at SEZ and GCC employers in the city, plus remote roles. Open to moving instead? Then apply across cities and let the best offer decide."] },
            { k: "h3", t: "An Example Learner" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Meera, 27, works in insurance operations at an SEZ firm and handles claim reports in Excel. So she joins the weekday batch and picks the BFSI elective."] },
            { k: "p", r: ["By month four she has a small assistant that answers questions from policy wordings. By month seven she also has a claims-fraud classifier, and her capstone scores policy lapse risk on synthetic data."] },
            { k: "p", r: ["She uses the mock interviews to practise explaining the lapse model, then applies for risk analyst roles in Jaipur and remote BFSI teams."] },
            { k: "h3", t: "The Weekend Route Through the Course" },
            { k: "p", r: ["Some Jaipur professionals travel for work midweek or run a family business in the evenings. For them, the weekend batch is the safer choice."] },
            {
                k: "ul",
                items: [
                    [k("Saturday morning:"), " the week's first live session, with questions taken in class."],
                    [k("Sunday, same hours:"), " the second session, often moving into project work."],
                    [k("Two short weekday slots:"), " 45 minutes each for assignments, fitted around travel."],
                    [k("Whenever needed:"), " a 1:1 doubt session booked through the app."],
                ],
            },
            { k: "p", r: ["Content, mentors and certificates are the same as on the weekday batch. Only the timing changes."] },
            { k: "h3", t: "What Remote Data Work Looks Like from Jaipur" },
            { k: "p", r: ["A remote analyst usually works from tickets or requests. First a manager asks a question; then you pull the data, test an idea and share a chart or a short note."] },
            { k: "p", r: ["Communication is half the job. In practice, clear written updates, tidy notebooks and a calm explanation on a video call build trust faster than clever code."] },
            { k: "p", r: ["The course gives you practice in all of these. Every project ends with a review, so you get used to presenting work and taking feedback."] },
            { k: "h3", t: "Making Your Portfolio Easy to Judge" },
            {
                k: "ol",
                items: [
                    ["Pin your three best projects: one dashboard, one ML model and one GenAI app."],
                    ["Open each README with the business question and the answer, before any code."],
                    ["Add a screenshot or a short screen recording, so a recruiter sees the result without running anything."],
                    ["Link the portfolio from your resume and your LinkedIn headline."],
                ],
            },
            { k: "p", r: ["Career Service Pro's resume work and LinkedIn feedback build on this, so start the habit from your first project."] },
            { k: "h3", t: "Getting the Most from the Flexi Pass" },
            { k: "p", r: ["The 3-year Flexi Pass is more than insurance against a missed month. You can also rejoin live batches to revise a module before an interview, or to catch up on GenAI topics as they change."] },
            { k: "p", r: ["So plan to use it. Note the modules you found hardest, and sit them again live when your schedule allows."] },
            { k: "h3", t: "Your Opening Weeks" },
            { k: "p", r: ["Week one is orientation: meeting mentors, installing tools and mapping the roles you want. Python then starts soon after."] },
            { k: "p", r: ["Treat the first month as habit-building. Join live, finish assignments the same week, and book a doubt session the first time you feel lost, not the third."] },
            { k: "h3", t: "Questions Jaipur Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Do I need a computer science degree?"), " No. Non-technical learners can enroll alongside CS and IT graduates, and coding starts from the basics."],
                    [k("Can I keep my job?"), " Yes. Both batches run outside standard office hours."],
                    [k("Is the certificate enough to get hired?"), " Rarely on its own. Projects, interviews and domain knowledge do most of the work."],
                    [k("Is there a job guarantee?"), " No. You get placement assistance through Career Service Pro and 350+ hiring partners."],
                ],
            },
            { k: "h3", t: "Finding Openings Around Jaipur" },
            { k: "p", r: ["Data roles in the city are spread across company career pages, LinkedIn and referrals, so one job board will miss many of them."] },
            {
                k: "ul",
                items: [
                    ["Follow the career pages of firms in Mahindra World City and Sitapura, and set alerts for analyst and data titles."],
                    ["Search LinkedIn for Jaipur plus remote, and turn on the open-to-work setting for recruiters only."],
                    ["Ask former colleagues inside banks and IT services firms about teams that are hiring."],
                    ["Use the referrals that come through Learnbay's hiring partners once Career Service Pro opens."],
                ],
            },
            { k: "h3", t: "Talking About Your Domain in Interviews" },
            { k: "p", r: ["Your past job is a strength if you frame it well, because interviewers want to hear that you understand the business problem behind the data."] },
            { k: "p", r: ["Prepare one story where your domain knowledge changed a technical choice. For example, knowing how claims are filed might tell you which features could leak the answer into a model."] },
            { k: "p", r: ["That kind of answer separates a domain expert who codes from a coder who has only seen tutorials."] },
            { k: "h3", t: "Studying Alongside a Family Business" },
            { k: "p", r: ["Many Jaipur families run shops, export units or hotels, and evenings often belong to the business. If that is you, choose the batch around your busiest hours instead of a typical office day."] },
            { k: "p", r: ["Your own business can also be a project source. Sales records, stock levels or bookings, with personal details removed, make a strong and genuine capstone."] },
            { k: "h3", t: "Learners from Across Rajasthan" },
            { k: "p", r: ["The batch is not limited to Jaipur. Learners in Kota, Udaipur, Ajmer, Jodhpur or Bikaner join the same classes, so the advice on this page applies to them too."] },
            { k: "p", r: ["For them, Jaipur's SEZ and GCC employers are the nearest in-state option. Remote roles, meanwhile, are just as open to them as to anyone in the capital."] },
            { k: "h3", t: "A Sunday Review Ritual" },
            { k: "p", r: ["Spend 30 minutes each Sunday on three questions: what did I learn, what am I stuck on, and what will I finish this week?"] },
            { k: "p", r: ["Write the answers in one running document. By month six it becomes a record of progress you can draw on in interviews, and it also shows your mentor where to help."] },
            { k: "h3", t: "Reading Local Salary Data Sensibly" },
            { k: "p", r: ["The Indeed averages earlier on this page rest on a handful of reports, so one unusually high or low salary can move them a lot."] },
            { k: "p", r: ["Use them as a rough local marker, compare them with India-wide ranges, and remember that remote roles may pay on a different scale altogether."] },
            { k: "h3", t: "Why Jaipur Is a Good Place to Retrain" },
            { k: "p", r: ["You keep your job, your home and your support network while you study. Shorter commutes than in the big metros also leave more evening energy for class."] },
            { k: "p", r: ["Turn that into steady progress: a fixed class routine, projects finished on schedule and a portfolio ready before you start applying."] },
            { k: "h3", t: "Study Habits That Work from Home" },
            { k: "p", r: ["Pick one fixed study spot and keep your phone in another room during class. Use headphones with a microphone, too, so you can ask questions live."] },
            { k: "p", r: ["Plan around Jaipur's wedding and festival season. When a family event clashes with class, watch the recording, but tell your mentor early if a whole week will be lost."] },
            { k: "note", r: ["Each market number above is cited from a public source. It describes the job market, not Learnbay results, and it is not a promise of a job."] },
        ],
    },
    genai: {
        h2: "Where GenAI Fits in a Data Science Course",
        body: [
            ["Data scientists now work next to LLMs. You learn prompt design, embeddings, retrieval with LangChain and LlamaIndex, and fine-tuning, and you practise using tools such as ChatGPT responsibly."],
            [
                "Later modules add agents built with AutoGen, CrewAI and LangGraph, connected through MCP. For the bigger picture, read ",
                link("what agentic AI means for data scientists", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools, from Excel, Python and SQL to Power BI, Spark and GenAI frameworks, with deployment practice on AWS and Azure." },
    placement: {
        h2: "Placement Support for Jaipur Learners",
        lead: [
            "More than 1,000 Learnbay alumni started working as soon as they finished. Career Service Pro opens once your course tasks and exams average 70% or better, and includes:",
        ],
        bullets: ["Six 1:1 mock interviews, matched to the companies you target", "Resume building around your projects", "LinkedIn profile review", "Referrals through 350+ hiring partners"],
        jobsH2: "Data Science Jobs You Can Target from Jaipur",
        jobsLead: ["Roles open to you after the program include:"],
        market: [
            { k: "p", r: ["Local hiring centres on the SEZ at Mahindra World City and the GCCs Rajasthan is courting. Besides those, remote roles with Bengaluru, Pune or Delhi NCR teams are open to you."] },
            {
                k: "ul",
                items: [
                    [k("Mahindra World City:"), " Deutsche Bank, Infosys and Metlife among the tenants (", src("Mahindra, Apr 2018", MWC), ")."],
                    [k("State push:"), " a target of 200+ GCCs by 2030 under the GCC Policy 2025 (", src("Legal500, Dec 2025", RAJ_GCC), ")."],
                    [k("New centres:"), " Jaipur is on ANSR's list of emerging GCC cities (", src("ANSR, May 2026", ANSR), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Jaipur",
        salaryLead: [
            "Indeed puts the average data scientist base pay in Jaipur at ₹7,92,743 a year, from only 7 reported salaries (",
            src("Indeed, Oct 2026", INDEED),
            "). India-wide ranges by role:",
        ],
        salaryNote: ["Treat these as market figures rather than Learnbay results, because experience, domain, employer and local-versus-remote all move the number."],
    },
    projects: {
        h2: "Real-World Data Science Projects",
        intro: "Projects run in groups under a mentor. You can choose a capstone that matches your domain elective, and you finish with a project certificate.",
        // BMW (Mahindra & Mahindra and JCB at MWC), Amazon reviews (tourism and retail reviews), Samsung Health (Poly Medicure, TTK Healthcare)
        pick: [3, 2, 0],
        demand: {
            h3: "Data Science Projects Jaipur Employers Hire For",
            lead: [
                "Which projects should a Jaipur learner build first? Start with the industries that already hire here. The table pairs each one with employers named in public sources and the part of the program that matches it, so your capstone speaks to a real local buyer.",
            ],
            caption: "Jaipur industries, who is present and the matching program work (names from the sources below; not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Jaipur or Rajasthan", "What you build in the program"],
            rows: [
                [
                    "Gems and jewellery exports",
                    ["Units in RIICO SEZ-II, Sitapura, such as Shri Kriators Vision, Haridra and Grandeur Jewellery (approved June 2026); the zone exported ₹2,457 crore in FY 2026-27 up to June (", src("NSEZ, Jun 2026", NSEZ), ")"],
                    "Supply chain elective: an export demand forecast from the Statistics and ML module, shown on a Power BI board",
                ],
                ["Banking and insurance", ["Deutsche Bank and MetLife, tenants at Mahindra World City (", src("Mahindra, Apr 2018", MWC), ")"], "BFSI elective: a claims or credit risk classifier that a branch manager can follow"],
                [
                    "Healthcare products",
                    ["Poly Medicure and TTK Healthcare at Mahindra World City (", src("Mahindra, Apr 2018", MWC), ")"],
                    "Healthcare elective, plus the Samsung Health Monitor App project on activity data from mobile devices",
                ],
                [
                    "Automotive and engineering",
                    ["Mahindra & Mahindra and JCB at Mahindra World City (", src("Mahindra, Apr 2018", MWC), ")"],
                    "BMW Used Car Price Optimization project: a regression model that prices vehicles from usage, age and market data",
                ],
                [
                    "Tourism and hospitality",
                    ["Hotels and travel firms serving 81.5 lakh domestic and 2.56 lakh foreign visits to Jaipur, January to June 2026; the source names no single employer (", src("Outlook Traveller, Aug 2026", OUTLOOK_T), ")"],
                    "Amazon Customer Review Analysis project, whose review mining carries over to guest reviews; marketing elective",
                ],
                [
                    "E-governance",
                    ["RajCOMP Info Services (RISL), the state's e-governance company at Yojana Bhawan, C-Scheme (", src("CCA, read Dec 2026", RISL), "); the Rajasthan AI/ML Policy 2026 (", src("Outlook Business, Jan 2026", RAJ_AIP), ")"],
                    "Generative AI module: a RAG assistant over public scheme documents, with SQL and Power BI for service dashboards",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("NSEZ monthly report, Jun 2026", NSEZ),
                "; ",
                src("Mahindra World City release, Apr 2018", MWC),
                "; ",
                src("Outlook Traveller, Aug 2026", OUTLOOK_T),
                "; ",
                src("CCA licence page for RISL", RISL),
                "; ",
                src("Outlook Business, Jan 2026", RAJ_AIP),
                ". A tenant or unit list shows presence, not open vacancies, so check each company's careers page before you apply.",
            ],
        },
    },
    centre: {
        h2: "Learning Live Online from Jaipur",
        body: [
            ["There is no Learnbay centre in Jaipur, but you do not need one. Lessons, project feedback and mock interviews all happen live online, timed around a working day."],
            ["Missed a session? Classes are recorded, and your batch and mentors are on the Learnbay app for questions. You can also ask for a different batch, timing or mentor."],
            ["Want to meet the team in person? The nearest Learnbay lab is at Noida Sector 3 in Delhi NCR; see the ", link("Data Science Course in Noida", NOIDA), " page."],
        ],
    },
    guidesIntro: "Planning a data career from Rajasthan? These guides cover course choices, the skills employers test and where data science is heading.",
    faq: [
        {
            q: "What is the data science course fee in Jaipur?",
            a: "Learnbay's program costs ₹1,20,000 + GST for learners in Jaipur, the same as in every city. You can pay through no-cost EMI over 6, 9 or 12 months, and a profile review can unlock a scholarship of up to 25%.",
        },
        {
            q: "Does Learnbay run a classroom institute in Jaipur?",
            a: "No. Learnbay teaches Jaipur learners live online, so there is no local classroom. For an in-person visit, Learnbay's closest lab is in Noida, Delhi NCR.",
        },
        {
            q: "Which companies in Jaipur hire data science talent?",
            a: "Mahindra World City hosts firms such as Deutsche Bank, Infosys and Metlife (Mahindra, 2018), and Rajasthan's GCC Policy 2025 aims for 200+ GCCs by 2030. Remote roles with teams in Bengaluru, Pune and Delhi NCR are open to you too.",
        },
        {
            q: "What is a data scientist's salary in Jaipur?",
            a: "Indeed reports an average base of ₹7,92,743 a year for data scientists in Jaipur, but from just 7 salaries (October 2026). Treat it as a rough guide: pay depends on your experience, domain and employer.",
        },
        {
            q: "Can I do data science training from Jaipur while working full time?",
            a: "Yes. Weekday classes run 8:00 to 10:30 PM IST and weekend classes run on Saturday and Sunday mornings. Sessions are recorded, and the 3-year Flexi Pass lets you rejoin a later batch.",
        },
        {
            q: "Do Jaipur learners get the same certificates and placement support?",
            a: "Yes. You earn the IBM course completion certificate and a capstone project certificate. Career Service Pro then opens once you score 70% in course tasks and exams; it needs 6+ months of work experience.",
        },
        {
            q: "Is data science worth learning in Jaipur in 2027?",
            a: "If you want work that turns data into decisions, yes. Rajasthan is courting GCCs, and hybrid and remote data roles are also open to Jaipur learners. Pick a course with real projects, so you have work to show.",
        },
        {
            q: "Which data science projects suit Jaipur employers?",
            a: "Match the project to a local industry. For example, an export demand forecast fits Sitapura's gems and jewellery units, a risk model fits the banks at Mahindra World City, and review mining fits hotels and travel firms. The program's BMW, Amazon and Samsung project briefs cover pricing, reviews and health data.",
        },
    ],
    faqLabel: "Data Science Course in Jaipur",
    faqSub: "Questions from Jaipur learners: fees, online classes, local employers and salaries",
    courseDescription: "Online, mentor-led data science training for Jaipur: 9 months on Python, statistics, ML, GenAI and agents, dashboards, databases and Spark, with 8 to 15 live industry projects, an IBM course completion certificate, a capstone project certificate and placement assistance.",
    closing: {
        title: "Not sure where to start? Check your skill gap in 10 minutes.",
        body: "Ten minutes online shows the gap between your current skills and the data jobs open around Jaipur. Rather talk first? Call or WhatsApp a counsellor.",
        related: ["Comparing institutes? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), "."],
    },
    areasLede: "Learners join the live online classes from every part of Jaipur and across Rajasthan.",
    sources: [
        `${RAJ_AI} | Rajasthan AI & ML Policy 2026 launched in Jaipur (6 Jan 2026): AI training for 50,000+ youth and 20,000+ officials, incentives for AI-adopting industries, advanced AI data centre announced for Jaipur | 9 Dec 2026`,
        `${RAJ_GCC} | Rajasthan GCC Policy 2025: over 200 GCCs by 2030, employment for 150,000 professionals, valid to 31 Mar 2029 (Khaitan & Co, 26 Dec 2025) | 9 Dec 2026`,
        `${MWC} | Mahindra World City Jaipur: 1,500-acre multi-product SEZ, tenants incl. Ball Corporation, Deutsche Bank, Gravita, Infosys, JCB, Metlife, Poly Medicure, TTK Healthcare (80+ companies); 35,000+ employed (30 Apr 2018) | 9 Dec 2026`,
        `${ANSR} | ANSR emerging cities report (29 May 2026): Jaipur among tier 2 GCC corridors | 7 Dec 2026 (FDE India page)`,
        `${INDEED} | average data scientist base ₹7,92,743/yr in Jaipur, 7 salaries, updated 5 Oct 2026 | 9 Dec 2026`,
        `${INDEED_DA} | average data analyst base ₹5,85,268/yr in Jaipur, 6 salaries, updated 12 Sep 2025 | 9 Dec 2026`,
        `${RAJ_GCC} | also: training incentive 50% up to ₹10,000/person/month for 1 year; Category 2 (first 10 GCCs): 30% salary reimbursement 3 years, upskilling up to ₹30,000/employee | 9 Dec 2026`,
        "Taggd salary table: from course-ds.ts (read 9 Dec 2026)",
        `${NSEZ} | NSEZ monthly report, June 2026: RIICO SEZ-II Sitapura exports ₹2,457.31 cr FY 2026-27 cumulative; new gems & jewellery units approved incl. Shri Kriators Vision (H-192), Haridra (H-153), Grandeur Jewellery (H-65) | 10 Dec 2026`,
        `${MWC} | re-read: tenants incl. Mahindra & Mahindra, JCB, Deutsche Bank, MetLife, Poly Medicure, TTK Healthcare, Infosys | 10 Dec 2026`,
        `${OUTLOOK_T} | Rajasthan Jan-Jun 2026: Jaipur 81,49,183 domestic and 2,56,293 foreign visits (updated 27 Aug 2026); no employers named | 10 Dec 2026`,
        `${RISL} | CCA: RajCOMP Info Services Ltd, "enabled e-Governance Services", Yojana Bhawan, C-Scheme, Jaipur | 10 Dec 2026`,
        `${RAJ_AIP} | Rajasthan AI/ML Policy 2026 launched 6 Jan 2026; AI Centre of Excellence; MoUs with IIT Delhi, Google, NLU | 10 Dec 2026`,
    ],
};
export const applyJaipurDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
