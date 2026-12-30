import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Lucknow: a NEW URL (client, 9 Dec 2026: "Build them now with public local data, employers,
 * salaries, Live online study - Plus add all our features and claims on these pages too that are present on other
 * pages"). Live from 28 Dec 2026, indexable. Built on the live DS Jaipur page's data ({ borrowed: true }), so the
 * claims below are carried from datascience__india__data-science-course-training-in-jaipur.json. Online only; the
 * nearest Learnbay lab is Noida Sector 3 (Delhi NCR).
 * Keywords: data science course in Lucknow (320/month) + courses / training / institute variants.
 *
 * No IBM on this page (client, 21 Dec 2026): no partner mark, certificate or project under that name (see COURSE and
 * noIbmBase at the end of this file).
 *
 * Claims carried from the base (Jaipur) page: course completion certificate; capstone project certificate; ₹1,20,000 + GST, up to 25% scholarship, no-cost EMI; six domain electives, updated with trends, 1:1
 * counselling; live industry projects (8 to 15) and 2 to 3 capstones, group projects, choose your capstone; 1:1 doubt
 * sessions, recorded classes, batch / timing / mentor change, Learnbay app; weekday or weekend batches; Career Service
 * Pro (70% to qualify, six 1:1 mock interviews, resume building, LinkedIn review, 350+ hiring partners); 6+ months of
 * work experience for placement; 1000+ alumni working after the course; 300+ into project lead or manager roles after
 * the Managers program; CS, IT and non-technical learners welcome; GenAI tools used ethically; AWS and Azure
 * deployment. Stories band (9K+ / 175%) and project cards are the base data's, untouched; 175% is not repeated here.
 *
 * Dropped (same reasons as the Jaipur file): "Best"; "9-13 months" (course is 9 months); classroom / offline option
 * (no centre here); Microsoft and "two IBM certificates" (DS certificates are course completion and capstone); R
 * and DSA (not in the modules); unsourced "INR 7-25 lacs"; early-bird / group discounts and interest-free loans
 * (time-bound offers, FLAG); job-assistance length (live page says both 3 years and 1 year, FLAG).
 * IIT Patna (client, 10 Dec 2026): not named on data science pages.
 *
 * Projects by local demand (10 Dec 2026): pick = Amazon reviews (FMCG and food brands), HR analytics (HCLTech, Deloitte
 * campuses), BMW pricing (Tata Motors Lucknow plant); demand table maps UP e-governance, SIDBI banking, FMCG, autos, IT.
 *
 * Not used: HCLTech's current Lucknow headcount (sources disagree: ~1,500 in Communications Today, Oct 2026, vs higher
 * figures elsewhere); Indeed's Lucknow salary samples (data scientist 7 salaries, Mar 2024; data analyst ₹2,07,750 from
 * 6 salaries, Nov 2025) are too thin to quote.
 * Sources read 9 Dec 2026 are listed in COPY.sources.
 */
