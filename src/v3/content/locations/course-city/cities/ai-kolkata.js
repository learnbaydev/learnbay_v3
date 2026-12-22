import { mapsSearch } from "@/v3/content/contact";
import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES, FDE_PAGES } from "../links";
/**
 * AI Course in Kolkata (NEW URL, client 9 Dec 2026): built on the Bangalore AI page's live data (stories, support,
 * fee block, domains), as the AI India page is, so `borrowed: true`. Live from 22 Dec 2026, indexable. Client:
 * "We train India wide and also outside India so our numbers are true for all locations": public local market data,
 * live online study, optional project labs at the Kolkata centre (contact.ts labsSection), all Learnbay claims.
 *
 * Keywords (Semrush India, 9 Dec 2026; Keyword Owners list for Kolkata): AI course in Kolkata (1,900/month), AI
 * courses in Kolkata, artificial intelligence course in Kolkata, AI training in Kolkata, AI institute in Kolkata.
 * Data science terms stay with the DS Kolkata page (/datascience/india/data-science-course-training-in-kolkata),
 * linked once as "Data Science Course in Kolkata". No FDE Kolkata page: the FDE India page is linked instead.
 *
 * There is no live Kolkata AI page. Claims read on the live DS Kolkata page (data/datascience__india__data-science-
 * course-training-in-kolkata.json, 9 Dec 2026) and handled here:
 * CARRIED (true for the GenAI and Agentic AI Master Program):
 * - live instructor-led classes, online, with optional classroom sessions ("online or offline") -> modes, centre, FAQ
 * - weekday or weekend batch choice -> kit modes + weekend FAQ
 * - 1:1 doubt sessions -> modes (weekday) and why card
 * - live sessions recorded for revision -> modes (weekday)
 * - Learnbay App batch group with mentors and peers -> modes (weekend)
 * - 24x7 learner support -> kit support band (base data)
 * - LinkedIn profile review, resume building, mock interviews, referrals -> placement bullets, why card
 * - job assistance needs 70% in assessments, lasts 1 year -> hub FAQ (AI_COURSE.coreFaq), linked from the FAQ
 * - IBM certificate + capstone project certificate -> kit certs (Microsoft and IIT Patna; IBM removed, client 21 Dec 2026)
 * - domain electives (BFSI, Manufacturing, Energy Oil and Gas, Healthcare, Supply Chain / E-commerce / Retail) -> kit
 *   domain block (base data lists the same five, plus HR)
 * - choose your own capstone -> BYOP (modes, kit projects)
 * - up to 25% scholarship, no-cost EMI, group discount -> kit fee block, hub FAQ
 * - ₹1,59,000 + GST (top of the DS page's fee range) -> kit
 * - ML, deep learning, NLP, GenAI modules; AWS and Azure deployment -> AI_COURSE modules and tools
 * - open to graduates from tech and non-tech fields -> who cards
 * LEFT OUT (reason):
 * - "Best Online Data Science Course in Kolkata" H1/title and the DS keywords: owned by the DS Kolkata page
 * - ₹1,20,000 fee and 9-13 months: the data science program's figures; this program is ₹1,59,000 and 9 months
 * - "9K+ career transitions" and "175% average salary hike": DS page story stats that conflict with the Learnbay-wide
 *   129%* (STAR_NOTE) the kit must keep
 * - "450+ MNCs": conflicts with the kit's 350+ hiring partners
 * - "six 1:1 mock interviews" and "placement services for three years" (Career Service PRO): a DS add-on's terms that
 *   conflict with the hub's 1-year job assistance
 * - "100% job assistance", "crack interviews with 100% success": guarantee wording; the kit says no course can
 *   guarantee a job
 * - "a data scientist earns around INR 920,000 in Kolkata": unsourced and a DS role; replaced by a sourced AI
 *   engineer figure (Salary.com)
 * - "1000+ alumni working on completion", "300+ into leadership after the Managers program": a different program
 * - "15-20% early-bird discount occasionally": a time-bound offer, not a standing term
 * - prerequisites "applied maths/statistics, domain knowledge": the DS program's; this program has none
 * - mentor change on request: a Learnbay-wide support policy, not local; better placed on the India hub (flagged)
 * - Samsung / IBM / Amazon / BMW project cards: DS projects; the AI page shows AI_COURSE capstones
 */
