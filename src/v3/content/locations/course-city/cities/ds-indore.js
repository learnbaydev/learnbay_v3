import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Indore: the live URL /datascience/india/data-science-course-training-in-indore. URL and indexing
 * stay as they are. Sells the Data Science and GenAI Program (course-ds.ts). No Learnbay centre in Indore: live online
 * only (centre null); nearest labs are Mumbai (Churchgate) and Pune (Viman Nagar).
 *
 * Keywords (Keyword Owners sheet, 590/month): data science course in indore, data science courses in indore, data
 * science training in indore, data science institute in indore, data science course fees in indore. No AI or FDE page
 * exists in Indore (links.ts).
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-indore.json, read 9 Dec 2026):
 * CARRIED
 * - IBM collaboration and certificates: kit certificates (IBM course completion, capstone). Client, 10 Dec 2026: no other
 *   institute is tied to this program on data science pages.
 * - 1:1 doubt-clearing and resume-building sessions: modes, why cards, placement bullets.
 * - Placement eligibility at 70% in tasks and projects, personalised career support, six 1:1 mock interviews: placement
 *   lead, bullets and why cards.
 * - Graduates from any field can join: who cards and a local FAQ.
 * - 350+ leading MNCs and unicorn startups (hiring partners): kit stats and placement bullets.
 * - 10-12+ real-time projects in your domain: written as the course fact "8 to 15 live industry projects and 2 to 3
 *   capstones" (the count depends on the elective).
 * - Six domain electives (live brochure list kept by the kit): domain section, why cards.
 * - 1000+ alumni working soon after the course; 300+ in data science leadership or manager roles after the managers
 *   program: placement lead (attributed to that program, as the live page does).
 * - Weekday or weekend batches, recordings for missed classes, mentors reachable between classes: modes and centre.
 * - ₹1,20,000 + 18% GST, monthly EMI up to 12 months / no-cost EMI, up to 25% scholarship: kit fee block, answer, join,
 *   FAQ (no monthly figure, per the brief).
 * - Project cards (Samsung, IBM HR, Amazon, BMW), stories band (9K+, 175%), reviews, support block: kept by the kit.
 * LEFT OUT
 * - "Classroom and online", "online or offline sessions", "hybrid learning facility": no Learnbay centre in Indore; the
 *   page says so and points to the Mumbai and Pune labs.
 * - "100% placement" / "100% placement support" / "ensures" premium jobs: no course can guarantee a job.
 * - "In July 2021 ... data science jobs in Indore growing at 35% to 40% compared to July 2022": unsourced and
 *   self-contradictory dates; replaced with sourced 2025-2026 market facts.
 * - "Six 1:1 mock interviews fixed with any of the 450+ MNCs": 450+ conflicts with 350+ hiring partners; the six mock
 *   interviews are kept without it.
 * - "The epidemic in Indore has sped up digital creations", "always 10 step ahead": unsourced opinion.
 * - Duration "9 to 13 months": 13 months is the master's program; this program is 9 months.
 * - Early-bird 15-20% discount, interest-free loans, refund, 1-year job assistance, mentor change, 24/7 support FAQs:
 *   shared questions, answered on the DS India hub linked from the FAQ.
 * - "Best" in the meta title: "best" belongs to the comparison blogs.
 */