const HCL = "https://www.dqindia.com/government-policy/hcltech-lucknow-10-years-rs-500-crore-expansion-12633549";
const ORGANISER = "https://organiser.org/2025/05/07/290581/bharat/it-boom-in-lucknow-job-market-expands-major-firms-like-genpact-deloitte-set-up-base/";
const UP_GCC = "https://www.communicationstoday.co.in/yogi-sets-2031-deadline-for-500-gccs-in-uttar-pradesh/";
const ANSR = "https://pr.timesofsandiego.com/article/Private-Equity-Backed-Enterprises-Drive-64percent-of-New-GCCs-in-Indias-Emerging-Tier-II-Cities-ANSR-Report-Reveals/6a19b0b72c0fec000268d745";
const AI_CITY = "https://organiser.org/2026/04/30/351240/bharat/uttar-pradesh-rs-368-crore-ai-city-project-to-transform-lucknows-tech-landscape/";
const UP_BUDGET = "https://www.angelone.in/news/economy/uttar-pradesh-government-plans-600-crore-ai-investment-proposes-ai-city-near-lucknow";
const UP_DC = "https://egov.eletsonline.com/2026/03/uttar-pradesh-plans-8-data-center-parks-targets-2-lakh-crore-investment-to-become-ai-hub/";
const UP_EGOV = "https://egov.eletsonline.com/2026/09/from-digital-governance-to-ai-leadership-uttar-pradeshs-next-growth-chapter/";
const EDISTRICT = "https://up.nic.in/news/edistrict-up-digital-transformation-reshaping-service-delivery-in-uttar-pradesh/";
const SIDBI = "https://sidbi.in/en/contact-us";
const UP_FMCG = "https://invest.up.gov.in/wp-content/uploads/2026/11/3-Eng_PressRelease_FoodProcessing_Delhi_18Nov-2026_191126.pdf";
const TATA_LKO = "https://www.autocarpro.in/news/tata-motors-rolls-out-10-lakh-commercial-vehicles-from-lucknow-plant-132120";
const NOIDA = "/datascience/india/data-science-course-training-in-noida";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_LUCKNOW_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-lucknow",
    city: "Lucknow",
    key: "lucknow",
    locality: "Lucknow",
    region: "Uttar Pradesh",
    centre: null,
    // isNew left out: indexable, on the release plan for 28 Dec 2026
    title: "Data Science Course in Lucknow, Online Batches - Learnbay",
    description: "Data science course in Lucknow, live online in evening or weekend batches: Python to GenAI, real projects, placement help. ₹1,20,000 + GST.",
    ogDescription: "Learn data science from Lucknow in live evening or weekend classes: Python to AI agents, mentor-reviewed projects, a capstone certificate and career support.",
    keywords: ["data science course in Lucknow", "data science courses in Lucknow", "data science training in Lucknow", "data science institute in Lucknow"],
    updated: "2026-12-28",
    h1: "Data Science Course in Lucknow",
    h1Span: "with GenAI Projects and Placement Support",
    areas: [
        "Hazratganj [226001]",
        "Gomti Nagar [226010]",
        "Indira Nagar [226016]",
        "Aliganj [226024]",
        "Mahanagar [226006]",
        "Vikas Nagar [226022]",
        "Jankipuram [226021]",
        "Alambagh [226005]",
        "Aashiana [226012]",
        "Chinhat Industrial Area [226019]",
    ],
    reviewShuffle: 65,
};
const C = DS_LUCKNOW_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Evening and Weekend Batches",
        lede: [
            "A live ",
            k("data science course in Lucknow"),
            " for graduates and working professionals, taught online in evening or weekend batches. You cover Python, ML and GenAI, then put them to work on industry projects reviewed by mentors.",
        ],
    },
    answer: "Learnbay offers its data science course in Lucknow as the Data Science and GenAI Program: 9 months, live online, with Python, statistics, machine learning, GenAI, agents and BI. It costs ₹1,20,000 + GST with no-cost EMI over 6, 9 or 12 months, and includes course completion and capstone project certificates and placement assistance.",
    about: {
        h2: "Data Science Course in Lucknow: Program at a Glance",
        intro: ["Learnbay has no classroom in Lucknow, because the program is designed for screens, not seats. So from Gomti Nagar or Aliganj, you join live classes and build:"],
        outcomes: [
            { icon: "rocket", title: "A deployed ML app", body: "A model served behind a simple app, so a recruiter can try it." },
            { icon: "layers", title: "A BI story", body: "A Tableau or Power BI report that answers one sharp business question." },
            { icon: "cpu", title: "An AI agent workflow", body: "Agents that fetch, analyse and summarise data on their own." },
        ],
        note: [
            k("Local signal:"),
            " HCLTech marked 10 years in Lucknow with a ₹500 crore expansion that adds room for 4,500 technology professionals and an emerging tech centre for AI and data analytics (",
            src("DQ India, Oct 2026", HCL),
            ").",
        ],
        careerH2: "Is Lucknow a Good Place to Start a Data Science Career?",
        career: [
            [
                "It is getting better. For example, Deloitte opened a Lucknow centre expected to create 800 to 1,000 direct and indirect jobs in its first phase, and Genpact announced its own expansion into the city (",
                src("Organiser, May 2025", ORGANISER),
                ").",
            ],
            [
                "The state wants 500 GCCs by 2031, backed by its GCC Policy 2024 (",
                src("Communications Today, Oct 2026", UP_GCC),
                "). ANSR also lists Lucknow among emerging GCC cities (",
                src("ANSR, May 2026", ANSR),
                ").",
            ],
        ],
        stats: [
            { value: "4,500", label: "seats in HCLTech's Lucknow expansion" },
            { value: "500", label: "GCCs Uttar Pradesh targets by 2031" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `HCLTech and state numbers are market context only, not Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Two Ways to Attend from Lucknow",
        intro: "The evening batch and the weekend batch follow the same syllabus with the same mentors. So go with the slot that leaves room for your job, and lean on the 3-year Flexi Pass if you need to pause.",
        weekday: ["Monday to Thursday nights, close to 10 hours a week", "One-to-one help with doubts", "Class recordings to revisit"],
        weekend: ["Saturday and Sunday mornings, close to 8 hours a week", "Project sprints with mentors", "Keeps weekday evenings open"],
        third: ["Join every session online from anywhere in Lucknow", "Batch group and mentors on the Learnbay app"],
    },
    join: {
        h2: "How to Join from Lucknow",
        steps: [
            [k("Speak to a counsellor:"), " ask about the syllabus, fee and batch timings, then watch a demo class."],
            [k("Measure your skills:"), " next, the 10-minute online test points out your gaps."],
            [k("Review your profile:"), " we then plan your path and also decide scholarships, up to 25% of the fee."],
            [k("Start your batch:"), " pay ₹1,20,000 + GST upfront or use no-cost EMI for 6, 9 or 12 months."],
        ],
        hours: "Class hours: 8:00 to 10:30 PM IST from Monday to Thursday, or 8:00 AM to 12:00 PM IST on weekends. Still, keep extra time for project work.",
    },
    why: {
        h2: "Why Learners in Lucknow Choose Learnbay",
        intro: [
            [
                "Work you can show beats marks on a test. Learnbay's online ",
                k("data science training in Lucknow"),
                " gives you 8 to 15 live industry projects and 2 to 3 capstone projects, each reviewed by a mentor.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Real project load", body: "Live projects and capstones built on industry datasets." },
            { icon: "layers", title: "Elective by domain", body: "Six choices, from BFSI to supply chain and HR." },
            { icon: "users", title: "Mentors, live", body: "Interactive teaching plus one-to-one doubt sessions." },
            { icon: "infinity", title: "Rejoin for 3 years", body: "The Flexi Pass keeps live batches open to you." },
            { icon: "briefcase", title: "Interview prep", body: "Six 1:1 mocks, a resume rebuild and a LinkedIn review." },
            { icon: "award", title: "Two certificates", body: "Course completion, then a capstone project certificate." },
        ],
        whoH3: "Who Is the Lucknow Batch For?",
        who: [
            { icon: "cpu", title: "IT services engineers", body: "Service-company engineers moving toward analytics and ML." },
            { icon: "briefcase", title: "Business and MIS staff", body: "People who build reports today and want to forecast tomorrow." },
            { icon: "brain", title: "Recent graduates", body: "B.Tech, BCA, B.Sc or B.Com; coding starts from scratch." },
        ],
        whoMore: [
            "Heading a team? The ",
            link("Data Science and AI for Managers", MANAGERS),
            " program is the better match, and over 300 of its learners now hold data science project lead or manager titles.",
        ],
        fitH3: "Is This the Right Course for You?",
        fit: {
            yes: ["Basic maths and stats do not scare you", "8-10 hours a week is doable", "You want to build, not just watch", "You want placement support (6+ months of work experience)"],
            no: ["You expect results without projects", "You want pre-recorded content only", "You need a guaranteed placement"],
        },
        vsH3: "Comparing Learnbay with a Typical Program",
    },
    domain: {
        h2: "Pick a Domain to Specialise In",
        intro: ["Domain knowledge decides many shortlists. So choose an elective that matches your industry, and your projects then use its data. Electives are also refreshed with industry trends; ask a counsellor for a 1:1 call before choosing."],
    },
    cert: { h2: "Certification Details", lead: "Once you complete the program, you hold two certificates:" },
    syllabus: {
        h2: "Data Science Curriculum",
        intro: "The modules take you from first Python scripts to statistics, ML, deep learning, NLP, GenAI and agents, then BI, databases and big data.",
        bodies: [
            "First days: meet mentors, set up Colab and Python, and pick the data roles you want to target.",
            "Python step by step: syntax, loops, functions, regex, errors and OOP, then NumPy, Pandas and plotting.",
            "Core machine learning and deep learning, then NLP fundamentals and BERT, the groundwork for LLMs.",
            "Work with LLMs: prompts, Hugging Face, RAG and LangChain, fine-tuning, GANs, VAEs, Flux and Azure OpenAI.",
            "Agentic AI from components to practice: AutoGen, CrewAI, LangGraph, MCP, low-code agents and safe deployment on Bedrock.",
            "Statistics for decisions, EDA, regression, classification, clustering, SVMs, ensembles and classical time series forecasting.",
            "NLP beyond basics: text preprocessing, embeddings, BERT, seq2seq, text classification, topic modelling and metrics.",
            "Excel, Power BI and Tableau: data preparation, DAX, visuals and dashboards for managers.",
            "Query relational data with SQL, basic to advanced, and handle NoSQL collections in MongoDB.",
            "Process large datasets with Hadoop tools and Spark, from fundamentals to its wider ecosystem.",
        ],
    },
    local: {
        h2: "Data Science from Lucknow: Who Is Hiring and How Study Fits In",
        blocks: [
            { k: "p", r: ["You can train for data roles from Lucknow and find some of them in the city itself. In fact, large IT campuses are expanding, consulting firms have arrived, and the state is chasing GCCs."] },
            { k: "h3", t: "Employers and Plans on the Public Record" },
            {
                k: "table",
                caption: "Lucknow's tech employers and plans (public sources; market facts, not Learnbay placements)",
                head: ["Employer or plan", "What the source reports", "Source"],
                rows: [
                    ["HCLTech, IT City Lucknow", "10 years in the city; a ₹500 crore expansion adding about 9.5 lakh sq ft and room for 4,500 technology professionals", [src("DQ India, Oct 2026", HCL)]],
                    ["HCL-GUVI Emerging Technology Centre", "Launched on the Lucknow campus, focused on AI, data analytics and advanced computing", [src("DQ India, Oct 2026", HCL)]],
                    ["Deloitte", "A new Lucknow centre; 800 to 1,000 direct and indirect jobs expected in phase one", [src("Organiser, May 2025", ORGANISER)]],
                    ["Genpact", "Announced its expansion into Lucknow", [src("Organiser, May 2025", ORGANISER)]],
                    ["Uttar Pradesh", "500 GCCs targeted by 2031; GCC Policy 2024 offers capital subsidy up to 25% and land subsidy up to 50%", [src("Communications Today, Oct 2026", UP_GCC)]],
                ],
            },
            { k: "p", r: ["Mind the gaps. Public reports disagree on HCLTech's current Lucknow headcount, so this page quotes only the expansion figures. Targets are plans, though, not filled roles."] },
            { k: "h3", t: "The Bigger Uttar Pradesh Story" },
            {
                k: "p",
                r: [
                    "Industry estimates put nearly 35% of Bengaluru's IT workforce as coming from Uttar Pradesh (",
                    src("Organiser, May 2025", ORGANISER),
                    "). So new Lucknow centres give some of that talent a reason to work closer to home.",
                ],
            },
            {
                k: "p",
                r: ["The state also wants at least 50 AI startups in Lucknow over the next five years (", src("DQ India, Oct 2026", HCL), "). Those startups, in turn, need people who can clean data, build models and ship them."],
            },
            {
                k: "p",
                r: ["Investors also see the same shift. ANSR names Lucknow alongside Jaipur, Indore and Kochi as tier 2 cities drawing new GCCs (", src("ANSR, May 2026", ANSR), ")."],
            },
            { k: "h3", t: "Where Your Skills Fit" },
            { k: "p", r: ["Different employers lean on different parts of the course, so here is a rough map:"] },
            {
                k: "table",
                caption: "Employer types in and around Lucknow and the modules that matter most",
                head: ["Employer type", "Typical data work", "Modules to lean on"],
                rows: [
                    ["IT services campuses", "Client analytics, ML features, data pipelines", "Python, statistics and ML, big data"],
                    ["Consulting and advisory", "Dashboards, forecasting, business cases", "Excel, Power BI, Tableau, time series"],
                    ["GCCs", "Enterprise reporting, automation, GenAI pilots", "SQL, generative AI, agentic AI"],
                    ["AI startups", "Model building and quick deployment", "Machine learning, NLP, LLMOps"],
                ],
            },
            { k: "h3", t: "A Study Week for a Lucknow Professional" },
            { k: "p", r: ["Most learners study around a full-time job. For instance, a weekday-batch week can look like this:"] },
            {
                k: "ul",
                items: [
                    [k("Four weeknights, Monday on:"), " live classes from home in Gomti Nagar or Aliganj, with no traffic to beat."],
                    [k("Friday:"), " a 1:1 doubt session, but only if a topic needs another pass."],
                    [k("Saturday:"), " three hours of project work with your group."],
                    [k("Sunday:"), " recordings for anything missed, then a plan for the week ahead."],
                ],
            },
            { k: "p", r: ["Busy on weekday evenings? Weekend mornings still carry exactly the same lessons."] },
            { k: "h3", t: "Project Ideas with a Lucknow Lens" },
            { k: "p", r: ["Your capstone can also track your elective. Here are a few ideas, workable with open or synthetic datasets:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Mango harvest forecast", body: "Predict orchard yields from weather and past harvest data." },
                    { icon: "file", title: "Hospital bed demand", body: "Forecast admissions so a hospital can plan beds and staff." },
                    { icon: "layers", title: "Chikankari sales board", body: "Track handicraft sales by design and season in Power BI." },
                    { icon: "brain", title: "Hindi message classifier", body: "Sort Hindi customer messages by intent with NLP." },
                    { icon: "cpu", title: "Metro ridership model", body: "Model station footfall by hour from ridership data." },
                    { icon: "rocket", title: "Exam prep tutor bot", body: "A RAG assistant that answers from a syllabus and notes." },
                ],
            },
            { k: "h3", t: "Joining from Lucknow and Nearby" },
            { k: "p", r: ["You can log in from Hazratganj, Gomti Nagar, Indira Nagar, Aliganj, Mahanagar, Vikas Nagar, Jankipuram, Alambagh, Aashiana or the Chinhat side. Kanpur, Barabanki or Rae Bareli? You can still attend the very same live batches."] },
            { k: "h3", t: "More Signals from the 2026 GCC Push" },
            {
                k: "p",
                r: [
                    "Office supply is also growing. Smartworks plans two dedicated campuses in Lucknow, according to coverage of the state's GCC summit (",
                    src("Communications Today, Oct 2026", UP_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The same report notes LG Electronics' plan for an Eco Solutions GCC with more than 500 high-value jobs, though it does not say where the centre will sit (",
                    src("Communications Today, Oct 2026", UP_GCC),
                    ").",
                ],
            },
            { k: "p", r: ["GCCs usually need analysts, data engineers and ML staff alongside software teams. So if the state's target lands even partly, Lucknow gains roles that suit this course."] },
            { k: "h3", t: "Electives That Suit Lucknow Employers" },
            {
                k: "ul",
                items: [
                    [k("BFSI:"), " for back-office, risk and analytics roles in IT services and consulting firms."],
                    [k("Healthcare:"), " for hospital, pharma and insurance-claims analytics."],
                    [k("HR and marketing:"), " for people analytics and campaign work inside GCCs and consulting teams."],
                    [k("Supply chain and manufacturing:"), " for demand planning and operations data."],
                ],
            },
            { k: "p", r: ["Not sure which fits? Then a counsellor maps your background to an elective on a 1:1 call before you enroll."] },
            { k: "h3", t: "Your First Data Role: What to Expect" },
            { k: "p", r: ["Most career changers start as a data analyst, business analyst or junior ML engineer rather than a senior data scientist. Still, that first title matters less than the work you get to do in it."] },
            { k: "p", r: ["In an IT services or consulting team, for example, early work is often reporting, SQL pipelines and model support for a client."] },
            { k: "p", r: ["In a GCC, however, you sit closer to one business and its data. Either path builds the track record a data scientist role asks for later, so pick the one that matches your strengths."] },
            { k: "h3", t: "Questions to Ask a Counsellor" },
            {
                k: "ol",
                items: [
                    ["Which elective suits my current job, and what capstone could it lead to?"],
                    ["Is the evening or the weekend slot better for my shift pattern?"],
                    ["How do the Flexi Pass and batch changes work if my workload spikes?"],
                    ["What does Career Service Pro include, and when does it open for me?"],
                ],
            },
            { k: "p", r: ["Bring your resume to the call. Advice gets far more specific once a counsellor can see your background."] },
            { k: "h3", t: "Lucknow's Planned AI City" },
            {
                k: "p",
                r: [
                    "Lucknow is set to get its first AI City. In April 2026 the Uttar Pradesh Awas Vikas Parishad cleared a 12-acre site in Sector 15 of Vrindavan Yojana, with the land valued at about ₹368 crore (",
                    src("Organiser, Apr 2026", AI_CITY),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "It will be built as a public-private partnership on a 45-year lease, with completion expected within three years. Plans also include space for AI companies, startups, research institutions and data centres, plus incubation centres (",
                    src("Organiser, Apr 2026", AI_CITY),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The project aims to create skilled jobs in data science, machine learning, software development and analytics, though the report gives no job count (",
                    src("Organiser, Apr 2026", AI_CITY),
                    "). So read it as a plan with a timeline, not open vacancies.",
                ],
            },
            {
                k: "p",
                r: [
                    "The state budget also backs the idea. Reports on the 2026-27 budget put about ₹230 crore into the UP AI Mission and about ₹370 crore into an AI City near Lucknow (",
                    src("Angel One, May 2026", UP_BUDGET),
                    ").",
                ],
            },
            { k: "p", r: ["Reports describe the site size differently, so check the latest official notice before you plan around it. The direction, though, is consistent: more AI and data work planned for the Lucknow region."] },
            { k: "h3", t: "Data Centre Parks Across Uttar Pradesh" },
            {
                k: "p",
                r: [
                    "Uttar Pradesh plans eight data centre parks, and Lucknow is on the list with Noida, Greater Noida, Ghaziabad, Kanpur, Varanasi, Agra and the Yamuna Expressway region (",
                    src("Elets eGov, Mar 2026", UP_DC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The report sets an investment target of about ₹2 lakh crore and expects about 50,000 direct jobs within three to five years. In addition, HCL Technologies, NTT Data, Yotta and Sify are among the firms named (",
                    src("Elets eGov, Mar 2026", UP_DC),
                    ").",
                ],
            },
            { k: "p", r: ["Most data centre jobs are in facilities, networks and power. The data roles they enable, however, sit with the companies that rent the capacity: analytics, ML and data engineering teams."] },
            { k: "h3", t: "Coming Back to Lucknow from Bengaluru or Noida" },
            { k: "p", r: ["Many people from Uttar Pradesh build tech careers elsewhere and want to return. But new Lucknow campuses and remote work make that more realistic than it was a few years ago."] },
            { k: "p", r: ["A practical route: upskill while still in your current job, move into a data role that allows remote or hybrid work, then shift base to Lucknow once the role is secure."] },
            { k: "p", r: ["If you are already home, reverse it. Instead, study from Lucknow, apply to local campuses and remote teams, and consider a move to Delhi NCR only for an offer clearly worth it."] },
            { k: "h3", t: "Starting Points for Lucknow Professionals" },
            {
                k: "table",
                caption: "Background and a realistic first data role (examples only; no outcome is guaranteed)",
                head: ["You work as", "Aim first for", "Build these in the course"],
                rows: [
                    ["BPO or contact-centre team lead", "Operations or quality analyst", "SQL, call-volume forecasting, Power BI"],
                    ["Bank officer or clerk", "MIS or credit analyst", "Excel to Python, classification, BFSI elective"],
                    ["MBA in marketing or sales", "Marketing or growth analyst", "Segmentation, A/B testing, marketing elective"],
                    ["Hospital or diagnostic centre admin", "Healthcare operations analyst", "Admission forecasts, dashboards, healthcare elective"],
                    ["B.Tech graduate in a support role", "Junior data scientist", "Statistics, ML, two strong capstones"],
                ],
            },
            { k: "p", r: ["Placement support asks for at least six months of work experience. So if you are just past that mark, your projects carry extra weight."] },
            { k: "h3", t: "The Program in Three Quarters" },
            { k: "p", r: ["Nine months splits neatly into three quarters. The split below follows the syllabus order, though, and is approximate."] },
            {
                k: "table",
                caption: "Approximate quarters (your batch calendar has the exact dates)",
                head: ["Quarter", "Modules", "By the end you can"],
                rows: [
                    ["First (about months 1-3)", "Induction, Python for GenAI, Foundation for GenAI", "Write clean Python and train basic ML and deep learning models"],
                    ["Second (about months 4-6)", "Generative AI, Agentic AI, Statistics and ML", "Ship a RAG app, an agent and a tested forecast"],
                    ["Third (about months 7-9)", "Advanced ML for text, analytics and BI, databases, big data", "Mine text, build dashboards, query at scale and finish capstones"],
                ],
            },
            { k: "h3", t: "Reading a Lucknow Job Post" },
            { k: "p", r: ["Local listings mix old and new titles, so look at the tasks to see what the role really needs."] },
            {
                k: "ul",
                items: [
                    [k("\"MIS executive\":"), " usually Excel and reporting, but a good first step once you add SQL and Power BI."],
                    [k("\"Hybrid, Lucknow or Noida\":"), " expect some office days, so ask how many before you apply."],
                    [k("\"Hindi and English data\":"), " text work in two languages, so your NLP projects become relevant."],
                    [k("\"Gen AI exposure\":"), " show a RAG or agent project, then explain how you checked its answers."],
                ],
            },
            { k: "h3", t: "Preparing for Consulting and Services Interviews" },
            { k: "p", r: ["Consulting firms often add a case round. You may then be asked to estimate a market size or structure a messy business problem on the spot."] },
            { k: "p", r: ["Services firms, however, lean on technical depth: SQL tests, a walk-through of one project, and questions on model choice and evaluation."] },
            { k: "p", r: ["Use the six 1:1 mock interviews to practise both styles. So ask your mentor for one case-style round and one deep technical round."] },
            { k: "h3", t: "One Learner's Story" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Ankit, 28, leads a team at a Lucknow contact centre and lives in Indira Nagar. He picks the weekday evening batch because his shift ends at six."] },
            { k: "p", r: ["First, he forecasts call volumes for his own team, builds a Hindi-and-English intent classifier, and makes a Power BI board his manager starts using."] },
            { k: "p", r: ["His capstone predicts customer churn from synthetic service data. He then applies for operations analyst roles in Lucknow and hybrid roles in Noida."] },
            { k: "h3", t: "If the Weekend Batch Suits You Better" },
            { k: "p", r: ["Shift workers and people with long weekday commutes often prefer weekends. For example, a weekend-batch week from Lucknow might run like this:"] },
            {
                k: "ul",
                items: [
                    [k("Saturday and Sunday mornings:"), " four hours of live class each day, finished by noon."],
                    [k("Sunday afternoon:"), " an hour to tidy the week's notebook, then post doubts."],
                    [k("One weekday evening:"), " a short practice set on SQL or Python."],
                    [k("Another weekday evening:"), " time on your project, and a mentor slot booked if something still will not work."],
                ],
            },
            { k: "h3", t: "A Portfolio Lucknow Recruiters Can Check Quickly" },
            { k: "p", r: ["Recruiters skim, so make each project easy to judge in under two minutes."] },
            {
                k: "ul",
                items: [
                    [k("One-line problem:"), " say what decision the project helps, for example which customers to call first."],
                    [k("Result first:"), " lead with the metric or the chart that matters, then the method."],
                    [k("Clean repository:"), " a README, a requirements file and notebooks that run from top to bottom."],
                    [k("A short demo:"), " a two-minute screen recording of your dashboard or GenAI app."],
                ],
            },
            { k: "p", r: ["Your mentor reviews each project, and Career Service Pro's LinkedIn feedback then helps you present the same work on your profile."] },
            { k: "h3", t: "Your First Month in the Program" },
            { k: "p", r: ["The opening weeks set the pace for everything after. First, expect orientation, tool setup and then a steady climb into Python."] },
            { k: "p", r: ["Use this month to form habits. In particular, attend live rather than relying on recordings, ask at least one question per class, and finish each assignment in the same week."] },
            { k: "p", r: ["If Python is new to you, book the added coding classes early. In fact, falling behind in month one is the most common reason a later module feels hard."] },
            { k: "h3", t: "Festivals, Exams and Busy Months" },
            { k: "p", r: ["Every year brings weeks when study is hard: Diwali, weddings, a child's board exams or year-end at work."] },
            { k: "p", r: ["Plan for them. First tell your mentor in advance, then catch up from recordings, and if a whole module slips, use the Flexi Pass to retake it with a later live batch."] },
            { k: "h3", t: "Questions Lucknow Learners Often Raise" },
            {
                k: "ul",
                items: [
                    [k("What if I miss a live class?"), " Every session is recorded, and a 1:1 doubt slot also covers anything the replay leaves unclear."],
                    [k("Is Lucknow too small a market?"), " Local campuses are expanding, and remote and Noida roles also widen the field."],
                    [k("Will a non-IT degree hold me back?"), " Not usually, because projects and domain knowledge often matter more than the degree title."],
                    [k("Can I pause if work gets heavy?"), " Yes. The 3-year Flexi Pass then lets you rejoin a later batch for any module."],
                ],
            },
            { k: "h3", t: "Tracking Down Lucknow Vacancies" },
            { k: "p", r: ["Lucknow roles rarely all sit on one portal, so combine several sources:"] },
            {
                k: "ul",
                items: [
                    ["Careers pages of the IT campuses and consulting firms named earlier in this section."],
                    ["LinkedIn and job portals filtered to Lucknow, then a second search for remote and Noida."],
                    ["Your college's alumni network, especially since many Lucknow graduates now hire in Noida and Bengaluru."],
                    ["Referrals through Learnbay's 350+ hiring partners once Career Service Pro opens for you."],
                ],
            },
            { k: "h3", t: "Explaining a Career Change" },
            { k: "p", r: ["Interviewers will ask why you are moving into data. So have a clear, honest answer ready in three parts."] },
            {
                k: "ol",
                items: [
                    ["What you saw in your current job that made data interesting, such as a report that drove a decision."],
                    ["Next, what you did about it: the course, the projects and what you built."],
                    ["Finally, why this role is the logical next step, tied to the employer's work."],
                ],
            },
            { k: "p", r: ["Rehearse it in your mock interviews until it sounds natural, not memorised."] },
            { k: "h3", t: "Evening or Weekend: How to Decide" },
            { k: "p", r: ["Pick evenings if your weekends are busy and you can protect four nights a week. Pick weekends instead if your workday runs late or travel is common."] },
            { k: "p", r: ["Still torn? Attend a demo in each slot. The Flexi Pass also lets you change batch later if your job changes."] },
            { k: "h3", t: "What an Emerging Technology Centre Signals" },
            { k: "p", r: ["HCLTech's Lucknow campus now hosts an HCL-GUVI centre focused on AI, data analytics and advanced computing (", src("DQ India, Oct 2026", HCL), ")."] },
            { k: "p", r: ["When a large employer invests in local training for these skills, it usually expects to need them. For you, then, it confirms that analytics and AI are the skills to bet on in this city."] },
            { k: "h3", t: "Choosing a Capstone Dataset" },
            { k: "p", r: ["A good capstone dataset is public, large enough to be messy, and close to the industry you want. For instance, government open data portals, company annual reports and published research datasets all qualify."] },
            { k: "p", r: ["Avoid toy datasets that every tutorial uses. A recruiter in Lucknow has seen the Titanic survival model many times; a study of state health facility data or regional sales is far more memorable."] },
            { k: "p", r: ["Your mentor also checks that the data is suitable before you start, which saves weeks of rework."] },
            { k: "h3", t: "Building a Network from Lucknow" },
            { k: "p", r: ["Referrals still open many doors. Reconnect with college batchmates now working in Noida, Bengaluru or Lucknow's IT City, and tell them what you are learning."] },
            { k: "p", r: ["Also share one project post a month on LinkedIn: the problem, a chart and what you learned. People remember steady, specific updates."] },
            { k: "h3", t: "A Friday Check-In with Yourself" },
            { k: "p", r: ["End each week by listing the topics you understood, the ones still fuzzy and the task you will finish next week."] },
            { k: "p", r: ["Then take the fuzzy list to a 1:1 doubt session. Small gaps closed early stop a later module from feeling impossible."] },
            { k: "h3", t: "Lucknow's Strengths as a Base" },
            { k: "p", r: ["Living in Lucknow while you retrain has real advantages: family support, lower rent than the metros and a growing set of IT campuses within the city."] },
            { k: "p", r: ["Use those months well. Every rupee you save while studying from home gives you more freedom to pick the right first role, rather than the first one offered."] },
            { k: "h3", t: "Home Setup for Live Classes" },
            { k: "p", r: ["Everyday Python coursework runs on an ordinary laptop. For heavier model training, however, the cloud tools taught in class take the load off your machine."] },
            { k: "p", r: ["Keep a mobile hotspot or a power backup ready for the odd outage. And if you lose a session, the recording is still there the next morning."] },
            { k: "note", r: ["All numbers above are public, cited market data. So they are not Learnbay results, and no job is promised."] },
        ],
    },
    genai: {
        h2: "GenAI and Agentic AI Modules",
        body: [
            ["The GenAI module covers prompts, embeddings, RAG, LangChain, LlamaIndex and fine-tuning, plus responsible use of assistants like ChatGPT."],
            ["The agentic module then adds AutoGen, CrewAI, LangGraph, MCP and AWS Bedrock. Wondering about the long run? Read ", link("will AI replace data scientists", "/blogs/will-ai-replace-data-scientists"), "."],
        ],
    },
    tools: { h2: "Tools and Frameworks", lead: "tools, from Excel, Python and SQL to Tableau, Spark and agent frameworks, with deployment work on AWS and Azure." },
    placement: {
        h2: "Career Support for Lucknow Learners",
        lead: ["Over 1,000 Learnbay alumni started new roles straight after the course. Once you clear 70% in your course tasks and exams, Career Service Pro opens up:"],
        bullets: ["Six 1:1 mock interview rounds", "Resume work that leads with projects", "LinkedIn profile review", "Referrals across 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Lucknow and Beyond",
        jobsLead: ["Graduates apply for roles such as:"],
        market: [
            { k: "p", r: ["Lucknow's tech hiring is led by large IT campuses and fresh GCC interest. On the public record:"] },
            {
                k: "ul",
                items: [
                    [k("HCLTech IT City:"), " ₹500 crore expansion with capacity for 4,500 professionals (", src("DQ India, Oct 2026", HCL), ")."],
                    [k("Deloitte:"), " a new centre with 800 to 1,000 jobs in phase one (", src("Organiser, May 2025", ORGANISER), ")."],
                    [k("Uttar Pradesh:"), " a 500-GCC target for 2031 (", src("Communications Today, Oct 2026", UP_GCC), ")."],
                ],
            },
        ],
        salaryH3: "Data Science Salaries for Lucknow Learners",
        salaryLead: ["Lucknow salary samples on public job sites are small and old, so we show India-wide ranges instead:"],
        salaryNote: ["These are market figures, not Learnbay outcomes. Lucknow offers can differ from these ranges, especially between local and remote roles."],
    },
    projects: {
        h2: "Industry Projects in the Program",
        intro: "You work in small groups under a mentor. Pick a capstone that matches your elective; it comes with a project certificate.",
        // Amazon reviews (FMCG and food brands), HR analytics (HCLTech, Deloitte campuses), BMW pricing (Tata Motors Lucknow plant)
        pick: [2, 1, 3],
        demand: {
            h3: "Data Science Projects Lucknow Employers Hire For",
            lead: [
                "As the state capital, Lucknow mixes government technology, a national development bank, a large truck plant and growing IT campuses. Each one asks for different evidence, so start from the row closest to your work.",
            ],
            caption: "Lucknow and Uttar Pradesh industries, named employers and matching program work (names from the sources below; not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Lucknow or Uttar Pradesh", "What you build in the program"],
            rows: [
                [
                    "State e-governance",
                    ["UP's e-District platform, run with the NIC State Unit in Lucknow, which offers 359 citizen services across 56 departments (", src("Elets eGov, Sep 2026", UP_EGOV), "; ", src("NIC UP", EDISTRICT), ")"],
                    "GenAI module: a RAG assistant that answers from service rules, then SQL and Power BI for service-delivery dashboards",
                ],
                [
                    "Banking and MSME finance",
                    ["SIDBI, whose head office is SIDBI Tower on Ashok Marg, Lucknow (", src("SIDBI", SIDBI), ")"],
                    "BFSI elective: a credit-risk classifier for small-business loans, with explainable features",
                ],
                [
                    "FMCG and food processing",
                    ["Varun Beverages, United Breweries and Goldie Group, named at a state food-processing roadshow (", src("Invest UP, Nov 2026", UP_FMCG), "); UP-wide, not Lucknow plants"],
                    "Amazon Customer Review Analysis project, plus the supply chain or marketing elective for demand and campaign data",
                ],
                [
                    "Automotive",
                    ["Tata Motors, whose Lucknow plant has built 10 lakh commercial vehicles since 1992 (", src("Autocar Pro, Apr 2026", TATA_LKO), ")"],
                    "BMW Used Car Price Optimization project, with the manufacturing elective for plant and quality data",
                ],
                [
                    "IT services and consulting",
                    ["HCLTech, expanding to room for 4,500 people (", src("DQ India, Oct 2026", HCL), "), and Deloitte's new centre (", src("Organiser, May 2025", ORGANISER), ")"],
                    "HR Analytics project with the HR elective, plus Hadoop and Spark for client-scale data",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Elets eGov, 16 Sep 2026", UP_EGOV),
                "; ",
                src("NIC Uttar Pradesh, e-District", EDISTRICT),
                "; ",
                src("SIDBI contact page", SIDBI),
                "; ",
                src("Invest UP press release, 18 Nov 2026", UP_FMCG),
                "; ",
                src("Autocar Pro, 15 Apr 2026", TATA_LKO),
                "; ",
                src("DQ India, 7 Oct 2026", HCL),
                ". These names show where demand sits, not open vacancies; check current roles on each employer's own careers page.",
            ],
        },
    },
    centre: {
        h2: "Live Online Study from Lucknow",
        body: [
            ["You will not find a Learnbay classroom in Lucknow. Instead, teaching, project reviews and interview practice all run live online, in evening or weekend slots."],
            ["Sessions are recorded. Also use the Learnbay app to reach your mentors and batch, and ask for a batch, timing or mentor change if it helps."],
            ["The closest Learnbay lab is in Delhi NCR, at Noida Sector 3. Read more on the ", link("Data Science Course in Noida", NOIDA), " page."],
        ],
    },
    guidesIntro: "Planning a data career from Uttar Pradesh? These guides help you compare courses, map your skills and follow hiring trends.",
    faq: [
        {
            q: "What is the fee for a data science course in Lucknow?",
            a: "Learnbay's 9-month program costs ₹1,20,000 + GST for Lucknow learners. You can pay with no-cost EMI over 6, 9 or 12 months, and a profile review may give a scholarship of up to 25%.",
        },
        {
            q: "Does Learnbay have an offline centre in Lucknow?",
            a: "No. Instead, Lucknow learners study live online, and Learnbay's nearest lab is in Noida.",
        },
        {
            q: "Which IT companies in Lucknow hire for data roles?",
            a: "HCLTech is expanding its Lucknow campus with room for 4,500 professionals (DQ India, October 2026), and Deloitte opened a centre with 800 to 1,000 jobs planned in phase one. Genpact has also announced a Lucknow move.",
        },
        {
            q: "Is data science in demand in Lucknow?",
            a: "Demand is rising from a small base. Uttar Pradesh targets 500 GCCs by 2031, and hybrid or remote data roles with teams in Noida, Bengaluru or Pune are open to you as well.",
        },
        {
            q: "Can I study data science online from Lucknow while working?",
            a: "Yes. Choose weekday nights from 8:00 to 10:30 PM IST or weekend mornings. Recordings and the 3-year Flexi Pass then cover the weeks when work gets busy.",
        },
        {
            q: "What is the data scientist salary in Lucknow?",
            a: "Public samples for Lucknow are too thin to quote, so here is the India-wide view. Across India, Taggd's range for data scientists runs from ₹4 to 28.9 LPA, with ₹10-15 LPA typical (November 2025).",
        },
        {
            q: "Which data science projects match Lucknow employers?",
            a: "Match the project to the sector. For example, a RAG assistant over service rules suits UP's e-governance work, a small-business credit model suits SIDBI, and the BMW pricing brief suits automotive firms like Tata Motors. Meanwhile, the HR analytics project fits IT campuses such as HCLTech.",
        },
        {
            q: "Is there banking and finance data work in Lucknow?",
            a: "Yes. SIDBI, a national development bank for MSME finance, has its head office at SIDBI Tower on Ashok Marg. So the BFSI elective fits here: you build a credit-risk classifier for small-business loans, with explainable features. Still, check current roles on SIDBI's own careers page.",
        },
    ],
    faqLabel: "Data Science Course in Lucknow",
    faqSub: "Lucknow learners ask: fees, online classes, local employers and salaries",
    courseDescription: "A live online data science program for Lucknow: 9 months from Python and statistics through ML and GenAI to agents, BI and databases, with 8 to 15 industry projects, course completion and capstone certificates, and placement assistance.",
    closing: {
        title: "Know your data skill gap before you choose.",
        body: "Take a 10-minute online test and compare your skills with data roles hiring in and around Lucknow. Or call or WhatsApp a counsellor.",
        related: ["Need a plan? Follow the ", link("data science roadmap, beginner to specialist", "/blogs/data-science-roadmap-beginner-to-specialist"), "."],
    },
    areasLede: "Hazratganj, Gomti Nagar or Jankipuram: every Lucknow neighbourhood is in reach of the online batches.",
    sources: [
        `${UP_BUDGET} | UP 2026-27 budget (Angel One, 22 May 2026): ~₹600 cr for AI incl. ~₹230 cr UP AI Mission and ~₹370 cr AI City near Lucknow (article says ~260 acres; Organiser says 12 acres at Vrindavan Yojana, so site size not quoted) | 9 Dec 2026`,
        `${UP_DC} | UP data centre parks (Elets eGov, 17 Mar 2026): 8 parks incl. Lucknow, Noida, Greater Noida, Ghaziabad, Kanpur, Varanasi, Agra, Yamuna Expressway; ~₹2 lakh cr target; ~50,000 direct jobs; 3-5 years; HCL, Adani, NTT Data, Yotta, Sterlite, Sify | 9 Dec 2026`,
        `${AI_CITY} | Lucknow AI City (Organiser, 30 Apr 2026): 12 acres, Sector 15 Vrindavan Yojana, land valued ~₹368 cr, PPP on 45-year lease, completion within 3 years, AI companies, startups, research, data centres, incubation; skilled jobs in data science/ML/analytics, no count | 9 Dec 2026`,
        `${HCL} | HCLTech Lucknow 10 years (7 Oct 2026): ₹500 cr expansion, ~9.5 lakh sq ft, capacity 4,500, ~6,000 direct and indirect jobs, HCL-GUVI Emerging Technology Centre (AI, data analytics), state target 50 AI startups in Lucknow in 5 years | 9 Dec 2026`,
        `${ORGANISER} | Deloitte Lucknow centre 800-1,000 jobs phase one; Genpact expansion; ~35% of Bengaluru IT workforce from UP (industry estimate) (7 May 2025) | 9 Dec 2026`,
        `${UP_GCC} | UP 500 GCCs by 2031; GCC Policy 2024 capital subsidy up to 25%, land subsidy up to 50%; Smartworks two Lucknow campuses; LG Electronics Eco Solutions GCC 500+ jobs, location not stated (27 Oct 2026); HCL Lucknow "about 1,500 people" (conflicts, not used) | 9 Dec 2026`,
        `${ANSR} | ANSR emerging cities (29 May 2026): Lucknow among tier 2 GCC corridors | 7 Dec 2026 (FDE India page)`,
        "Indeed Lucknow salary pages (data scientist ₹2,84,428, 7 salaries, Mar 2024; data analyst ₹2,07,750, 6 salaries, Nov 2025): too thin, not used | 9 Dec 2026",
        "PIN codes: search results / aggregators (Gomti Nagar 226010, Hazratganj 226001, Aliganj 226024, Indira Nagar 226016, Alambagh 226005, Aashiana 226012, Vikas Nagar 226022, Mahanagar 226006, Jankipuram 226021, Chinhat Industrial Area 226019) | 9 Dec 2026",
        "Taggd salary table: from course-ds.ts",
        `${UP_EGOV} | Elets eGov (16 Sep 2026): e-District 359 G2C services across 56 departments; UP AI Mission; AI City Lucknow; Dept of IT & Electronics UP | 10 Dec 2026`,
        `${EDISTRICT} | NIC UP e-District page (last updated 19 Nov 2026): flagship e-governance, NIC State Unit Lucknow; no figures | 10 Dec 2026`,
        `${SIDBI} | SIDBI contact (last updated 8 Dec 2026): head office SIDBI Tower, 15 Ashok Marg, Lucknow 226001 | 10 Dec 2026`,
        `${UP_FMCG} | Invest UP press release (18 Nov 2026): CII roadshow on food processing and FMCG; Goldie Group, United Breweries, Varun Beverages (land in Gorakhpur); no Lucknow plant named | 10 Dec 2026`,
        `${TATA_LKO} | Autocar Pro (15 Apr 2026): Tata Motors Lucknow plant since 1992, 10 lakh-th CV, ~600 acres, 8,000+ livelihoods; exact locality not stated | 10 Dec 2026`,
        `${HCL} | re-read: HCLTech ₹500 cr, capacity 4,500, HCL-GUVI centre for AI and data analytics | 10 Dec 2026`,
    ],
};
/** no IBM on this page (client, 21 Dec 2026, as on the AI India and Kolkata pages): the shared DS course facts without its certificate and mark */
const COURSE = {
    ...DS_COURSE,
    certLines: [[k("Course completion:"), " certificate for the full program"], ...DS_COURSE.certLines.filter((l) => !JSON.stringify(l).includes("IBM"))],
    certs: DS_COURSE.certs.filter((x) => !x.title.includes("IBM")),
    // no partner mark in the hero
    collab: [],
    credential: "Course completion certificate and a capstone project certificate",
    highlights: (c) => DS_COURSE.highlights(c).map((t) => (t.includes("IBM") ? "Capstone project certificate" : t)),
};
/** the base data's HR brief without the company's name and logo; the other project cards are untouched */
const HR_PROJECT = {
    title: "HR Analytics",
    body: "A large employer wants to understand performance and attrition across 14,000+ employees. Explore the HR data, chart the patterns and build regression and classification models that show what drives them.",
    logo: null,
};
/** the two alumni whose quotes name IBM are left off this page; the other four real quotes show as written */
const IBM_QUOTES = new Set(["jaya", "israr"]);
/** also: the borrowed data's 175% average hike shows as the 129%* used on the rest of the page (SEO check, 30 Dec 2026) */
const noIbmBase = (d) => ({
    ...d,
    stories: { ...d.stories, people: d.stories.people.filter((p) => !IBM_QUOTES.has(p)), stats: d.stories.stats.map((s) => (s.value === "175%" ? { ...s, value: "129%*" } : s)) },
    sections: d.sections.map((s) => (s.projects ? { ...s, projects: s.projects.map((p) => (p.title.includes("IBM") ? { ...p, ...HR_PROJECT } : p)) } : s)),
});
export const applyLucknowDs = (d) => buildCourseCity(noIbmBase(d), COURSE, C, COPY, { borrowed: true });