// market sources, each read on 9 Dec 2026
const CW_GCC = "https://www.devdiscourse.com/article/science-environment/3802820-kolkata-records-239pc-surge-in-gcc-leasing-in-2025-report";
const TCS_ORACLE = "https://www.peoplematters.in/news/business/tcs-launches-oracle-ai-lab-in-kolkata-plans-expansion-to-four-more-cities-50288";
const TCS_GEMINI = "https://cxotoday.com/media-coverage/tcs-and-google-cloud-launch-gemini-experience-center-in-kolkata/";
const LTM = "https://www.ltm.com/news-events/press-releases/2026/ltm-opens-global-delivery-and-ai-center";
const TCS_CAMPUS = "https://www.sightsinplus.com/news/jobs-news/tcs-to-generate-25000-jobs-with-new-bengal-campus";
const COGNIZANT = "https://telecomlive.in/web/?p=1001551";
const SALARY = "https://www.salary.com/research/in/ai-engineer-salary/kolkata";
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// local section sources (uniqueness pass), each read on 9 Dec 2026
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
const BSV = "https://en.wikipedia.org/wiki/Bengal_Silicon_Valley_Tech_Hub";
const TCS_LEASE = "https://www.millenniumpost.in/bengal/tcs-secures-20-acres-in-new-towns-silicon-valley-for-rs-94-crore-655610";
const GREEN_LINE = "https://www.millenniumpost.in/bengal/howrah-to-salt-lake-in-minutes-east-west-metro-corridor-opens-to-public-624218";
const ORANGE_LINE = "https://theprint.in/india/kolkata-metros-beleghata-sector-v-stretch-likely-to-be-inaugurated-by-year-end/3104284/";
const PORT = "https://indianinfrastructure.com/2026/03/05/syama-prasad-mookerjee-port-surpasses-previous-years-cargo-throughput-ahead-of-schedule/";
const BIHAR = "https://www.drishtiias.com/state-pcs-current-affairs/bihar-cabinet-approves-artificial-intelligence-policy-2026";
const JLL = "https://www.jll.com/en-in/insights/beyond-metros-the-tier-two-emergence";
const ISI = "https://en.wikipedia.org/wiki/Indian_Statistical_Institute";
const LLM_BUILDERS = "https://india.entrepreneur.com/en-in/news-and-trends/india-expands-ai-mission-with-12-llm-builders/497343";
const ITC = "https://en.wikipedia.org/wiki/ITC_Limited";
const COAL = "https://en.wikipedia.org/wiki/Coal_India";
const UCO = "https://en.wikipedia.org/wiki/UCO_Bank";
const BANDHAN = "https://en.wikipedia.org/wiki/Bandhan_Bank";
// audit pass (projects in demand, employer detail), each read on 10 Dec 2026
// CXOToday, 20 Mar 2025: Bandhan Bank + Salesforce; loan origination systems merged into one AI-driven platform
// (Lightning for housing finance LOS, Sales Cloud for commercial loans), Agentforce for future AI agents; AI for loan
// quality, trade finance, payments, fraud detection and risk; 6,300+ outlets
const BANDHAN_AI = "https://cxotoday.com/press-release/bandhan-bank-collaborates-with-salesforce-to-drive-digital-transformation/";
// Communications Today, 6 Feb 2025: ITC Global Centre of Excellence for AI in New Town, inaugurated virtually by the
// Chief Minister at the Bengal Global Business Summit, announced by chairman Sanjiv Puri
const ITC_AI = "https://www.communicationstoday.co.in/itc-opens-global-ai-centre-of-excellence-near-kolkata/";
// NewKerala, 15 Sep 2026 (Coal Ministry factsheet): IoT, AI and analytics for predictive maintenance, smart control
// rooms, automated dispatch; AI fatigue monitoring, proximity warnings; VHMS vehicle health monitoring; ML (Random
// Forest, XGBoost) on well-log data; DigiCoal pilot in seven mines; NRSC satellite dashboard MoU
const COAL_AI = "https://www.newkerala.com/news/a/coal-india-makes-radical-shift-smart-mining-operations-128.htm";
// Digital Health News, last updated 2 Jul 2025: Charnock Hospital AI early-warning bed monitoring (about 60% of ward
// beds and cabins); Woodlands AI-assisted screening and online OPD booking; Manipal Hospitals Kolkata AI PACS with
// Fujifilm, Gemini-based nurse handover
const HOSP_AI = "https://www.digitalhealthnews.com/charnock-woodlands-manipal-hospitals-usher-in-ai-era-in-kolkata-healthcare";
const DS_KOLKATA = COURSE_PAGES.ds.kolkata?.page ?? "/datascience/india/data-science-course-training-in-kolkata";
const ADDRESS = "Ambuja Neotia EcoCentre, 15th Floor, EM-4, EM-Block, Sector 5, Kolkata 700091";
export const AI_KOLKATA_CITY = {
    course: "ai",
    place: "india",
    slug: "artificial-intelligence-ai-course-training-kolkata",
    city: "Kolkata",
    key: "kolkata",
    locality: "Kolkata",
    region: "West Bengal",
    // contact.ts labsSection (kolkata); reach verified 9 Dec 2026 (Wikipedia: Salt Lake Sector-V station, Green Line
    // terminal, exit A on the Wipro side). No walking time given: none could be read at a reliable source.
    centre: {
        area: "Salt Lake Sector V",
        address: ADDRESS,
        street: "Ambuja Neotia EcoCentre, 15th Floor, EM-4, EM-Block, Sector 5",
        postalCode: "700091",
        geo: null,
        map: mapsSearch(ADDRESS),
        reach: "In the EM Block of Salt Lake Sector V, Kolkata's main IT district. The nearest metro station is Salt Lake Sector-V, the Green Line terminal (exit A is on the Wipro side). Please book a slot before visiting.",
    },
    // isNew left out: indexable, on the release plan for 22 Dec 2026
    title: "AI Course in Kolkata, Live Online with Labs - Learnbay",
    // 144 characters, 852px at 13px Arial (audit 10 Dec 2026): keyword first, then the decisive facts
    description: "AI course in Kolkata by Learnbay: 9 months and 400+ live hours of GenAI, AI agents and ML online, optional Sector V labs. EMI from ₹7,999/month.",
    ogDescription: "Live online AI training for Kolkata professionals, with optional project labs at Ambuja Neotia EcoCentre, Sector V. Microsoft and IIT Patna certificates.",
    keywords: [
        "AI course in Kolkata",
        "AI courses in Kolkata",
        "artificial intelligence course in Kolkata",
        "AI training in Kolkata",
        "AI institute in Kolkata",
    ],
    updated: "2026-12-22",
    // audit 10 Dec 2026: the H1 carries the exact head term "AI Course in Kolkata"
    h1: "AI Course in Kolkata",
    h1Span: "with Live Online Classes and a Salt Lake Lab",
    reviewShuffle: 73,
};
const C = AI_KOLKATA_CITY;
const COPY = {
    hero: {
        eyebrow: "AI & ML Program · Live Online in Kolkata",
        lede: [
            "A live ",
            k("AI course in Kolkata"),
            " for working professionals and graduates. You learn GenAI, AI agents and machine learning online with mentors, so your job stays as it is. On days you want a mentor across the desk, our Salt Lake Sector V lab is also open to you.",
        ],
    },
    answer: "Learnbay's AI course in Kolkata is a 9-month live online program with 400+ class hours, taught under the GenAI and Agentic AI Master Program, plus optional classroom labs at Salt Lake Sector V. The ₹1,59,000 + GST fee can be paid in EMIs from ₹7,999 a month. You also get Microsoft and IIT Patna certificates plus placement assistance.",
    about: {
        h2: "AI Course in Kolkata: The Short Version",
        intro: [
            "You study from Kolkata on the same live syllabus, with the same mentors, as learners in every Learnbay city. The Sector V lab sessions are optional, though. Either way, three builds land in your portfolio by the last month:",
        ],
        outcomes: [
            { icon: "rocket", title: "A GenAI product online", body: "Shipped to the cloud, with a public link for interviewers." },
            { icon: "brain", title: "A document Q&A assistant", body: "RAG on genuine company documents, tested against invented answers." },
            { icon: "zap", title: "A multi-agent workflow", body: "Agents that hand tasks to each other to close a business process." },
        ],
        note: [
            k("Why Kolkata, why now:"),
            " global capability centres leased 0.51 million sq ft of office space in Kolkata in 2025, up 239% on the year before (",
            src("Cushman & Wakefield via PTI, Feb 2026", CW_GCC),
            ").",
        ],
        careerH2: "Is AI a Good Career Choice in Kolkata?",
        career: [
            [
                "Yes, and more of the AI work now sits in the city itself. In 2026 TCS opened an Oracle AI Data Platform lab in Kolkata (",
                src("People Matters, Jun 2026", TCS_ORACLE),
                ").",
            ],
            [
                "TCS also opened a Gemini Experience Center with Google Cloud there, which demos agentic AI to retail clients (",
                src("CXOToday, Jul 2026", TCS_GEMINI),
                ").",
            ],
            ["LTM followed in August with a Global Delivery and AI Competency Center in Kolkata (", src("LTM, Aug 2026", LTM), "). Still, treat all three openings as signs of where the city is heading, never as Learnbay results."],
            [
                "New to AI? Read our ",
                link("generative AI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                " and the ",
                link("agentic AI projects recruiters look for", "/blogs/agentic-ai-projects-that-get-you-hired"),
                " before your first class.",
            ],
        ],
        stats: [
            { value: "239%", label: "rise in GCC office leasing, Kolkata 2025 (Cushman & Wakefield)" },
            { value: "₹11.7 LPA", label: "average AI engineer pay in Kolkata (Salary.com, Apr 2025)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: STAR_NOTE,
    },
    local: {
        h2: "Learning AI from Kolkata: Jobs, Districts and Daily Logistics",
        blocks: [
            {
                k: "p",
                r: [
                    "Kolkata's AI market is smaller than Bengaluru's but growing, and most of it sits in Salt Lake Sector V and New Town. So live online classes let you learn here and compete for local roles and for roles elsewhere.",
                ],
            },
            { k: "h3", t: "How Big Is Kolkata's AI Job Market?" },
            {
                k: "p",
                r: [
                    "Be realistic about scale. In CBRE Research's study of over 64,500 AI-tagged Naukri listings, Kolkata held 2.1%, against 25.4% for Bengaluru and 6.4% for Chennai (",
                    src("CBRE Research via Business Today, Feb 2026", CBRE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In practice, that means fewer local openings per skill, so each application has to stand out. A deployed project tied to a Kolkata sector, and a willingness to consider hybrid roles elsewhere, both widen your chances.",
                ],
            },
            {
                k: "p",
                r: [
                    "Still, the trend looks better than the share. Kolkata's seven GCC deals in 2025 averaged about 72,626 sq ft each, and GCCs took 30% of the city's office leasing, up from 9% a year earlier (",
                    src("Cushman & Wakefield via PTI, Feb 2026", CW_GCC),
                    ").",
                ],
            },
            { k: "p", r: ["Who leases the space also shapes the skills worth building. Cushman & Wakefield split that 2025 GCC demand by occupier sector:"] },
            {
                k: "table",
                caption: "Kolkata GCC office leasing in 2025 by occupier sector (Cushman & Wakefield via PTI, Feb 2026), with AI work that fits each",
                head: ["Sector", "Share of GCC leasing", "AI work you could build towards"],
                rows: [
                    ["IT-BPM", "59%", "RAG assistants over support tickets and process documents"],
                    ["Telecom and media", "21%", "Customer-care agents and churn prediction models"],
                    ["Professional services", "13%", "Contract and report summarisers with human review"],
                    ["Engineering and manufacturing", "7%", "Maintenance forecasting and plant-log anomaly detection"],
                ],
            },
            {
                k: "p",
                r: [
                    "Demand came from both sides of the world: EMEA-headquartered firms signed 57% of that leasing and US-based firms 43% (",
                    src("Cushman & Wakefield via PTI, Feb 2026", CW_GCC),
                    "), so client calls may fall in European or American working hours.",
                ],
            },
            { k: "h3", t: "Kolkata Firms Already Putting AI to Work" },
            {
                k: "p",
                r: [
                    "Leasing totals tell only half the story. The other half is what local firms actually build with AI, because that decides which skills a Kolkata panel tests. Five examples stand out from recent reports.",
                ],
            },
            {
                k: "p",
                r: [
                    "First, banking. Bandhan Bank, headquartered in Kolkata, merged several loan systems into one AI-driven Salesforce platform. It now covers onboarding, credit checks, approval and disbursal (",
                    src("CXOToday, Mar 2025", BANDHAN_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The same release also names fraud detection, risk and loan quality as AI areas, and Agentforce as the base for future banking agents. So credit, risk and operations staff here have a clear reason to learn agents."],
            },
            {
                k: "p",
                r: [
                    "Second, consumer goods. ITC, whose head office sits on Chowringhee Road, opened a Global Centre of Excellence for AI in New Town in February 2025 (",
                    src("Communications Today, Feb 2025", ITC_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Third, IT services. TCS set up its Oracle AI Data Platform lab at Delta Park Lords. Its job is to move client AI pilots into production and to build agentic AI apps (",
                    src("People Matters, Jun 2026", TCS_ORACLE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Fourth, mining. Coal India runs its head office from Kolkata. A Coal Ministry factsheet lists AI and IoT for predictive maintenance, fatigue alerts and vehicle health checks (",
                    src("NewKerala, Sep 2026", COAL_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Finally, hospitals. Charnock Hospital uses an AI early-warning system on ward beds. Manipal Hospitals' Kolkata unit also reads scans through an AI-integrated PACS built with Fujifilm (",
                    src("Digital Health News, Jul 2025", HOSP_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["None of this is a promise of openings. Even so, it shows where AI budgets in the city are going, and therefore which capstone themes will sound familiar to an interviewer here."],
            },
            { k: "h3", t: "New Town's Tech Hub and the Data Centres Behind It" },
            {
                k: "p",
                r: [
                    "New Town's Bengal Silicon Valley Tech Hub was inaugurated in August 2018 and covers about 250 acres (",
                    src("Wikipedia, read Dec 2026", BSV),
                    "). Plots have gone to Cognizant, TCS, LTIMindtree, Capgemini and Tech Mahindra, and to the Indian Statistical Institute.",
                ],
            },
            {
                k: "p",
                r: [
                    "TCS signed its lease for 20 acres there in January 2026, for ₹94 crore, and must start operations within 36 months (",
                    src("Millennium Post, Apr 2026", TCS_LEASE),
                    "). The land is reserved for office or IT and IT-enabled services use.",
                ],
            },
            {
                k: "p",
                r: [
                    "The hub also holds data centre plots for Adani, NTT, CtrlS, STT GDC and Airtel Nxtra (",
                    src("Wikipedia, read Dec 2026", BSV),
                    "). AI teams want compute nearby, so the deployment and monitoring skills of the LLMOps module suit that setting.",
                ],
            },
            {
                k: "p",
                r: [
                    "Two of those plots are large projects in their own right: NTT's 7.5-acre site is a ₹2,000 crore, 40 MW build in three phases, and Reliance Jio's 40 acres hold a ₹1,000 crore project developed with Microsoft (",
                    src("Wikipedia, read Dec 2026", BSV),
                    ").",
                ],
            },
            { k: "h3", t: "Reaching the Sector V Lab by Metro" },
            {
                k: "p",
                r: [
                    "The Green Line now runs the full 16.6 km from Howrah Maidan to Salt Lake Sector V, after its last underground link, Sealdah to Esplanade, opened on 22 August 2025. The ride takes about 32 minutes (",
                    src("Millennium Post, Aug 2025", GREEN_LINE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "A second line is on its way. The Orange Line stretch from Beleghata to Sector V was in trial runs in November 2026, with an opening expected by year-end once the Commissioner of Railway Safety clears it (",
                    src("ThePrint, Nov 2026", ORANGE_LINE),
                    ").",
                ],
            },
            { k: "p", r: ["Lab sessions are optional and need a booking, so plan a visit around a weekend or a day off rather than squeezing it into a workday."] },
            {
                k: "p",
                r: [
                    "Unsure which batch suits your shift pattern? The same centre doubles as a counselling point: talk through timings, EMI and scholarship eligibility in person, or do it over a call if the trip is long.",
                ],
            },
            { k: "h3", t: "Getting to EM Block from Across Greater Kolkata" },
            {
                k: "p",
                r: ["Lab trips are rare for most learners, so a long route is no reason to skip the course. Still, it helps to know your way before the first visit. Here is how common starting points connect:"],
            },
            {
                k: "table",
                caption: "Routes to the Sector V lab from around greater Kolkata (lab days only; every class is online)",
                head: ["Starting point", "Route to Salt Lake Sector V", "Worth knowing"],
                rows: [
                    ["Howrah station area", "Green Line from Howrah, under the Hooghly, to the Sector V terminal", "The full Howrah Maidan run is about 32 minutes"],
                    ["Sealdah and Esplanade", "Green Line eastbound, through Phoolbagan and Salt Lake", "The Sealdah-Esplanade link opened in August 2025"],
                    ["Kavi Subhash, Ruby and the EM Bypass", "Orange Line towards Beleghata, then on to Sector V once that stretch opens", "Trials were running in November 2026"],
                    ["New Town and Rajarhat", "A short road trip west into Sector V", "Close enough for a weekday evening visit"],
                    ["Dum Dum and the north", "Blue Line to Esplanade, then the Green Line east", "Allow extra time at office hours"],
                    ["Behala, Garia and Tollygunge", "Long road trips; the metro helps only in part", "Most learners here keep every session online"],
                ],
            },
            {
                k: "p",
                r: ["At the Sector V station, use exit A on the Wipro side, then ask for EM Block. The centre is on the 15th floor of Ambuja Neotia EcoCentre."],
            },
            { k: "h3", t: "Neighbourhoods Learners Join From" },
            { k: "p", r: ["Because classes are online, where you live in greater Kolkata matters only on lab days. Common starting points and their route to Sector V:"] },
            {
                k: "ul",
                items: [
                    [k("Howrah, Shibpur and Santragachi:"), " the Green Line from Howrah Maidan runs straight to Sector V."],
                    [k("Sealdah, Esplanade and central Kolkata:"), " also on the Green Line, a short ride east to Salt Lake."],
                    [k("New Town, Rajarhat and Kestopur:"), " next door to Sector V, and home to the Silicon Valley hub."],
                    [k("Kavi Subhash, Garia and the south-east:"), " the Orange Line adds a direct route once its Sector V stretch opens."],
                    [k("Behala, Tollygunge and Dum Dum:"), " online study saves the long cross-city trip; plan lab days ahead."],
                    [k("Durgapur, Kharagpur, Siliguri and beyond:"), " fully online, in the same batches as learners in the city."],
                ],
            },
            { k: "h3", t: "A Weekday Plan Around a Sector V Shift" },
            {
                k: "p",
                r: [
                    "With so much of the city's GCC space leased by European and American firms, shift times vary. The weekday batch suits a day shift, whereas the weekend batch suits rotating or late shifts.",
                ],
            },
            {
                k: "table",
                caption: "A sample week on the weekday batch for someone working in Sector V (times IST)",
                head: ["When", "What", "Tip"],
                rows: [
                    ["Monday to Thursday, 8:00-10:30 PM", "Live class online", "Head home first: Sector V to Howrah is about 32 minutes on the Green Line"],
                    ["One weekday lunch break", "Look over the last class's notes", "Fifteen minutes keeps the concepts fresh"],
                    ["Saturday morning", "Module project, at home or the Sector V lab", "Book the lab ahead if you want mentor time in person"],
                    ["Sunday", "Rest, or polish the project for review", "If a work crunch costs you a week, the Flexi Pass lets you rejoin later"],
                ],
            },
            { k: "p", r: ["On rotating or late shifts, however, the weekend batch flips the plan:"] },
            {
                k: "table",
                caption: "A sample week on the weekend batch for a shift worker in Kolkata (times IST)",
                head: ["When", "What", "Tip"],
                rows: [
                    ["Saturday, 8:00 AM-12:00 PM", "Live class online", "Sleep in on Friday if your shift ran late"],
                    ["Sunday, 8:00 AM-12:00 PM", "Live class online", "Note the project brief set at the end of class"],
                    ["Two quiet weekday slots", "Project work, about 1-2 hours each", "Before a late shift often works better than after it"],
                    ["Once a month", "Optional visit to the Sector V lab", "Pair it with a counsellor chat if you have questions"],
                ],
            },
            { k: "h3", t: "AI Project Ideas from Kolkata's Industries" },
            {
                k: "p",
                r: [
                    "The port is a ready source of problems. Syama Prasad Mookerjee Port handled 64.03 million tonnes of cargo in April-February FY 2025-26, already above the whole previous year (",
                    src("Indian Infrastructure, Mar 2026", PORT),
                    ").",
                ],
            },
            { k: "p", r: ["Of that, Haldia handled 46.99 million tonnes and the Kolkata docks 17.03 million. Containers reached 874,360 TEUs in those eleven months, beating the port's previous record of 844,762 TEUs from FY 2019-20."] },
            { k: "p", r: ["In practice, ports and shipping lines run on forecasts, paperwork and exceptions, which is exactly where ML models, document RAG and agents earn their keep."] },
            { k: "p", r: ["So use ideas like these for BYOP, or to tilt a capstone towards employers here. Think of them as starting points; they are not records of past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Vessel delay forecaster", body: "An ML model that predicts berthing delays from tide, cargo type and queue data, with a dashboard for planners." },
                    { icon: "file", title: "Shipping document assistant", body: "RAG over bills of lading and customs rules, so an operations clerk can ask questions in plain English." },
                    { icon: "chat", title: "Telecom care agent", body: "Resolves billing and plan queries, and hands tricky cases to a human with a short summary." },
                    { icon: "briefcase", title: "Contract clause reviewer", body: "Flags risky terms in vendor contracts for a professional services team, showing the source clause." },
                    { icon: "cpu", title: "Data centre watch agent", body: "Reads power and cooling logs, spots anomalies and drafts an incident note for the on-call engineer." },
                    { icon: "brain", title: "Bengali-English helpdesk bot", body: "A bilingual assistant for a bank branch or hospital desk, tested for wrong answers before launch." },
                ],
            },
            { k: "h3", t: "Kolkata's Long History with Data" },
            {
                k: "p",
                r: [
                    "Kolkata has worked with data for nearly a century. Prasanta Chandra Mahalanobis founded the Indian Statistical Institute here in December 1931, and it was declared an institute of national importance in 1959 (",
                    src("Wikipedia, read Dec 2026", ISI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "ISI also shaped Indian computing. Its HEC-2M, described as India's first digital computer, became operational in 1956, and the transistor-based ISIJU-1, built with Jadavpur University, followed in 1964 (",
                    src("Wikipedia, read Dec 2026", ISI),
                    ").",
                ],
            },
            { k: "p", r: ["The statistics that ran through that work still sit under modern AI. In fact, the course's machine learning module, from regression to classification metrics, builds on the same foundations."] },
            { k: "h3", t: "Bengali and Multilingual AI" },
            {
                k: "p",
                r: [
                    "A support bot for a Kolkata business may need Bengali as well as Hindi and English, so multilingual AI is a practical skill. IndiaAI backs builders such as BharatGen, whose planned model is multilingual and multimodal (",
                    src("Entrepreneur India, Sep 2025", LLM_BUILDERS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "So in the course you practise the techniques such work needs: tokenisation and context windows, prompt design, LoRA fine-tuning and RAG evaluation. A Bengali-English assistant, tested for wrong answers, makes a strong BYOP project.",
                ],
            },
            { k: "h3", t: "Learners from Across Eastern India" },
            {
                k: "p",
                r: [
                    "The online format also suits learners in Patna, Ranchi, Bhubaneswar, Guwahati and Siliguri who see Kolkata as their nearest large IT city. They join the same batches and can also use the Sector V lab when they visit.",
                ],
            },
            {
                k: "p",
                r: [
                    "Next door, Bihar's cabinet cleared an AI Policy 2026 in October that courts AI companies, startups and capability centres, with farming, health and schooling as priorities (",
                    src("Drishti IAS, Oct 2026", BIHAR),
                    "). As a result, projects in those sectors can travel well across the region.",
                ],
            },
            {
                k: "p",
                r: [
                    "Staying in the east has a cost case too: JLL puts living costs in Kolkata and Kochi 10-35% below tier-1 cities (",
                    src("JLL, Jun 2026", JLL),
                    "), though the pool of local openings is smaller, as the CBRE figures show.",
                ],
            },
            { k: "h3", t: "Three Ways to Build an AI Career from Kolkata" },
            {
                k: "cards",
                items: [
                    { icon: "cpu", title: "Stay and grow locally", body: "Aim for AI work at Sector V and New Town employers, including GCCs and IT services firms, while you keep your current base." },
                    { icon: "layers", title: "Stay and work hybrid", body: "Study here, then target hybrid roles with teams in other hubs that need only occasional travel." },
                    { icon: "rocket", title: "Train here, then move", body: "Finish the course without relocating, then use your portfolio to apply in Bengaluru, Hyderabad or Delhi NCR." },
                ],
            },
            { k: "h3", t: "What Interviewers Ask About a Local Project" },
            { k: "p", r: ["A Kolkata-flavoured capstone opens conversations, but panels will probe it. Prepare crisp answers to these:"] },
            {
                k: "ul",
                items: [
                    [k("Where did the data come from?"), " Explain whether it was public, synthetic or shared with permission, and how you removed personal details."],
                    [k("What was the baseline?"), " Show the simple model or prompt you started with, and how much the final version improved on it."],
                    [k("How do you know it is right?"), " Walk through your tests for wrong or invented answers, and the human check you added."],
                    [k("What does it cost to run?"), " Quote latency and token or compute cost per request, as you measured them in the LLMOps module."],
                    [k("What would you do next?"), " Name one improvement and one risk, such as Bengali text the model still handles poorly."],
                ],
            },
            { k: "h3", t: "A Job-Search Checklist for Kolkata Learners" },
            {
                k: "ul",
                items: [
                    [k("Show, don't tell:"), " put each capstone online with a short demo video, so a hiring panel in Salt Lake or another city can see it working."],
                    [k("Match the local sectors:"), " angle at least one project at IT-BPM, telecom, professional services or logistics, the areas leasing space here."],
                    [k("Keep LinkedIn current:"), " list Kolkata plus any hubs you would move to, and add each deployed project as you finish it."],
                    [k("Rehearse in the mock rounds:"), " the course's mock interviews follow MNC formats, so use them before you face a GCC panel."],
                    [k("Lean on referrals:"), " placement assistance covers referrals across 350+ hiring partners, in Kolkata and elsewhere."],
                ],
            },
            { k: "h3", t: "From Your Current Kolkata Job to an AI Role" },
            {
                k: "p",
                r: ["Most people here do not start from zero. Instead, they bring years in a bank branch, a Sector V delivery team or an FMCG sales office. The table maps common starting jobs to a realistic first AI target."],
            },
            {
                k: "table",
                caption: "Starting job in Kolkata, a first AI target and the parts of the course to lean on (a planning guide, not a placement record)",
                head: ["Your job today", "A first AI target", "Lean on", "A first project idea"],
                rows: [
                    ["Support or QA engineer in Sector V", "AI automation engineer", "Python, agents, LLMOps", "A ticket-triage agent with a human hand-off"],
                    ["Java or .NET developer at an IT services firm", "Generative AI engineer", "RAG, LangChain, deployment", "A cited Q&A tool over a client's process manuals"],
                    ["Credit or branch officer at a bank", "AI analyst in lending or risk", "ML, explainability, guardrails", "A loan-file summariser that quotes the policy clause"],
                    ["Sales or distribution analyst at an FMCG firm", "ML engineer for forecasting", "Pandas, regression, forecasting", "A district-level demand forecast with a planner's dashboard"],
                    ["Hospital administrator or medical coder", "AI product or operations role", "Prompting, RAG, privacy controls", "A discharge-note drafter that masks patient details"],
                    ["Plant or mining engineer", "AI engineer for maintenance", "Anomaly detection, multimodal RAG", "A fault-code assistant over equipment manuals"],
                    ["Recent engineering graduate", "Junior AI or ML engineer", "Every module, with extra mentor time", "A deployed GenAI app with a public demo link"],
                ],
            },
            {
                k: "p",
                r: ["Pick the row closest to you, then talk it over at the profile review. A counsellor can also suggest a domain elective that fits the same path."],
            },
            { k: "h3", t: "How to Read an AI Job Post from Sector V or New Town" },
            {
                k: "p",
                r: ["Job titles in this city vary a lot, so read past the title. First, look at the verbs: build, deploy and monitor point to engineering work, whereas explore and support often mean analytics."],
            },
            {
                k: "ul",
                items: [
                    [k("Shift and client lines:"), " a UK, EMEA or US shift note tells you the team serves overseas clients, so expect late calls and plan the weekend batch."],
                    [k("The stack list:"), " LangChain, vector databases and Azure OpenAI map to Module 4; AutoGen, CrewAI and LangGraph map to Module 5."],
                    [k("Deployment words:"), " Docker, FastAPI, monitoring or token cost point to Module 6, the step that turns a demo into a product."],
                    [k("Domain hints:"), " lending, claims, supply chain or clinical data tell you which capstone theme to put first on your resume."],
                    [k("Experience bands:"), " a 3-6 year ask may count your whole career, not only AI years, so ask the recruiter; domain experience still helps."],
                ],
            },
            {
                k: "p",
                r: ["Next, compare the post with your portfolio line by line. Where a skill is missing, note the module that covers it, then show that build first in the interview."],
            },
            { k: "h3", t: "Preparing for Interviews with Kolkata Employers" },
            {
                k: "p",
                r: ["Panels differ by the kind of employer, so tune your practice to each. The mock interviews in the course help here, especially once you know which kind of firm you are aiming at."],
            },
            {
                k: "ul",
                items: [
                    [k("IT services and capability centres:"), " expect a coding round, then a design talk on a RAG or agent system. Explain chunking, retrieval quality and cost per query in plain words."],
                    [k("Banks and lenders:"), " expect questions on explainability, data privacy and human review. Show how your guardrails stop a model from acting alone on a credit call."],
                    [k("Consumer goods firms:"), " expect forecasting talk. Bring error metrics, a baseline and a short story of one forecast that went wrong and what you changed."],
                    [k("Hospitals and health firms:"), " expect privacy first. Show how you masked personal details, and also why a doctor still signs off every output."],
                    [k("Mining, energy and plants:"), " expect safety questions. Explain how your assistant cites the manual page, so a technician can check it before acting."],
                ],
            },
            { k: "h3", t: "Your First Lab Day at Ambuja Neotia EcoCentre" },
            {
                k: "p",
                r: ["A lab day is optional, so treat it as a booster, not a duty. To start, book the slot with a counsellor a few days ahead, then tell your mentor which project you want to work on."],
            },
            {
                k: "ul",
                items: [
                    [k("Bring your laptop and your project notes:"), " the session works best when you arrive with a specific bug, a failing test or a design choice to settle."],
                    [k("Bring questions on fees too:"), " the same visit can cover EMI plans, scholarship checks and batch timings with a counsellor."],
                    [k("Plan the trip:"), " come by the Green Line to the Sector V terminal, so traffic on the Bypass does not eat into your slot."],
                    [k("Leave with a next step:"), " finish by writing down the one change you will make before the next live class."],
                ],
            },
            { k: "h3", t: "Before You Enrol: A Checklist for Kolkata Learners" },
            {
                k: "ul",
                items: [
                    [k("Check your roster first:"), " day shifts usually fit the weekday batch, whereas rotating or overseas shifts fit the weekend batch better."],
                    [k("Find 8-10 hours a week:"), " that covers class time plus project work, so block it in your calendar before the course starts."],
                    [k("Take the 10-minute skill-gap test:"), " it shows which modules will feel easy and where you need extra mentor time."],
                    [k("Decide on the lab:"), " list the weeks you might visit Sector V, especially capstone weeks, and book those slots early."],
                    [k("Sort the fee plan:"), " choose one payment or a no-cost EMI, and ask whether you qualify for a scholarship of up to 25%."],
                    [k("Shortlist target employers:"), " name three Kolkata firms and three outside the city, then aim your capstones at their sectors."],
                ],
            },
            { k: "h3", t: "Two Learners, Two Kolkata Routes" },
            {
                k: "p",
                r: ["Read these stories as illustrations."],
            },
            {
                k: "p",
                r: ["Riya tests software for a Sector V services firm on a day shift. So she joins the weekday batch, builds a ticket-triage agent, and uses two lab days to fix its hand-off rules."],
            },
            {
                k: "p",
                r: ["Arjun works in credit at a lender's Kolkata office on rotating hours. Therefore he picks the weekend batch, adds the BFSI elective, and finally aims his capstone at loan-file summaries with policy citations."],
            },
            {
                k: "p",
                r: ["Both stay in their jobs throughout. Still, both also follow the same syllabus, mentors and project reviews as every other learner in the batch."],
            },
            { k: "note", r: ["Leasing, port, company and policy facts on this page are drawn from the publishers named beside them. So they describe the Kolkata economy, never results that Learnbay learners achieved."] },
        ],
    },
    modes: {
        h3: "Your Study Plan from Kolkata: Evenings, Weekends or the Lab",
        intro: "Because every class is live online, a commute across the Hooghly never eats into study time. Then it comes down to choosing the slot that fits your shift.",
        weekday: ["Four evening sessions a week after office hours", "1:1 doubt clearing with your mentor", "Class recordings to revise a topic you missed"],
        weekend: ["Saturday and Sunday mornings, around 8 live hours", "Batch group on the Learnbay App with mentors and peers", "AI Co-Lab startup briefs, or Bring Your Own Project"],
        third: ["Book a face-to-face project session at Ambuja Neotia EcoCentre whenever you want one", "Skip the lab entirely and still finish the whole course online"],
    },
    join: {
        h2: "Steps to Enroll from Kolkata",
        steps: [
            [k("Attend a demo:"), " sit in on a live class online, or meet a counsellor at our Sector V centre to talk through fees and timings."],
            [k("Take the skill-gap test:"), " ten minutes online shows which AI skills you already have and which ones to build."],
            [k("Get a profile review:"), " a counsellor plans your path and checks whether you qualify for up to 25% scholarship."],
            [k("Confirm your seat:"), " choose your batch slot and settle the ₹1,59,000 + GST fee in one go, or spread it with no-cost EMI starting at ₹7,999 monthly."],
        ],
        hours: "The weekday batch meets Monday-Thursday evenings (8:00-10:30 PM IST). The weekend batch meets Saturday-Sunday mornings (8:00 AM-12:00 PM IST). Also plan extra hours each week for project work.",
    },
    why: {
        h2: "Why Choose Learnbay as Your AI Institute in Kolkata?",
        intro: [
            [
                "Hiring teams in Sector V and New Town test what you can build. So this ",
                k("AI training in Kolkata"),
                " is project-first: every module closes with a reviewed build, and each capstone sets you a business target to hit.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Startup work, not toy demos", body: "AI Co-Lab links you with 30+ AI startups for real briefs." },
            { icon: "layers", title: "A current AI stack", body: "LLMs, RAG, MCP, multi-agent frameworks and LLMOps on Azure and AWS." },
            { icon: "users", title: "25 seats, live mentors", body: "Live classes in small groups, with 1:1 doubt time." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Repeat a topic or move to a later batch any time in three years." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "Plus mock rounds, resume and LinkedIn reviews, and referrals." },
            { icon: "award", title: "Two recognised certificates", body: "Issued by Microsoft and IIT Patna; your capstone earns a third." },
        ],
        whoH3: "Who Joins the AI Program from Kolkata?",
        who: [
            { icon: "cpu", title: "Engineers in IT services", body: "Developers, QA and support staff in Sector V and New Town moving into AI roles." },
            { icon: "briefcase", title: "Banking, retail and FMCG staff", body: "Use the industry you know as the setting for the AI you build." },
            { icon: "brain", title: "Graduates from any stream", body: "Tech or non-tech: Python starts from scratch, with extra mentor time." },
        ],
        whoMore: [
            "More interested in analytics and BI? Compare the ",
            link("Data Science Course in Kolkata", DS_KOLKATA),
            ". Want to put AI to work inside client systems? See the ",
            link("FDE course in India", FDE_PAGES.india),
            ", also taught live online.",
        ],
        fitH3: "Will This AI Program Suit You?",
        fit: {
            yes: ["You want an AI role, whether you come from IT or another industry", "You can find 8-10 hours a week to study", "You'd rather build things than sit through lectures", "You want proof of work, not just a certificate"],
            no: ["You expect a guaranteed job within weeks", "You only want pre-recorded lessons", "You can't make time for regular project work"],
        },
        vsH3: "Learnbay Compared with Video Courses and Full-Time Degrees",
    },
    domain: {
        h2: "Add a Domain to Your AI Skills",
        intro: [
            "Kolkata's employers include banks, factories, retail chains and hospitals, not only software firms. If you have worked in one of these, a domain elective lets you build AI for an industry you already understand. A mentor also helps you choose.",
        ],
    },
    cert: { h2: "Artificial Intelligence Course in Kolkata: Your Certificates", lead: "You finish with names that hiring teams across Kolkata's IT parks already know:" },
    syllabus: {
        h2: "What the AI Syllabus Covers (2027)",
        intro: "The program runs in seven modules. It starts with Python basics, then ends with AI agents you deploy and monitor. Tap a module to see what it teaches, chapter by chapter.",
        bodies: [
            "First, three days to pick an AI role, tune your LinkedIn for Sector V and New Town recruiters, and set up Colab.",
            "Python from scratch through NumPy, Pandas and Seaborn, so it pays off whether you work in IT services, banking or logistics.",
            "Regression, classification, neural networks and NLP up to BERT, so your later GenAI work rests on solid ML theory.",
            "LLMs, prompt design, RAG with vector databases, LangChain, LoRA fine-tuning, diffusion models and Azure OpenAI, over two months.",
            "Build planning agents on AutoGen, CrewAI and LangGraph, connect them over MCP, then run them on AWS Bedrock.",
            "Package GenAI apps in containers behind FastAPI, then watch latency, token use and cost as a GCC delivery team would.",
            "Finally, guardrails, bias checks, human sign-off for risky actions and audit logs, covered in two focused weeks.",
        ],
    },
    genai: {
        h2: "GenAI and Agentic AI: The Heart of the Program",
        body: [
            [
                "In the generative AI module you write prompts for LLMs such as GPT, Claude and LLaMA, connect them to company data with RAG and vector stores, and fine-tune with LoRA and QLoRA. The tools here also include LangChain, LlamaIndex and Azure OpenAI.",
            ],
            [
                "Next, the agentic AI module moves from one agent that plans and calls tools to teams of agents on LangGraph, CrewAI and AutoGen, linked over MCP. Unsure how the two differ? Read ",
                link("our agentic AI guide", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
        ],
    },
    tools: { h2: "AI Tools You'll Use in Class", lead: "tools you practise on, from Jupyter notebooks to agents running on Azure and AWS." },
    placement: {
        h2: "Placement Support for Kolkata Learners",
        lead: ["Job preparation starts early in the course, so it never waits for the last class. Learners who meet the course criteria get:"],
        bullets: ["Assured AI job interviews", "A portfolio reviewed by mentors before you apply", "Resume and LinkedIn profile rebuild, plus mock interviews in MNC format", "Referrals across 350+ hiring partners"],
        jobsH2: "AI Roles You Can Target in Kolkata",
        jobsLead: ["The course prepares you for job titles like these:"],
        market: [
            {
                k: "p",
                r: [
                    "Kolkata's biggest IT employers keep adding people here. TCS employs over 55,000 people in West Bengal and plans a 20-acre New Town campus expected to create 25,000 direct jobs (",
                    src("SightsIn Plus, Jun 2025", TCS_CAMPUS),
                    ").",
                ],
            },
            { k: "p", r: ["Cognizant has nearly 18,000 associates across three Kolkata facilities (", src("Telecom Live, Apr 2026", COGNIZANT), ")."] },
            {
                k: "p",
                r: [
                    "Still, these are company and market figures, not Learnbay placement results. For the roles in demand nationally, see ",
                    link("the AI jobs growing fastest in India", "/blogs/ai-jobs-in-india"),
                    ".",
                ],
            },
            {
                k: "p",
                r: [
                    "Keep these numbers in proportion. India's GCCs leased a record 29.3 million sq ft in 2025, so Kolkata's 0.51 million was a small slice; about 1.5 million sq ft of new offices is due here in 2026 (",
                    src("Cushman & Wakefield via PTI, Feb 2026", CW_GCC),
                    ").",
                ],
            },
            { k: "h3", t: "Large Companies Headquartered in Kolkata" },
            {
                k: "p",
                r: [
                    "Several national companies run their head offices from Kolkata. A head office does not mean AI openings here, so check each company's careers page, but their sectors suggest problems worth building projects around:",
                ],
            },
            {
                k: "table",
                caption: "Kolkata-headquartered companies (Wikipedia, read Dec 2026), with AI problems in their sectors that a project could tackle",
                head: ["Company", "What it does", "AI problems in that sector"],
                rows: [
                    [[src("ITC", ITC)], "FMCG, agribusiness, IT, paper products and packaging; head office at Virginia House, Chowringhee Road", "Demand forecasting and crop-quality checks from images"],
                    [[src("Coal India", COAL)], "Produces about 82% of India's coal", "Equipment failure prediction and safety-report summaries"],
                    [[src("UCO Bank", UCO)], "Public sector bank with its head office on BTM Sarani", "RAG over loan files and flags for unusual transactions"],
                    [[src("Bandhan Bank", BANDHAN)], "Universal bank since 2015, with over 6,400 banking outlets", "A Bengali-language branch assistant and collections forecasting"],
                ],
            },
        ],
        salaryH3: "AI Engineer Salary in Kolkata",
        salaryLead: [
            "AI engineers in Kolkata earn about ₹11.7 lakh a year on average, with the middle half between roughly ₹9.9 and ₹15.6 lakh (",
            src("Salary.com, Apr 2025", SALARY),
            "). Mid and senior ranges by role, India-wide (",
            src("Taggd, 2026", TAGGD),
            "):",
        ],
        salaryNote: ["Freshers, however, usually start below these bands, and any offer depends on your experience, skills and employer. So read all figures here as market data, never as Learnbay outcomes."],
    },
    projects: {
        h2: "AI Projects You Build During the Course",
        intro: "Capstones are set in a real business context. Each one pulls skills from several modules, then ends with a result you must demonstrate.",
        // audit 10 Dec 2026: the three briefs shown in full match Kolkata's hiring (BFSI, FMCG, Sector V IT services)
        pick: [0, 4, 6],
        demand: {
            h3: "AI Projects Kolkata Employers Hire For",
            lead: ["Kolkata's AI spending clusters in five industries. So each row below pairs one of them with a firm that reported AI work, and with the program project or elective that trains for it."],
            caption: "Kolkata industries, the AI work local firms reported, and the matching part of the program (company news, not Learnbay placements)",
            head: ["Local industry", "Who hires in Kolkata", "What you build in the program"],
            rows: [
                [
                    "Banking and BFSI",
                    ["Bandhan Bank (Kolkata head office): loan origination moved to one AI-driven Salesforce platform, with Agentforce planned for agents (", src("CXOToday, Mar 2025", BANDHAN_AI), ")"],
                    "Loan Underwriting Copilot capstone, plus the BFSI domain elective",
                ],
                [
                    "FMCG and consumer goods",
                    ["ITC (Chowringhee Road head office): a Global Centre of Excellence for AI opened in New Town (", src("Communications Today, Feb 2025", ITC_AI), ")"],
                    "Supply Chain Disruption Planner capstone, plus the Supply Chain, E-commerce and Retail elective",
                ],
                [
                    "IT services and GCCs, Sector V and New Town",
                    ["TCS: Oracle AI Data Platform lab at Delta Park Lords for taking AI pilots to production (", src("People Matters, Jun 2026", TCS_ORACLE), "); LTM: Global Delivery and AI Center (", src("LTM, Aug 2026", LTM), ")"],
                    "Production LLMOps Platform capstone and the LLMOps and Production Deployment module",
                ],
                [
                    "Mining and energy",
                    ["Coal India (Kolkata head office): AI and IoT for predictive maintenance, fatigue alerts and vehicle health monitoring (", src("NewKerala, Sep 2026", COAL_AI), ")"],
                    "Field Maintenance Copilot capstone, plus the Energy, Oil and Gas elective",
                ],
                [
                    "Hospitals and healthcare",
                    ["Charnock Hospital: AI early-warning bed monitoring; Manipal Hospitals Kolkata: AI-integrated PACS with Fujifilm (", src("Digital Health News, Jul 2025", HOSP_AI), ")"],
                    "Clinical Discharge Assistant capstone, plus the Healthcare elective",
                ],
            ],
            source: [
                "Sources, each read on 10 Dec 2026: ",
                src("CXOToday", BANDHAN_AI),
                ", ",
                src("Communications Today", ITC_AI),
                ", ",
                src("People Matters", TCS_ORACLE),
                ", ",
                src("LTM", LTM),
                ", ",
                src("NewKerala", COAL_AI),
                " and ",
                src("Digital Health News", HOSP_AI),
                ". These describe what the firms announced, not jobs held by Learnbay learners.",
            ],
        },
    },
    centre: {
        h2: "Learnbay Kolkata Centre: Salt Lake Sector V",
        body: [
            ["Our Kolkata centre is on the 15th floor of Ambuja Neotia EcoCentre in Sector V. Use it for optional project sessions with mentors, or to meet a counsellor before you join."],
            ["Classes stay live online, so learners in Howrah, Dum Dum or Behala lose no time on the road."],
        ],
    },
    guidesIntro: "Weighing AI programs, or planning a move out of IT services? These Learnbay reads help you shortlist programs, plan an AI career and practise the skills interviews test.",
    faq: [
        {
            q: "What does an AI course in Kolkata cost?",
            a: "Short certificate courses cost a few thousand rupees. Longer programs with live mentors, projects and job support, however, usually run into lakhs. Learnbay, for example, charges ₹1,59,000 + GST for its 9-month program, payable from ₹7,999 monthly, and scholarships go up to 25%.",
        },
        {
            q: "Which companies hire AI engineers in Kolkata?",
            a: "TCS (55,000+ staff in West Bengal) and Cognizant (about 18,000 in Kolkata) run large teams here. TCS also opened AI labs with Oracle and Google Cloud in 2026. Then LTM added its Global Delivery and AI Competency Center in August.",
        },
        {
            q: "How much do AI engineers earn in Kolkata?",
            a: "Salary.com puts the average at about ₹11.7 lakh a year, with most between ₹9.9 and ₹15.6 lakh (April 2025 data). Entry-level offers, though, are lower. So treat this as market data, not a Learnbay result.",
        },
        {
            q: "Where is Learnbay's centre in Kolkata?",
            a: "On the 15th floor of Ambuja Neotia EcoCentre, EM-4, EM-Block, Sector 5 (Salt Lake Sector V), Kolkata 700091. The nearest metro station is Salt Lake Sector-V on the Green Line. Please book a slot first, though.",
        },
        {
            q: "Can I attend AI classes offline in Kolkata?",
            a: "Classes are live online, so you can join from anywhere in the city. You can also add optional project sessions with mentors at the Sector V centre. Even so, the course is complete without them.",
        },
        {
            q: "Are there weekend AI classes in Kolkata?",
            a: "Yes. The weekend batch meets live online from 8 AM to noon IST on Saturday and Sunday. So it suits people who work weekday shifts in Sector V or New Town.",
        },
        {
            q: "How do I compare AI courses in Kolkata?",
            a: "Check five things: live mentor access, the projects you will build, recognised certificates, placement support and timings that fit your job. Then sit in on a demo class before you pay. Learnbay also offers one online or at its Sector V centre.",
        },
        {
            q: "Can I learn AI in Kolkata while working late or rotating shifts?",
            a: "Yes. If your team works European or US hours, the weekend batch (Saturday and Sunday, 8:00 AM-12:00 PM IST) usually fits better than weekday evenings. Also, if your roster changes, the 3-year Flexi Pass lets you move to a later batch.",
        },
    ],
    faqLabel: "AI Course in Kolkata",
    faqSub: "Local answers for Kolkata learners: centre, offline sessions, weekend classes, jobs and pay",
    courseDescription: "Live online AI course for Kolkata learners: 9 months, 400+ hours. Python, ML, generative AI, RAG, agentic AI and LLMOps, learned through real projects, certified by Microsoft and IIT Patna. Optional Salt Lake Sector V labs and placement assistance.",
    closing: {
        title: "Unsure if you're ready? Take a 10-minute AI skills test.",
        body: "A short online quiz compares your skills with what AI roles in Kolkata ask for. Rather talk to someone first? Message us on WhatsApp or call.",
        related: ["Looking at options across the country? Read ", link("our comparison of AI courses in India", "/blogs/best-ai-courses-in-india-compared"), "."],
    },
    areasLede: "Learners across Kolkata join the live online classes; the Sector V lab is open for optional project sessions.",
    sources: [
        "https://www.devdiscourse.com/... | Cushman & Wakefield via PTI (12 Feb 2026): Kolkata GCC leasing +239% in 2025 to 0.51 msf, 7 GCC deals, GCCs 30% of 1.71 msf city leasing | 9 Dec 2026",
        "https://www.peoplematters.in/... | TCS Oracle AI Data Platform Lab and CoE at Delta Park Lords, Kolkata (15 Jun 2026) | 9 Dec 2026",
        "https://cxotoday.com/... | TCS + Google Cloud Gemini Experience Center, Kolkata (17 Jul 2026): agentic AI demos for consumer businesses, TCS's third in India | 9 Dec 2026",
        "https://www.ltm.com/... | LTM Global Delivery & AI Competency Center inaugurated in Kolkata (27 Aug 2026) | 9 Dec 2026",
        "https://www.sightsinplus.com/... | TCS: 55,000+ employees in West Bengal incl. Gitanjali Park; 20-acre New Town campus, 25,000 direct jobs (25 Jun 2025) | 9 Dec 2026",
        "https://telecomlive.in/web/?p=1001551 | Cognizant: nearly 18,000 associates, three Kolkata facilities, 1.23 million sq ft (7 Apr 2026) | 9 Dec 2026",
        "https://www.salary.com/research/in/ai-engineer-salary/kolkata | AI engineer, Kolkata: average ₹11,66,095; 25th-75th ₹9,88,557-₹15,63,845 (as of 22 Apr 2025) | 9 Dec 2026",
        "https://taggd.in/blogs/ai-engineer-salary/ | India salary bands by role (AI_COURSE.salary table) | 2 Dec 2026 (Bangalore AI page)",
        "https://en.wikipedia.org/wiki/Salt_Lake_Sector-V_and_IT_Centre_metro_stations | Salt Lake Sector-V: Green Line terminal, CM Block, exit A Wipro (reach line) | 9 Dec 2026",
        `${CBRE} | CBRE Research (18 Feb 2026): 64,500+ AI-tagged Naukri listings; Kolkata 2.1%, Bengaluru 25.4%, Chennai 6.4% | 9 Dec 2026`,
        `${CW_GCC} | same report: 7 GCC deals averaging ~72,626 sq ft; GCC share 30% (9% in 2024); sector split IT-BPM 59%, telecom & media 21%, professional services 13%, engineering & manufacturing 7%; EMEA 57%, US 43% | 9 Dec 2026`,
        `${BSV} | Bengal Silicon Valley Tech Hub: inaugurated 13 Aug 2018, 250 acres; allottees incl. Cognizant, TCS, LTIMindtree, Capgemini, Tech Mahindra, ISI; data centre plots Adani, NTT, CtrlS, STT GDC, Airtel Nxtra | 9 Dec 2026`,
        `${TCS_LEASE} | Millennium Post (11 Apr 2026): TCS 20 acres, Rs 94 crore lease, agreement 9 Jan 2026, operations within 36 months, office or IT/ITES use | 9 Dec 2026`,
        `${GREEN_LINE} | Millennium Post (23 Aug 2025): full Green Line Howrah Maidan-Sector V, 16.6 km, ~32 minutes, Sealdah-Esplanade link opened Friday 22 Aug 2025 | 9 Dec 2026`,
        `${ORANGE_LINE} | ThePrint/PTI (20 Nov 2026): Beleghata-Sector V Orange Line stretch in trials, inauguration expected by year-end subject to CRS clearance | 9 Dec 2026`,
        `${PORT} | Indian Infrastructure (5 Mar 2026): SMP Kolkata 64.03 mt Apr-Feb FY26 (FY25 63.95 mt); Haldia 46.99 mt, Kolkata Dock 17.03 mt; 874,360 TEUs | 9 Dec 2026`,
        `${BIHAR} | Drishti IAS (30 Oct 2026): Bihar AI Policy 2026; incentives for AI firms, startups, GCCs; priority sectors incl. agriculture, healthcare, education | 9 Dec 2026`,
        `${JLL} | JLL (10 Jun 2026): Kolkata and Kochi living costs 10-35% below tier 1 | 7 Dec 2026 (fde-local/india.ts)`,
        `${ISI} | ISI founded 17 Dec 1931 by P. C. Mahalanobis; institute of national importance 1959; HEC-2M operational 1956; ISIJU-1 with Jadavpur 1964 | 9 Dec 2026`,
        `${LLM_BUILDERS} | Entrepreneur India (19 Sep 2025): IndiaAI foundation model builders incl. BharatGen (multilingual, multimodal) | 9 Dec 2026`,
        `${ITC} | ITC: headquartered in Kolkata, Virginia House; FMCG, agribusiness, IT, paper products, packaging | 9 Dec 2026`,
        `${COAL} | Coal India: headquartered in Kolkata; ~82% of India's coal production | 9 Dec 2026`,
        `${UCO} | UCO Bank: public sector bank, head office BTM Sarani, Kolkata | 9 Dec 2026`,
        `${BANDHAN} | Bandhan Bank: headquartered in Kolkata; universal bank since 23 Aug 2015; 6,400+ banking outlets | 9 Dec 2026`,
        `${CW_GCC} | also: pan-India GCC leasing record 29.3 msf in 2025; ~1.5 msf new Kolkata supply expected in 2026 | 9 Dec 2026`,
        `${BANDHAN_AI} | CXOToday (20 Mar 2025): Bandhan Bank + Salesforce; loan origination systems merged into one AI-driven platform (onboarding, credit evaluation, approval, disbursal, servicing); Agentforce for future AI agents; AI for loan quality, trade finance, payments, fraud detection, risk | 10 Dec 2026`,
        `${ITC_AI} | Communications Today (6 Feb 2025): ITC Global Centre of Excellence for AI in New Town, inaugurated virtually by the West Bengal CM at the Bengal Global Business Summit | 10 Dec 2026`,
        `${COAL_AI} | NewKerala (15 Sep 2026), Coal Ministry factsheet: IoT, AI and analytics for predictive maintenance; AI fatigue monitoring, proximity warnings; VHMS; ML on well logs; DigiCoal pilot (seven mines) | 10 Dec 2026`,
        `${HOSP_AI} | Digital Health News (last updated 2 Jul 2025): Charnock AI early-warning bed monitoring; Woodlands AI-assisted screening; Manipal Hospitals Kolkata AI-integrated PACS with Fujifilm | 10 Dec 2026`,
        `${TCS_ORACLE} | re-read 10 Dec 2026: lab at Delta Park Lords; moving AI pilots to production; agentic AI apps on the Oracle AI Data Platform (demand table) | 10 Dec 2026`,
        `${LTM} | re-read 10 Dec 2026: Global Delivery and AI Center inaugurated in Kolkata on 27 Aug 2026; no area or headcount given (demand table) | 10 Dec 2026`,
    ],
};
/** no IBM on this page (client, 21 Dec 2026, as on the AI India page): the shared AI course facts without its certificate, logo and tool */
const noIbm = (t) => t.replace("IBM, Microsoft and IIT Patna", "Microsoft and IIT Patna");
const COURSE = {
    ...AI_COURSE,
    certLines: AI_COURSE.certLines.filter((l) => !JSON.stringify(l).includes("IBM")),
    certs: AI_COURSE.certs.filter((c) => !c.title.includes("IBM")),
    collab: AI_COURSE.collab.filter((c) => c !== "ibm"),
    tools: AI_COURSE.tools.map((g) => ({ ...g, items: g.items.filter((t) => !JSON.stringify(t).includes("IBM")) })),
    credential: noIbm(AI_COURSE.credential),
    coreFaq: (c) => AI_COURSE.coreFaq(c).map((g) => ({ ...g, items: g.items.map((f) => (typeof f.a === "string" ? { ...f, a: noIbm(f.a) } : f)) })),
};
/**
 * The base data is the Bangalore AI page's, whose labId ("bengaluru") and placeName are Bangalore's: both are set to
 * Kolkata's here so no fallback (map title, areas label, lab card) can show the Bengaluru lab on this page.
 */
export const applyKolkataAi = (d) => buildCourseCity({ ...d, labId: "kolkata", placeName: "Kolkata" }, COURSE, C, COPY, { borrowed: true });