// Sources, each read on 9 Dec 2026
// Intelligent CIO, 22 Sep 2026: Infosys opened a 330,000 sq ft Software Development Block (SDB-2) at its Super Corridor
// campus in Indore; "more than 3,300" people work there; focus on cloud, application development, AI and machine
// learning, cybersecurity; clients in BFSI, retail, life sciences, manufacturing; ties with IIT Indore, IIM Indore, DAVV
const INFOSYS = "https://www.intelligentcio.com/apac/2026/09/22/infosys-strengthens-presence-in-india-with-expansion-of-indore-development-centre/";
// Analytics India Magazine, 7 Feb 2025: MP GCC Policy positions Indore and Bhopal as "core hubs"; policy targets "more
// than 50 GCCs" and "over 37,000 direct employees"; state has about 300 engineering colleges, "well over 50,000 tech
// graduates annually", "more than 2 lakh skilled IT/ITeS professionals", "15+ IT parks"
const AIM = "https://analyticsindiamag.com/gcc/madhya-pradesh-joins-the-gcc-race-but-isnt-playing-the-same-game";
// Indeed India, live page on 9 Dec 2026: header "75 Data Scientist Job Vacancies in Indore"; Intellicus Technologies,
// BestPeers, Golden Eagle IT Technologies among employers
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India, live page on 9 Dec 2026: header "50 Data Analyst Job Vacancies in Indore"; BestPeers (data cleaning,
// databases, data models), Vyrian (technical data analyst, supply chain), North West Carrying Company (MIS: advanced
// Excel, Power Query, Power BI or Tableau), Cozmotec (business analyst, Irish and UK business hours), Intellicus
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, "Data Science Jobs in India 2026" (Nov 2025): the national salary bands in DS_COURSE.salary
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// Second round, each read on 9 Dec 2026
// Free Press Journal, updated 26 May 2026: MPIDC IT Park-3 near Crystal IT Park, Khandwa Road: about 1.1 million sq ft,
// 21 storeys, about 70% built, completion expected December 2026, about 10,000 jobs. IT Park-4, Electronics Complex,
// Pardeshipura: about 100,000 sq ft, nine storeys, about 90% built, about 1,500 jobs, leasing expected within a month
const MPIDC = "https://www.freepressjournal.in/indore/mpidc-developing-mega-it-parks-worth-441-crore-in-indore";
// The Hitavada, 14 Jul 2026: MP Tech Growth Conclave 3.0 in Bhopal; CM announced a three-acre IT park on the Indore Super
// Corridor for GCC, IT and digital firms; tech-sector proposals worth ₹12,000 crore materialised since the 2025 Global
// Investors Summit; headline: investments to generate over 34,000 jobs
const HIT = "https://www.thehitavada.com//Encyc/2026/7/14/state-to-have-new-it-parks-cm-investments-secured-will-generate-over-34000-jobs.html";
// Goodreturns, 13 Aug 2024: Cognizant's first Madhya Pradesh centre, Brilliant Titanium building, central Indore; 46,000 sq
// ft; seats 500, up to 1,250 associates on a hybrid model; over 1,500 jobs initially, potential to grow to 20,000
const COG = "https://www.goodreturns.in/news/cognizant-opens-new-centre-indore-expansion-011-1363581.html";
// Projects-in-demand table, each read on 10 Dec 2026
// Free Press Journal, Apr 2022: TCS and Infosys made appointments for MP residents at their Indore SEZs
const SEZ = "https://www.freepressjournal.in/amp/business/tcs-infosys-offer-80-jobs-to-mp-residents-at-indore-sezs";
// YASH Technologies press release, Feb 2023: YASH IT Park and Digital Innovation Centre unveiled in Indore
const YASH = "https://www.yash.com/press_release/yash-it-park-and-digital-innovation-centre-unveiled-in-indore";
// Invest MP (MPIDC portal): Pithampur auto cluster with VECV (Eicher), Force Motors, Mahindra 2 Wheelers and others
const MP_AUTO = "https://invest.mp.gov.in/old_portal/?p=5134";
// Autocar Professional, Oct 2025: VE Commercial Vehicles to set up a ₹544 crore AMT manufacturing facility in Madhya Pradesh
const VECV = "https://www.autocarpro.in/news/ve-commercial-vehicles-to-set-up-%e2%82%b9544-crore-amt-manufacturing-facility-in-madhya-pradesh-129135?amp=1";
// Indian Television, Apr 2026: "Indore-based" Prataap Snacks, maker of Yellow Diamond
const PRATAAP = "https://indiantelevision.com/?p=221898";
// SOPA, About us (live): "SOPA was established in 1979 with its headquarters at Indore" (the old laravel.sopa.org page
// went dead, SEMrush 23 Dec 2026)
const SOPA = "https://sopa.org/about-us/";
// About Amazon India, Jun 2025: Amazon fulfilment network, including its first fulfilment centre in Indore
const AMZ = "https://www.aboutamazon.in/news/operations/prime-day-2025-amazon-fulfillment-centers-india";
export const DS_INDORE_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-indore",
    city: "Indore",
    key: "indore",
    locality: "Indore",
    region: "Madhya Pradesh",
    centre: null,
    title: "Data Science Course in Indore, Live Online | Learnbay",
    description: "Data science course in Indore by Learnbay: 9 months, live online, IBM and capstone certificates, placement help. ₹1,20,000 + GST on no-cost EMI.",
    ogDescription: "Live online data science classes for Indore professionals and graduates: Python, machine learning, Power BI and GenAI projects, IBM and capstone certificates, placement assistance.",
    keywords: [
        "data science course in Indore",
        "data science courses in Indore",
        "data science training in Indore",
        "data science institute in Indore",
        "data science course fees in Indore",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Indore",
    h1Span: "with Weekend Batches and Placement Assistance",
    reviewShuffle: 53,
};
const C = DS_INDORE_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online for Indore",
        lede: [
            "Our ",
            k("data science course in Indore"),
            " brings live, mentor-led classes to working professionals and graduates in the city. You learn Python, machine learning and GenAI on real projects, then get interview preparation along the way.",
        ],
    },
    answer: "Learnbay offers its data science course in Indore as a live online program: the 9-month Data Science and GenAI Program. Topics span Python, statistics, machine learning, GenAI, SQL and Power BI. The fee is ₹1,20,000 + GST with no-cost EMI over 6, 9 or 12 months, and you also earn an IBM course completion certificate and a capstone certificate.",
    about: {
        h2: "Data Science Course in Indore: The Short Version",
        intro: [
            "Learnbay has no centre in Indore. Instead, batches meet live online, which suits people at Super Corridor campuses and Vijay Nagar offices alike. By the end you will have built:",
        ],
        outcomes: [
            { icon: "brain", title: "A credit risk scorecard", body: "Classification models on loan data, tuned and explained." },
            { icon: "chat", title: "A customer review analyser", body: "NLP and an LLM that sort feedback by theme and mood." },
            { icon: "layers", title: "A sales insight report", body: "SQL queries feeding a Power BI view for managers." },
        ],
        note: [
            k("Local signal:"),
            " Infosys opened a 330,000 sq ft software block at its Super Corridor campus in September 2026. More than 3,300 people work there on cloud, AI and machine learning (",
            src("Intelligent CIO, Sep 2026", INFOSYS),
            ").",
        ],
        careerH2: "Is There a Data Science Career in Indore?",
        career: [
            [
                "A growing one. Madhya Pradesh's GCC Policy 2025 names Indore and Bhopal as core hubs and aims for more than 50 capability centres (",
                src("Analytics India Magazine, Feb 2025", AIM),
                ").",
            ],
            [
                "Talent is also local. Infosys plans skilling ties with IIT Indore, IIM Indore and Devi Ahilya Vishwavidyalaya (",
                src("Intelligent CIO, Sep 2026", INFOSYS),
                ").",
            ],
            ["Wondering which skills to start with? Read about ", link("the data science tools employers ask for most", "/blogs/8-most-demanded-data-science-tools"), "."],
        ],
        stats: [
            { value: "3,300+", label: "Infosys staff in Indore (Sep 2026)" },
            { value: "50+", label: "GCCs targeted by MP's GCC Policy" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Infosys and state policy figures describe the market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Class Timings for Indore Professionals",
        intro: "Two live batches teach the same course. So pick weekday evenings or weekend mornings to fit your office hours.",
        weekday: ["Four evening classes, close to 10 hours a week", "Personal doubt sessions with mentors", "Session recordings to revise later"],
        weekend: ["Two morning sessions, close to 8 hours a week", "Mentor feedback on domain projects", "Rejoin later batches on the 3-year Flexi Pass"],
        third: ["Study from home or office anywhere in Indore", "Nearest optional labs: Mumbai and Pune"],
    },
    join: {
        h2: "Joining from Indore, Step by Step",
        steps: [
            [k("Try a demo class:"), " watch a live session, then clear fee and EMI questions with a counsellor."],
            [k("Run the skill check:"), " a 10-minute test pinpoints what to learn first."],
            [k("Review your profile:"), " a counsellor suggests an elective and also confirms any scholarship, which can reach 25%."],
            [k("Book your seat:"), " select a batch, then pay ₹1,20,000 + GST up front or on no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Monday to Thursday, the weekday batch meets 8:00 to 10:30 PM IST. Saturday and Sunday, the weekend batch meets 8:00 AM to 12:00 PM IST instead. Also budget extra weekly time for projects.",
    },
    why: {
        h2: "What Sets Learnbay's Data Science Program Apart",
        intro: [
            [
                "Indore employers want proof that you can work with real data. So Learnbay's ",
                k("data science training in Indore"),
                " gives you 8 to 15 live industry projects and 2 to 3 capstones, in the domain you pick.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Live industry projects", body: "Real business briefs, from data cleaning to a working model." },
            { icon: "layers", title: "Domain electives", body: "Six to choose from, including BFSI, healthcare and manufacturing." },
            { icon: "users", title: "1:1 doubt sessions", body: "Mentors teach live and answer your questions one to one." },
            { icon: "infinity", title: "Flexi Pass, three years", body: "Join any later live batch to revisit a topic." },
            { icon: "briefcase", title: "Interview preparation", body: "Six 1:1 mock rounds with CV and LinkedIn polish." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone certificate." },
        ],
        whoH3: "Who Should Join in Indore?",
        who: [
            { icon: "cpu", title: "IT services staff", body: "Engineers at Indore's software firms shifting to data roles." },
            { icon: "briefcase", title: "Commerce and BFSI professionals", body: "Finance, banking and retail staff ready to work with data." },
            { icon: "brain", title: "Students and new graduates", body: "Any degree; Python is taught from first principles." },
        ],
        whoMore: [
            "Managing a team? The ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " program may fit better. Want GenAI depth alongside data science? Compare the ",
            link("Data Science and AI Master Program", "/datascience/data-science-and-ai-master-certification-program"),
            ".",
        ],
        fitH3: "Should You Take This Course?",
        fit: {
            yes: ["You want to move into analytics or data science", "You have 8-10 hours a week to give", "Building things is how you learn", "You need work samples for interviews"],
            no: ["You need a guaranteed job quickly", "You want videos with no live classes", "You can't commit to regular project work"],
        },
        vsH3: "Learnbay Versus a Typical Data Science Course",
    },
    domain: {
        h2: "Apply Data Science to Your Industry",
        intro: ["Indore's economy mixes IT services, manufacturing, finance and trade. So a domain elective puts your own sector's problems at the centre of your projects; counsellors help you choose among six."],
    },
    cert: { h2: "Certification from IBM, Plus Your Capstone", lead: "When you complete the program, you receive two certificates, so the course and your capstone both show on your CV:" },
    syllabus: {
        h2: "Data Science Course Syllabus, Module by Module",
        intro: "Modules move from Python and statistics to machine learning, deep learning, NLP and GenAI, then databases, dashboards and Hadoop with Spark. So open each to view its topics.",
        bodies: [
            "A short start: first your mentors and learning plan, then the data jobs Indore companies are posting.",
            "Python step by step, from control flow and functions to OOP, then Pandas and Seaborn on business data.",
            "Machine learning and deep learning basics, then NLP and the BERT model that the GenAI term builds on.",
            "Generative AI end to end: LLMs, prompts and RAG first, then LlamaIndex, GANs and VAEs, Flux, fine-tuning and LLMOps.",
            "Agentic AI in practice: agent design, AutoGen, CrewAI and LangGraph, then MCP, A2A and deployment on AWS Bedrock.",
            "Statistical thinking, sampling and tests, then clustering, boosting, dimensionality reduction and time-series models.",
            "Advanced NLP: preprocessing and word embeddings, then seq2seq models, topic modelling and how to score text models.",
            "Dashboards with Power BI and Tableau, because Indore MIS roles also list DAX and Power Query skills.",
            "SQL for analysis, then MongoDB and NoSQL modelling, so you can pull and shape data yourself.",
            "Big data with Hadoop and Spark, for when a dataset outgrows Excel and a single server.",
        ],
    },
    local: {
        h2: "Building a Data Career from Indore",
        blocks: [
            { k: "p", r: ["Indore is not Bengaluru, and it does not need to be. So below: who hires for data skills here, what those jobs ask for, and how to fit study into a working week."] },
            { k: "h3", t: "Who Is Hiring for Data Skills in Indore" },
            {
                k: "p",
                r: [
                    "On 9 December 2026, Indeed listed 75 data scientist vacancies in Indore. Intellicus Technologies, BestPeers and Golden Eagle IT Technologies were among the employers (",
                    src("Indeed, Dec 2026", INDEED),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Indeed's data analyst page for Indore showed 50 vacancies the same day, from software houses, logistics firms and supply chain businesses (", src("Indeed, Dec 2026", INDEED_DA), ")."],
            },
            {
                k: "table",
                caption: "Indore data postings read on Indeed, 9 Dec 2026 (demand in the market, not Learnbay hires)",
                head: ["Role", "Example employer", "What the post asked for"],
                rows: [
                    ["Data analyst", "BestPeers", "Cleaning and organising data; databases and data models"],
                    ["Technical data analyst", "Vyrian", "Analysis and statistics on supply chain projects"],
                    ["MIS executive", "North West Carrying Company", "Advanced Excel, Power Query; Power BI or Tableau preferred"],
                    ["Business analyst", "Cozmotec", "Client and software support on Irish and UK business hours"],
                ],
            },
            { k: "note", r: ["Counts and employers change daily. So they describe demand in the market, not jobs Learnbay learners have taken."] },
            { k: "p", r: ["Two patterns stand out. First, Excel, Power Query and BI tools come up again and again in analyst posts. Also, some roles serve clients abroad, so shift timings can follow UK or European hours."] },
            { k: "h3", t: "Infosys, the Super Corridor and the State's Plan" },
            {
                k: "p",
                r: [
                    "Infosys's Indore centre on the Super Corridor serves clients in banking and insurance, retail, life sciences and manufacturing. Its new block focuses on cloud, AI, machine learning and cybersecurity (",
                    src("Intelligent CIO, Sep 2026", INFOSYS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "At state level, Madhya Pradesh counts more than 2 lakh skilled IT/ITeS professionals, about 300 engineering colleges and 15+ IT parks. Its GCC policy targets over 37,000 direct jobs (",
                    src("Analytics India Magazine, Feb 2025", AIM),
                    ").",
                ],
            },
            { k: "p", r: ["Those are policy targets, not hiring already done. Still, they show where the state wants Indore's tech work to go: capability centres that need analysts, data scientists and ML engineers."] },
            { k: "h3", t: "From Job Post to Syllabus" },
            { k: "p", r: ["So here is where each skill from the Indore posts sits in the program:"] },
            {
                k: "table",
                head: ["Skill named in Indore posts", "Program module"],
                rows: [
                    ["Advanced Excel, Power Query, Power BI, Tableau", "Data Analytics and Visualization Tools"],
                    ["Databases and data models", "Database Management Systems: SQL, MongoDB and NoSQL"],
                    ["Statistics for supply chain analysis", "Statistics and Machine Learning"],
                    ["Data cleaning and organising", "Python for GenAI (Pandas) and exploratory data analysis"],
                    ["AI and machine learning work", "Foundation for GenAI, Generative AI and Agentic AI modules"],
                ],
            },
            { k: "h3", t: "Fitting Study into an Indore Work Week" },
            { k: "p", r: ["Whether you work in Vijay Nagar, on the Super Corridor or in Pithampur's industrial belt, classes come to you. So there is no commute after work, only a login."] },
            {
                k: "ul",
                items: [
                    ["Weekday batch: Monday to Thursday, 8:00 to 10:30 PM IST, live with a mentor"],
                    ["Weekend batch: Saturday and Sunday, 8:00 AM to 12:00 PM IST"],
                    ["Recordings: rewatch any session you miss, then raise doubts 1:1"],
                    ["Projects: set aside a few hours each weekend, whichever batch you join"],
                ],
            },
            { k: "p", r: ["On a UK-hours shift? Then the weekend batch is usually the easier fit. Plan for 8-10 hours a week in all, and use the 3-year Flexi Pass if a busy quarter at work gets in the way."] },
            { k: "h3", t: "Project Ideas with an Indore Flavour" },
            { k: "p", r: ["Your elective sets the official briefs. But learners can also practise on ideas close to the city's businesses:"] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Freight load planner", body: "Forecast truck loads by route and season for a transport company." },
                    { icon: "file", title: "Wholesale MIS in Power BI", body: "Turn spreadsheet sales logs into a daily dashboard with DAX." },
                    { icon: "zap", title: "Pharma batch quality model", body: "Classify batches likely to fail tests from process readings." },
                    { icon: "chat", title: "Food review insights", body: "Sort restaurant reviews by dish, theme and sentiment with NLP." },
                    { icon: "brain", title: "Loan default scorecard", body: "Ensemble models that rank small-business loan applications by risk." },
                    { icon: "rocket", title: "SaaS support assistant", body: "A RAG bot that answers product questions from help documents." },
                ],
            },
            { k: "h3", t: "Standing Out in a Growing Talent Pool" },
            {
                k: "p",
                r: [
                    "Madhya Pradesh produces well over 50,000 tech graduates a year (",
                    src("Analytics India Magazine, Feb 2025", AIM),
                    "), and IIT Indore and IIM Indore sit in the same city. So entry-level data jobs here draw plenty of applicants.",
                ],
            },
            { k: "p", r: ["What tips an interview your way is usually proof of work. For example, a set of mentor-reviewed projects in one domain, plus clear answers on how you built them, carries more weight than a list of tools."] },
            { k: "p", r: ["If you already work, your industry knowledge also counts. Pair it with the matching elective, and then your projects will speak the language of the employers you apply to."] },
            { k: "h3", t: "Common Routes into Data from Indore Jobs" },
            {
                k: "ul",
                items: [
                    [k("MIS or Excel-heavy role:"), " you already handle pivots and lookups. So SQL, Power BI and Python automate that work, and machine learning takes it further."],
                    [k("Developer or tester at a software firm:"), " the coding comes fast, so you can spend more time on statistics, modelling and GenAI."],
                    [k("Finance, retail or logistics professional:"), " choose the matching elective, then build projects on the data your sector already collects."],
                ],
            },
            { k: "p", r: ["No route needs a computer science degree, because Python starts at the beginning. Extra coding sessions also help anyone from a non-technical stream."] },
            { k: "h3", t: "Neighbourhoods and Nearby Towns" },
            { k: "p", r: ["Learners log in from Vijay Nagar, Palasia, Bhawarkua, Rau, Rajendra Nagar and Super Corridor, and from Dewas, Ujjain and Pithampur. Still, everyone joins the same live batch."] },
            { k: "p", r: ["Learnbay has no Indore classroom. So if you want an in-person lab session, the nearest centres are in Mumbai, at Churchgate, and Pune, at Viman Nagar."] },
            { k: "h3", t: "Local, Hybrid or Remote" },
            { k: "p", r: ["You do not have to leave Indore for a data job. Local firms hire, some roles serve overseas clients, and many data teams elsewhere also accept hybrid or remote staff now."] },
            { k: "p", r: ["Placement assistance supports all three routes. Then learners above 70% in assessments get Career Service Pro: six 1:1 mock rounds, a CV and LinkedIn rework, and introductions via 350+ hiring partners."] },
            { k: "h3", t: "New IT Buildings Rising in Indore" },
            {
                k: "p",
                r: [
                    "MPIDC is building IT Park-3 beside Crystal IT Park on Khandwa Road. The 21-storey block covers about 1.1 million sq ft, was due for completion in December 2026, and is linked to about 10,000 jobs (",
                    src("FPJ Indore, May 2026", MPIDC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "A smaller IT Park-4 is coming up in the Pardeshipura Electronics Complex: nine storeys, about 100,000 sq ft and roughly 1,500 jobs. In May it was about 90% built (",
                    src("FPJ Indore, May 2026", MPIDC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In July, the Chief Minister announced another IT park, on three acres of the Super Corridor, meant for GCC, IT and digital service companies (",
                    src("The Hitavada, Jul 2026", HIT),
                    ").",
                ],
            },
            { k: "note", r: ["Job counts tied to buildings are estimates from press and government reports. So they are not hires already made, and they are never Learnbay outcomes."] },
            { k: "h3", t: "Cognizant's First Centre in Madhya Pradesh" },
            {
                k: "p",
                r: [
                    "Cognizant opened its first Madhya Pradesh centre in Indore in August 2024. The 46,000 sq ft office in the Brilliant Titanium building seats 500 and can host up to 1,250 associates on a hybrid model (",
                    src("Goodreturns, Aug 2024", COG),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The company spoke of over 1,500 jobs at first, with potential for 20,000 later (",
                    src("Goodreturns, Aug 2024", COG),
                    "). Potential is not a promise, yet it signals that large IT firms plan for Indore over the long term.",
                ],
            },
            { k: "h3", t: "The State's Tech Investment Story in 2026" },
            {
                k: "p",
                r: [
                    "At the MP Tech Growth Conclave in July 2026, the Chief Minister said tech-sector proposals worth ₹12,000 crore had materialised since the 2025 Global Investors Summit (",
                    src("The Hitavada, Jul 2026", HIT),
                    ").",
                ],
            },
            { k: "p", r: ["Add the GCC policy targets described above, and then a picture forms: the state wants Indore to host capability centres, and those centres need people who can turn records into decisions."] },
            { k: "h3", t: "A Live-Online Week for Indore Office and UK-Shift Staff" },
            { k: "p", r: ["Some Indore analysts work standard Indian hours; others, however, cover UK or Irish clients into the evening. Here is how each might shape a week:"] },
            {
                k: "table",
                caption: "Sample plans, not a timetable. Weekday classes start 8 PM IST; weekend classes start 8 AM IST",
                head: ["", "Day-shift worker, weekday batch", "UK-hours worker, weekend batch"],
                rows: [
                    ["Monday to Thursday", "Log in for class after reaching home from Vijay Nagar or Khandwa Road", "One hour of recordings or reading before work starts"],
                    ["Friday", "Catch up on any missed recording", "Rest; no class"],
                    ["Saturday", "A three-hour project block", "Morning class, then lunch, then an hour of practice"],
                    ["Sunday", "Assignment wrap-up and mentor feedback", "Morning class; the project gets the afternoon"],
                ],
            },
            { k: "p", r: ["Either path comes to roughly 8-10 hours a week. If a quarter-end crunch hits, then the 3-year Flexi Pass lets you pick up the same module with a later batch."] },
            { k: "h3", t: "Reading an Indore Analyst or MIS Posting" },
            { k: "p", r: ["Read the listing below as practice. It copies the shape of this month's Indore MIS and analyst posts."] },
            { k: "note", r: [k("Mock listing:"), " MIS Analyst, logistics company, Indore. 1-3 years. Advanced Excel, Power Query, Power BI or Tableau. Daily dispatch reports for management. Hindi and English. Work from office, six days."] },
            {
                k: "ul",
                items: [
                    [k("Filter skills:"), " advanced Excel and Power Query. So show a project where you cleaned messy dispatch data with them."],
                    [k("Either-or skills:"), " Power BI or Tableau. One done well is enough, but the program teaches both."],
                    [k("Daily output:"), " management reports. So interviewers will ask how you would automate a report that someone builds by hand each morning."],
                    [k("Work terms:"), " six office days. Then weigh that against study time before you apply."],
                ],
            },
            { k: "p", r: ["Repeat the exercise with three genuine Indore postings. The skills that keep returning are then the ones to put in your first projects."] },
            { k: "h3", t: "From an Indore Job Today to a Data Role" },
            {
                k: "table",
                caption: "Typical directions only; no role is promised, and your projects and the market shape the outcome",
                head: ["Present role", "Likely first data role", "Modules to focus on", "Proof for your portfolio"],
                rows: [
                    ["MIS executive in trade or logistics", "Business or MIS analyst", "SQL, Power BI, Python", "An automated dispatch report"],
                    ["Developer at a Crystal IT Park firm", "Data scientist or ML engineer", "ML, NLP, GenAI", "A support-ticket classifier"],
                    ["QA officer at a Pithampur pharma plant", "Quality data analyst", "Statistics, classification", "Batch failure prediction"],
                    ["Bank or NBFC staff", "Credit risk analyst", "Statistics, ensembles", "A small-business loan scorecard"],
                    ["Commerce graduate", "Junior data analyst", "Python, SQL, Excel to Pandas", "A retail sales analysis"],
                    ["Support analyst on UK hours", "Customer insights analyst", "NLP, Power BI", "A complaint theme tracker"],
                ],
            },
            { k: "h3", t: "Stay in Indore, Go Remote or Move West" },
            { k: "p", r: ["Indore keeps adding offices, so staying is reasonable. For specialist ML teams, however, Pune and Mumbai are the closest large markets, and both are a short flight away."] },
            {
                k: "ul",
                items: [
                    [k("Stay:"), " Infosys, Cognizant and the city's mid-size software houses hire here, at lower living costs."],
                    [k("Go remote:"), " some Indore roles already serve UK and Irish clients, so remote work with overseas teams is a familiar model."],
                    [k("Relocate:"), " useful if you want a research or product ML team that has no Indore office."],
                ],
            },
            { k: "p", r: ["Placement assistance supports all three, so you can apply widely and decide once real offers sit in front of you."] },
            { k: "h3", t: "More Practice Ideas from Indore and Malwa" },
            { k: "p", r: ["These are suggestions, never past learners' projects. So your elective's briefs take priority over all of them."] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Soybean mandi price model", body: "Forecast Malwa soybean prices from arrivals and past seasons." },
                    { icon: "zap", title: "Waste pickup route check", body: "Analyse collection times by ward to flag routes running late." },
                    { icon: "file", title: "Namkeen distributor report", body: "A Power BI view of snack sales by outlet, flavour and week." },
                    { icon: "cpu", title: "Auto parts defect model", body: "Predict rejects on a Pithampur-style line from machine readings." },
                    { icon: "chat", title: "Hinglish review sorter", body: "Classify Hindi-English reviews of local restaurants by theme." },
                    { icon: "brain", title: "GST query assistant", body: "A RAG tool that answers trader questions from official GST notes." },
                ],
            },
            { k: "h3", t: "Preparing for Indore Interviews" },
            { k: "p", r: ["An Indore panel may well include someone from the business side. So practise explaining your work to that person, not only to a fellow coder."] },
            {
                k: "ul",
                items: [
                    [k("Excel and SQL:"), " a pivot, a lookup and a GROUP BY query, done live and talked through."],
                    [k("Dashboards:"), " open your Power BI report, then say which decision each chart supports."],
                    [k("Models:"), " describe your loan or quality model, its accuracy measure and also one mistake it still makes."],
                    [k("Client hours:"), " for UK-facing roles, show you can write a clear status email at the end of a shift."],
                ],
            },
            { k: "p", r: ["Spread these across your six 1:1 mock interviews, and also ask for one round in Hindi-English if that is how your target team talks."] },
            { k: "h3", t: "Pre-Enrolment Checklist for Indore Learners" },
            {
                k: "ol",
                items: [
                    ["Make sure your connection, or a mobile backup, holds a long live class."],
                    ["Decide on weekday evenings or weekend mornings, using your shift as the guide."],
                    ["Save three real Indore postings and underline the skills they share."],
                    ["Choose a likely elective, such as BFSI, healthcare or supply chain."],
                    ["Set aside no less than 8 hours a week for the opening month."],
                    ["Ask the counsellor about no-cost EMI and the scholarship review."],
                    ["Watch a complete demo session before you commit."],
                ],
            },
            { k: "p", r: ["Diwali and wedding season can eat whole weeks in Indore. So mark them now, and lean on the Flexi Pass if one runs long."] },
            { k: "h3", t: "Busy Seasons at Indore Workplaces" },
            { k: "p", r: ["Every Indore job has a rush: GST filing dates for traders, quarter-end for IT firms, dispatch peaks for transporters. So know yours before the batch starts."] },
            {
                k: "table",
                caption: "Planning prompts, not data; check your own employer's calendar",
                head: ["If you work in", "Your likely crunch", "A study tactic that helps"],
                rows: [
                    ["Trading or wholesale accounts", "Monthly and quarterly GST deadlines", "Front-load project work in the quiet weeks"],
                    ["IT services on the Super Corridor", "Release weekends and quarter-end", "Switch to recordings for one week, then catch up"],
                    ["Transport and logistics", "Festive dispatch peaks", "Use the 3-year Flexi Pass to repeat a module later"],
                    ["Pharma plants near Pithampur", "Audits and batch reviews", "Tell your mentor early and agree a revised deadline"],
                ],
            },
            { k: "p", r: ["The point is not to avoid every busy week, which is impossible. Instead, decide in advance what slips first, so the course does not quietly fade."] },
            { k: "h3", t: "Keeping Your Employer's Data Out of Projects" },
            { k: "p", r: ["It is tempting to drop real work numbers into a project. Still, resist that, even when the data is perfect for the brief."] },
            {
                k: "ul",
                items: [
                    [k("Use public data first:"), " mandi prices, census tables and open company filings cover most practice ideas."],
                    [k("Build lookalikes:"), " copy the shape of a work table with sample values, then model that instead."],
                    [k("Ask before sharing:"), " if a manager wants your model used internally, run it inside the company's own systems."],
                ],
            },
            { k: "p", r: ["Interviewers notice this care. So explaining how you protected sensitive data is a strong answer in its own right."] },
            { k: "h3", t: "Questions to Put to Your Counsellor from Indore" },
            {
                k: "ul",
                items: [
                    ["Which elective suits a commerce, pharma or logistics background?"],
                    ["How do mentors review projects online, and how quickly do comments come back?"],
                    ["If my shift moves to UK hours mid-course, what are my options?"],
                    ["Does placement support cover remote roles and offers in Pune or Mumbai?"],
                ],
            },
            { k: "p", r: ["Ask each one during the demo or the profile review. Then keep the replies in one note so you can compare them calmly afterwards."] },
            { k: "h3", t: "A First 90 Days for an Indore MIS Professional" },
            { k: "p", r: ["Here is how the opening three months might look for someone moving from Excel-heavy MIS work. Still, treat the bands as approximate; the batch schedule sets the real pace."] },
            {
                k: "table",
                caption: "Approximate and illustrative; module order follows the syllabus above",
                head: ["Period", "Focus", "What you should be able to do"],
                rows: [
                    ["Week 1", "Induction and tool setup", "Run a notebook and know your mentors"],
                    ["Weeks 2 to 7", "Python for GenAI", "Rebuild one of your Excel reports in Pandas"],
                    ["Weeks 8 to 12", "Foundation for GenAI", "Train a first regression model and explain its error"],
                    ["Throughout", "Weekend project time", "Keep one dispatch or sales dataset as your running practice case"],
                ],
            },
            { k: "p", r: ["Rebuilding a report you already know is a quick win, because you can check every number against the Excel version. That builds confidence fast."] },
            { k: "h3", t: "Showing Indore Recruiters What You Can Do" },
            { k: "p", r: ["Hiring managers in Indore's software houses and logistics firms want evidence, quickly. So give it to them in the places they already look."] },
            {
                k: "ul",
                items: [
                    [k("On your CV:"), " one line per project with a measurable result, such as report time cut from an hour to minutes."],
                    [k("On LinkedIn:"), " a headline naming the role you want, with your strongest dashboard pinned at the top."],
                    [k("In the interview:"), " a laptop or shared screen ready with the project open, not just slides."],
                ],
            },
            { k: "p", r: ["Career Service Pro's resume rebuild and LinkedIn review are the place to sharpen all three before you apply."] },
            { k: "h3", t: "Early Mistakes Indore Learners Can Sidestep" },
            {
                k: "ul",
                items: [
                    [k("Treating recordings as a substitute:"), " watching later is a fallback, while the live class is where doubts get solved."],
                    [k("Collecting tools instead of finishing projects:"), " one complete project beats five half-built notebooks."],
                    [k("Ignoring statistics:"), " MIS habits favour totals and averages, yet interviews probe variance, sampling and tests."],
                ],
            },
            { k: "h3", t: "Explaining Models to Indore Business Owners" },
            { k: "p", r: ["Join an owner-run trader, transporter or manufacturer in Indore, and the person who signs off your work may care about margins and cash, not about algorithms."] },
            {
                k: "ul",
                items: [
                    [k("Lead with the rupee impact:"), " say what the forecast saves or earns before naming the method."],
                    [k("Use their words:"), " if the owner says maal, party or dispatch, use the same terms in your summary."],
                    [k("Show uncertainty honestly:"), " a range such as 900 to 1,100 cartons builds more trust than a single confident number."],
                ],
            },
            { k: "p", r: ["Practise this in Hindi as well as English. After all, a clear Hinglish explanation of a model is a skill few candidates bother to rehearse."] },
            { k: "h3", t: "Pithampur, Namkeen and Soybean: Indore's Non-IT Data" },
            {
                k: "p",
                r: ["Indore's data jobs are not only in IT parks. For example, the Pithampur auto cluster near the city hosts VECV, Force Motors and Mahindra 2 Wheelers (", src("Invest MP", MP_AUTO), "), and VECV announced a new ₹544 crore AMT facility in the state (", src("Autocar Professional, Oct 2025", VECV), ")."],
            },
            {
                k: "p",
                r: ["Food and agri firms are local too. Prataap Snacks, maker of Yellow Diamond, is Indore-based (", src("Indian Television, Apr 2026", PRATAAP), "), and the Soybean Processors Association of India has its headquarters here (", src("SOPA", SOPA), ")."],
            },
            { k: "p", r: ["So an Indore portfolio can point at plant output, snack sales or soybean prices instead of generic samples. The table in the projects section maps each industry to the program."] },
            {
                k: "p",
                r: ["Warehouses are a newer source of local data. Amazon opened its first Indore fulfilment centre as part of its 2025 network growth (", src("About Amazon India, Jun 2025", AMZ), "), so pick rates, dispatch times and returns now pile up inside the city."],
            },
            {
                k: "p",
                r: ["Mid-size IT firms add to the mix. For example, YASH Technologies unveiled its own IT park and digital innovation centre in Indore (", src("YASH, Feb 2023", YASH), "), and TCS has staff at the city's SEZs (", src("FPJ, Apr 2022", SEZ), ")."],
            },
            { k: "p", r: ["Start with the sector you already know from Malwa, whether that is mandi trade, Pithampur shifts or Sapna Sangeeta retail. Then build the capstone around that knowledge."] },
        ],
    },
    genai: {
        h2: "Generative AI in the Data Science Program",
        body: [
            ["First, you learn where LLMs fit in data work: writing prompts, building embeddings and RAG pipelines, and fine-tuning models with Hugging Face and LangChain."],
            [
                "A separate module covers agentic AI on AutoGen, CrewAI and LangGraph, deployed through AWS Bedrock. The ",
                link("generative AI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                " shows how the pieces connect.",
            ],
        ],
    },
    tools: { h2: "Tools and Platforms in the Course", lead: "tools in daily use, including NumPy, PyTorch, Power BI, SQL, Hadoop and Azure OpenAI." },
    placement: {
        h2: "Career Support for Indore Learners",
        lead: [
            "Score at least 70% in course tasks and then Career Service Pro opens up. Learnbay's record: 1000+ alumni in work shortly after completing, and 300+ promoted to data science manager or project lead roles after the managers program.",
        ],
        bullets: ["Six 1:1 mock interviews like real MNC rounds", "Resume rebuild and LinkedIn profile review", "A project portfolio checked by mentors", "Referrals through 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Indore",
        jobsLead: ["After the program, Indore learners can apply for:"],
        market: [
            {
                k: "p",
                r: [
                    "Indore's data scientist openings on Indeed stood at 75 on 9 December 2026, with Intellicus Technologies and BestPeers among the employers (",
                    src("Indeed, Dec 2026", INDEED),
                    "). Still, numbers change daily.",
                ],
            },
            {
                k: "p",
                r: ["Infosys's Indore centre works for banking, retail, life sciences and manufacturing clients (", src("Intelligent CIO, Sep 2026", INFOSYS), "). Many data roles are also hybrid or remote."],
            },
            { k: "p", r: ["These are market facts, so they are not Learnbay placement outcomes."] },
        ],
        salaryH3: "Data Science Pay Ranges in India",
        salaryLead: ["City-level pay data for Indore is limited, so these are national ranges by role (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["Entry-level offers in Indore usually sit lower. Also, these are national market bands, not Learnbay results, and each offer turns on skills, experience and employer."],
    },
    projects: {
        h2: "Industry Projects You Will Build",
        intro: "Projects follow your elective: 8 to 15 live industry projects and 2 to 3 capstones, each with a mentor's sign-off.",
        // Indore hires in snacks and e-commerce, IT parks and the Pithampur auto cluster: review analysis, IBM HR analytics and
        // the BMW pricing model show in full; the health monitor stays listed by title
        pick: [2, 1, 3],
        demand: {
            h3: "Data Science Projects Indore Employers Hire For",
            lead: [
                "Indore's data comes from IT parks, the Pithampur auto cluster, snack makers, the soybean trade and new e-commerce warehouses. So each row names employers from a public source and the program project, module or elective that builds the matching skill. We read every source on 10 December 2026.",
            ],
            caption: "Local industries in Indore and Madhya Pradesh, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Indore or Madhya Pradesh", "What you build in the program"],
            rows: [
                [
                    "IT services and IT parks",
                    [k("Infosys"), ", 3,300+ people on the Super Corridor (", src("Intelligent CIO, Sep 2026", INFOSYS), "); ", k("TCS"), " at the Indore SEZs (", src("FPJ, Apr 2022", SEZ), "); ", k("YASH Technologies"), "' IT park (", src("YASH, Feb 2023", YASH), ")"],
                    "IBM HR Analytics project; Generative AI and Agentic AI modules",
                ],
                [
                    "Automotive at Pithampur",
                    [k("VECV, Force Motors and Mahindra 2 Wheelers"), " in the Pithampur cluster (", src("Invest MP", MP_AUTO), "); VECV's new AMT plant in the state (", src("Autocar Professional, Oct 2025", VECV), ")"],
                    "BMW Used Car Price Optimization (pricing regression); Manufacturing domain elective",
                ],
                [
                    "Snacks and FMCG",
                    [k("Prataap Snacks"), " (Yellow Diamond), Indore-based (", src("Indian Television, Apr 2026", PRATAAP), ")"],
                    "Amazon Customer Review Analysis (review NLP); Marketing domain elective",
                ],
                [
                    "Agri trade and soybean processing",
                    [k("Soybean Processors Association of India"), ", headquartered in Indore (", src("SOPA", SOPA), ")"],
                    "Supply Chain domain elective; time-series price forecasting in Statistics and Machine Learning",
                ],
                [
                    "E-commerce and warehousing",
                    [k("Amazon"), "'s first fulfilment centre in Indore (", src("About Amazon India, Jun 2025", AMZ), ")"],
                    "Supply Chain domain elective; SQL and Power BI for dispatch reporting",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work; they do not promise openings, and none is named here as a Learnbay hiring partner.",
            ],
        },
    },
    centre: {
        h2: "Learn Data Science Live Online from Indore",
        body: [
            ["Learnbay does not run a classroom or office in Indore. So every lesson, review and mock interview takes place online in real time, and learners in Palasia, Rau or on the Super Corridor get the same course."],
            ["Weekday batches meet in the evening and weekend batches in the morning. Mentors walk through your code on screen-share, and the Learnbay app's batch group is also there for questions between classes."],
            ["For an occasional in-person session, head to Learnbay's Churchgate lab in Mumbai or the Viman Nagar lab in Pune. Still, it is optional; the course completes online."],
        ],
    },
    guidesIntro: "Deciding between programs, or mapping a move into analytics from an Indore job? Then these reads compare courses and explain roles and tools.",
    faq: [
        {
            q: "How much is the data science course fee in Indore?",
            a: "Learnbay charges ₹1,20,000 + GST for the 9-month program, the same fee in every city. Spread it over 6, 9 or 12 months with no-cost EMI; a profile review can also bring a scholarship of up to 25%.",
        },
        {
            q: "Does Learnbay run an offline data science institute in Indore?",
            a: "No. Learnbay has no Indore classroom; instead, the course runs live online. Learners who travel can book an optional session at the Mumbai or Pune lab.",
        },
        {
            q: "Which IT companies in Indore hire for data roles?",
            a: "Indeed's Indore listings in December 2026 named Intellicus Technologies and BestPeers among data scientist employers. Infosys also runs a large centre on the Super Corridor focused on cloud and AI. Still, these describe the market; Learnbay makes no placement claim here.",
        },
        {
            q: "Can I learn data science in Indore without a coding background?",
            a: "Yes. The first coding module begins at zero, so learners without a tech background get added coding help. Any graduate can join.",
        },
        {
            q: "Which Indore industries outside IT use data science?",
            a: "Automotive, snacks and FMCG, soybean processing and e-commerce all do. For example, VECV and Force Motors build vehicles at Pithampur, Prataap Snacks is Indore-based, and Amazon opened its first Indore fulfilment centre (sources read 10 December 2026).",
        },
        {
            q: "Does Indore have a future for data scientists?",
            a: "It is developing. Madhya Pradesh's GCC Policy 2025 names Indore as a core hub, and Infosys added a new block on the Super Corridor in 2026. Remote and hybrid roles also widen the options further.",
        },
        {
            q: "When do data science classes run for Indore learners?",
            a: "Weekday batches: Monday to Thursday, 8:00 to 10:30 PM IST. Weekend batches: Saturday and Sunday, 8:00 AM to 12:00 PM IST. Both are live, and recordings help if you miss a class.",
        },
        {
            q: "Which data science projects match Indore's employers?",
            a: "Pick by sector. For IT parks such as Infosys on the Super Corridor, build the IBM HR Analytics project. For the Pithampur auto cluster, the BMW Used Car Price Optimization project and the manufacturing elective fit. For snack makers such as Prataap Snacks, in turn, try the Amazon Customer Review Analysis project.",
        },
    ],
    faqLabel: "Data Science Course in Indore",
    faqSub: "Indore questions answered: fees, online classes, local employers and batch timings",
    courseDescription: "Indore professionals and graduates take this 9-month data science program live online. They learn Python, statistics, ML, GenAI, SQL, Power BI and big data on projects in a chosen domain, earning an IBM course completion certificate and a capstone certificate, with placement assistance.",
    closing: {
        title: "Ready to check where you stand? It takes 10 minutes.",
        body: "Take the online skill test to see how close you are to Indore's data roles, or reach a counsellor on call or WhatsApp.",
        related: ["Weighing up options? See ", link("a side-by-side look at data science courses in India", "/blogs/best-data-science-course-in-india"), "."],
    },
    areasLede: "Learners join from Vijay Nagar, Palasia, Rau, Super Corridor, Pithampur and across the Indore region.",
    sources: [
        "https://www.intelligentcio.com/apac/2026/09/22/infosys-strengthens-presence-in-india-with-expansion-of-indore-development-centre/ | Infosys SDB-2 330,000 sq ft, 3,300+ staff, focus areas, client sectors, IIT/IIM Indore and DAVV | 9 Dec 2026",
        "https://analyticsindiamag.com/gcc/madhya-pradesh-joins-the-gcc-race-but-isnt-playing-the-same-game | MP GCC Policy: Indore and Bhopal core hubs, 50+ GCCs, 37,000+ jobs, 2 lakh+ IT/ITeS professionals, ~300 engineering colleges, 15+ IT parks | 9 Dec 2026",
        "https://in.indeed.com/Data-Scientist-jobs-in-Indore,-Madhya-Pradesh | 75 data scientist vacancies; Intellicus, BestPeers, Golden Eagle IT | 9 Dec 2026",
        "https://in.indeed.com/Data-Analyst-jobs-in-Indore,-Madhya-Pradesh | 50 data analyst vacancies; BestPeers, Vyrian, North West Carrying Company, Cozmotec | 9 Dec 2026",
        "https://taggd.in/blogs/data-science-jobs/ | national salary bands (DS_COURSE.salary) | 9 Dec 2026",
        "https://www.freepressjournal.in/indore/mpidc-developing-mega-it-parks-worth-441-crore-in-indore | MPIDC IT Park-3 (Khandwa Road, 1.1M sq ft, Dec 2026, ~10,000 jobs) and IT Park-4 (Pardeshipura, ~1,500 jobs) | 9 Dec 2026",
        "https://www.thehitavada.com//Encyc/2026/7/14/state-to-have-new-it-parks-cm-investments-secured-will-generate-over-34000-jobs.html | Tech Growth Conclave 3.0: three-acre Super Corridor IT park, ₹12,000 cr tech proposals materialised | 9 Dec 2026",
        "https://www.goodreturns.in/news/cognizant-opens-new-centre-indore-expansion-011-1363581.html | Cognizant's first MP centre in Indore: 46,000 sq ft, 500 seats, 1,500+ jobs initially | 9 Dec 2026",
        `${SEZ} | TCS and Infosys appointments at Indore SEZs (Apr 2022) | 10 Dec 2026`,
        `${YASH} | YASH IT Park and Digital Innovation Centre, Indore (Feb 2023, company release) | 10 Dec 2026`,
        `${MP_AUTO} | Pithampur auto cluster: VECV, Force Motors, Mahindra 2 Wheelers | 10 Dec 2026`,
        `${VECV} | VECV ₹544 cr AMT facility in Madhya Pradesh (Oct 2025) | 10 Dec 2026`,
        `${PRATAAP} | Prataap Snacks (Yellow Diamond), Indore-based (Apr 2026) | 10 Dec 2026`,
        `${SOPA} | SOPA established in 1979 with its headquarters at Indore | 23 Dec 2026`,
        `${AMZ} | Amazon's first fulfilment centre in Indore (Jun 2025) | 10 Dec 2026`,
    ],
};
export const applyIndoreDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
