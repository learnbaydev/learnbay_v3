import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { NO_IBM_DS_COURSE, noIbmBase } from "../no-ibm-ds";
/**
 * Data Science Course in Dehradun: a NEW URL (client, 9 Dec 2026: "Build them now with public local data, employers,
 * salaries, Live online study - Plus add all our features and claims on these pages too that are present on other
 * pages"). Live from 31 Dec 2026, indexable. Built on the live DS Jaipur page's data ({ borrowed: true }), so the
 * claims below are carried from datascience__india__data-science-course-training-in-jaipur.json. Online only; the
 * nearest Learnbay lab is Noida Sector 3 (Delhi NCR).
 * Keywords: data science course in Dehradun (320/month) + courses / training / institute variants.
 *
 * No IBM on this page (client, 21 Dec 2026): see ../no-ibm-ds.js.
 *
 * Claims carried from the base (Jaipur) page: course completion certificate; capstone project certificate; ₹1,20,000 + GST, up to 25% scholarship, no-cost EMI; six domain electives, updated with trends, 1:1
 * counselling; live industry projects (8 to 15) and 2 to 3 capstones, group projects, choose your capstone; 1:1 doubt
 * sessions, recorded classes, batch / timing / mentor change, Learnbay app; weekday or weekend batches; Career Service
 * Pro (70% to qualify, six 1:1 mock interviews, resume building, LinkedIn review, 350+ hiring partners); 6+ months of
 * work experience for placement; 1000+ alumni working after the course; 300+ into project lead or manager roles after
 * the Managers program; CS, IT and non-technical learners welcome; GenAI tools used ethically; AWS and Azure
 * deployment. Stories band (9K+) and project cards are the base data's; its 175% hike shows as 129%* (../no-ibm-ds.js).
 *
 * Dropped (same reasons as the Jaipur file): "Best"; "9-13 months" (course is 9 months); classroom / offline option
 * (no centre here); Microsoft and "two IBM certificates" (DS certificates are course completion and capstone); R
 * and DSA (not in the modules); unsourced "INR 7-25 lacs"; early-bird / group discounts and interest-free loans
 * (time-bound offers, FLAG); job-assistance length (live page says both 3 years and 1 year, FLAG).
 * IIT Patna (client, 10 Dec 2026): not named on data science pages.
 *
 * Projects by local demand (10 Dec 2026): pick = Amazon reviews (tourism and pilgrimage), Samsung Health (Akums,
 * Haridwar pharma), HR analytics (startup and IT Park teams); demand table maps tourism, pharma, IT Park startups and banks,
 * and the state's AI and disaster data push.
 *
 * Honest market: Dehradun's tech market is small (no verified list of data employers found); the copy says most roles
 * are hybrid, remote or in Delhi NCR. Indeed's Dehradun data analyst page shows a broken sample count, so no local
 * salary is quoted.
 * Sources read 9 Dec 2026 are listed in COPY.sources.
 */
