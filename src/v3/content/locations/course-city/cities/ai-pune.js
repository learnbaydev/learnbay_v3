import { FDE_CENTRES } from "../../pilot/fde-centres";
import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES, FDE_PAGES } from "../links";
/**
 * AI Course in Pune (live URL, rebuilt on the course-city kit, 9 Dec 2026). Sells the GenAI and Agentic AI Master
 * Program, as every AI city page does. Indexed (existing URL); built on its own live data (stories, support, fee
 * block, lab id "pune", domain list, areas list).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 6,030/month): artificial intelligence course in Pune
 * (2,900, the head term), AI course in Pune, AI courses in Pune, AI classes in Pune, AI ML course in Pune, AI training
 * in Pune, AI course fees in Pune, AI institute in Pune, AI and ML course in Pune. "best AI courses in Pune" stays with
 * /blogs/best-ai-courses-in-pune. Cannibalization C3 (plan section 2): the DS Pune and ML Pune pages take "AI course
 * in Pune" today, so this page says plainly that it is the AI course (GenAI, RAG, agents) and names the DS and ML Pune
 * courses as separate programs (local FAQ), with the kit's same-city links to both.
 * H1 ending differs from FDE Pune ("for IT Professionals"). Google "People Also Ask" for "AI course in Pune"
 * (seo-plan/data/serp-google.json): fees for AI courses in Pune, which course is best in AI, is AI a high paid job.
 *
 * Live page claims (data/datascience__pune__artificial-intelligence-ai-course-training-pune.json):
 * CARRIED
 * - ₹1,59,000 + 18% GST fee, up to 25% scholarship on profile review: kit fee block, answer, local FAQ
 * - IBM and Microsoft collaboration / certificates: kit certs (plus IIT Patna)
 * - "job assistance" (live eyebrow "100% job assistance"): placement lead says every learner who meets the
 *   eligibility criteria gets job assistance (the live FAQ's own criteria), without a job promise
 * - 1:1 doubt sessions; job-ready with interview support; designed for professionals: modes, placement, who cards
 * - mentors with 8+ years at product-based companies: why intro
 * - techie or non-techie can learn AI; basic programming taught for non-programmers: who cards, syllabus intro
 * - domain electives from manufacturing to oil and gas, BFSI, healthcare, retail; no extra charge for electives and
 *   capstones; electives can be changed within the access period: domain intro (kit keeps the live elective list)
 * - "Master Future-Proof Skills to Survive Tech Layoff" blog link: kit guides (careers group)
 * - real-time projects and capstones, done in groups with an assigned project mentor: why intro, projects intro
 * - 400 hours of classes: 400+ live hours (kit facts, answer)
 * - modules cover Pandas, NumPy, data visualisation, neural networks: syllabus intro
 * - placement: mock interviews, resume help, MNC and startup referrals: placement bullets
 * - data scientist and AI / ML engineer roles: jobs lead + kit roles
 * - online and classroom modes; hybrid (online theory, classroom for capstone work): optional Viman Nagar labs
 * - 3-year Flexi Pass and catch-up in other batches: modes, why cards
 * - no-cost EMI; zero-interest loan with Aadhaar, PAN and 3 months' salary slips (the live page's loan line, reworded
 *   to "zero-interest" per the site's wording rules): local fee FAQ
 * - group discount, job-assistance eligibility (70%), 1-year job assistance, refund policy: India hub FAQ (coreFaq)
 * - option to ask for a different mentor: why intro
 * - alumni stories (HCL, Amazon, Cendrol, The Math Company), 24x7 support, Pune areas list, Viman Nagar NAP and geo:
 *   kept by the kit from the live data / FDE_CENTRES.pune
 * LEFT OUT (reason)
 * - H1 span "For Managers and Leaders" and lede "data science manager/leader in 11 to 13 months": a different program
 * - 13-month duration (FAQ, schema P13M): the old multi-program page; this program is 9 months
 * - the six program headings (Foundation, Advanced DS & AI, AI & ML for tech, Managers, Master, Data analyst course):
 *   other programs; the kit's guides block links Learnbay's other AI programs
 * - "1 to 8 IBM certificates", "micro-certificates" (Python, TensorFlow), FAQ "One IBM, Three Microsoft, Two AI Co-Lab
 *   certificates", "project certificate issued by IBM": vary by old program and contradict each other; this program
 *   awards IBM, Microsoft, IIT Patna and a capstone certificate (course-ai.ts)
 * - "200+ classes", "18+ AI modules and tools": counts of the old foundational/advanced programs; the syllabus and
 *   tools sections show this program's real module and tool counts
 * - SQL in the module list: not in this program's syllabus
 * - "5 to 15 live projects, 2 to 3 capstones" and project-count FAQ: varied by old program; projects come from the kit
 * - live project cards (Samsung, IBM HR, Amazon, BMW): the kit uses the program's own project briefs (course-ai.ts)
 * - "About 70% get an offer letter at 85% course completion": unsourced outcome figure, not in the approved claim list
 * - "referrals until you land a job": the live FAQ itself limits job assistance to 1 year (kept on the hub)
 * - "15-20% early-bird scholarship": superseded by "up to 25%"
 * - "basic applied maths/statistics is a must": the program has no prerequisites (course-ai.ts)
 * - research scientist, robotics scientist, big data engineer, BI developer roles: not what this program trains for
 * - "Best" / "leading institute" wording: the city blog owns "best"
 */