const STPI = "https://india.entrepreneur.com/business-news/stpi-opens-new-30000-sq-ft-incubation-facility-in-dehradun";
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
const SIIDCUL = "https://siidcul.com/integrated-industrial-estate-it-park";
const BALAWALA = "https://indianmasterminds.com/news/dehradun-it-park-bhalawala-horse-factory-land-246028/";
const STI = "https://indianmasterminds.com/news/uttarakhand-science-technology-innovation-policy-2026-ai-research-growth-209716/";
const UK_TOURISM = "https://indianmasterminds.com/news/uttarakhand-tourism-crosses-6-crore-visitors-2025-183127/";
const AKUMS = "https://www.indianpharmapost.com/news/akums-bags-key-eu-gmp-certifications-for-2-haridwar-plants-18970";
const NOIDA = "/datascience/india/data-science-course-training-in-noida";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_DEHRADUN_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-dehradun",
    city: "Dehradun",
    key: "dehradun",
    locality: "Dehradun",
    region: "Uttarakhand",
    centre: null,
    // isNew left out: indexable, on the release plan for 31 Dec 2026
    title: "Data Science Course in Dehradun with Placement | Learnbay",
    description: "Data science course in Dehradun, taught live online: 9 months, 8 to 15 industry projects and placement help. ₹1,20,000 + GST.",
    ogDescription: "Train for remote, hybrid and NCR data roles from Dehradun: live online classes, mentor-reviewed projects, a domain elective and a capstone certificate.",
    keywords: ["data science course in Dehradun", "data science courses in Dehradun", "data science training in Dehradun", "data science institute in Dehradun"],
    updated: "2026-12-31",
    h1: "Data Science Course in Dehradun",
    h1Span: "Live Online, Weekday or Weekend Batches",
    areas: [
        "Rajpur Road [248009]",
        "Sahastradhara Road [248013]",
        "Dalanwala [248001]",
        "Ballupur [248001]",
        "Prem Nagar [248007]",
        "Clement Town [248002]",
        "Doiwala [248140]",
        "Rishikesh [249201]",
    ],
    reviewShuffle: 69,
};
const C = DS_DEHRADUN_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Online from Dehradun",
        lede: [
            "Study a ",
            k("data science course in Dehradun"),
            " without moving to a metro. Instead, classes are live online with mentors, and you build Python, machine learning and GenAI skills on projects you can show recruiters anywhere.",
        ],
    },
    answer: "The data science course in Dehradun from Learnbay is a 9-month live online program, the Data Science and GenAI Program, covering Python, statistics, machine learning, GenAI and BI tools. Fees are ₹1,20,000 + GST with no-cost EMI. You also earn course completion and capstone project certificates, and get placement assistance.",
    about: {
        h2: "Data Science Course in Dehradun: The Short Version",
        intro: ["Learnbay does not have a classroom in Dehradun, so the course is complete online. Whether you are on Rajpur Road or in Clement Town, you get the same mentors and build:"],
        outcomes: [
            { icon: "zap", title: "A data cleaning toolkit", body: "Reusable Python code that turns raw files into analysis-ready tables." },
            { icon: "brain", title: "A forecasting model", body: "Time-based predictions, evaluated and explained in plain words." },
            { icon: "file", title: "A GenAI summariser", body: "An LLM tool that condenses long reports, with checks for accuracy." },
        ],
        note: [
            k("Local context:"),
            " STPI opened a 30,000 sq ft incubation facility at IT Park, Sahastradhara Road, in October 2026, and Uttarakhand has more than 1,700 recognised startups (",
            src("Entrepreneur India, Oct 2026", STPI),
            ").",
        ],
        careerH2: "Is a Data Science Career Possible from Dehradun?",
        career: [
            ["Yes, though most roles will be hybrid, remote or in a nearby metro. In fact, Dehradun's own tech market is small and startup-led, centred on IT Park, Sahastradhara Road."],
            [
                "Delhi NCR is India's second-largest hub for AI job openings, after Bengaluru (",
                src("CBRE via Business Today, Feb 2026", CBRE),
                "). So hybrid roles with NCR teams can let you keep a Dehradun base.",
            ],
        ],
        stats: [
            { value: "1,700+", label: "recognised startups in Uttarakhand" },
            { value: "30,000 sq ft", label: "new STPI incubation space at IT Park" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Startup and STPI figures are public data, not Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Pick a Batch That Fits Your Week",
        intro: "The mentors and syllabus are the same in both batches, so choose evenings or weekends based on your job. Then, if life gets busy, the 3-year Flexi Pass lets you join a later batch.",
        weekday: ["Four weeknights, Monday to Thursday, about 10 hours", "Mentor doubt sessions, one to one", "Recorded classes for revision"],
        weekend: ["Saturday and Sunday mornings, about 8 hours", "Guided project sessions", "Weekday evenings stay yours"],
        third: ["All learning happens online, wherever you are in Dehradun", "Stay in touch with mentors on the Learnbay app"],
    },
    join: {
        h2: "Enrolling from Dehradun",
        steps: [
            [k("Book a demo class:"), " see a live session and ask about fees, EMI and batches."],
            [k("Take a 10-minute test:"), " next, find your current skill gaps for data roles."],
            [k("Have your profile reviewed:"), " then get a learning plan and a scholarship decision, up to 25%."],
            [k("Join a batch:"), " pay ₹1,20,000 + GST in full or through no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday batch: Monday to Thursday, 8:00 to 10:30 PM IST. Weekend batch: Saturday and Sunday, 8:00 AM to 12:00 PM IST. Also budget extra hours for projects.",
    },
    why: {
        h2: "Why Choose Learnbay's Data Science Courses in Dehradun?",
        intro: [
            [
                "Recruiters hire on evidence. Learnbay's ",
                k("data science training in Dehradun"),
                " is delivered online and builds that evidence through 8 to 15 live industry projects and 2 to 3 capstone projects.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Projects first", body: "Industry projects and capstones, each checked by a mentor." },
            { icon: "layers", title: "Specialise by domain", body: "BFSI, healthcare, manufacturing, supply chain, HR or marketing." },
            { icon: "chat", title: "One-to-one doubts", body: "Stuck on a concept? Book a mentor and move on." },
            { icon: "infinity", title: "3-year access", body: "Re-attend live classes for three years with the Flexi Pass." },
            { icon: "briefcase", title: "Placement prep", body: "1:1 interview drills, a resume rebuild and LinkedIn tips." },
            { icon: "award", title: "Two certificates", body: "A course completion certificate, plus a capstone project certificate." },
        ],
        whoH3: "Who Joins from Dehradun?",
        who: [
            { icon: "cpu", title: "Developers", body: "Software staff at local firms or remote teams adding ML skills." },
            { icon: "briefcase", title: "Researchers and analysts", body: "People who work with survey, lab or field data and want stronger methods." },
            { icon: "brain", title: "Graduates", body: "New to coding? Python begins at the basics, with extra classes." },
        ],
        whoMore: [
            "Managing a team? Look at ",
            link("Data Science and AI for Managers", MANAGERS),
            "; its graduates include 300+ people now in data science project lead or manager jobs.",
        ],
        fitH3: "Does This Course Suit You?",
        fit: {
            yes: ["You are willing to refresh maths and statistics", "You can commit 8-10 hours a week", "You want remote-ready portfolio projects", "You want placement help (requires 6+ months of work experience)"],
            no: ["You want a certificate without effort", "You will only watch recordings", "You are looking for a job guarantee"],
        },
        vsH3: "Learnbay vs a Typical Data Science Course",
    },
    domain: {
        h2: "Add a Domain Elective",
        intro: ["Pairing data science with an industry makes you easier to place. So choose from six electives matched to your background; they are also updated as hiring changes. A counsellor will then talk it through with you 1:1."],
    },
    cert: { h2: "Certificates on Completion", lead: "Once you finish, you hold these data science credentials:" },
    syllabus: {
        h2: "Syllabus at a Glance",
        intro: "You begin with Python and statistics, then cover machine learning, deep learning, NLP, GenAI and agents, and finish with Power BI, Tableau, SQL, MongoDB, Hadoop and Spark.",
        bodies: [
            "Orientation: meet mentors and classmates online, install the tools and map remote-friendly data roles.",
            "Write Python with confidence: loops, functions, regex, exception handling, OOP, then NumPy, Pandas, Matplotlib and Seaborn.",
            "How models learn, from regression and classification to neural networks, NLP and the BERT transformer.",
            "Generative AI hands on: use cases, prompting, LLMs, RAG, LangChain, fine-tuning, Stable Diffusion and Azure OpenAI.",
            "Agents that act on their own: AutoGen, CrewAI, LangGraph, the MCP, ACP and A2A protocols, no-code builders, ethics.",
            "Probability, sampling, EDA and testing, then the core ML algorithms, model tuning and time series forecasting.",
            "Language models in depth: preprocessing, embeddings, transformers, seq2seq, topic modelling and how to evaluate NLP.",
            "Analytics and dashboards in Excel, Power BI and Tableau, with DAX and data preparation.",
            "SQL fundamentals, advanced analytical SQL, and MongoDB essentials for storing NoSQL data.",
            "Hadoop fundamentals and its ecosystem, then Spark and its advanced tools for big data.",
        ],
    },
    local: {
        h2: "Building a Data Career from Dehradun: The Honest Picture",
        blocks: [
            { k: "p", r: ["You can learn data science fully from Dehradun, but plan for where the jobs are. The local tech scene is small and startup-led, so most data roles open to you will be hybrid, remote or in Delhi NCR."] },
            { k: "h3", t: "What Dehradun's Tech Scene Looks Like" },
            { k: "p", r: ["The anchor is IT Park on Sahastradhara Road. STPI, the central government's software technology parks body, has run a Dehradun centre since 2001 (", src("Entrepreneur India, Oct 2026", STPI), ")."] },
            {
                k: "p",
                r: [
                    "In October 2026, STPI opened a new incubation facility there: about 30,000 sq ft across four floors, with a network operations centre, meeting rooms and an auditorium (",
                    src("Entrepreneur India, Oct 2026", STPI),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Dehradun and Uttarakhand: tech indicators (public sources; market facts, not Learnbay outcomes)",
                head: ["Indicator", "Figure", "Source"],
                rows: [
                    ["Recognised startups in Uttarakhand", "More than 1,700", [src("Entrepreneur India, Oct 2026", STPI)]],
                    ["New STPI incubation space at IT Park", "About 30,000 sq ft over four floors (October 2026)", [src("Entrepreneur India, Oct 2026", STPI)]],
                    ["Existing STPI incubation at IT Park", "About 19,533 sq ft super built-up", [src("Entrepreneur India, Oct 2026", STPI)]],
                    ["Startups selected under STPI's NGIS", "52, of which 17 received ₹4.25 crore in seed funding", [src("Entrepreneur India, Oct 2026", STPI)]],
                    ["Delhi NCR in AI hiring", "Second after Bengaluru for AI job openings", [src("CBRE via Business Today, Feb 2026", CBRE)]],
                ],
            },
            { k: "p", r: ["Early-stage startups often need generalists who can wrangle data, build a first model and explain it to founders. So a broad course with real projects suits that kind of role."] },
            { k: "h3", t: "Tourism and Pharma: Two Data-Rich Industries Nearby" },
            {
                k: "p",
                r: [
                    "Tourism is the region's largest source of data. In 2025, Uttarakhand recorded 6,03,21,194 visitors, 1,92,533 of them from abroad; Haridwar alone drew 3.42 crore and Dehradun 67.35 lakh (",
                    src("Indian Masterminds, Feb 2026", UK_TOURISM),
                    ").",
                ],
            },
            { k: "p", r: ["Those numbers create forecasting, pricing and review problems for hotels, travel platforms and the state itself. However, the report names no employers, so read it as a sign of data volume rather than a hiring list."] },
            {
                k: "p",
                r: [
                    "Pharma comes second, centred in neighbouring Haridwar district. For example, Akums won EU GMP certification for two Haridwar plants, one of them in the SIDCUL industrial area, and exports to more than 65 countries (",
                    src("Indian Pharma Post, Jan 2026", AKUMS),
                    ").",
                ],
            },
            { k: "p", r: ["Plants that pass such audits keep careful batch and quality records. As a result, the healthcare and manufacturing electives line up well with Haridwar's factories, even if you study from Dehradun."] },
            { k: "h3", t: "Three Routes into a Data Job from Dehradun" },
            {
                k: "ul",
                items: [
                    [k("Remote or hybrid roles:"), " apply to teams anywhere in India, with your portfolio as proof of skill."],
                    [k("Delhi NCR roles:"), " India's second-biggest AI hiring hub, reachable by road or rail when an office day is needed."],
                    [k("Local startups and firms:"), " fewer openings, often at companies incubated around IT Park."],
                ],
            },
            { k: "p", r: ["Whichever route you take, recruiters will judge you on projects. That is also why the course is built around mentor-reviewed industry work and capstones."] },
            { k: "h3", t: "What to Show for Each Route" },
            {
                k: "table",
                caption: "The skills and portfolio proof that carry most weight on each route",
                head: ["Route", "Skills that carry most weight", "Portfolio proof"],
                rows: [
                    ["Remote analyst role", "SQL, Excel, Power BI, clear writing", "A dashboard with a short written brief"],
                    ["Startup generalist", "Python, ML basics, quick deployment", "A small model shipped behind a web app"],
                    ["Delhi NCR data science role", "Statistics, ensembles, NLP", "A capstone in your domain elective"],
                    ["GenAI-focused role", "LLMs, RAG, agents", "A RAG tool tested for wrong answers"],
                ],
            },
            { k: "h3", t: "A Study Week in Dehradun" },
            { k: "p", r: ["For example, here is a weekend-batch week for someone with a full-time job:"] },
            {
                k: "ul",
                items: [
                    [k("Saturday and Sunday mornings:"), " live classes, done before lunch."],
                    [k("Tuesday and Thursday evenings:"), " an hour or two on assignments."],
                    [k("Wednesday:"), " a 1:1 doubt slot with a mentor, but only if something is unclear."],
                    [k("Any day:"), " replay a recording to revise before the next module."],
                ],
            },
            { k: "p", r: ["Prefer weekdays? The evening option instead keeps Saturdays and Sundays open for project work."] },
            { k: "h3", t: "Project Ideas from Uttarakhand" },
            { k: "p", r: ["Your capstone can also follow your elective. Here are ideas you could build with public or synthetic data:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Tourist inflow forecast", body: "Predict seasonal visitor numbers for hill destinations." },
                    { icon: "file", title: "Landslide risk mapping", body: "Classify slope risk from rainfall and terrain data." },
                    { icon: "layers", title: "Hotel occupancy board", body: "Show room demand by month in Tableau for a hospitality client." },
                    { icon: "brain", title: "Forest cover change", body: "Measure tree cover change across years from public datasets." },
                    { icon: "cpu", title: "Board results analysis", body: "Find patterns in exam results with EDA and clustering." },
                    { icon: "rocket", title: "Trek guide assistant", body: "A RAG bot that answers from route guides and safety notes." },
                ],
            },
            { k: "h3", t: "Where You Can Join From" },
            { k: "p", r: ["You can log in from Rajpur Road, Sahastradhara Road, Dalanwala, Ballupur, Prem Nagar, Clement Town or Doiwala, and from Rishikesh or Haridwar."] },
            { k: "p", r: ["Connectivity matters more than location. So test yours on a video call before the first class; week one also includes help installing every tool."] },
            { k: "h3", t: "Making Remote Work Realistic" },
            { k: "p", r: ["Remote employers hire people they can trust without seeing them. So your portfolio, your writing and how you explain your work on a call carry more weight than your postcode."] },
            {
                k: "ul",
                items: [
                    [k("Write as you build:"), " add a short README to every project, saying the question, the data and the result."],
                    [k("Practise on camera:"), " the six 1:1 mock interviews run online, the same way remote interviews do."],
                    [k("Show steady output:"), " a GitHub history with regular commits reads well to remote hiring managers."],
                ],
            },
            { k: "h3", t: "Using Dehradun's Startup Ecosystem" },
            {
                k: "p",
                r: [
                    "STPI's scheme does more than rent desks. In addition to seed funding, over 26 startups received stipends of ₹90,000 each (",
                    src("Entrepreneur India, Oct 2026", STPI),
                    "). Funded startups, in turn, are small teams that often need data help.",
                ],
            },
            { k: "p", r: ["So a capstone built on a local startup's problem, with their permission and public or synthetic data, can make a strong interview story."] },
            { k: "h3", t: "Common Worries, Answered Plainly" },
            {
                k: "ul",
                items: [
                    [k("\"I have no coding background.\""), " Python starts from zero, and non-coders also get added practice classes."],
                    [k("\"My hours are irregular.\""), " Sessions are recorded, and the Flexi Pass also lets you shift to a later batch."],
                    [k("\"Will a Dehradun address hurt my chances?\""), " For remote roles, your portfolio and interviews decide; for NCR roles, be clear about when you can relocate."],
                    [k("\"Is nine months too long?\""), " It runs alongside your job, so you keep earning while you retrain."],
                ],
            },
            { k: "h3", t: "If You Are Open to Relocating Later" },
            { k: "p", r: ["You can study from home first and move only once an offer is in hand. That keeps costs low during the course and lets you choose the city that fits the job, not the other way round."] },
            { k: "p", r: ["Say so in interviews. In practice, a clear relocation date makes NCR hiring managers far more comfortable with a candidate based in the hills. If you plan to stay in Dehradun, however, say that too, and aim at remote-first teams."] },
            { k: "h3", t: "Inside the IT Park on Sahastradhara Road" },
            {
                k: "p",
                r: [
                    "The state industrial body SIIDCUL runs the IT Park as an integrated estate of 98.38 acres, of which 85.40 acres can be allotted. It was set up mainly for information technology units (",
                    src("SIIDCUL", SIIDCUL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Besides STPI, the estate lists NABARD, UCO Bank and Canara Bank. It sits 8.5 km from the Dehradun railhead, 32 km from Jolly Grant Airport and 256 km from Delhi via NH 44 (",
                    src("SIIDCUL", SIIDCUL),
                    ").",
                ],
            },
            { k: "p", r: ["That distance to Delhi is also why most NCR roles suit people willing to relocate, or teams that need office days only now and then."] },
            { k: "h3", t: "A Second IT Park Proposed at Balawala" },
            {
                k: "p",
                r: [
                    "Uttarakhand has asked the Centre to transfer about 35.7 acres at Balawala, Dehradun, for a proposed IT or business park. The land belongs to Bengal Immunity Limited, whose unit has been shut for nearly three decades (",
                    src("Indian Masterminds, Oct 2026", BALAWALA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The Department of Pharmaceuticals is processing the request, and ₹1 crore has been released for a survey and project report. The transfer and final approval are still pending (",
                    src("Indian Masterminds, Oct 2026", BALAWALA),
                    ").",
                ],
            },
            { k: "p", r: ["It is a proposal, not a park. If it goes ahead, it adds office space for tech firms; until then, plan your career on the routes that exist today."] },
            { k: "h3", t: "Uttarakhand's 2026 Science and Innovation Policy" },
            {
                k: "p",
                r: [
                    "In June 2026 the state rolled out a Science, Technology and Innovation Policy from Dehradun. Its priority technologies include AI, blockchain, robotics and drones, AR and VR, and space technology (",
                    src("Indian Masterminds, Jun 2026", STI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The policy plans AI labs and innovation hubs, a digital STI Observatory database, and digital storage of publicly funded research data. It also targets governance, agriculture, healthcare and disaster management (",
                    src("Indian Masterminds, Jun 2026", STI),
                    ").",
                ],
            },
            { k: "p", r: ["The article gives no budget or job numbers. Still, databases and AI labs need people who can organise data and build models, and disaster and farm data suit forecasting projects."] },
            { k: "h3", t: "From Your Current Work to a Data Role" },
            {
                k: "table",
                caption: "Sample transitions for Dehradun learners (illustrative only; no result is promised)",
                head: ["What you do now", "A sensible first data role", "Where to focus in the course"],
                rows: [
                    ["Hotel, homestay or travel business", "Revenue or booking analyst", "Demand forecasting, Tableau, pricing analysis"],
                    ["School or coaching teacher", "Education or learning analyst", "Python from zero, EDA, clustering of results data"],
                    ["Field survey or research assistant", "Research data analyst", "Statistics, hypothesis tests, geospatial-style datasets"],
                    ["Software developer at a small firm", "ML engineer, remote", "Model deployment, LLMOps, agents"],
                    ["Sales or accounts at a distributor", "Sales operations analyst", "SQL, Power BI with DAX, supply chain elective"],
                ],
            },
            { k: "p", r: ["Need help placing yourself? A counsellor can also read your resume and suggest a first target before you enroll."] },
            { k: "h3", t: "Month Bands for the Course" },
            { k: "p", r: ["Here is the syllabus order with rough month bands. They are only estimates, though; your live batch calendar decides the dates."] },
            {
                k: "ul",
                items: [
                    [k("Months 1-2:"), " orientation and Python, then the start of ML and deep learning foundations."],
                    [k("Months 3-4:"), " generative AI, from prompts and embeddings to retrieval and fine-tuning."],
                    [k("Month 5:"), " agentic AI, building agents that call tools and work together."],
                    [k("Months 6-7:"), " statistics, classical ML, forecasting and deeper text models."],
                    [k("Months 8-9:"), " spreadsheets and BI tools, then relational and NoSQL databases, distributed processing and your capstones."],
                ],
            },
            { k: "h3", t: "Reading a Remote Job Post" },
            { k: "p", r: ["Remote listings hide important details in small print. So check these lines before you spend time on an application:"] },
            {
                k: "ul",
                items: [
                    [k("\"Remote, India\" or \"remote, any location\":"), " the first welcomes Dehradun, but the second may need overseas hours."],
                    [k("\"Hybrid, two days a week\":"), " workable only if you live near the office or plan to move."],
                    [k("Contract or full-time:"), " contracts can be a fast start, but check notice periods and benefits."],
                    [k("\"Async\" or \"written communication\":"), " so your README files and project write-ups will be read closely."],
                ],
            },
            { k: "h3", t: "Getting Ready for Remote Interviews" },
            { k: "p", r: ["Remote hiring often includes a take-home task and a screen-shared coding round. Both, in fact, reward the habits the course builds."] },
            {
                k: "ol",
                items: [
                    ["First, time yourself on take-home tasks, then submit a clean notebook with a short summary at the top."],
                    ["Next, practise live SQL and Python while talking through your thinking out loud."],
                    ["Also check your camera, microphone and connection an hour before every call."],
                    ["Finally, keep one project ready to demo, with its data and results open in tabs."],
                ],
            },
            { k: "h3", t: "One Learner's Story" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Pooja, 26, manages bookings for a family-run hotel near Rajpur Road. She joins the weekend batch so the busy weekday check-ins stay covered."] },
            { k: "p", r: ["First she forecasts seasonal occupancy, then builds a Tableau board for room rates, and writes a RAG assistant for guest questions. Finally, her capstone predicts cancellations on synthetic booking data."] },
            { k: "p", r: ["With that portfolio she applies to remote analyst roles at travel platforms and hospitality chains, staying in Dehradun."] },
            { k: "h3", t: "A Weekday Evening Rhythm" },
            { k: "p", r: ["That earlier plan assumed weekend classes. But when Saturdays and Sundays go to family, treks or a tourism job, evenings may suit you better:"] },
            {
                k: "ul",
                items: [
                    [k("Monday through Thursday nights:"), " live class from home, after the day's work is done."],
                    [k("Friday:"), " catch up on anything missed, then list questions for your mentor."],
                    [k("Saturday:"), " a two-hour project block in the morning."],
                    [k("Sunday:"), " off, unless a deadline is close."],
                ],
            },
            { k: "h3", t: "Freelance and Contract Data Work" },
            { k: "p", r: ["Contract work can be a practical first step from a smaller city. For example, short projects such as dashboards, data cleaning or simple models help you earn while you build experience."] },
            { k: "p", r: ["Treat each contract like a portfolio piece. So ask the client whether you can describe the work publicly, and keep a short case study of the problem, your approach and the result."] },
            { k: "p", r: ["Be careful with client data. Never put real customer data in a public repository; instead, rebuild the project on synthetic data for your portfolio."] },
            { k: "h3", t: "Project Ideas Linked to the State's Priorities" },
            { k: "p", r: ["The 2026 STI policy names disaster management, agriculture and healthcare as focus areas (", src("Indian Masterminds, Jun 2026", STI), "). Each also suggests capstone directions using public data:"] },
            {
                k: "ul",
                items: [
                    [k("Disaster management:"), " a rainfall-based early warning model for flash floods, tested on past seasons."],
                    [k("Agriculture:"), " a price forecast for apples or other hill crops from public market data."],
                    [k("Healthcare:"), " a dashboard of health facility load across districts, built from open data."],
                ],
            },
            { k: "p", r: ["As a result, projects tied to real state priorities give you something specific to talk about with public-sector, research or NGO employers."] },
            { k: "h3", t: "Your First Month" },
            { k: "p", r: ["Orientation, tool setup and Python fill the first weeks. Mentors guide the installs early, so coding starts without delays."] },
            { k: "p", r: ["Also download class files when your connection is good, keep recordings for weak-signal days, and finish each week's assignment before the next live session."] },
            { k: "h3", t: "Questions Dehradun Learners Ask" },
            {
                k: "ul",
                items: [
                    [k("Is there a Learnbay centre in Dehradun?"), " No. Instead, you study live online from home."],
                    [k("Can I get a job without moving?"), " Remote roles make it possible, but expect stiff competition; a strong portfolio matters most."],
                    [k("What if my internet drops during class?"), " Rejoin when it returns, then watch the recording for the part you missed."],
                    [k("Can I start without coding experience?"), " Yes. Python starts from the basics, and there are also extra classes for non-coders."],
                ],
            },
            { k: "h3", t: "Where Remote Data Roles Are Advertised" },
            {
                k: "ul",
                items: [
                    ["Job portals with a \"remote\" or \"work from home\" filter, searched weekly."],
                    ["LinkedIn, with alerts for analyst and data science titles marked remote within India."],
                    ["Startup job boards and founder posts, where small teams hire generalists quickly."],
                    ["Partner referrals, which open up once you reach the 70% mark for Career Service Pro."],
                ],
            },
            { k: "p", r: ["Keep a tracker of every application. Remote roles attract many applicants, so volume and follow-up both matter."] },
            { k: "h3", t: "Working Across Time Zones" },
            { k: "p", r: ["Some remote roles serve clients in Europe or the US. That can mean late calls, though, which may clash with the weekday batch."] },
            { k: "p", r: ["So if you expect such a job, the weekend batch keeps your evenings flexible. Ask about meeting hours in every interview, so there are no surprises."] },
            { k: "h3", t: "How to Explain Your Move into Data" },
            { k: "p", r: ["A career switcher's story should be short and specific. First say what problem drew you to data, then what you built during the course, and finally how that fits the role."] },
            { k: "p", r: ["From Dehradun, also add one line on how you work remotely: your hours, your setup and how you keep a team updated."] },
            { k: "h3", t: "Staying Motivated When You Study Alone" },
            { k: "p", r: ["Without classmates nearby, motivation can dip by month three. So build some company into the course."] },
            {
                k: "ul",
                items: [
                    ["Stay active in your batch group on the Learnbay app, and also help someone else with a doubt."],
                    ["Set a weekly goal you can finish, then tick it off where you will see it."],
                    ["Book a mentor session whenever you feel stuck for more than a day."],
                ],
            },
            { k: "h3", t: "Monsoon Planning" },
            { k: "p", r: ["Heavy rain can disrupt power and internet in the hills. So keep a backup data plan and a charged laptop for the season."] },
            { k: "p", r: ["If a storm takes out a class, rely on the recording and a doubt session to catch up rather than skipping the topic."] },
            { k: "h3", t: "Finding Public Data on the Hills" },
            { k: "p", r: ["Uttarakhand-themed projects need data you can share. For instance, national open data portals, weather archives, tourism statistics and satellite-based land cover sets are good starting points."] },
            { k: "p", r: ["First check the licence before you publish, then note where each file came from in your README, and keep a cleaned copy so a recruiter can rerun your notebook."] },
            { k: "h3", t: "Talking to Startups at IT Park" },
            { k: "p", r: ["Incubated startups are small, busy and often short of data help. So a polite message asking whether they would share a public or anonymised problem for your capstone can open a door."] },
            { k: "p", r: ["Even a short conversation teaches you how founders think about data, and it may lead to contract work once your course projects are done."] },
            { k: "h3", t: "Studying Through the Tourist Season" },
            { k: "p", r: ["If your income depends on tourism, summer and the holiday weeks will be your busiest. So start the course when the heavier modules will not land in peak season, or plan to lean on recordings then."] },
            { k: "p", r: ["The Flexi Pass also gives you room: a module squeezed by a busy month can be taken again with a later live batch."] },
            { k: "h3", t: "A Quiet Corner for Class" },
            { k: "p", r: ["A fixed spot, a headset and a closed door make a bigger difference than a fast laptop. Tell the household your class nights, so interruptions drop."] },
            { k: "p", r: ["Also keep a notebook beside you for questions, and ask them live while the topic is fresh."] },
            { k: "h3", t: "Why Dehradun Can Work in Your Favour" },
            { k: "p", r: ["Low living costs, a calm routine and fewer distractions suit nine months of steady study. In fact, many metro learners would envy an evening without a long commute."] },
            { k: "p", r: ["Use the calm. Protect your class nights, finish projects on time, and then let a strong portfolio do the travelling for you."] },
            { k: "h3", t: "Before You Commit" },
            {
                k: "ul",
                items: [
                    ["First run a speed test at your usual study time, not only in the morning."],
                    ["Then sit in on a demo class and check the pace suits you."],
                    ["Pick the batch that survives your busiest season, such as summer tourism."],
                    ["Ask about the scholarship review and no-cost EMI over 6, 9 or 12 months."],
                ],
            },
            { k: "note", r: ["The figures in this section are public data from named sources. So they describe the market and are not Learnbay outcomes or job promises."] },
        ],
    },
    genai: {
        h2: "How the Course Teaches GenAI",
        body: [
            ["You learn to use LLMs on data problems: prompting, embeddings, RAG with LangChain or LlamaIndex, and fine-tuning. Careful, ethical use of ChatGPT-style tools is also covered."],
            ["After that, agents come in, with AutoGen, CrewAI, LangGraph and MCP. Curious which skills matter most? See ", link("the most in-demand data science tools", "/blogs/8-most-demanded-data-science-tools"), "."],
        ],
    },
    tools: { h2: "Software and Tools You Practise", lead: "tools, from Excel and Python to Power BI, Hadoop, Spark and GenAI libraries, with deployment on AWS and Azure." },
    placement: {
        h2: "Placement Help for Dehradun Learners",
        lead: ["More than 1,000 Learnbay alumni were in work as soon as they completed the course. Then a 70%+ score in tasks and exams unlocks Career Service Pro:"],
        bullets: ["Six mock interviews with feedback", "A project-led resume", "LinkedIn profile review", "Referrals via 350+ hiring partners"],
        jobsH2: "Data Science Jobs Open to Dehradun Learners",
        jobsLead: ["Roles you can apply for:"],
        market: [
            { k: "p", r: ["Local openings are few, so plan for hybrid, remote or Delhi NCR roles alongside them. What the public record shows:"] },
            {
                k: "ul",
                items: [
                    [k("STPI Dehradun:"), " a new 30,000 sq ft incubation facility at IT Park (", src("Entrepreneur India, Oct 2026", STPI), ")."],
                    [k("Startups:"), " 52 chosen under STPI's NGIS scheme, 17 with ₹4.25 crore in seed funds (", src("Entrepreneur India, Oct 2026", STPI), ")."],
                    [k("Delhi NCR:"), " India's number two hub for AI job openings (", src("CBRE via Business Today, Feb 2026", CBRE), ")."],
                ],
            },
        ],
        salaryH3: "What Data Scientists Earn",
        salaryLead: ["Dehradun has too few public salary reports to quote fairly, so the table shows India-wide ranges by role:"],
        salaryNote: ["Market figures, not Learnbay outcomes. An offer also reflects your experience, domain and employer, and whether the job is remote or metro-based."],
    },
    projects: {
        h2: "Practical Projects You Complete",
        intro: "Projects run in groups, guided by a mentor. Your capstone can follow your domain elective, and it earns a project certificate.",
        // Amazon reviews (tourism and pilgrimage), Samsung Health (Akums, Haridwar pharma), HR analytics (startup and IT Park teams)
        pick: [2, 0, 1],
        demand: {
            h3: "Data Science Projects Dehradun Employers Hire For",
            lead: [
                "Dehradun's hiring is spread thin, so it helps to aim your portfolio at the sectors that do exist: tourism, Haridwar's pharma plants, the IT Park and the state's own data plans. Here is how each one maps to work you do in the program.",
            ],
            caption: "Uttarakhand industries, named employers and matching program work (names from the sources below; not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Dehradun or Uttarakhand", "What you build in the program"],
            rows: [
                [
                    "Tourism and pilgrimage",
                    ["No employer named; Uttarakhand recorded over 6 crore visitors in 2025, with Haridwar drawing 3.42 crore and Dehradun 67.35 lakh (", src("Indian Masterminds, Feb 2026", UK_TOURISM), ")"],
                    "Amazon Customer Review Analysis project on guest reviews, plus a seasonal visitor forecast and the marketing elective",
                ],
                [
                    "Pharma manufacturing",
                    ["Akums, with two EU GMP-certified plants in Haridwar (", src("Indian Pharma Post, Jan 2026", AKUMS), ")"],
                    "Samsung Health Monitor App project, then the healthcare or manufacturing elective for batch-quality data",
                ],
                [
                    "Startups at IT Park",
                    ["STPI's incubation centre on Sahastradhara Road, with 52 startups chosen under its NGIS scheme (", src("Entrepreneur India, Oct 2026", STPI), ")"],
                    "GenAI and agentic AI modules for a shipped RAG app, plus the HR Analytics project for people data in growing teams",
                ],
                [
                    "Banking",
                    ["NABARD, UCO Bank and Canara Bank, listed at the SIIDCUL IT Park (", src("SIIDCUL", SIIDCUL), ")"],
                    "BFSI elective: a loan-default or credit-risk classifier with clear feature explanations",
                ],
                [
                    "State AI and disaster data",
                    ["The 2026 STI Policy's AI labs and its focus on disaster management and agriculture (", src("Indian Masterminds, Jun 2026", STI), ")"],
                    "Time series forecasting from the Statistics and ML module, with Hadoop and Spark for long weather archives",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Indian Masterminds, 5 Feb 2026", UK_TOURISM),
                "; ",
                src("Indian Pharma Post, 24 Jan 2026", AKUMS),
                "; ",
                src("Entrepreneur India, 24 Oct 2026", STPI),
                "; ",
                src("SIIDCUL IT Park", SIIDCUL),
                "; ",
                src("Indian Masterminds, 11 Jun 2026", STI),
                ". A listed organisation shows where data work sits, not an open vacancy; check each careers page for current roles.",
            ],
        },
    },
    centre: {
        h2: "Studying Online from Dehradun",
        body: [
            ["There is no Learnbay centre in Dehradun. Classes, project reviews and mock interviews all happen live online, so distance is no barrier."],
            ["Missed a class? Watch the recording. Mentors and classmates also answer questions on the Learnbay app, and you can ask to change batch, timing or mentor."],
            ["Prefer to visit a lab once? The closest is at Noida Sector 3, Delhi NCR; see the ", link("Data Science Course in Noida", NOIDA), " page."],
        ],
    },
    guidesIntro: "Mapping out a data career from Uttarakhand? Start with these guides on courses, roadmaps and where data jobs are heading.",
    faq: [
        {
            q: "How much is a data science course in Dehradun?",
            a: "Learnbay's program is ₹1,20,000 + GST for 9 months, the same fee in every city. No-cost EMI runs over 6, 9 or 12 months, and up to 25% scholarship is possible after a profile review.",
        },
        {
            q: "Can I find a Learnbay data science institute in Dehradun?",
            a: "Not a physical one. Instead, Dehradun learners study fully online. For a lab visit, Noida (Delhi NCR) is closest.",
        },
        {
            q: "Are there data science jobs in Dehradun?",
            a: "A few, mostly at smaller firms and startups around IT Park, Sahastradhara Road. Otherwise, the data roles open to you are mostly hybrid, remote or in Delhi NCR.",
        },
        {
            q: "Can students from Dehradun colleges join?",
            a: "Final-year students and graduates can join, because Python is taught from the basics. Placement support needs at least six months of work experience, full-time or part-time.",
        },
        {
            q: "Do I need to move to Delhi or Bengaluru to learn data science?",
            a: "No. The course is live online, and many data roles are hybrid or remote. Some people move later for a job, but you can train and build your portfolio from Dehradun.",
        },
        {
            q: "What do data scientists earn if they start from Dehradun?",
            a: "There is too little public salary data for Dehradun to quote. India-wide, Taggd lists ₹4-28.9 LPA for data scientists, averaging ₹10-15 LPA (November 2025).",
        },
        {
            q: "Are weekend data science classes available in Dehradun?",
            a: "Yes, online. The weekend batch meets Saturday and Sunday from 8:00 AM to 12:00 PM IST, and the weekday batch meets Monday to Thursday evenings.",
        },
        {
            q: "Which data science projects suit Dehradun and Uttarakhand?",
            a: "Start with the local sectors. For example, review analysis and visitor forecasts suit tourism, health-data projects suit pharma plants such as Akums in Haridwar, and a RAG app suits IT Park startups. The program's Amazon review, Samsung Health and HR analytics briefs cover these.",
        },
    ],
    faqLabel: "Data Science Course in Dehradun",
    faqSub: "Dehradun learners ask: fees, online classes, jobs and pay",
    courseDescription: "Mentor-led online data science course for Dehradun: 9 months of coding, statistics, models, generative AI and agents, dashboards and Hadoop, with 8 to 15 industry projects, course completion and capstone certificates, and placement assistance.",
    closing: {
        title: "See where your data skills stand.",
        body: "A 10-minute online test shows your gaps against the data roles open to Dehradun learners. Prefer to talk? WhatsApp or call us.",
        related: ["Choosing an elective? Read about ", link("the best domains for data science and AI", "/blogs/best-domains-for-data-science-and-ai"), "."],
    },
    areasLede: "Rajpur Road, Prem Nagar or Rishikesh: anywhere with good internet works for the online batches.",
    sources: [
        `${SIIDCUL} | SIIDCUL IT Park, Sahastradhara Road: 98.38 acres (85.40 allotable), mainly for IT units; STPI, NABARD, UCO Bank, Canara Bank; railhead 8.5 km, Jolly Grant 32 km, Delhi 256 km via NH 44 | 9 Dec 2026`,
        `${BALAWALA} | proposed IT/business park at Balawala (27 Oct 2026): ~35.7 acres of Bengal Immunity Ltd land, closed ~3 decades; Dept of Pharmaceuticals processing; ₹1 cr for survey/DPR; transfer pending | 9 Dec 2026`,
        `${STI} | Uttarakhand Science, Technology and Innovation Policy 2026 (11 Jun 2026): priority AI, blockchain, robotics/drones, AR/VR, space; AI labs and innovation hubs; STI Observatory; publicly funded research data stored digitally; no budget or job numbers | 9 Dec 2026`,
        `${STPI} | STPI Dehradun (est. 2001): new ~30,000 sq ft incubation facility at IT Park, Sahastradhara Road, inaugurated 22 Oct 2026; existing ~19,533 sq ft; NGIS 52 startups, 17 seed funded ₹4.25 cr; Uttarakhand 1,700+ recognised startups (24 Oct 2026) | 9 Dec 2026`,
        `${CBRE} | CBRE: Bengaluru 25.4% of AI openings, Delhi NCR next (Feb 2026) | 2 Dec 2026 (AI India page)`,
        "https://in.indeed.com/career/data-analyst/salaries/Dehradun--Uttarakhand | ₹4,09,168 with an invalid sample count and date: not used | 9 Dec 2026",
        "PIN codes: buddyloan.com and indiatvnews.com Dehradun lists (Rajpur 248009, Sahastradhara Road 248013, Clement Town 248002, Prem Nagar 248007, Dalanwala / Ballupur 248001, Doiwala 248140, Rishikesh Railway Road 249201) | 9 Dec 2026",
        "Taggd salary table: from course-ds.ts",
        `${UK_TOURISM} | Indian Masterminds (5 Feb 2026): 6,03,21,194 visitors in 2025, 1,92,533 foreign; Haridwar 3.42 cr, Dehradun 67.35 lakh, Tehri 53.29 lakh; no employers named | 10 Dec 2026`,
        `${AKUMS} | Indian Pharma Post (24 Jan 2026): Akums EU GMP certification for two Haridwar plants, Plant 2 in SIDCUL; exports to 65+ countries | 10 Dec 2026`,
        `${STPI} | re-read: NGIS 52 startups, 17 seed funded; no IT Park tenants named | 10 Dec 2026`,
        `${SIIDCUL} | re-read: STPI, NABARD, UCO Bank, Canara Bank listed at the estate | 10 Dec 2026`,
        `${STI} | re-read: AI labs; governance, agriculture, healthcare, disaster management | 10 Dec 2026`,
    ],
};
export const applyDehradunDs = (d) => buildCourseCity(noIbmBase(d), NO_IBM_DS_COURSE, C, COPY, { borrowed: true });