// sources, each read on 9 Dec 2026
// CBRE via Business Today, 18 Feb 2026: Pune 9.6% of India's AI job postings, fifth (Bengaluru 25.4, Delhi-NCR 24.8,
// Mumbai 19.2, Hyderabad 12.5, Pune 9.6, Chennai 6.4, Kolkata 2.1)
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// KPMG in India, Jun 2026: 500+ GCCs, 130+ entered or expanded since 2024, ~90,000 STEM graduates a year,
// Maharashtra GCC Policy 2025 targets 400 new GCCs and 4 lakh high-skilled jobs
const KPMG = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
// Analytics India Magazine, 19 Jun 2026: Zinnov ~3,06,800 GCC professionals in Pune (~13% of India's installed GCC
// talent); named employers; KPMG and AMCHAM: nearly half of Pune's recent GCC mandates AI-first
const AIM = "https://analyticsindiamag.com/gcc/why-indias-automotive-talent-capital-still-lives-in-bengalurus-shadow";
// People Matters, 1 May 2026: Accenture GCC at Phoenix Millennium Towers, Baner; AI and data roles among likely hires
const PM_ACN = "https://www.peoplematters.in/news/business/accenture-signs-indian-rupee325-crore-pune-office-deal-to-set-up-global-capability-centre-49508";
// Punekar News, 11 Aug 2026: CM Fadnavis, Pune India's second-largest office market for GCCs in 2025
const PN_CM = "https://www.punekarnews.in/?p=242032";
// Hyring India Salary Model 2026 (updated 27 Nov 2026): AI engineer, Pune, median CTC ₹17.9 LPA; fresher ₹7.5-12.2 LPA,
// senior ₹30.4-46.5 LPA (a model estimate, not survey data)
const HYRING = "https://hyring.com/jobseeker-toolkit/salary/ai-engineer-salary-in-pune";
// the national salary table under it (course-ai.ts)
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// uniqueness pass, each read on 9 Dec 2026
// Indeed India: title "700 Artificial Intelligence Job Vacancies in Pune"; first page: Atlas Copco (Agentic AI Engineer),
// BMC Software (AI Engineer), SIMULIA (AI/ML Forward Deployed Engineer), Techknomatic (GenAI developer, Python and
// LangGraph), Accenture (AI/ML Computational Science Associate), Aera Technology (Associate Data Scientist), internships
const INDEED_PUNE = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Autocar Professional, Oct 2026: Hyundai Talegaon plant inaugurated 14 Oct 2026, up to ₹11,000 crore in phases,
// 1,70,000 vehicles a year installed, AI-based quality inspection and predictive maintenance
const AP_HYUNDAI = "https://www.autocarpro.in/news/hyundai-motor-india-opens-pune-plant-marking-expansion-beyond-chennai-base-135235";
// Autocar Professional, 24 Apr 2026: JSW Motors and Tata Elxsi Pune technology centre, ML analytics for diagnostics and
// predictive maintenance on connected vehicles
const AP_JSW = "https://www.autocarpro.in/news/jsw-motors-and-tata-elxsi-establish-pune-technology-center-132237";
// Trak.in, 1 Nov 2026: Metro Line 3 (Maan-Hinjewadi to Shivajinagar, 23 km) opens 4 Nov 2026 with 17 of 23 stations;
// District Court links it to the existing lines; Balewadi Stadium, Aundh, Wakad Chowk among the stations
const TRAK_L3 = "https://trak.in/stories/hinjewadi-metro-starts-6am-on-november-4th-6-stations-are-still-closed-hinjewadi-to-shivajinagar-metro-opens/";
// audit pass (projects by local demand, uniqueness), each read on 10 Dec 2026
// Autocar Professional, 6 Jan 2026: KPIT agentic AI suite for vehicle software at CES 2026; GenAI with Microsoft Foundry
// for model orchestration, evaluation and policy guardrails; aims to reimagine the software development lifecycle
const KPIT_CES = "https://www.autocarpro.in/news/kpit-technologies-unveils-agentic-ai-suite-for-vehicle-software-development-at-ces-2026-130442";
// Wikipedia: KPIT Technologies, headquartered in Pune; engineering R&D services to automotive companies
const KPIT_WIKI = "https://en.wikipedia.org/wiki/KPIT_Technologies";
// Wikipedia: Persistent Systems, "an Indian multinational technology company based in Pune"
const PSL_WIKI = "https://en.wikipedia.org/wiki/Persistent_Systems";
// CXOToday, 1 Dec 2026: Persistent's Forward Deployed Engineering program; engineers inside client firms build and run
// enterprise AI on Azure; multi-agent systems on Microsoft Foundry; HR, finance, supply chain, customer service
const PSL_FDE = "https://cxotoday.com/media-coverage/persistent-launches-forward-deployed-engineering-program-with-microsoft-foundry-for-enterprise-agentic-ai/";
// CXOToday, 15 Oct 2026: Persistent Q2 FY27 revenue $487.6M, +20.0% YoY; AI agents for a leading US bank named
const PSL_Q2 = "https://cxotoday.com/media-coverage/persistent-announces-487-6m-revenue-in-q2-fy27-with-20-0-y-o-y-growth/";
// Inc42, Top 30 Funded SaaS Startups in Pune (2026): Icertis, contract management, $566 Mn raised, $1 Bn+ valuation
const INC42 = "https://inc42.com/lists/top-30-funded-saas-startups-in-pune-2026/";
// Icertis blog, 11 Jun 2026 (Icertis Connect 2026, "Agents of Impact"): Vera agents, agent-driven drafting, redlining and
// playbook creation; audit-ready obligation tracking (company's own description)
const ICERTIS = "https://www.icertis.com/research/blog/icertis-connect-2026-agents-of-impact/";
// Zinnov, 16 Jun 2026: BFSI GCC units by city: Bengaluru 80, Mumbai 56, Hyderabad 51, Pune 36 (fourth), Chennai 35
const ZINNOV = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
const CENTRE = FDE_CENTRES.pune;
export const AI_PUNE_CITY = {
    course: "ai",
    place: "pune",
    slug: "artificial-intelligence-ai-course-training-pune",
    city: "Pune",
    key: "pune",
    locality: "Pune",
    region: "Maharashtra",
    centre: {
        area: CENTRE.area,
        address: CENTRE.address,
        street: CENTRE.street,
        postalCode: CENTRE.postalCode,
        geo: CENTRE.geo,
        map: CENTRE.map,
        reach: CENTRE.reach,
    },
    // audit, 10 Dec 2026: "AI Course in Pune" leads the title and H1 (54 characters, 456px); "artificial intelligence" kept
    title: "AI Course in Pune - Artificial Intelligence | Learnbay",
    description: "Learnbay's AI course in Pune: 400+ live hours of GenAI, agentic AI and ML over 9 months, optional Viman Nagar labs, IBM and IIT Patna certificates.",
    ogDescription: "Artificial intelligence training for Pune, taught live: ship LLM apps, RAG chatbots and AI agents with mentors, use optional Viman Nagar labs, and earn IBM, Microsoft and IIT Patna certificates.",
    keywords: [
        "artificial intelligence course in Pune",
        "AI course in Pune",
        "AI courses in Pune",
        "AI classes in Pune",
        "AI ML course in Pune",
        "AI training in Pune",
        "AI course fees in Pune",
        "AI institute in Pune",
        "AI and ML course in Pune",
    ],
    updated: "2026-12-10",
    h1: "AI Course in Pune",
    // audit, 10 Dec 2026: the old ending "with GenAI and Agentic AI Projects" took "ai projects" and "agentic ai projects",
    // owned by /blogs/ai-projects and /blogs/agentic-ai-projects-that-get-you-hired
    h1Span: "with Live Classes and Viman Nagar Labs",
    reviewShuffle: 23,
};
const C = AI_PUNE_CITY;
const AI_BLOG = COURSE_PAGES.ai.pune.blog;
const AI_HUB_FAQ = `${COURSE_PAGES.ai.india.page ?? "/datascience/india/artificial-intelligence-ai-course-training-india"}#FAQ`;
const COPY = {
    hero: {
        eyebrow: "GenAI & Agentic AI Program · Pune, Live Online + Labs",
        lede: [
            "Our ",
            k("artificial intelligence course in Pune"),
            " teaches working professionals and graduates to ship LLM apps, RAG chatbots and AI agents. Classes are live online, so the Hinjewadi traffic never sets your study hours. Project labs at Viman Nagar are also there, but they stay optional.",
        ],
    },
    answer: "Learnbay's AI course in Pune is the 9-month GenAI and Agentic AI Master Program, with 400+ live hours from Python and ML to GenAI and AI agents. Classes are live online, with optional classroom labs at Viman Nagar. It costs ₹1,59,000 + GST, or EMIs from ₹7,999/month, and includes placement assistance plus IBM, Microsoft and IIT Patna certificates.",
    about: {
        h2: "AI Course in Pune: The Short Version",
        intro: [
            "This artificial intelligence course in Pune runs the full GenAI and Agentic AI Master Program, with mentors teaching every class live. Skills build module by module, so you leave with three projects you can demo:",
        ],
        outcomes: [
            { icon: "rocket", title: "A cloud-hosted GenAI app", body: "Running on a public link that a hiring manager can try." },
            { icon: "brain", title: "A document Q&A assistant", body: "It answers from company files with RAG, checked for made-up replies." },
            { icon: "zap", title: "A multi-agent workflow", body: "Agents that split a business task and see it through." },
        ],
        note: [
            k("Why Pune, why now:"),
            " about 3,06,800 people work in the city's global capability centres (GCCs). That is close to 13% of India's GCC talent (",
            src("Zinnov, via AIM, Jun 2026", AIM),
            ").",
        ],
        careerH2: "Does an AI Career Pay Off in Pune by 2027?",
        career: [
            [
                "Yes. Pune ranks fifth among the cities tracked, with 9.6% of India's AI job postings (",
                src("CBRE Research, Feb 2026", CBRE),
                "). In addition, close to half of Pune's recent GCC mandates were AI-first, per KPMG and AMCHAM (",
                src("AIM, Jun 2026", AIM),
                ").",
            ],
            [
                "In 2025 Pune also became India's second-largest office market for GCCs, the Chief Minister said (",
                src("Punekar News, Aug 2026", PN_CM),
                "). Starting from zero? Then read ",
                link("how generative AI works", "/blogs/generative-ai-complete-guide"),
                " first.",
            ],
        ],
        stats: [
            { value: "9.6%", label: "of India's AI job postings are in Pune (CBRE)" },
            { value: "500+", label: "GCCs operate in Pune (KPMG)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Pune figures are market data, not Learnbay results.`,
    },
    local: {
        h2: "Studying AI from Pune While You Keep Your Job",
        blocks: [
            {
                k: "p",
                r: [
                    "Pune suits a part-time AI learner for three reasons. First, classes run live online on weekday nights or weekend mornings. Next, employers range from GCCs to car plants. Finally, the Viman Nagar lab is there when a project needs a room.",
                ],
            },
            { k: "h3", t: "Who Is Advertising AI Roles in Pune This Month" },
            {
                k: "p",
                r: [
                    "On 9 December 2026, Indeed listed about 700 AI vacancies for Pune (",
                    src("Indeed, Dec 2026", INDEED_PUNE),
                    "). The count moves daily, though, and part of it is internships.",
                ],
            },
            { k: "p", r: ["Still, the job titles on the first page hint at where Pune's work is heading:"] },
            {
                k: "ul",
                items: [
                    [k("Agentic AI Engineer"), " at Atlas Copco, the industrial equipment group."],
                    [k("AI Engineer"), " at BMC Software, which makes enterprise IT software."],
                    [k("AI/ML forward deployed engineer"), " for SIMULIA, a simulation software brand."],
                    [k("GenAI developer for Python and LangGraph"), " at Techknomatic Services."],
                    [k("AI/ML computational science associate"), " at Accenture, next to an associate data scientist opening at Aera Technology."],
                ],
            },
            {
                k: "p",
                r: [
                    "Read side by side, these posts ask for Python, agent frameworks such as LangGraph and models inside business software. So the Python, agentic AI and LLMOps modules map straight onto those three asks.",
                ],
            },
            {
                k: "note",
                r: ["Listings are a one-day snapshot of the open market. So read them as signals, never as Learnbay hiring partners, referrals or placement results."],
            },
            { k: "h3", t: "Pune's AI Story: Capability Centres, Vehicle R&D and Plants" },
            {
                k: "p",
                r: ["Three engines drive AI demand in Pune: global capability centres, automotive engineering and large plants. Yet few Indian cities run all three at once."],
            },
            {
                k: "ul",
                items: [
                    ["Zinnov counts 478+ GCC units and 20,000+ automotive professionals here (", src("AIM, Jun 2026", AIM), ")."],
                    ["Software and internet, BFSI and automotive firms also held 65% of Pune's GCC talent in early 2025, per Zinnov."],
                    ["GCCs here come from 30+ countries and 20+ industries (", src("KPMG in India, Jun 2026", KPMG), "). Besides, Pune turns out about 2,00,000 graduates a year."],
                    [
                        "Hyundai Motor India opened its Talegaon plant on 14 October 2026. Its systems include AI-based quality inspection and predictive maintenance (",
                        src("Autocar Professional, Oct 2026", AP_HYUNDAI),
                        ").",
                    ],
                    [
                        "JSW Motors and Tata Elxsi plan ML analytics for vehicle diagnostics at a Pune technology centre (",
                        src("Autocar Professional, Apr 2026", AP_JSW),
                        ").",
                    ],
                ],
            },
            {
                k: "p",
                r: [
                    "For you, that spread means AI skill is wanted in three rooms: enterprise software teams, engineering R&D groups and the shop floor. So pick projects close to the room you already work in.",
                ],
            },
            {
                k: "table",
                caption: "Pune sectors, employers named in 2026 sources, and the course skills that fit them (market examples)",
                head: ["Sector", "Employers named", "Skills from this course that fit"],
                rows: [
                    [
                        "Capability centres and IT",
                        ["Accenture's Baner GCC (", src("People Matters, May 2026", PM_ACN), "); BMC Software (", src("Indeed, Dec 2026", INDEED_PUNE), ")"],
                        "LLM apps, RAG assistants, cloud deployment",
                    ],
                    [
                        "Automotive R&D",
                        ["Bosch, Cummins, Harman, Faurecia, Mercedes-Benz R&D India and BMW TechWorks India (", src("AIM, Jun 2026", AIM), ")"],
                        "Deep learning, ML on time-series data, Q&A over engineering specs",
                    ],
                    ["Connected vehicles", ["JSW Motors with Tata Elxsi (", src("Autocar Professional, Apr 2026", AP_JSW), ")"], "ML analytics for diagnostics and maintenance forecasts"],
                    [
                        "Plants and industrial equipment",
                        ["Hyundai Motor India, Talegaon (", src("Autocar Professional, Oct 2026", AP_HYUNDAI), "); Atlas Copco (", src("Indeed, Dec 2026", INDEED_PUNE), "); Eaton, John Deere (", src("AIM, Jun 2026", AIM), ")"],
                        "Image models for quality checks, agents that summarise sensor alerts",
                    ],
                    ["Financial services", ["BNY Mellon, American Express (", src("AIM, Jun 2026", AIM), ")"], "Guardrails, audit trails and human review of AI output"],
                ],
            },
            {
                k: "p",
                r: ["Every name in the table comes from a public report or listing. However, none is a Learnbay hiring partner on that basis, so none implies hiring from this course."],
            },
            { k: "h3", t: "Vehicle Software: Why Pune's Auto Engineers Now Need GenAI" },
            {
                k: "p",
                r: [
                    "Pune is the home base of KPIT Technologies, which builds engineering software for carmakers (",
                    src("Wikipedia, read Dec 2026", KPIT_WIKI),
                    "). In January 2026, KPIT showed an agentic AI suite for vehicle software at CES (",
                    src("Autocar Professional, Jan 2026", KPIT_CES),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The suite pairs generative AI with Microsoft Foundry for model orchestration, evaluation and policy guardrails, the report says. In other words, a car's software team now needs people who can test and govern agents, not just call an API."],
            },
            {
                k: "p",
                r: [
                    "Meanwhile, JSW Motors is setting up its JNEXT technology centre in Pune with Tata Elxsi. There, the partners plan a connected vehicle platform with ML for diagnostics, performance and predictive maintenance (",
                    src("Autocar Professional, Apr 2026", AP_JSW),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["So a Pune automotive engineer has a clear route through the course. First, train models on sensor and log data in Foundation for GenAI. Then add retrieval over service manuals in Advanced Generative AI. Finally, the Connected-Car Diagnostics Assistant brief ties both into one capstone."],
            },
            { k: "h3", t: "Banking and Card Centres: Pune's Quieter AI Employer" },
            {
                k: "p",
                r: [
                    "Finance gets less press in Pune than cars, yet it is a real AI employer. Zinnov puts 36 of India's BFSI capability-centre units here, fourth after Bengaluru, Mumbai and Hyderabad (",
                    src("Zinnov, Jun 2026", ZINNOV),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Analytics India Magazine also names BNY Mellon and American Express among the city's GCC employers. Still, their AI work looks nothing like a plant floor: payments, documents, risk scores and audit trails."],
            },
            {
                k: "p",
                r: ["For that reason, Pune's bank panels probe guardrails and human review. The Real-Time Fraud Explainer brief and the responsible AI module give you something to demo, especially if you already sit in card or payment operations."],
            },
            { k: "h3", t: "Product Firms and IT Services Born in Pune" },
            {
                k: "p",
                r: [
                    "Pune also grows its own technology companies. Persistent Systems, for instance, is based in the city (",
                    src("Wikipedia, read Dec 2026", PSL_WIKI),
                    "). In December 2026 it launched a forward deployed engineering program (",
                    src("CXOToday, Dec 2026", PSL_FDE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Under that program, Persistent engineers work inside client firms and help them build and run multi-agent systems on Microsoft Foundry. The stated focus spans HR, finance, supply chain, customer service and software development."],
            },
            {
                k: "p",
                r: [
                    "The firm's revenue for the July-September 2026 quarter was $487.6 million, up 20% on the year. Its release also cites AI agents built for a large US bank (",
                    src("CXOToday, Oct 2026", PSL_Q2),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Contract software is another Pune strength. Inc42 lists Icertis among Pune's funded SaaS firms, with $566 million raised (",
                    src("Inc42, 2026", INC42),
                    "). Its Vera agents draft, redline and track contract obligations, the company says (",
                    src("Icertis, Jun 2026", ICERTIS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["That makes the Contract Review Agent brief a natural fit for anyone eyeing Pune's product firms. Likewise, the Production LLMOps Platform brief mirrors what IT services teams run for their clients every day."],
            },
            { k: "h3", t: "Three Pune Learner Paths" },
            {
                k: "p",
                r: ["Read these stories as illustrations. They show how planning works."],
            },
            {
                k: "ul",
                items: [
                    [k("A Java developer in Hinjewadi:"), " picks the weekday batch, because her day shift ends by 7 PM. Her capstone is the Production LLMOps Platform, since her team already runs client apps on the cloud."],
                    [k("A quality engineer at a Chakan supplier:"), " picks weekend mornings, because plant shifts rotate. Then he takes the Supply Chain Disruption Planner, as a missed shipment is a problem he already knows."],
                    [k("An operations analyst at a Kharadi bank centre:"), " starts with the extra Python support. After that, she builds the Real-Time Fraud Explainer and adds the guardrails chapter, so her demo can answer audit questions."],
                ],
            },
            {
                k: "p",
                r: ["In each case, the capstone starts from the learner's own desk. That said, a mentor signs off the scope first, so the build stays small enough to finish."],
            },
            { k: "h3", t: "A Study Week That Fits a Pune Job" },
            {
                k: "p",
                r: ["First, budget for live class time plus a few hours of project work. Both batch patterns run on IST, so check them against your shift roster before you choose."],
            },
            {
                k: "table",
                caption: "Two ways to fit the course into a Pune work week",
                rowHeads: 1,
                head: ["", "Weekday batch", "Weekend batch"],
                rows: [
                    ["Live classes", "Four evenings, Monday-Thursday, from 8:00 PM to 10:30 PM IST", "Saturday and Sunday mornings, from 8:00 AM to noon IST"],
                    ["Live hours a week", "About 10", "About 8"],
                    ["Project time", "An hour or two on Friday or Sunday", "Two or three weekday evenings"],
                    ["Lab option", "Book a Viman Nagar slot on a Saturday", "Book an afternoon slot after Saturday class"],
                    ["Often suits", "Day-shift staff in IT parks and offices", "Plant shift workers and people with late weekday calls"],
                ],
            },
            {
                k: "p",
                r: ["Office running late? Every class is live online, so you can log in from your desk or from home at 8 PM, wherever you happen to be, as long as the connection holds."],
            },
            {
                k: "p",
                r: [
                    "Getting across the west side also became easier this year. Metro Line 3 opened on 4 November 2026 with 17 of its 23 stations (",
                    src("Trak.in, Nov 2026", TRAK_L3),
                    "). Its 23 km route runs from Maan-Hinjewadi to Shivajinagar.",
                ],
            },
            {
                k: "p",
                r: ["Its District Court station joins the older metro lines. So a Hinjewadi or Wakad commuter can now reach central Pune by rail and still make the evening class."],
            },
            {
                k: "ul",
                items: [
                    ["Block 8:00-10:30 PM on your work calendar so that late meetings cannot claim it."],
                    ["Release week or quarter-end audit? The 3-year Flexi Pass lets you take the missed topic in a later batch."],
                    ["Also keep Friday evening or Sunday afternoon clear for each module's graded build."],
                    ["Shift roster changed? Then ask your counsellor about moving between weekday and weekend batches."],
                ],
            },
            { k: "h3", t: "Getting to the Viman Nagar Lab" },
            {
                k: "p",
                r: ["Lab days are optional, so most weeks involve no travel. When you do come in, look for City Space, opposite Fiserv. It is about 1.4 km on foot from Ramwadi on the Aqua Line."],
            },
            {
                k: "ul",
                items: [
                    [k("From Hinjewadi or Wakad:"), " ride Line 3 to District Court, switch to the Aqua Line and step off at Ramwadi."],
                    [k("From Baner or Aundh:"), " Line 3 calls at Balewadi Stadium and Aundh on its way to District Court."],
                    [k("From Pimpri-Chinchwad:"), " take the metro into the city and change at District Court for the Aqua Line."],
                    [k("From Kharadi, Kalyani Nagar or Yerawada:"), " Viman Nagar is a short drive, and the Aqua Line also stops at Kalyani Nagar and Yerawada."],
                    [k("Opening hours:"), " Monday to Friday, 9:00 AM to 8:00 PM; Saturday, 10:00 AM to 8:00 PM. Still, book a slot before you set out."],
                ],
            },
            {
                k: "table",
                caption: "Pune work areas, the metro line nearest them and the change for Ramwadi (check current station openings before you travel)",
                head: ["If you work or live in", "Nearest metro line", "Change for the lab"],
                rows: [
                    ["Hinjewadi Phase 1 or 2, Maan", "Line 3", "District Court, then the Aqua Line to Ramwadi"],
                    ["Wakad, Balewadi, Aundh", "Line 3", "District Court, then the Aqua Line to Ramwadi"],
                    ["University area, Shivajinagar", "Line 3 or Purple Line", "District Court, then the Aqua Line to Ramwadi"],
                    ["Pimpri, Chinchwad, Bhosari, Kasarwadi", "Purple Line", "District Court, then the Aqua Line to Ramwadi"],
                    ["Swargate, Mandai, Budhwar Peth", "Purple Line", "District Court, then the Aqua Line to Ramwadi"],
                    ["Vanaz, Kothrud, Deccan", "Aqua Line", "None: ride through to Ramwadi"],
                    ["Bund Garden, Yerawada, Kalyani Nagar", "Aqua Line", "None: Ramwadi is a few stops east"],
                ],
            },
            { k: "p", r: ["Line 3 opened in stages, with some stations due later, so check the current list before a lab day (", src("Trak.in, Nov 2026", TRAK_L3), ")."] },
            { k: "h3", t: "Where Pune Learners Log In From" },
            {
                k: "cards",
                items: [
                    { icon: "cpu", title: "Hinjewadi and Wakad", body: "Rajiv Gandhi Infotech Park teams in IT services and GCCs, now on Metro Line 3." },
                    { icon: "layers", title: "Kharadi and Viman Nagar", body: "East Pune office towers, a short ride from the lab on project days." },
                    { icon: "briefcase", title: "Baner and Balewadi", body: "New GCC and engineering space, with a Line 3 stop at Balewadi Stadium." },
                    { icon: "zap", title: "Pimpri-Chinchwad and Chakan", body: "Auto suppliers and plant engineers adding ML to maintenance and quality work." },
                    { icon: "users", title: "Magarpatta and Hadapsar", body: "South-east IT park staff; the Viman Nagar lab is a drive north." },
                    { icon: "rocket", title: "Talegaon and the western belt", body: "Factory staff who study online and visit Viman Nagar only for labs." },
                ],
            },
            { k: "h3", t: "Project Ideas Drawn from Pune Industries" },
            {
                k: "p",
                r: ["Capstones come from the program's own briefs. Beyond them, though, here are builds a Pune learner could take on with mentor review:"],
            },
            {
                k: "ul",
                items: [
                    [k("Service manual assistant:"), " a RAG chatbot answers technician questions from vehicle manuals. It also cites the page it used."],
                    [k("Maintenance alert summariser:"), " an ML model flags odd sensor readings, then an LLM writes the shift supervisor a plain-language note."],
                    [k("Visual defect triage:"), " a deep learning model sorts part photos into pass, review and reject. A person then checks the review pile."],
                    [k("GCC ticket router:"), " a LangGraph agent team reads IT tickets and drafts a fix. Hard cases, however, go to an engineer."],
                    [k("Loan file checker:"), " an extraction agent for BFSI paperwork, with guardrails and an audit log from the responsible AI module."],
                    [k("Bilingual help desk:"), " a Marathi and English assistant for a supplier's customer queries, grounded in that firm's own FAQ."],
                ],
            },
            { k: "note", r: ["These are portfolio ideas for you to build, so they do not describe past learner projects or client work."] },
            { k: "h3", t: "Investment Signals Behind Pune's AI Demand" },
            {
                k: "p",
                r: ["Hiring follows money. In fact, four 2026 announcements show the spend on systems this course teaches you to build:"],
            },
            {
                k: "ul",
                items: [
                    [
                        k("Accenture, Baner:"),
                        " over 6 lakh sq ft at Phoenix Millennium Towers on a lease of more than 15 years, worth about ₹325 crore, with AI, data science and cloud among the likely hiring areas (",
                        src("People Matters, May 2026", PM_ACN),
                        ").",
                    ],
                    [
                        k("Hyundai, Talegaon:"),
                        " up to ₹11,000 crore in phases, 1,70,000 vehicles a year of installed capacity, and a digital factory platform running AI inspection (",
                        src("Autocar Professional, Oct 2026", AP_HYUNDAI),
                        ").",
                    ],
                    [
                        k("JSW Motors and Tata Elxsi:"),
                        " a connected-vehicle platform and customer app, with 5G systems and cybersecurity frameworks alongside the ML analytics (",
                        src("Autocar Professional, Apr 2026", AP_JSW),
                        ").",
                    ],
                    [
                        k("Maharashtra's GCC Policy 2025:"),
                        " a state goal of 400 new capability centres and 4 lakh high-skilled jobs (",
                        src("KPMG in India, Jun 2026", KPMG),
                        ").",
                    ],
                ],
            },
            {
                k: "p",
                r: ["None of this guarantees a role to anyone. Still, it shows Pune employers paying to put models into offices, vehicles and production lines. So they will need people who can keep those models working."],
            },
            { k: "h3", t: "Electives That Match Pune's Industries" },
            {
                k: "p",
                r: ["The industry electives sit inside the fee, so choose by the sector you work in now, or the one you want to join:"],
            },
            {
                k: "ul",
                items: [
                    [k("Manufacturing:"), " for Chakan, Bhosari and Talegaon engineers working on quality, maintenance and plant data."],
                    [k("BFSI:"), " for analysts and developers in Pune's banking, insurance and card operations."],
                    [k("Supply chain, e-commerce and retail:"), " for logistics planners and anyone handling orders, stock or returns."],
                    [k("Healthcare:"), " for people in hospital IT, health insurance or pharma services."],
                    [k("Energy, oil and gas:"), " for engineers serving utilities and process industries."],
                ],
            },
            { k: "p", r: ["Also, you can switch electives within your access period if your job changes halfway through."] },
            { k: "h3", t: "How the Live Online Classes Run" },
            {
                k: "ul",
                items: [
                    ["A mentor teaches every session live, so questions get answered while the topic is fresh."],
                    ["Besides class, 1:1 doubt sessions cover the problem you could not solve alone."],
                    ["Batches cap at 25 seats, so mentors learn your code and your goals by name."],
                    ["Projects also run in groups, each with an assigned project mentor."],
                    ["Weekend learners can take startup briefs from AI Co-Lab (30+ AI startups). Otherwise, they bring a project of their own."],
                ],
            },
            { k: "h3", t: "Nine Months in Pune, Module by Module" },
            {
                k: "p",
                r: ["Module lengths come from the program syllabus. The month bands, however, are approximate, because holidays and Flexi Pass repeats shift them for each learner."],
            },
            {
                k: "table",
                caption: "An approximate nine-month path through the seven modules",
                head: ["When", "Module and length", "What you should have by the end"],
                rows: [
                    ["First week", "Induction and orientation, 3 days", "A target AI role and a LinkedIn profile pointed at it"],
                    ["Months 1-2", "Python for GenAI, 1.5 months", "Tidy Python that loads, cleans and charts real CSV or JSON data"],
                    ["Months 2-3", "Foundation for GenAI, 1 month", "Working regression, classification and NLP models"],
                    ["Months 3-5", "Advanced generative AI, 2 months", "A retrieval assistant plus one model you fine-tuned yourself"],
                    ["Months 5-7", "Agentic AI and automation, 1.5 months", "A multi-agent workflow wired together over MCP"],
                    ["Months 7-8", "LLMOps and production deployment, 1 month", "An app served from a container, with monitoring in place"],
                    ["Month 8", "Ethics, guardrails and responsible AI, 2 weeks", "Guardrails and an audit trail added to your build"],
                    ["Final stretch", "Capstone and placement preparation", "A finished capstone, a rebuilt resume and mock interview practice"],
                ],
            },
            { k: "h3", t: "From Your Current Pune Job to an AI Role" },
            {
                k: "p",
                r: ["Most learners arrive with a job title already. So here is how common Pune starting points line up with the course's target roles. The move itself, though, still rests on your projects and interviews."],
            },
            {
                k: "table",
                caption: "Common Pune starting points and where the course can take them",
                head: ["You work as", "A realistic AI target", "Modules to lean on"],
                rows: [
                    ["Java or .NET developer in IT services", "Generative AI Engineer", "Python for GenAI, advanced generative AI, LLMOps"],
                    ["Test or automation engineer", "AI Automation Engineer", "Python for GenAI, agentic AI and automation"],
                    ["Mechanical or plant engineer", "Machine Learning Engineer on maintenance and quality data", "Foundation for GenAI, LLMOps"],
                    ["BFSI analyst or operations lead", "AI Engineer for document and risk workflows", "Advanced generative AI, responsible AI"],
                    ["Support or infrastructure engineer", "MLOps / LLMOps Engineer", "LLMOps and production deployment"],
                    ["Recent graduate", "AI Engineer at entry level", "All seven, starting from Python basics"],
                ],
            },
            { k: "h3", t: "Stay in Pune or Move to Bengaluru for AI Work?" },
            {
                k: "p",
                r: [
                    "Staying is a sound choice for most Pune learners. Bengaluru holds 25.4% of India's AI job postings against Pune's 9.6%, yet Pune still ranks fifth in the country (",
                    src("CBRE Research, Feb 2026", CBRE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Analytics India Magazine notes that Bengaluru still wins many automotive GCC expansions (",
                    src("Analytics India Magazine, Jun 2026", AIM),
                    "). Even so, Pune's own vehicle and plant employers let you do AI work in that sector without leaving home.",
                ],
            },
            {
                k: "p",
                r: ["And because every class runs online, you can apply to Bengaluru or remote roles later without restarting anything."],
            },
            { k: "h3", t: "What Pune AI Pay Looks Like by Experience" },
            {
                k: "table",
                caption: "AI engineer pay in Pune, Hyring India Salary Model 2026 (a model estimate, not survey data; excludes bonus and equity)",
                head: ["Band", "Annual CTC"],
                rows: [
                    ["Entry (10th-25th percentile)", "₹7.5-12.2 LPA"],
                    ["Median", "₹17.9 LPA"],
                    ["Middle half (25th-75th percentile)", "₹12.2-30.4 LPA"],
                    ["Senior (75th-90th percentile)", "₹30.4-46.5 LPA"],
                ],
            },
            {
                k: "p",
                r: [
                    "Source: ",
                    src("Hyring, updated Nov 2026", HYRING),
                    ". So read these as market estimates, not Learnbay outcomes. In the end, your own offer turns on experience, the hiring firm and the builds you can demo.",
                ],
            },
            { k: "h3", t: "How to Read a Pune AI Job Post" },
            {
                k: "p",
                r: ["Pune listings use many names for similar work. So, before you apply or pick a capstone, check five things in the post:"],
            },
            {
                k: "ol",
                items: [
                    [k("The title family:"), " AI engineer, GenAI developer, applied AI engineer and agentic AI engineer often describe overlapping jobs."],
                    [k("The stack line:"), " Python plus a named framework, such as LangGraph, tells you which module to show off."],
                    [k("Where the model runs:"), " a GCC role ships into enterprise software. A plant role, in contrast, feeds a production line."],
                    [k("The work pattern:"), " internship, contract or permanent. Also note whether the team sits in Hinjewadi, Baner, Kharadi or at the plant."],
                    [k("The years asked:"), " match them honestly to your own; a strong project can narrow a gap, but rarely a large one."],
                ],
            },
            { k: "h3", t: "Getting Ready for Pune Interview Rounds" },
            {
                k: "p",
                r: ["Placement help covers a rebuilt resume, MNC-style mock interviews, referrals to 350+ hiring partners and assured AI job interviews. Your part, then, is to arrive ready to talk about real work:"],
            },
            {
                k: "ul",
                items: [
                    ["Walk an interviewer through one deployed project, from the business problem to the running link."],
                    ["Explain how you tested a RAG answer for accuracy, and what you changed when it failed."],
                    ["Describe a guardrail you added and the risk it handles, which bank and plant panels both probe."],
                    ["Show the cost and latency numbers from your own LLMOps monitoring, not figures from a blog."],
                    ["Tie your capstone to the employer's sector: vehicles, factories, banking or enterprise software."],
                ],
            },
            { k: "p", r: ["No course can promise a job. Even so, these habits make the interviews you do get count for more."] },
            { k: "h3", t: "What Each Pune Sector Tends to Test" },
            {
                k: "p",
                r: ["Panels differ by industry, so prepare the proof that fits the room. The table below is our planning guide, not a survey of Pune interview panels."],
            },
            {
                k: "table",
                caption: "Interview themes to prepare by Pune sector (Learnbay's planning guide)",
                head: ["Sector", "Likely focus", "Bring this from the course"],
                rows: [
                    ["Talegaon or Chakan plants", "Sensor data, defect images, downtime", "An anomaly model plus a supervisor summary, from Foundation for GenAI"],
                    ["Vehicle software teams", "Agent testing, evaluation, guardrails", "An agent workflow with an evaluation log, from the agentic AI module"],
                    ["Hinjewadi or Kharadi IT services", "Deployment, cost per query, rollback", "A served RAG app with a cost and latency board, from LLMOps"],
                    ["Baner and Viman Nagar product firms", "Retrieval accuracy on long documents", "A cited Q&A tool over contracts or manuals, from Advanced Generative AI"],
                    ["Bank and card centres", "Explainability, audit trail, human sign-off", "A guarded model with a review step, from the responsible AI module"],
                ],
            },
            {
                k: "p",
                r: ["In practice, one strong demo beats five half-built ones. So pick the row closest to your target, then polish that single build until you can explain every choice."],
            },
            { k: "h3", t: "A Sample Saturday for a Weekend-Batch Learner" },
            {
                k: "ol",
                items: [
                    ["8:00 AM to noon: the live class, joined from home in Wakad, Hadapsar or wherever you live."],
                    ["Lunch, then the metro or a cab to Viman Nagar, but only on the weeks you book a lab slot."],
                    ["Afternoon at the lab: debug the module build with a mentor beside you, then commit the code."],
                    ["Evening: rest. Sunday morning brings the second live class, so keep Saturday night light."],
                ],
            },
            {
                k: "p",
                r: ["Most Saturdays, however, skip the lab entirely. Instead, learners finish the build at home and raise blockers in a 1:1 doubt session during the week."],
            },
            { k: "h3", t: "Your First Lab Day at Viman Nagar" },
            {
                k: "ol",
                items: [
                    ["First, ask your counsellor for a slot, and say which project you plan to work on."],
                    ["Then bring your laptop with the module's notebook or repository ready to open."],
                    ["Next, work through the blocker with a mentor at hand, not over a screen share."],
                    ["Finally, leave with clear next steps for the graded build, and carry on online that week."],
                ],
            },
            { k: "h3", t: "Five Checks Before You Enrol from Pune" },
            {
                k: "ul",
                items: [
                    ["Your shift leaves weekday nights from 8:00 PM, or weekend mornings, clear."],
                    ["Your laptop runs a browser and Python notebooks; heavier model work runs on Colab."],
                    ["You can protect 8-10 hours a week for nine months."],
                    ["You know whether you want a new AI role or an AI project at your present Pune employer."],
                    ["You have sat a demo class and asked about the scholarship, up to 25%, at the profile check."],
                ],
            },
            { k: "h3", t: "Before Week One: What Pune Learners Usually Ask" },
            {
                k: "ul",
                items: [
                    [k("Does a plant engineer need coding first?"), " No. Module 1 starts with Python basics, and non-IT learners also get extra mentor support."],
                    [k("Can my own employer's problem become my capstone?"), " Often, yes, as a BYOP project. However, if the data cannot leave the firm, pick one of the program's briefs instead."],
                    [k("Will a lab day clash with Saturday class?"), " No, because class ends at noon and the lab stays open until 8 PM that day."],
                    [k("Is the weekend batch lighter?"), " Slightly: about 8 live hours against about 10. So more project time moves to weekday evenings."],
                    [k("What if I move to Bengaluru or Mumbai mid-course?"), " Nothing changes, because every class stays online. Only the Viman Nagar lab visits stop."],
                ],
            },
        ],
    },
    modes: {
        h3: "AI Classes in Pune: Weekday Evenings or Weekend Mornings",
        intro: "Both batches cover one syllabus with one mentor pool. So choose by your work week, because where you live in Pune makes no difference.",
        weekday: ["Four evenings, roughly 10 live hours a week", "Doubts cleared 1:1 with a mentor", "Fall behind? The 3-year Flexi Pass lets you rejoin"],
        weekend: ["Two mornings, roughly 8 live hours a week", "Startup projects through AI Co-Lab (30+ AI startups)", "BYOP: a project of your own, with a mentor guiding it"],
        third: ["Classes stay live online; come to the Viman Nagar lab on project days if you like", "Book a lab slot through your counsellor; online learners miss nothing"],
    },
    join: {
        h2: "Joining the Program from Pune: Four Steps",
        steps: [
            [k("Watch a live demo:"), " join a real class as a guest. A counsellor then takes your fee, EMI and timing questions by phone or at Viman Nagar."],
            [k("Take the skill-gap test:"), " a 10-minute online check of where you stand for AI roles in Pune."],
            [k("Profile check:"), " we look at your education and work so far, then suggest a plan. Any scholarship (up to 25%) also gets fixed at this step."],
            [k("Confirm your batch:"), " weekday or weekend. Then settle the fee (₹1,59,000 + GST) upfront, or take no-cost EMI from ₹7,999 monthly."],
        ],
        hours: "Plan on roughly 10 live hours a week in the weekday batch, or 8 in the weekend batch. Project work also takes a few more hours on top.",
    },
    why: {
        h2: "Why Pune Learners Choose Learnbay for AI",
        intro: [
            [
                "Mentors with 8+ years in product-based companies lead our ",
                k("AI training in Pune"),
                ". You also learn by shipping: each module closes with a graded build, and project groups work with an assigned project mentor.",
            ],
            ["Still, if a mentor's teaching style does not suit you, you can ask to move to another mentor."],
        ],
        cards: [
            { icon: "rocket", title: "Work that ships", body: "Real briefs from AI startups (30+ on AI Co-Lab), not classroom toys." },
            { icon: "layers", title: "Today's GenAI stack", body: "Prompting, RAG, fine-tuning, multi-agent systems and cloud deployment." },
            { icon: "users", title: "Small live batches", body: "25 seats per batch, so mentors know your work." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Busy month at work? Pick the topic up again in a later batch." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "Plus resume rebuilds, mock rounds and referrals to 350+ partners." },
            { icon: "award", title: "Certificates recruiters know", body: "From IIT Patna, IBM and Microsoft, plus one for your capstone." },
        ],
        whoH3: "Who Joins the AI Course from Pune?",
        who: [
            { icon: "cpu", title: "IT services and GCC staff", body: "Developers and testers in Hinjewadi, Kharadi or Baner moving into AI work." },
            { icon: "briefcase", title: "Manufacturing and BFSI people", body: "Engineers and analysts in auto, industrial or banking firms adding AI to domain skill." },
            { icon: "brain", title: "Graduates and career changers", body: "Techie or not: Python starts from scratch, with extra mentor help." },
        ],
        whoMore: [
            "Writing production code already? Then ",
            link("GenAI and Agentic AI for Software Developers", "/artificial-intelligence/genai-software-developers"),
            " may suit you better. Want to be the engineer who puts AI into client systems? The ",
            link("Forward Deployed Engineer course in Pune", FDE_PAGES.pune),
            " is built for that.",
        ],
        fitH3: "Is This the Right AI Course for You?",
        fit: {
            yes: ["Your aim is an AI role, coming from IT, a domain job or college", "Ten hours a week is realistic for you", "Building things teaches you more than lectures", "A portfolio matters more to you than a certificate"],
            no: ["A job inside 90 days is what you need", "Recorded lessons are all you want", "Regular project deadlines would not fit your life right now"],
        },
        vsH3: "Learnbay Compared with Video Courses and a Degree",
    },
    domain: {
        h2: "Add an Industry Elective to Your AI Skills",
        intro: [
            "Recruiters weigh industry knowledge alongside AI skill. So the electives run from manufacturing and BFSI to healthcare, retail and oil and gas. They also carry no extra charge, and you can switch within your access period.",
        ],
    },
    cert: { h2: "AI Certificates for Pune Learners: IBM, Microsoft and IIT Patna", lead: "Three certificates, from industry and academia, plus a fourth for your capstone:" },
    syllabus: {
        h2: "AI Syllabus for 2027: Seven Modules, 400+ Live Hours",
        intro: "Module 1 starts with Python from scratch, then NumPy, Pandas and charts. Later modules move through ML, neural networks and NLP to LLMs, agents, deployment and responsible AI. Tap a module to list its chapters.",
        bodies: [
            "A three-day start: match Pune AI roles against your background, tune LinkedIn for hiring and get Colab running.",
            "Core Python to OOP, regex and file handling, then NumPy, Pandas and Seaborn on CSV, Excel and JSON data.",
            "Regression, classification, deep learning and NLP up to BERT: the modelling base behind forecasting and text work in Pune GCCs.",
            "Prompting, RAG over technical manuals with LangChain or LlamaIndex, fine-tuning, Stable Diffusion, Flux and Azure OpenAI, using Hugging Face models.",
            "Plan-and-act agents in AutoGen, CrewAI and LangGraph, connected over MCP or A2A, then no-code agent tools and Bedrock on AWS.",
            "Version, containerise and serve models, ship RAG and agent pipelines, then watch cost and uptime as GCC teams expect.",
            "Risk awareness, guardrails, human-in-the-loop review and audit readiness, so a Pune bank or plant can trust your system.",
        ],
    },
    genai: {
        h2: "GenAI and Agentic AI: What You Build Hands-On",
        body: [
            ["First, the GenAI module puts you to work on large language models directly. You write prompts that hold up and pull answers from your own documents with RAG. Then you adapt models through LoRA and QLoRA fine-tuning."],
            [
                "Next comes agentic AI: systems that break a goal into steps, call tools and hand tasks to each other. You wire multi-agent flows in LangGraph, CrewAI and AutoGen, then link them with MCP. Background reading: ",
                link("agentic AI frameworks and use cases", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
            ["That order is what makes this an AI ML course in Pune rather than a tools workshop: machine learning and deep learning come first, and GenAI builds on them."],
            ["In Pune terms, a GenAI build might answer questions from engineering change notes. Or agents might chase supplier delivery updates. Either way, your mentor then helps you scope it to a size you can finish."],
        ],
    },
    tools: { h2: "Tools and Frameworks in the Course", lead: "tools on the course, from notebooks and Pandas up to agent frameworks and the cloud." },
    placement: {
        h2: "Career and Placement Help in Pune",
        lead: ["Job assistance starts while you study, and every learner who meets the eligibility criteria gets it. It covers:"],
        bullets: ["Assured AI job interviews", "A mentor-reviewed portfolio of deployed projects", "A rebuilt resume and mock interviews that mirror MNC hiring rounds", "Referrals across 350+ hiring partners, MNCs and startups"],
        jobsH2: "AI Jobs in Pune After the Course",
        jobsLead: ["The course prepares you for the roles below. Learners with a strong data background also move into data scientist roles."],
        market: [
            {
                k: "p",
                r: [
                    "Above all, demand comes from Pune's GCC base. KPMG counts 500+ GCCs here, and 130+ have entered or expanded since 2024 (",
                    src("KPMG in India, Jun 2026", KPMG),
                    "). The city also adds about 90,000 STEM graduates a year.",
                ],
            },
            { k: "p", r: ["Employers named in 2026 reports include:"] },
            {
                k: "ul",
                items: [
                    [k("Accenture:"), " a new GCC in Baner, with AI and data roles among likely hires (", src("People Matters, May 2026", PM_ACN), ")."],
                    [k("Engineering GCCs:"), " Bosch, Cummins, John Deere, BMW TechWorks India and Mercedes-Benz R&D India (", src("AIM, Jun 2026", AIM), ")."],
                    [k("Financial services:"), " BNY Mellon and American Express, named in the same report."],
                    [k("Home-grown firms:"), " Persistent Systems (", src("CXOToday, Dec 2026", PSL_FDE), ") and KPIT Technologies (", src("Autocar Professional, Jan 2026", KPIT_CES), "), both Pune-based, launched agentic AI work in 2026."],
                ],
            },
            {
                k: "p",
                r: ["Still, these are market examples, not Learnbay hiring partners or outcomes. For the wider picture, also see ", link("the AI jobs India is hiring for", "/blogs/ai-jobs-in-india"), "."],
            },
        ],
        salaryH3: "What AI Roles Pay: National Bands and a Pune Estimate",
        salaryLead: [
            "The table shows national pay bands for mid and senior roles (",
            src("Taggd, 2026", TAGGD),
            "). For Pune alone, a salary model puts the median AI engineer at ₹17.9 LPA (",
            src("Hyring, Nov 2026", HYRING),
            ").",
        ],
        salaryNote: ["The same model places Pune freshers at ₹7.5-12.2 LPA. However, everything in this table describes the market, not Learnbay outcomes, so the role you land decides your number."],
    },
    projects: {
        h2: "AI Projects Built Around Real Business Problems",
        intro: "Each capstone starts as a client problem, pulls skills from several modules and ends in a result you can prove. So for a Pune interview, choose the brief nearest your target sector: a plant, a vehicle software team or a GCC.",
        // audit, 10 Dec 2026: the briefs that match Pune hiring (Supply Chain Disruption Planner, Connected-Car
        // Diagnostics Assistant, Production LLMOps Platform), indices into course-ai's projects
        pick: [4, 14, 6],
        demand: {
            h3: "AI Projects Pune Employers Hire For",
            lead: [
                "Pune hires for AI in plants, vehicle software, IT services, product firms and banks. So each row below links a local industry to employers named in recent reports, then to the program work that matches it.",
            ],
            caption: "Pune industries, employers named in sources read on 10 Dec 2026, and the matching program work (market examples, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Pune", "What you build in the program"],
            rows: [
                [
                    "Auto plants and industrial suppliers",
                    [
                        "Hyundai Motor India, Talegaon: AI-based quality inspection and predictive maintenance (",
                        src("Autocar Professional, Oct 2026", AP_HYUNDAI),
                        "); Cummins, Eaton and John Deere GCCs (",
                        src("AIM, Jun 2026", AIM),
                        ")",
                    ],
                    "Supply Chain Disruption Planner (manufacturing capstone), plus the Manufacturing elective",
                ],
                [
                    "Vehicle software and connected cars",
                    [
                        "KPIT Technologies: an agentic AI suite for vehicle software (",
                        src("Autocar Professional, Jan 2026", KPIT_CES),
                        "); JSW Motors and Tata Elxsi: ML diagnostics at the JNEXT centre (",
                        src("Autocar Professional, Apr 2026", AP_JSW),
                        ")",
                    ],
                    "Connected-Car Diagnostics Assistant (automotive capstone)",
                ],
                [
                    "IT services and capability centres",
                    [
                        "Persistent Systems: forward deployed engineers building agentic AI on Microsoft Foundry (",
                        src("CXOToday, Dec 2026", PSL_FDE),
                        "); Accenture's Baner GCC: AI and data science among likely hires (",
                        src("People Matters, May 2026", PM_ACN),
                        ")",
                    ],
                    "Production LLMOps Platform (IT services capstone) and the LLMOps and deployment module",
                ],
                [
                    "SaaS product companies",
                    [
                        "Icertis, on Inc42's list of funded Pune SaaS firms (",
                        src("Inc42, 2026", INC42),
                        "): Vera agents for contract drafting, redlining and obligations (",
                        src("Icertis, Jun 2026", ICERTIS),
                        ")",
                    ],
                    "Contract Review Agent (consulting and legal capstone)",
                ],
                [
                    "Banking and card capability centres",
                    [
                        "36 BFSI GCC units, fourth in India (",
                        src("Zinnov, Jun 2026", ZINNOV),
                        "); BNY Mellon and American Express named (",
                        src("AIM, Jun 2026", AIM),
                        ")",
                    ],
                    "Real-Time Fraud Explainer (fintech capstone) and the responsible AI module",
                ],
            ],
            source: [
                "Hiring evidence, each read on 10 Dec 2026: ",
                src("Autocar Professional on Hyundai Talegaon", AP_HYUNDAI),
                ", ",
                src("Autocar Professional on KPIT", KPIT_CES),
                ", ",
                src("Autocar Professional on JSW and Tata Elxsi", AP_JSW),
                ", ",
                src("CXOToday on Persistent", PSL_FDE),
                ", ",
                src("People Matters on Accenture", PM_ACN),
                ", ",
                src("Inc42", INC42),
                ", ",
                src("Icertis", ICERTIS),
                ", ",
                src("Zinnov", ZINNOV),
                " and ",
                src("Analytics India Magazine", AIM),
                ". Pune head offices from Wikipedia (",
                src("KPIT", KPIT_WIKI),
                ", ",
                src("Persistent", PSL_WIKI),
                "). The table shows who invests in this work in Pune; it names no Learnbay partner or placement.",
            ],
        },
    },
    centre: {
        h2: "Learnbay Pune: Our Viman Nagar Centre and Lab",
        body: [
            ["Looking for an AI institute in Pune you can walk into? Then our Viman Nagar centre is the place: it hosts optional classroom labs for project and capstone work, plus counselling visits before you enrol."],
            ["Classes stay live online, so learners in Hinjewadi, Baner or Pimpri-Chinchwad lose no time on the road. Come in for lab days when it suits you, but book a slot first."],
            ["First time here? A counsellor at Viman Nagar walks you through the syllabus, the EMI plans and lab bookings. As a result, the routine is clear before your first project day."],
        ],
    },
    guidesIntro: "Weighing AI courses in Pune, or leaving testing, coding or plant engineering for AI work? These Learnbay guides cover programs and career paths, and also what interviewers probe.",
    faq: [
        {
            q: "What do AI courses in Pune cost, and what does Learnbay charge?",
            a: "AI course fees in Pune vary with length, live teaching and placement help, so compare what each fee includes. At Learnbay, the 9-month program costs ₹1,59,000 + 18% GST, but no-cost EMI starts at ₹7,999 monthly. A zero-interest loan also works with Aadhaar, PAN and three salary slips, and scholarships reach 25%.",
        },
        {
            q: "Is AI a high-paying job in Pune?",
            a: "It can be, but mostly with experience. Hyring's 2026 salary model puts the Pune median for AI engineers at ₹17.9 LPA. Freshers sit at ₹7.5-12.2 LPA, whereas seniors reach ₹30.4-46.5 LPA. Still, these are market estimates, not Learnbay outcomes.",
        },
        {
            q: "Which companies hire AI professionals in Pune?",
            a: "Accenture's Baner GCC lists AI and data roles. Analytics India Magazine also names Bosch, John Deere, BMW TechWorks India, Mercedes-Benz R&D India, BNY Mellon and American Express. Pune-based KPIT and Persistent Systems launched agentic AI work in 2026. Indeed (9 Dec 2026) showed AI roles at Atlas Copco and BMC Software. These are market examples, not Learnbay hiring partners.",
        },
        {
            q: "Where is Learnbay's AI centre in Pune?",
            a: `${CENTRE.address}. It faces Fiserv, about 1.4 km on foot from Ramwadi station on the Aqua Line. It also opens six days a week, from 10 AM on Saturday. Classes are live online, so book a slot before you come for a lab session or counselling.`,
        },
        {
            q: "Can I attend AI classes offline in Pune?",
            a: "Partly. Every class runs live online, but the Viman Nagar lab hosts optional project and capstone sessions with mentors. So many learners study online and come in on lab days. From Hinjewadi, Metro Line 3 then gets you there with one change at District Court.",
        },
        {
            q: "Are there weekend AI classes in Pune?",
            a: "Yes. Weekend learners join live online classes on Saturday and Sunday, from 8 AM to noon IST, so about 8 hours a week. That suits people on weekday shifts in Pune's IT parks and plants. Also, a Viman Nagar lab slot can follow the Saturday class.",
        },
        {
            q: "How strong is Pune's AI job market?",
            a: "CBRE Research (February 2026) ranks Pune fifth in India for AI job postings, at 9.6%. Besides, KPMG counts 500+ GCCs here. Maharashtra's GCC Policy 2025 also wants 400 more statewide, with 4 lakh skilled jobs. Indeed then listed about 700 AI vacancies in Pune on 9 December 2026.",
        },
        {
            q: "Should I take the AI course or the data science or machine learning course in Pune?",
            a: "Pick this AI and ML course in Pune to ship LLM apps, RAG chatbots and AI agents. Learnbay's Data Science Course in Pune and Machine Learning Course in Pune, however, are separate programs. So a counsellor can compare all three on a demo call.",
        },
    ],
    faqLabel: "AI Course in Pune",
    faqSub: "Pune answers: fees, the Viman Nagar centre, offline labs, local AI jobs and pay",
    courseDescription: "Live AI course for Pune learners: 9 months and 400+ hours, from Python and machine learning to generative AI, RAG, AI agents and LLMOps, learned through projects. Taught online with optional classroom labs in Viman Nagar; certificates from IBM, Microsoft and IIT Patna; help with placement.",
    closing: {
        title: "Not sure yet? Test your AI readiness in 10 minutes.",
        body: "Ten minutes, online: see how your current skills line up with the AI roles Pune employers advertise. Prefer a conversation? Then WhatsApp us, call, or drop in at Viman Nagar.",
        related: ["Weighing options? ", link("Compare AI programs offered in Pune", AI_BLOG), ", or read the ", link("AI course in India FAQ", AI_HUB_FAQ), "."],
    },
    areasLede: "Learners across Pune and Pimpri-Chinchwad join the live online AI classes; optional classroom labs run at our Viman Nagar centre.",
    sources: [
        `${CBRE} | CBRE Research: Pune 9.6% of India's AI job postings, fifth of seven cities (18 Feb 2026) | read 9 Dec 2026`,
        `${KPMG} | KPMG: 500+ GCCs, 130+ new or expanded since 2024, about 90k STEM grads yearly; state policy aims at 400 GCCs (Jun 2026) | read 9 Dec 2026`,
        `${AIM} | AIM citing Zinnov: Pune GCC workforce about 306.8k, near 13% of India's; employer names; AI-first share of new mandates (19 Jun 2026) | read 9 Dec 2026`,
        `${PM_ACN} | Accenture GCC, Phoenix Millennium Towers, Baner: AI and data roles among likely hires (1 May 2026) | read 9 Dec 2026`,
        `${PN_CM} | Fadnavis at GCCPros summit: Pune ranked second for GCC office space in 2025 (article 11 Aug 2026) | read 9 Dec 2026`,
        `${HYRING} | Hyring India Salary Model 2026, AI engineer, Pune: median ₹17.9 LPA, fresher ₹7.5-12.2 LPA, senior ₹30.4-46.5 LPA (updated 27 Nov 2026) | read 9 Dec 2026`,
        `${TAGGD} | Taggd role-wise pay bands, shown in the shared course table | via the Bangalore AI page, 2 Dec 2026`,
        "seo-plan/data/serp-google.json | People Also Ask for \"ai course in pune\": fees, which AI course, is AI a high paid job | 4 Dec 2026",
        `in.indeed.com/Artificial-Intelligence-jobs-in-Pune,-Maharashtra | Indeed India: about 700 AI vacancies in Pune (live count); Atlas Copco, BMC Software, SIMULIA, Techknomatic, Accenture, Aera Technology on page one | read 9 Dec 2026`,
        `${AP_HYUNDAI} | Hyundai Talegaon plant opened 14 Oct 2026; AI-based quality inspection and predictive maintenance | read 9 Dec 2026`,
        `${AP_JSW} | JSW Motors and Tata Elxsi Pune technology centre: ML analytics for diagnostics and predictive maintenance (24 Apr 2026) | read 9 Dec 2026`,
        `${TRAK_L3} | Metro Line 3, Maan-Hinjewadi to Shivajinagar, 23 km, opened 4 Nov 2026 with 17 of 23 stations; District Court interchange (1 Nov 2026) | read 9 Dec 2026`,
        `${AIM} | (re-read) Zinnov: 478+ GCC units, 20,000+ automotive professionals, 65% of GCC talent in software/internet, BFSI, automotive; Eaton, Harman, Faurecia named | read 9 Dec 2026`,
        `${KPMG} | (re-read) GCCs from 30+ countries in 20+ industries; ~2,00,000 graduates a year incl. ~90,000 STEM | read 9 Dec 2026`,
        `${KPIT_CES} | KPIT agentic AI suite for vehicle software at CES 2026: GenAI with Microsoft Foundry for model orchestration, evaluation and policy guardrails (6 Jan 2026) | read 10 Dec 2026`,
        `${KPIT_WIKI} | KPIT Technologies: headquartered in Pune; ER&D services to automotive companies | read 10 Dec 2026`,
        `${PSL_WIKI} | Persistent Systems: "an Indian multinational technology company based in Pune" | read 10 Dec 2026`,
        `${PSL_FDE} | Persistent Forward Deployed Engineering program: engineers inside client firms build, deploy and run enterprise AI; multi-agent systems on Microsoft Foundry; HR, finance, supply chain, customer service, software development (1 Dec 2026) | read 10 Dec 2026`,
        `${PSL_Q2} | Persistent Q2 FY27 revenue $487.6M, +20.0% YoY; AI agents for a leading US bank (15 Oct 2026) | read 10 Dec 2026`,
        `${INC42} | Inc42 Top 30 funded SaaS startups in Pune (2026): Icertis, contract management, $566 Mn raised, $1 Bn+ valuation (no article date shown) | read 10 Dec 2026`,
        `${ICERTIS} | Icertis Connect 2026 "Agents of Impact" (11 Jun 2026); Vera agents: agent-driven drafting, redlining, playbook creation; obligation tracking (company's own description) | read 10 Dec 2026`,
        `${ZINNOV} | Zinnov: BFSI GCC units Bengaluru 80, Mumbai 56, Hyderabad 51, Pune 36 (fourth), Chennai 35 (16 Jun 2026) | read 10 Dec 2026`,
        `${AIM} | (re-read for the demand table) Cummins, Eaton, John Deere, BNY Mellon, American Express named with Pune operations | read 10 Dec 2026`,
        `${AP_HYUNDAI} | (re-read for the demand table) Talegaon plant: AI-based quality inspection, predictive maintenance, E-FOREST digital factory platform | read 10 Dec 2026`,
        `${AP_JSW} | (re-read for the demand table) JNEXT JSW NextGen Technology Center, Pune: ML analytics for diagnostics and predictive maintenance (24 Apr 2026) | read 10 Dec 2026`,
        `${PM_ACN} | (re-read for the demand table) Accenture Baner GCC: "Artificial intelligence and data science" among likely hiring areas (1 May 2026) | read 10 Dec 2026`,
    ],
};
export const applyPuneAi = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
