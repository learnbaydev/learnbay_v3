import { FDE_CENTRES } from "../../pilot/fde-centres";
import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES, FDE_PAGES } from "../links";
/**
 * AI Course in Delhi NCR: the live URL /datascience/delhi/artificial-intelligence-ai-course-training-delhi, which already
 * ranks around position 5-9 for "AI course in Delhi" (plan C6). Retitled with care: "AI Course in Delhi" stays first in
 * the title, and "Best" moves to the Delhi AI blog (/blogs/best-ai-courses-in-delhi). The URL and indexing stay as they
 * are. Sells the GenAI and Agentic AI Master Program (course-ai.ts). Centre: Noida Sector 3 (FDE_CENTRES.delhi).
 *
 * Keywords (Semrush India, Keyword Owners sheet, 10,430/month): AI course in Delhi, AI courses in Delhi, artificial
 * intelligence course in Delhi, AI training in Delhi, AI institute in Delhi, AI classes in Delhi, AI ML course in Delhi,
 * AI course fees in Delhi, AI and ML course in Delhi, AI course in Noida, AI course in Gurgaon. Noida and Gurgaon are
 * covered inside this page (plan section 8: no separate AI pages for them).
 *
 * Live page claims (data/datascience__delhi__artificial-intelligence-ai-course-training-delhi.json, read 9 Dec 2026):
 * CARRIED
 * - IBM and Microsoft collaboration and certificates: kit certificates (IBM, Microsoft, IIT Patna, capstone).
 * - 1:1 doubt sessions; live question-and-answer sessions: modes (weekday card).
 * - "Job-ready with interview support", CV and portfolio help, CV sent to firms, mock interviews like real MNC rounds,
 *   assured interviews: placement bullets (assured AI job interviews, referrals to 350+ hiring partners).
 * - "Designed for professionals": who cards.
 * - 350+ MNCs and startups (hiring partners): kit stats and placement bullets.
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail): kit keeps
 *   the live page's elective list; domain intro says electives are part of the program.
 * - Blended / hybrid mode (online theory, classroom for project work): optional classroom labs at Noida Sector 3.
 * - Live MNC and capstone projects; group projects with an assigned project mentor: why intro and cards.
 * - Beginner-friendly, special help for non-programmers: who cards and fit (kit: Python from zero, extra mentor support).
 * - No-cost / 0% interest EMI up to 12 months, and the 0% interest loan option: local fee FAQ.
 * - Flexi Pass (1-3 years; 3 years for this program), attend sessions with different mentors: modes and cards.
 * - ₹1,59,000 + 18% GST, upto 25% scholarship on profile review: kit fee block, answer, FAQ.
 * - 400 live hours (the "advanced" track): 400+ live hours.
 * - Tools named (NumPy, Pandas, Matplotlib, deep learning, TensorFlow): kit tool groups and syllabus.
 * - Group discount, job assistance eligibility (70%), 1-year job assistance, refund policy: shared questions, answered on
 *   the AI course in India hub (AI_COURSE.coreFaq), linked from this page's FAQ.
 * - Alumni stories (hike figures), reviews, support block, phone and email: kept by the kit from the live data.
 * LEFT OUT
 * - H1 "For Managers and Leaders", hero lede "data science manager/leader within 11 to 13 months", duration 9-13 months:
 *   these described a different program (Data Science and AI for Managers and Leaders); this page sells the 9-month
 *   GenAI and Agentic AI Master Program. That program is still linked from the kit's programs list.
 * - The list of five programs, fee range ₹1,20,000-1,59,000, per-program capstone counts (1-3), project counts (8/12/15),
 *   per-program elective limits, 200+ hour foundation track: facts of other programs, not this one.
 * - "Total refund of your AI course expenses if you do not get hired within six months": not a term of this program
 *   (placement assistance with assured interviews; refunds follow the published refund policy, and the page states no
 *   course can guarantee a job). Flagged for the client to confirm.
 * - "Over 10,000 students have completed our AI course": could not be verified for this program; the site-wide claim
 *   35,000+ learners since 2015 is shown instead. Flagged for the client.
 * - "15-20% scholarship for early birds": replaced by the current up to 25% scholarship on profile review.
 * - "Additional 6-8 hours of basic programming sessions": the hour figure is the old program's; this program's Module 1
 *   starts with Python basics and adds extra mentor support (kept).
 * - Old project cards (Samsung, IBM HR, Amazon, BMW): replaced by the program's own capstones (course-ai.ts).
 * - "Robotics Engineer" role, "change your mentor" FAQ: not part of this program's published terms.
 * - Meta title "Best Artificial Intelligence Course in Delhi": "best" belongs to the Delhi AI blog (plan C6).
 */
// Sources, each read on 9 Dec 2026
// Business Today, 18 Feb 2026, CBRE Research on 64,500+ AI-tagged Naukri listings: Delhi-NCR 24.8%, Bengaluru 25.4%,
// together over half; NCR demand led by consulting, fintech, healthcare and public-sector work; CBRE expects NCR AI hiring
// to widen into marketing, communications and consulting
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// Analytics India Magazine, 8 Jul 2026: Noida about 200-250 GCC companies; Adobe, Oracle, Samsung, HCL, Tech Mahindra,
// Wipro, Coforge and Genpact named; Uttar Pradesh target of 500 GCCs by 2031
const AIM_NOIDA = "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/";
// Business Today, 1 Jul 2026, foundit Insights Tracker: 64% of new GCC roles in 2026 need AI, data science or automation
// skills; Delhi NCR 8% of GCC hiring
const FOUNDIT = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Indeed India, live counts on 9 Dec 2026: "400" AI vacancies in Gurugram (Genpact, KPMG, Citi among employers), "400" in
// Noida (Siemens, EXL among employers), "100" in Delhi (Wipro, KPMG, Data Security Council of India among employers)
const INDEED_GGN = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_NOIDA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_DEL = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Hyring India Salary Model 2026, AI engineer, Delhi (updated 27 Nov 2026, read 9 Dec 2026): median ₹17.9 LPA; 10th-25th
// ₹7.5-12.2 LPA; 25th-75th ₹12.2-30.4 LPA; 75th-90th ₹30.4-46.5 LPA; a model estimate (job family, seniority, city multiplier)
const HYRING_DEL = "https://hyring.com/jobseeker-toolkit/salary/ai-engineer-salary-in-delhi";
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// uniqueness pass, each read on 9 Dec 2026
// JLL, Delhi NCR Grade A office, Q2 2026 (published 14 Aug 2026): net absorption 2.04 mn sq ft (up 39% q-o-q); Gurgaon 56%,
// Noida 30%; NH-8, Noida Expressway, Golf Course Extension and SBD Delhi 71%; leasing: flexible operators 41%, consulting
// 18%, IT/ITeS 13%
const JLL_Q2 = "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/";
// Analytics India Magazine, 26 Jun 2026: Haryana GCC Policy 2026, 100+ new GCCs and 30,000+ jobs over five years, higher
// benefits outside Gurugram and in transit-oriented zones, Faridabad, Sonipat-Kundli and Panchkula named, AI sandbox
const AIM_HARYANA = "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution";
// News On AIR, 30 Jan 2026: India-AI Impact Summit 2026, Bharat Mandapam, New Delhi, 16-20 Feb 2026, seven themes incl.
// Human Capital and Safe and Trusted AI
const AIR_SUMMIT = "https://www.newsonair.gov.in/india-ai-impact-summit-2026-to-be-held-at-bharat-mandapam";
// Indeed India, first results pages on 9 Dec 2026: Gurugram (Citi "Generative AI and Agentic AI Developer", KPMG "Assistant
// Manager - Gen AI", Genpact "AI Engineer", Accenture "AI / ML Engineer"); Noida (Siemens "Agentic AI Developer", EXL "Gen AI
// Developer" and "Gen AI - Delivery Lead", HCLTech "RPA Developer"); Delhi (Wipro "AI Integration Engineer L3", Data Security
// Council of India "AI/ML Engineer", Mindrops "AI Engineer (Chatbots & AI Agents)")
// audit pass (projects by local demand), each read on 10 Dec 2026; market facts, never Learnbay outcomes
// Inc42, 2 Dec 2026: Eternal (Zomato's parent) opens its in-house enterprise AI platform Ether; 3,363 employees across 92
// teams have built apps, workflows and AI agents on it since March; 15,000+ employees use them
const INC42_ETHER = "https://inc42.com/buzz/eternal-launches-enterprise-ai-platform-ether/";
// The Realty Today, 23 Jan 2026: Eternal leases about 2,78,249 sq ft over seven floors at Intellion Park, Sector 59, Gurugram
const REALTY_ETERNAL = "https://therealtytoday.com/news/commercial/zomato-parent-firm-eternal-ltd-seals-one-of-ncrs-largest-tech-office-leases-with-278-lakh-sq-ft-in-gurugram/";
// TelecomTalk, 9 Nov 2026: Airtel's in-house AI agent platform Agent Bridge (Q2 FY27 call); AI decides when radio equipment
// sleeps; field engineers use AI tools on phones; early uses incl. call-centre bots and video KYC
const TT_AIRTEL = "https://telecomtalk.info/bhartiairtel-builds-agent-ai-platform-gpu-capacity/1013766/";
// getmereferred listing, posted 19 Feb 2026: Airtel Digital, Gurugram, "Head - Agentic AI": agentic AI platform with
// autonomous agents, workflow orchestration, multimodal AI, vector memory; LLMs, RAG, Kubernetes, MLOps
const AIRTEL_JOB = "/images/job-posts/getmereferred-job-listing-head-agentic-ai-airtel-digital-gurugram-5-to-10-years-expe.webp";
// The Hans India, Gurugram dateline 13 May 2026: ixigo's AI-native app; TARA handles cancellations and refunds; background
// agents monitor flights, alert users to delays and help with refunds; English, Hindi and Hinglish
const HANS_IXIGO = "https://www.thehansindia.com/business/ixigo-reimagines-travel-with-a-fully-ai-native-app-reinvents-tara-as-a-multimodal-ai-assistant-and-introduces-agentic-travel-flows-1075258";
// Storyboard18, 23 Jan 2026: ixigo's AI handled about 150,000 calls between 1 and 9 Dec 2025 (IndiGo disruption), close to
// 90% of voice calls in December, 3.81 million queries in Q3 FY26 (company figures)
const SB18_IXIGO = "https://www.storyboard18.com/brand-marketing/ixigo-relied-on-ai-tools-to-manage-indigo-disruption-says-company-88192.htm";
// apna listing (no posting date shown): KPMG India Services LLP, Gurugram, "Assistant Manager - Gen AI": LLMs, RAG pipelines,
// embeddings, vector databases, summarisation, classification, entity recognition, semantic search, AI microservices, MLOps,
// Azure ML / SageMaker / Vertex AI; minimum 5 years
const KPMG_JOB = "/images/job-posts/apna-job-gurgaon-assistant-manager-gen-ai.webp";
// Digital India Corporation careers, Software/IT page 1: MyGov "AI Expert" (Delhi office, 26 Nov 2026); NeGD AI/ML Lead (4),
// MLOps Engineer, MLOps Lead, AI Safety Researcher, Principal Architect - AI (27 Oct 2026); AI/ML Engineer (6) and Data
// Scientist (4) (23 Oct 2026)
const DIC_JOBS = "/images/job-posts/dic-mygov-ai-expert-delhi.webp"; // our own screenshot, no job-board link (client, 17 Dec 2026)
const DELHI_BLOG = "/blogs/best-ai-courses-in-delhi";
export const AI_DELHI_CITY = {
    course: "ai",
    place: "delhi",
    slug: "artificial-intelligence-ai-course-training-delhi",
    city: "Delhi NCR",
    key: "delhi",
    locality: "Noida",
    region: "Uttar Pradesh",
    centre: { ...FDE_CENTRES.delhi },
    // 56 characters, head term first, no "Best"
    title: "AI Course in Delhi NCR - Noida Classroom Labs - Learnbay",
    // 152 characters, 896px at 13px
    description: "AI course in Delhi NCR: 9 months and 400+ live hours of GenAI, AI agents and ML, optional Noida labs, IBM and IIT Patna certificates. From ₹7,999/month.",
    ogDescription: "Live AI and ML training for Delhi, Noida and Gurugram professionals: GenAI, RAG and AI agent projects, optional classroom labs in Noida Sector 3, placement assistance, and certificates from IBM, Microsoft and IIT Patna.",
    keywords: [
        "AI course in Delhi",
        "AI courses in Delhi",
        "artificial intelligence course in Delhi",
        "AI training in Delhi",
        "AI institute in Delhi",
        "AI classes in Delhi",
        "AI ML course in Delhi",
        "AI course fees in Delhi",
        "AI and ML course in Delhi",
        "AI course in Noida",
        "AI course in Gurgaon",
    ],
    updated: "2026-12-10",
    h1: "AI Course in Delhi NCR",
    // FDE Delhi ends "for Working Engineers"
    h1Span: "with Live Projects and Placement Support",
    // NCR localities with PINs, taken from the Delhi FDE page's verified list (India Post or two agreeing directories, 4 Dec 2026)
    areas: [
        "Connaught Place [110001]", "Karol Bagh [110005]", "Hauz Khas [110016]", "Saket [110017]", "Nehru Place [110019]", "Okhla Industrial Area [110020]",
        "Lajpat Nagar [110024]", "Jasola Vihar [110025]", "Rajouri Garden [110027]", "Pitampura [110034]", "Netaji Subhash Place [110034]", "Vasant Kunj [110070]",
        "Janakpuri [110058]", "Dwarka Sector 6 [110075]", "Rohini [110085]", "Mayur Vihar Phase 1 [110091]", "Laxmi Nagar [110092]", "Preet Vihar [110092]",
        "Noida Sector 3 [201301]", "Noida Sector 15 [201301]", "Noida Sector 16 [201301]", "Noida Sector 18 [201301]", "Noida Sector 63 [201301]",
        "Noida Sector 62 [201309]", "Noida Sector 125 [201313]", "Noida Sector 132 [201304]", "Noida Sector 142 [201305]", "Knowledge Park I [201310]",
        "Pari Chowk [201310]", "DLF Cyber City [122002]", "Golf Course Road [122002]", "MG Road Gurgaon [122002]", "Sohna Road [122018]", "Udyog Vihar [122016]",
        "IMT Manesar [122052]", "Indirapuram [201014]", "Vaishali [201019]", "Raj Nagar Extension [201017]", "NIT Faridabad [121001]",
    ],
    reviewShuffle: 31,
};
const C = AI_DELHI_CITY;
const COPY = {
    hero: {
        eyebrow: "AI & ML Program · Live Online + Noida Labs",
        lede: [
            "Learnbay's ",
            k("AI course in Delhi NCR"),
            " is built for working professionals and graduates across Delhi, Noida and Gurugram. Every class is live, so you can ask as you learn, and the Noida lab is open for days you would rather build in person.",
        ],
    },
    answer: "Learnbay's AI course in Delhi NCR is the GenAI and Agentic AI Master Program: 9 months and 400+ live hours on Python, ML, generative AI and AI agents. Teaching is live online, with optional classroom labs at Noida Sector 3. It costs ₹1,59,000 + GST (EMI from ₹7,999/month). It also awards IBM, Microsoft and IIT Patna certificates, plus placement assistance.",
    about: {
        h2: "About the AI Course in Delhi NCR",
        intro: [
            "You learn in live batches from home or office, anywhere in NCR. Then, when a project needs a whiteboard and a mentor beside you, the Noida centre runs optional lab sessions. In the end, your portfolio holds three working builds:",
        ],
        outcomes: [
            { icon: "rocket", title: "A deployed GenAI product", body: "Hosted on Azure or AWS, so it is ready to demo in your next interview." },
            { icon: "brain", title: "A policy and contract Q&A bot", body: "Answers drawn from policy or contract files through retrieval, then tested for invented replies." },
            { icon: "zap", title: "A multi-agent workflow", body: "Agents that plan, call tools and then close a business task on their own." },
        ],
        note: [
            k("Why now:"),
            " Delhi NCR carries 24.8% of the AI-tagged job ads on Naukri, a whisker behind Bengaluru's 25.4% (",
            src("CBRE Research, Feb 2026", CBRE),
            "). CBRE also ties NCR demand to consulting, fintech, healthcare and public-sector work.",
        ],
        careerH2: "Does an AI Career Pay Off in Delhi NCR in 2027?",
        career: [
            [
                "For people who can show working projects, yes. In fact, Bengaluru and Delhi NCR together hold more than half of all AI job ads in India. CBRE also expects NCR's AI hiring to spread into marketing, communications and consulting teams (",
                src("CBRE Research, Feb 2026", CBRE),
                ").",
            ],
            [
                "Capability centres also add steady demand. Noida alone has roughly 200-250 GCCs (",
                src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                "). Meanwhile, 64% of new GCC roles in India this year asked for AI, data science or automation skills (",
                src("foundit, via Business Today, Jul 2026", FOUNDIT),
                ").",
            ],
            ["Just starting out? First read ", link("what generative AI is", "/blogs/generative-ai-complete-guide"), ", then follow the ", link("GenAI learning path, step by step", "/blogs/step-by-step-generative-ai-learning-path"), "."],
        ],
        stats: [
            { value: "24.8%", label: "of India's AI job ads are in Delhi NCR (CBRE)" },
            { value: "200-250", label: "GCCs based in Noida (Analytics India Magazine)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} CBRE and Analytics India Magazine figures describe the market, not Learnbay outcomes.`,
    },
    local: {
        h2: "Learning AI Across Delhi NCR: Hubs, Hiring and Your Week",
        blocks: [
            {
                k: "p",
                r: [
                    "NCR is three job markets tied together by one metro network. Gurugram, Noida and Delhi each hire for AI in their own way. Still, classes are live online, so you can train for any of them from home.",
                ],
            },
            { k: "h3", t: "Three Office Belts, Three Kinds of AI Work" },
            {
                k: "p",
                r: [
                    "Of the office space NCR absorbed from April to June 2026, Gurgaon took 56% and Noida 30%. In fact, four corridors, NH-8, Noida Expressway, Golf Course Extension and Delhi's secondary business district, made up 71% (",
                    src("JLL, Aug 2026", JLL_Q2),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Meanwhile, flexible workspace operators signed 41% of that quarter's leasing, consulting firms 18% and IT and ITeS companies 13%, the same JLL report shows."],
            },
            {
                k: "ul",
                items: [
                    [
                        k("Gurugram:"),
                        " banks, consulting and audit firms, and capability centres. Citi, KPMG, Genpact and Accenture all had AI openings there on 9 December 2026 (",
                        src("Indeed, Dec 2026", INDEED_GGN),
                        "). So expect document intelligence, risk models and client-facing GenAI tools.",
                    ],
                    [
                        k("Noida:"),
                        " product engineering and IT services, led by Adobe, Oracle, Samsung, HCL, Tech Mahindra, Wipro, Coforge and Genpact (",
                        src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                        "). As a result, platform, data and agent engineering lead the work.",
                    ],
                    [
                        k("New Delhi:"),
                        " policy, public bodies and research. For example, the India-AI Impact Summit was set for Bharat Mandapam, 16 to 20 February 2026, with Safe and Trusted AI and Human Capital among its seven themes (",
                        src("News On AIR, Jan 2026", AIR_SUMMIT),
                        ").",
                    ],
                ],
            },
            { k: "h3", t: "AI Openings Listed Across NCR on 9 December 2026" },
            {
                k: "table",
                caption: "Indeed snapshot, 9 Dec 2026: counts and sample titles from page one (market data that changes daily)",
                head: ["Hub", "AI vacancies listed", "Sample titles and employers"],
                rows: [
                    ["Gurugram", ["About 400 (", src("Indeed", INDEED_GGN), ")"], "Generative AI and Agentic AI Developer at Citi; Assistant Manager, Gen AI at KPMG; AI Engineer at Genpact; AI/ML Engineer at Accenture"],
                    ["Noida", ["About 400 (", src("Indeed", INDEED_NOIDA), ")"], "Agentic AI Developer at Siemens; Gen AI Developer and Gen AI Delivery Lead at EXL; RPA Developer at HCLTech"],
                    ["Delhi", ["About 100 (", src("Indeed", INDEED_DEL), ")"], "AI Integration Engineer at Wipro; AI/ML Engineer at the Data Security Council of India; chatbot and agent engineer at Mindrops"],
                ],
            },
            {
                k: "p",
                r: [
                    "Look at the words those titles share: generative, agentic, integration, delivery. In other words, NCR employers want people who can fit LLMs and agents into systems that already run. That is also the order in which this course teaches them.",
                ],
            },
            {
                k: "note",
                r: ["A listing is not a Learnbay hiring partner or a placement result. The counts also include roles outside this course's scope, such as AI trainers and school teachers."],
            },
            { k: "h3", t: "Gurugram's Consumer Apps Are Building Agents In-House" },
            {
                k: "p",
                r: [
                    "Delhi NCR's consumer platforms now build their own agent tooling. Eternal, the parent of Zomato and Blinkit, opened its in-house Ether platform to other enterprises in December 2026 (",
                    src("Inc42, Dec 2026", INC42_ETHER),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Since March, 3,363 Eternal employees across 92 teams have built apps, workflows and AI agents on it, Inc42 reports. More than 15,000 staff now use what they built, so agent work is no longer a side project there."],
            },
            {
                k: "p",
                r: [
                    "The company is also growing its Gurugram base. It leased about 2.78 lakh sq ft across seven floors at Intellion Park, Sector 59 (",
                    src("The Realty Today, Jan 2026", REALTY_ETERNAL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Travel apps tell a similar story. ixigo's May 2026 relaunch, datelined Gurugram, put its TARA assistant at the centre. Its background agents watch flights, flag delays and then help with refunds after cancellations (",
                    src("The Hans India, May 2026", HANS_IXIGO),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "That work was tested under pressure. During the airline disruption of 1 to 9 December 2025, ixigo says its AI took about 150,000 calls, and close to 90% of voice calls that month (",
                    src("Storyboard18, Jan 2026", SB18_IXIGO),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Those are company figures, not audited results. Even so, they show why NCR travel and delivery teams ask candidates about tool calling, escalation rules and Hindi or Hinglish replies."],
            },
            { k: "h3", t: "Telecom AI on the Delhi-Gurugram Axis" },
            {
                k: "p",
                r: [
                    "Airtel is the clearest telecom signal in NCR. On its September-quarter call, the company described Agent Bridge, an in-house platform for putting AI agents into customer services and internal operations (",
                    src("TelecomTalk, Nov 2026", TT_AIRTEL),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Its AI already decides when radio equipment can sleep to save power. Field engineers also use AI tools on their phones for broadband installs, and call-centre bots and video KYC were among the first uses."],
            },
            {
                k: "p",
                r: [
                    "Hiring follows the platform. A February 2026 post for Head - Agentic AI at Airtel Digital in Gurugram asked for LLMs, RAG, vector databases, Kubernetes and MLOps (",
                    src("job listing, Feb 2026", AIRTEL_JOB),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["That is a senior role, of course. However, the same skills, scaled down, sit in the agentic AI and LLMOps modules, and the telecom capstone asks you to trace an outage to its root cause."],
            },
            { k: "h3", t: "State Policy Is Pulling Capability Centres Outward" },
            {
                k: "p",
                r: [
                    "Haryana's GCC Policy 2026 aims for 100+ new capability centres and 30,000+ jobs over five years. Benefits are richer outside Gurugram and in transit-oriented zones, with Faridabad, Sonipat-Kundli and Panchkula named (",
                    src("Analytics India Magazine, Jun 2026", AIM_HARYANA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The policy also proposes an AI sandbox in which government, startups, enterprises and researchers co-develop applications for public-sector problems."],
            },
            {
                k: "p",
                r: [
                    "Across the Yamuna, meanwhile, Uttar Pradesh is aiming for 500 GCCs by 2031, Lucknow and Kanpur included. Its 2024 GCC policy offers a full stamp duty exemption and capital subsidies of up to ₹25 crore (",
                    src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["In short, AI work is spreading past Cyber City and Sector 62. So learners in Faridabad, Greater Noida or Sonipat can train online now and be ready if centres open nearer home."],
            },
            { k: "h3", t: "A Working Week for an NCR Learner" },
            {
                k: "p",
                r: ["Long NCR commutes are the reason this course never asks you to travel for a class. Instead, you need a laptop, a steady connection and two fixed slots in your week."],
            },
            {
                k: "table",
                caption: "Fitting the course around an NCR job",
                rowHeads: 1,
                head: ["", "Weekday batch", "Weekend batch"],
                rows: [
                    ["Class times", "Mon-Thu, 8:00-10:30 PM IST", "Sat-Sun, 8:00 AM-12:00 PM IST"],
                    ["Weekly live time", "Around 10 hours", "Around 8 hours"],
                    ["Build time", "Saturday afternoon or Sunday", "Tuesday and Thursday evenings"],
                    ["Lab days", "Saturday slots at Noida Sector 3", "After the Saturday class, booked ahead"],
                    ["Good for", "Gurugram and Noida day-shift staff", "People on US-hour shifts or with weekday travel"],
                ],
            },
            {
                k: "ul",
                items: [
                    ["Still at the office at 8 PM? A quiet meeting room and headphones are enough to join live."],
                    ["Working US hours? Then the weekend batch keeps class clear of late-night client calls."],
                    ["Missed a session for a client escalation? Your 3-year Flexi Pass then lets you take that topic again in a later live batch."],
                    ["Road closures and waterlogged streets never cancel an online class, so your study week stays on track."],
                    ["Projects run in small groups with an assigned project mentor, so pair up with learners whose hours match yours."],
                ],
            },
            { k: "h3", t: "Reaching the Noida Sector 3 Lab by Metro" },
            {
                k: "p",
                r: ["You travel only for optional lab or counselling visits. Even so, the route is simple: the centre is in Sector 3, Noida, within reach of the Sector 15 and Sector 16 stops on the Blue Line."],
            },
            {
                k: "ul",
                items: [
                    [k("From Dwarka, Janakpuri or Karol Bagh:"), " stay on the Blue Line the whole way."],
                    [k("From Gurugram:"), " take the Yellow Line to Rajiv Chowk, then the Blue Line towards Noida."],
                    [k("From Faridabad:"), " ride the Violet Line to Mandi House, then switch to the Blue Line."],
                    [k("From Greater Noida:"), " the Aqua Line runs to Noida Sector 51; then walk across to Sector 52 on the Blue Line."],
                    [k("From Ghaziabad, Vaishali or Indirapuram:"), " board the Blue Line branch at Vaishali, then change at Yamuna Bank for Noida."],
                    [k("From South Delhi:"), " the Magenta Line meets the Blue Line at Botanical Garden, two stops from Sector 16."],
                ],
            },
            { k: "p", r: ["Book your slot before you set out, so a mentor and a desk are ready when you arrive."] },
            { k: "h3", t: "Weekday or Weekend: Choosing a Batch in NCR" },
            {
                k: "p",
                r: ["Both batches share one syllabus, one mentor pool and one set of projects. So the right pick depends on how your NCR week is actually shaped:"],
            },
            {
                k: "ul",
                items: [
                    [k("Choose weekday evenings"), " if you leave a Gurugram or Noida office by 7 PM most days and like steady, shorter sessions."],
                    [k("Choose weekend mornings instead"), " if client calls run late, you travel between cities midweek, or you work US hours."],
                    [k("Switch later"), " if a new project or role changes your hours; the Flexi Pass still keeps every live batch open to you for three years."],
                    [k("Plan lab days"), " around Saturdays, when either batch can add a booked session at Sector 3."],
                ],
            },
            { k: "h3", t: "Three NCR Learner Paths" },
            {
                k: "p",
                r: ["Read these stories as illustrations. They show how the course can fit different NCR lives:"],
            },
            {
                k: "cards",
                items: [
                    { icon: "briefcase", title: "Gurugram consulting analyst", body: "Takes the weekend batch around client weeks, picks the BFSI elective, then builds a proposal-drafting RAG tool." },
                    { icon: "cpu", title: "Noida software developer", body: "Joins weekday evenings, leans on the agentic and LLMOps modules, then deploys a multi-agent support workflow." },
                    { icon: "brain", title: "Fresh graduate in Ghaziabad", body: "Starts Python from zero, uses 1:1 doubt sessions and Saturday labs, and finally builds a grievance-routing agent." },
                ],
            },
            { k: "h3", t: "Where NCR Learners Join From" },
            {
                k: "cards",
                items: [
                    { icon: "briefcase", title: "Gurugram", body: "Cyber City, Golf Course Road and Udyog Vihar, with consulting, banking and GCC teams." },
                    { icon: "cpu", title: "Noida and Greater Noida", body: "Sector 62, Sector 125 and the Expressway, where product and IT service firms cluster." },
                    { icon: "layers", title: "South Delhi", body: "Saket, Nehru Place, Okhla and Jasola office staff and startup teams." },
                    { icon: "users", title: "West Delhi", body: "Dwarka, Janakpuri and Rajouri Garden sit on the Blue Line, so the lab is one ride away." },
                    { icon: "zap", title: "Ghaziabad side", body: "Indirapuram, Vaishali and Raj Nagar Extension, a short hop from Noida." },
                    { icon: "rocket", title: "Faridabad and Manesar", body: "Industrial belts where engineers bring AI into plant, supply chain and quality work." },
                ],
            },
            { k: "h3", t: "Project Ideas Shaped by NCR Industries" },
            {
                k: "p",
                r: ["Your capstones follow the program's own briefs. Beyond them, though, these ideas match what NCR employers deal with every day:"],
            },
            {
                k: "ul",
                items: [
                    [k("Hindi-English collections assistant:"), " a voice agent for a fintech lender that reminds borrowers of dues in their chosen language, then logs each call outcome."],
                    [k("Consulting proposal drafter:"), " a RAG tool that pulls past case studies, then writes a first proposal for a partner to edit."],
                    [k("Citizen grievance router:"), " an agent that reads public complaints, tags the department and drafts a reply; a person still approves each one."],
                    [k("Bank policy checker:"), " a compliance assistant that compares a new product note with internal policy and flags gaps for a reviewer."],
                    [k("E-commerce returns agent:"), " a multi-agent flow that checks the order, the item photo and the refund rule before it acts."],
                    [k("Claims summariser:"), " an LLM pipeline for insurance or health claims, monitored for cost and accuracy once deployed."],
                ],
            },
            { k: "note", r: ["These are ideas for your own portfolio. They are not past learner projects, client engagements or employer briefs."] },
            { k: "h3", t: "Fresh Signals from the NCR Market" },
            {
                k: "p",
                r: ["A few 2026 numbers show the region adding capacity, not just holding steady. Each comes from a public report; none, however, is a Learnbay result:"],
            },
            {
                k: "ul",
                items: [
                    [
                        k("Office demand:"),
                        " NCR's Grade A net absorption reached 2.04 million sq ft in April to June 2026, 39% above the previous quarter, on a total stock of 167.2 million sq ft (",
                        src("JLL, Aug 2026", JLL_Q2),
                        ").",
                    ],
                    [
                        k("Uttar Pradesh deals:"),
                        " the Chief Minister signed MoUs worth ₹50,000 crore at a June event, and Invest UP also tied up with TeamLease to help new GCCs hire (",
                        src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                        ").",
                    ],
                    [
                        k("Talent supply:"),
                        " Uttar Pradesh produces more than 2,00,000 STEM graduates a year, the same report quotes an industry founder as saying.",
                    ],
                    [
                        k("Haryana support:"),
                        " R&D help of up to ₹50 crore for large projects, and a capacity-building subsidy of up to 120% of average gross monthly salary, linked to local hiring (",
                        src("Analytics India Magazine, Jun 2026", AIM_HARYANA),
                        ").",
                    ],
                ],
            },
            {
                k: "p",
                r: ["Overall, these point to more capability centres needing engineers who can build, deploy and govern AI. That is also the arc this course follows, from Python to responsible AI."],
            },
            { k: "h3", t: "Do You Need to Leave NCR for AI Work?" },
            {
                k: "p",
                r: [
                    "No. In fact, Delhi NCR and Bengaluru sit almost level, at 24.8% and 25.4% of India's AI job ads, and between them hold over half the total (",
                    src("CBRE Research, Feb 2026", CBRE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Staying also keeps your network intact: the managers and clients you already know in Gurugram or Noida are the first people to show a finished AI project to."],
            },
            { k: "h3", t: "Electives for NCR Sectors" },
            {
                k: "p",
                r: ["Industry electives are part of the program, so pick the one nearest your current or target employer:"],
            },
            {
                k: "ul",
                items: [
                    [k("BFSI:"), " for Gurugram bank, insurer and fintech teams, and Noida collections platforms."],
                    [k("Healthcare:"), " for hospital chains, health insurers and health-tech product teams."],
                    [k("Supply chain, e-commerce and retail:"), " for marketplace, logistics and consumer brand roles."],
                    [k("Manufacturing:"), " for engineers in Manesar, Faridabad and Greater Noida plants."],
                    [k("Energy, oil and gas:"), " for people working with power utilities and public-sector energy firms."],
                ],
            },
            { k: "h3", t: "What Live Online Learning Looks Like from NCR" },
            {
                k: "ul",
                items: [
                    ["A mentor teaches each session live, so you can ask questions on the spot."],
                    ["Stuck after class? Book a 1:1 doubt session instead of waiting for the next lecture."],
                    ["Each batch has 25 seats, so mentor attention stays on your work."],
                    ["Group projects also come with a project mentor of their own."],
                    ["AI Co-Lab connects weekend learners to 30+ AI startups, or you can bring your own project for mentor review."],
                ],
            },
            { k: "h3", t: "Your Nine-Month Route Through the Syllabus" },
            {
                k: "p",
                r: ["Here is the sequence, with each module's length taken from the program syllabus. The exact weeks, however, shift a little with holidays and any topics you retake."],
            },
            {
                k: "ol",
                items: [
                    [k("Induction, 3 days:"), " choose a target role in Gurugram, Noida or Delhi, then tune your profile towards it."],
                    [k("Python for GenAI, 1.5 months:"), " write the code every later module runs on, from loops to Pandas."],
                    [k("Foundation for GenAI, 1 month:"), " build and test classic ML, neural network and NLP models."],
                    [k("Advanced generative AI, 2 months:"), " ground LLMs in documents, then fine-tune them and generate images."],
                    [k("Agentic AI and automation, 1.5 months:"), " give agents tools and roles, then get them to cooperate on a task."],
                    [k("LLMOps and production deployment, 1 month:"), " containerise and serve what you have built, then monitor it."],
                    [k("Ethics, guardrails and responsible AI, 2 weeks:"), " add the controls a regulated client will ask about."],
                ],
            },
            { k: "p", r: ["Finally, the weeks that remain go to your capstone, a portfolio review and mock interviews."] },
            { k: "h3", t: "Which NCR Background Fits Which AI Role" },
            {
                k: "p",
                r: ["Your present job shapes the quickest route. The pairings below are typical starting points, not promises; interviews still turn on what you have built."],
            },
            {
                k: "table",
                caption: "NCR job backgrounds, the AI roles they lead to most naturally, and the modules that carry the move",
                head: ["Today you are", "AI role to aim for", "Modules that carry the move"],
                rows: [
                    ["Consulting or audit analyst in Gurugram", "AI Engineer on client-facing GenAI tools", "Advanced generative AI, responsible AI"],
                    ["Developer at a Noida IT services or product firm", "Generative AI or Agentic AI Engineer", "Advanced generative AI, agentic AI"],
                    ["RPA or QA engineer", "AI Automation Engineer", "Agentic AI and automation"],
                    ["Bank or fintech operations staff", "AI Engineer on collections, KYC or risk work", "Python for GenAI, responsible AI"],
                    ["Cloud, DevOps or support engineer", "MLOps / LLMOps Engineer", "LLMOps and production deployment"],
                    ["Graduate from an NCR college", "Entry-level AI Engineer", "The full sequence, Python first"],
                ],
            },
            { k: "h3", t: "AI Engineer Pay in Delhi: A Model Estimate" },
            {
                k: "p",
                r: [
                    "Hyring's model estimates Delhi's median AI engineer pay at ₹17,90,000 a year (",
                    src("Hyring, updated Nov 2026", HYRING_DEL),
                    "). However, it is built from job family, seniority and a city pay multiplier, not from a survey.",
                ],
            },
            {
                k: "table",
                caption: "Hyring India Salary Model 2026, AI engineer, Delhi (annual CTC, market estimate)",
                head: ["Where you are", "Estimated CTC"],
                rows: [
                    ["Starting out", "₹7,50,000 to ₹12,20,000"],
                    ["The middle of the market", "₹12,20,000 to ₹30,40,000"],
                    ["Senior engineers", "₹30,40,000 to ₹46,50,000"],
                ],
            },
            {
                k: "p",
                r: ["These describe the market, not Learnbay outcomes. Offers in Gurugram, Noida and Delhi also swing with the employer, your experience and the depth of your portfolio."],
            },
            { k: "h3", t: "What a Sector 3 Lab Visit Is For" },
            {
                k: "ul",
                items: [
                    ["Working on a project or capstone with a mentor beside you, rather than over a call."],
                    ["A counselling talk on the syllabus, fees, EMI and batch choice before you enrol."],
                    ["A quiet place to build when home or office is too noisy for focused work."],
                ],
            },
            { k: "h3", t: "Decoding an NCR AI Job Listing" },
            {
                k: "p",
                r: ["NCR posts mix GenAI, agentic, automation and integration titles. So a quick way to judge fit is to read each listing for these signals:"],
            },
            {
                k: "ol",
                items: [
                    [k("Verb in the title:"), " developer and engineer roles build; however, delivery lead and consultant roles also own the client relationship."],
                    [k("Systems named:"), " CRM, core banking, telephony or ERP means integration work, so your LLMOps module counts for a lot."],
                    [k("Shift and travel:"), " US-facing teams in Gurugram and Noida may expect late hours, so weigh that against your weekday batch."],
                    [k("Employer type:"), " a capability centre, a consulting firm, a product startup and a public body each test different things."],
                    [k("Trainer and teacher roles:"), " some AI-titled NCR posts are teaching jobs, so filter them out before you count openings."],
                ],
            },
            { k: "h3", t: "Public-Sector and Policy AI in the Capital" },
            {
                k: "p",
                r: [
                    "Delhi adds a layer other metros lack: government, regulators and public institutions. For instance, the India-AI Impact Summit listed seven themes, among them Inclusion for Social Empowerment and Democratizing AI Resources (",
                    src("News On AIR, Jan 2026", AIR_SUMMIT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Listings also reflect this. On 9 December 2026, Delhi results on Indeed included an AI/ML engineer post at the Data Security Council of India and an information management role at UNHCR (",
                    src("Indeed, Dec 2026", INDEED_DEL),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Public-sector AI puts weight on privacy, explainable answers and human approval. So the responsible AI module, with its guardrails and audit-readiness chapters, is the part of the course that speaks most directly to that work."],
            },
            { k: "h3", t: "Inside Digital India's AI Hiring Notices" },
            {
                k: "p",
                r: [
                    "The government's own digital arm hires for AI as well. On 10 December 2026, the Digital India Corporation careers page listed a MyGov AI Expert post for its Delhi office, posted on 26 November (",
                    src("Digital India Corporation, Dec 2026", DIC_JOBS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The same page carried October notices from the National e-Governance Division. They asked for six AI/ML engineers, four data scientists, four AI/ML leads and an MLOps engineer."],
            },
            {
                k: "p",
                r: ["An AI safety researcher and a principal AI architect were also on the list. Most of those deadlines have now passed, but the mix of roles is the useful part."],
            },
            {
                k: "p",
                r: ["Notice how much of it is about running and checking AI, not only building it. In practice, that maps to two modules here: LLMOps and production deployment, then ethics, guardrails and responsible AI."],
            },
            {
                k: "p",
                r: ["Read each notice for its own terms, such as contract length, experience and location. A notice is a public hiring call, never a Learnbay placement route."],
            },
            { k: "h3", t: "What a Gurugram Consulting GenAI Role Asks For" },
            {
                k: "p",
                r: [
                    "Big 4 firms in Gurugram hire GenAI engineers for client work. Take one KPMG India posting for an Assistant Manager, Gen AI, based in Gurugram and working from the office (",
                    src("KPMG India listing on apna, read Dec 2026", KPMG_JOB),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["It asks for at least five years of experience. Still, its skill list reads like a map of this syllabus, from RAG to deployment:"],
            },
            {
                k: "ul",
                items: [
                    [k("LLMs, RAG pipelines, embeddings and vector databases:"), " the core of the advanced generative AI module."],
                    [k("Summarisation, classification, entity recognition and semantic search:"), " first taught in the NLP chapters, then reused with LLMs."],
                    [k("AI microservices through APIs, plus MLOps:"), " built and shipped in the LLMOps and deployment module."],
                    [k("Azure ML, AWS SageMaker or GCP Vertex AI:"), " the course deploys on Azure and AWS, so two of the three clouds named are covered."],
                ],
            },
            {
                k: "p",
                r: ["A fresher will not walk into that grade, of course. However, a consulting analyst with a few years behind them can aim for the junior version of the same role, especially with a contract-review capstone to show."],
            },
            { k: "h3", t: "Preparing for Gurugram and Noida Interview Panels" },
            {
                k: "p",
                r: ["You get a rebuilt CV, mock rounds modelled on MNC interviews, referrals to 350+ hiring partners and assured AI job interviews. Still, bring these to the table yourself:"],
            },
            {
                k: "ul",
                items: [
                    ["A live demo link and a two-minute story of the business problem behind it."],
                    ["Evidence that your RAG assistant cites its sources and refuses when it does not know."],
                    ["One agent workflow you can explain step by step, including where a person signs off."],
                    ["Monitoring screenshots that show what your deployed app costs to run each day."],
                    ["A project set in BFSI, consulting or public services, the sectors NCR panels know best."],
                ],
            },
            { k: "p", r: ["An offer still depends on you and the employer; no program can guarantee one."] },
            { k: "h3", t: "Planning a Lab Day at Sector 3" },
            {
                k: "ol",
                items: [
                    ["First, message your counsellor with the date and the project you want help on."],
                    ["Next, pick the metro route that suits you from the list above, and allow for peak-hour crowds."],
                    ["Arrive with your notebook, data and code open, so the mentor time goes on the problem."],
                    ["Note the fixes and next steps, then finish the build online in your usual batch."],
                ],
            },
            { k: "h3", t: "Before You Enrol from Delhi NCR" },
            {
                k: "ul",
                items: [
                    ["First, pick the hub you want to work in, Gurugram, Noida or Delhi, then shape your projects around its industries."],
                    ["Check that 8-10 hours a week for nine months fits around your shifts and travel."],
                    ["Next, decide whether you will use the Noida lab, then plan a route from the list above."],
                    ["Book a live demo, then a profile review where any scholarship, up to 25%, is set."],
                    ["Finally, be clear whether you want a new employer or AI work inside your present team."],
                ],
            },
        ],
    },
    modes: {
        h3: "AI Classes in Delhi NCR: Weekday, Weekend or Lab",
        intro: "Pick the slot that suits your office hours, because weekday and weekend learners follow the same modules, mentors and project briefs.",
        weekday: ["About 10 live hours over four evenings", "Live Q&A and 1:1 doubt sessions with mentors", "3-year Flexi Pass: move to a later batch when work piles up"],
        weekend: ["About 8 live hours across Saturday and Sunday", "AI Co-Lab builds with 30+ AI startups", "Bring Your Own Project, reviewed by a mentor"],
        third: ["Coursework stays live online; Noida Sector 3 hosts optional project labs", "Near the Sector 15 and 16 Blue Line metro stations; book ahead"],
    },
    join: {
        h2: "How to Enrol in Learnbay's AI Program from Delhi NCR",
        steps: [
            [k("Attend a demo class:"), " join a live session online or visit the Noida centre, then ask a counsellor about EMI and timings."],
            [k("Take the skill gap test:"), " ten minutes online shows how far you are from the AI role you want, so you know where to start."],
            [k("Get a profile review:"), " a counsellor matches your background to a study plan and also decides any scholarship, up to 25%."],
            [k("Confirm your seat:"), " pick a weekday or weekend batch, then pay ₹1,59,000 + GST at once, or spread it over no-cost EMI starting at ₹7,999 a month."],
        ],
        hours: "Weekday batches meet 8:00-10:30 PM IST, Mon-Thu. Weekend batches meet 8:00 AM-12:00 PM IST, Sat-Sun. Also set aside extra time each week for project builds.",
    },
    why: {
        h2: "Why Delhi NCR Learners Choose Learnbay for AI",
        intro: [
            [
                "Hiring panels in Gurugram and Noida ask to see what you have shipped. So Learnbay's ",
                k("AI training in Delhi"),
                " NCR ends every module with a mentor-reviewed build, and each capstone sets a business problem with a target to hit.",
            ],
            ["Projects run in small groups, and each group gets its own project mentor. Live industry briefs also sit alongside the capstones."],
        ],
        cards: [
            { icon: "rocket", title: "Build, then show", body: "Capstone briefs from industry, and AI Co-Lab builds alongside 30+ AI startups." },
            { icon: "layers", title: "Current AI stack", body: "LLMs, RAG, agents, MCP and LLMOps, deployed on Azure and AWS." },
            { icon: "users", title: "Mentors in every class", body: "All sessions live, with 1:1 doubt time and a project mentor." },
            { icon: "infinity", title: "Three years of access", body: "The Flexi Pass lets you sit any live batch again until it ends." },
            { icon: "briefcase", title: "Interviews, assured", body: "Assured AI job interviews, a rebuilt CV and mock rounds." },
            { icon: "award", title: "Three known certificates", body: "From IBM, Microsoft and IIT Patna, with a fourth for your capstone." },
        ],
        whoH3: "Who Joins the AI Program in Delhi NCR?",
        who: [
            { icon: "cpu", title: "Engineers in IT jobs", body: "Developers, QA and support staff at NCR tech firms moving into AI." },
            { icon: "briefcase", title: "Professionals in other domains", body: "BFSI, consulting, healthcare or retail people adding AI to what they know." },
            { icon: "brain", title: "New graduates", body: "No coding yet? Python is taught from the first class, with extra help." },
        ],
        whoMore: [
            "Want to take AI into client systems as an engineer? See the ",
            link("Forward Deployed Engineer course in Delhi NCR", FDE_PAGES.delhi),
            ". Prefer analytics first? Look at the ",
            link("Data Science Course in Delhi", COURSE_PAGES.ds.delhi.page),
            ".",
        ],
        fitH3: "Is This the Right AI Program for You?",
        fit: {
            yes: ["An AI role somewhere in NCR is your next goal", "You can set aside 8-10 hours each week", "You would rather build than only watch", "You want proof of work for recruiters"],
            no: ["You need an offer inside three months", "Pre-recorded video is all you are after", "You cannot finish a project every few weeks"],
        },
        vsH3: "How Learnbay Compares with Recorded Courses and a Degree",
    },
    domain: {
        h2: "Add a Domain Elective to Your AI Skills",
        intro: [
            "Many NCR employers sit in banking, consulting, healthcare and retail, so AI plus industry knowledge stands out. Electives are part of the program, and a mentor also helps you pick one that matches your experience.",
        ],
    },
    cert: { h2: "AI Certificates from IBM, Microsoft and IIT Patna", lead: "Finish the program and you add these credentials to your profile:" },
    syllabus: {
        h2: "AI and ML Syllabus for Delhi NCR Learners",
        intro: "This AI and ML course in Delhi NCR covers seven modules over 400+ live hours. You start with Python, then finish with AI agents running in production. Expand any module to see what it covers.",
        bodies: [
            "Orientation days: compare the AI, GenAI and agentic roles open across NCR, polish LinkedIn and start coding in Colab.",
            "Variables to classes: loops, functions, regex, exceptions and files, then arrays in NumPy, tables in Pandas and Matplotlib charts.",
            "How models learn: regression, classification, neural networks, NLP basics and BERT, the groundwork for text-heavy BFSI and consulting work.",
            "LLMs, prompt craft, Hugging Face, retrieval with LangChain or LlamaIndex, LoRA and QLoRA tuning, image models and Azure OpenAI.",
            "Agent teams in AutoGen, CrewAI and LangGraph, tool access over MCP, ACP and A2A, low-code agents and AWS Bedrock.",
            "From notebook to service: model versions, containers, inference serving, deployment pipelines, monitoring, reliability and cost control.",
            "Bias and hallucination risk, guardrails, human sign-off and audit records: the checks NCR banks and public bodies look for.",
        ],
    },
    genai: {
        h2: "Where GenAI and Agentic AI Fit in the Course",
        body: [
            [
                "The generative AI module puts you to work on LLMs such as GPT, LLaMA and Claude. Next, you ground their answers in company data with RAG and vector stores.",
            ],
            [
                "You also fine-tune models using LoRA and QLoRA, and build apps with LangChain, LlamaIndex and Azure OpenAI.",
            ],
            [
                "Agentic AI then shifts you from single prompts to agents that plan and use tools. You build teams of agents in LangGraph, CrewAI and AutoGen and link them through MCP. New to the idea? Start with ",
                link("this guide to agentic AI", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
            ["For example, an NCR portfolio might hold an agent that drafts audit working papers, or a retrieval assistant over a bank's circulars. Mentors then help you cut the idea down to something you can ship in the module."],
        ],
    },
    tools: { h2: "Tools and Frameworks in the AI Program", lead: "tools you will use, from Pandas and TensorFlow notebooks to LangGraph agents running on Azure and AWS." },
    placement: {
        h2: "Placement Support for AI Learners in Delhi NCR",
        lead: ["Job support begins while you are still in class. It covers:"],
        bullets: ["Assured AI job interviews with hiring partners", "A CV and portfolio rebuilt with a career consultant", "Mock interviews modelled on real MNC rounds", "Profile referrals to 350+ hiring partners"],
        jobsH2: "AI Jobs in Delhi NCR: Roles and Employers",
        jobsLead: ["Learners who finish the program go on to apply for titles such as:"],
        market: [
            {
                k: "p",
                r: [
                    "NCR's AI openings sit in three hubs. Indeed's live counts on 9 December 2026 read roughly 400 for Gurugram (",
                    src("Indeed, Dec 2026", INDEED_GGN),
                    ") and roughly 400 for Noida (",
                    src("Indeed, Dec 2026", INDEED_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Delhi itself showed around 100 (", src("Indeed, Dec 2026", INDEED_DEL), "). Those numbers, however, move every day."],
            },
            {
                k: "p",
                r: [
                    "For example, Genpact, KPMG and Citi were hiring in Gurugram, Siemens and EXL in Noida, and Wipro and the Data Security Council of India in Delhi.",
                ],
            },
            {
                k: "p",
                r: [
                    "Meanwhile, Noida's tech base is led by firms such as Adobe, Oracle, Samsung and HCL (",
                    src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Treat them as job-market facts, never as Learnbay placement outcomes. For the roles employers want most, read about ",
                    link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
                    ".",
                ],
            },
        ],
        salaryH3: "What AI Roles Pay in India",
        salaryLead: ["National pay bands for mid-level and senior AI roles (", src("Taggd, 2026", TAGGD), "). Offers in Gurugram, Noida and Delhi vary by employer:"],
        salaryNote: ["Entry-level offers, though, sit well below these bands. Every number here is market data rather than a Learnbay outcome, so your own pay will turn on experience, skills and employer."],
    },
    projects: {
        h2: "Real-World AI Projects You Will Build",
        intro: "Every capstone gives you a business brief, draws on several modules at once and ends with a result you must measure. Applying in e-commerce, telecom or travel? Then lead your NCR interviews with the brief closest to that work.",
        // NCR demand (sources read 10 Dec 2026): e-commerce (Eternal), telecom (Airtel), travel (ixigo)
        pick: [3, 7, 13],
        demand: {
            h3: "AI Projects Delhi NCR Employers Hire For",
            lead: [
                "Delhi NCR hires for AI across consumer apps, telecom, travel, consulting, government and IT services. So each row below pairs a local industry with named employers and the program brief or module that trains for that work.",
            ],
            caption: "Delhi NCR industries, the employers showing AI demand (public sources) and the matching program project or module",
            head: ["Local industry", "Who hires in Delhi NCR", "What you build in the program"],
            rows: [
                [
                    "E-commerce, food and quick commerce",
                    ["Eternal (Zomato, Blinkit): 3,363 staff in 92 teams built apps, workflows and AI agents on its Ether platform (", src("Inc42, Dec 2026", INC42_ETHER), "); 2.78 lakh sq ft lease in Sector 59, Gurugram (", src("The Realty Today, Jan 2026", REALTY_ETERNAL), ")"],
                    "Sale-Day Customer Service Agents (retail and e-commerce brief), plus the agentic AI and automation module",
                ],
                [
                    "Telecom",
                    ["Airtel: in-house Agent Bridge platform for AI agents (", src("TelecomTalk, Nov 2026", TT_AIRTEL), "); Airtel Digital, Gurugram, hiring a Head - Agentic AI for LLMs, RAG and MLOps (", src("listing, Feb 2026", AIRTEL_JOB), ")"],
                    "Network Outage Root-Cause Agent (telecom brief)",
                ],
                [
                    "Travel and aviation services",
                    ["ixigo, Gurugram: TARA agents watch flights, flag delays and help with refunds (", src("The Hans India, May 2026", HANS_IXIGO), "); about 150,000 calls handled by AI on 1-9 Dec 2025 (", src("Storyboard18, Jan 2026", SB18_IXIGO), ")"],
                    "Disruption Rebooking Agents (travel and hospitality brief)",
                ],
                [
                    "Consulting and Big 4",
                    ["KPMG India, Gurugram: Assistant Manager, Gen AI, asking for RAG pipelines, embeddings, vector databases and MLOps (", src("apna listing", KPMG_JOB), ")"],
                    "Contract Review Agent (consulting and legal brief), plus the advanced generative AI module",
                ],
                [
                    "Govtech and public digital services",
                    ["Digital India Corporation: MyGov AI Expert for its Delhi office (Nov 2026); NeGD AI/ML engineer, MLOps engineer and AI safety researcher notices (Oct 2026) (", src("DIC careers", DIC_JOBS), ")"],
                    "LLMOps and production deployment module, then the ethics, guardrails and responsible AI module",
                ],
                [
                    "IT services and capability centres, Noida",
                    ["Adobe, Oracle, Samsung, HCL, Tech Mahindra, Wipro, Coforge and Genpact lead a base of about 200-250 GCCs (", src("Analytics India Magazine, Jul 2026", AIM_NOIDA), ")"],
                    "Production LLMOps Platform (IT services and SaaS brief)",
                ],
            ],
            source: [
                "Sources, each read on 10 Dec 2026: ",
                src("Inc42", INC42_ETHER), ", ",
                src("The Realty Today", REALTY_ETERNAL), ", ",
                src("TelecomTalk", TT_AIRTEL), ", ",
                src("Airtel Digital listing", AIRTEL_JOB), ", ",
                src("The Hans India", HANS_IXIGO), ", ",
                src("Storyboard18", SB18_IXIGO), ", ",
                src("KPMG India listing", KPMG_JOB), ", ",
                src("Digital India Corporation", DIC_JOBS), " and ",
                src("Analytics India Magazine", AIM_NOIDA),
                ". These show employer demand in the market; none is a Learnbay hiring partner claim or a placement result.",
            ],
        },
    },
    centre: {
        h2: "Noida Sector 3 Centre: Labs and Counselling for Delhi NCR",
        body: [
            [
                "Lectures are live online, so nobody in Dwarka, Gurugram or Ghaziabad commutes for a class.",
            ],
            ["Looking for an AI course in Noida or an AI course in Gurgaon? It is this same program, so the mentors and fee stay the same."],
            [
                "Want to build alongside a mentor? Book an optional lab session at the Sector 3 centre. You can also meet a counsellor there to go over the syllabus, fees and EMI. Please book a slot before you visit.",
            ],
            ["Coming from Greater Noida, Ghaziabad or Faridabad? Then the metro routes in the section above get you to Sector 15 or 16 without a car."],
        ],
    },
    guidesIntro: "Choosing between NCR institutes, or between AI and analytics? Then start with these guides on programs, AI roles and the skills Gurugram and Noida interview panels check.",
    faq: [
        {
            q: "What are the AI course fees in Delhi NCR?",
            a: "Short certificate courses in NCR can cost under ₹20,000. In contrast, long mentor-led programs run past ₹1 lakh. Learnbay's 9-month program is ₹1,59,000 + GST, with no-cost EMI or a 0% interest loan. Profile reviews can also earn up to 25% scholarship.",
        },
        {
            q: "Is there an AI institute in Delhi NCR with offline classes?",
            a: "Learnbay teaches every class live online. However, its Noida Sector 3 centre adds optional classroom labs, where you work on projects beside a mentor. Book a lab slot with a counsellor first; the Blue Line stops at Sector 15 and 16 are the closest.",
        },
        {
            q: "Where can I visit Learnbay in Delhi NCR?",
            a: "Office No. 3, Ground Floor, Building No. D13, Sector 3, Noida, Uttar Pradesh 201301. Sector 15 and Sector 16, both Blue Line metro stops, are the nearest stations. Also, book a slot with a counsellor before you come.",
        },
        {
            q: "Can I join the AI course from Gurgaon, Faridabad or Ghaziabad?",
            a: "Yes. All lectures, project reviews and mock interviews are online, so any NCR city works. Learners from Gurgaon and Faridabad usually attend online, then visit Noida only for an optional lab or counselling session.",
        },
        {
            q: "Are there weekend AI classes in Delhi?",
            a: "Yes. The weekend batch meets live online on Saturdays and Sundays from 8:00 AM to noon IST, about 8 hours a week. So your weekdays stay open for work, late client calls and travel.",
        },
        {
            q: "Which companies hire for AI roles in Delhi NCR?",
            a: "Indeed's 9 December 2026 listings showed AI openings at Genpact, KPMG and Citi (Gurugram), Siemens and EXL (Noida), and Wipro (Delhi). Noida also hosts around 200-250 capability centres. On the same day, Indeed counted about 400 AI vacancies each in Gurugram and Noida. These are market facts, not Learnbay placements.",
        },
        {
            q: "Is Delhi NCR a good place to build an AI career?",
            a: "Yes. CBRE Research put NCR's share of India's AI job ads on Naukri at 24.8% in early 2026, close behind Bengaluru at 25.4%. Demand also comes from consulting, fintech, healthcare and public-sector work, not only IT services.",
        },
        {
            q: "Which AI projects match what Delhi NCR employers need?",
            a: "Three program briefs fit NCR best: customer service agents for e-commerce, a network outage root-cause agent for telecom, and rebooking agents for travel. Eternal, Airtel and ixigo, all with Gurugram teams, show demand for that work. Consulting and govtech roles, meanwhile, lean on RAG, LLMOps and responsible AI.",
        },
        {
            q: "Do government bodies in Delhi hire for AI roles?",
            a: "Yes, mostly through notices. In late 2026, the Digital India Corporation listed a MyGov AI Expert post for its Delhi office, plus NeGD posts for AI/ML engineers, data scientists and an MLOps engineer. Each notice sets its own terms, so read it closely. These are public hiring calls, not Learnbay placements.",
        },
        {
            q: "Can I learn AI from Greater Noida, Sonipat or Faridabad without commuting?",
            a: "Yes. Every class and project review is live online, so outer NCR towns work as well as central Delhi. Haryana's GCC Policy 2026 also offers higher incentives for centres outside Gurugram, naming Faridabad and Sonipat-Kundli. Visit Noida Sector 3 only if you want a lab day.",
        },
    ],
    faqLabel: "Delhi NCR Questions",
    faqSub: "Local answers on fees, the Noida centre, offline labs, weekend classes and AI hiring across NCR",
    courseDescription: "Live AI and ML course for learners in Delhi, Noida and Gurugram: 9 months and 400+ live hours that take you from Python and machine learning to LLMs, RAG, AI agents and LLMOps, built through industry projects, with optional classroom labs at Noida Sector 3, placement assistance, and certificates from IBM, Microsoft and IIT Patna.",
    closing: {
        title: "Not sure where to start? Test your AI skill gap in 10 minutes.",
        body: "Ten minutes online tells you how close you are to the AI roles hiring across NCR. Rather speak to someone? WhatsApp or call our team.",
        related: ["Weighing other institutes? ", link("Compare AI institutes in Delhi NCR", DELHI_BLOG), "."],
    },
    areasLede: "Learners log in to the live AI classes from all over NCR; optional project labs run at Noida Sector 3.",
    sources: [
        "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18 | CBRE: Delhi-NCR 24.8% of AI job listings, Bengaluru 25.4%, together over half; NCR demand from consulting, fintech, healthcare, public sector | 9 Dec 2026",
        "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/ | Noida about 200-250 GCCs; Adobe, Oracle, Samsung, HCL named | 9 Dec 2026",
        "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01 | foundit: 64% of new GCC roles in 2026 need AI, data science or automation skills | 9 Dec 2026",
        "https://in.indeed.com/Artificial-Intelligence-jobs-in-Gurgaon,-Haryana | about 400 AI vacancies in Gurugram; Genpact, KPMG, Citi | 9 Dec 2026",
        "https://in.indeed.com/Artificial-Intelligence-jobs-in-Noida,-Uttar-Pradesh | about 400 AI vacancies in Noida; Siemens, EXL | 9 Dec 2026",
        "https://in.indeed.com/Artificial-Intelligence-jobs-in-Delhi,-Delhi | about 100 AI vacancies in Delhi; Wipro, KPMG, Data Security Council of India | 9 Dec 2026",
        "https://taggd.in/blogs/ai-engineer-salary/ | salary bands by role (course-ai.ts table) | 2 Dec 2026 (Bangalore AI page)",
        `${JLL_Q2} | JLL Delhi NCR Grade A office Q2 2026 (14 Aug 2026): Gurgaon 56%, Noida 30% of net absorption; four corridors 71%; flexible operators 41%, consulting 18%, IT/ITeS 13% of leasing | 9 Dec 2026`,
        `${AIM_HARYANA} | Haryana GCC Policy 2026: 100+ GCCs, 30,000+ jobs in five years; higher benefits outside Gurugram and in TOD zones; Faridabad, Sonipat-Kundli, Panchkula; AI sandbox (26 Jun 2026) | 9 Dec 2026`,
        `${AIM_NOIDA} | (re-read) UP: 500 GCCs by 2031, Lucknow and Kanpur; UP GCC Policy 2024: 100% stamp duty exemption, capital subsidy up to Rs 25 crore; Noida firms incl. Tech Mahindra, Wipro, Coforge, Genpact | 9 Dec 2026`,
        `${AIR_SUMMIT} | India-AI Impact Summit 2026, Bharat Mandapam, 16-20 Feb 2026, seven themes (30 Jan 2026) | 9 Dec 2026`,
        `${HYRING_DEL} | Hyring India Salary Model 2026, AI engineer, Delhi: median Rs 17.9 LPA, 7.5-12.2 / 12.2-30.4 / 30.4-46.5 LPA bands, model estimate (updated 27 Nov 2026) | 9 Dec 2026`,
        "Indeed India (three URLs above) | page-one titles: Citi, KPMG, Genpact, Accenture (Gurugram); Siemens, EXL, HCLTech (Noida); Wipro, Data Security Council of India, Mindrops (Delhi) | 9 Dec 2026",
        `${INC42_ETHER} | Eternal opens its in-house enterprise AI platform Ether; 3,363 employees across 92 teams built apps, workflows and AI agents since March; 15,000+ employees use them (Inc42, 2 Dec 2026) | 10 Dec 2026`,
        `${REALTY_ETERNAL} | Eternal leases about 2,78,249 sq ft over seven floors at Intellion Park, Sector 59, Gurugram (The Realty Today, 23 Jan 2026) | 10 Dec 2026`,
        `${TT_AIRTEL} | Airtel's in-house AI agent platform Agent Bridge (Q2 FY27 call); AI for radio sleep mode; AI tools for field engineers; call-centre bots and video KYC among early uses (TelecomTalk, 9 Nov 2026) | 10 Dec 2026`,
        `${AIRTEL_JOB} | Airtel Digital, Gurugram, Head - Agentic AI, posted 19 Feb 2026: agentic AI platform, autonomous agents, vector memory; LLMs, RAG, Kubernetes, MLOps | 10 Dec 2026`,
        `${HANS_IXIGO} | ixigo AI-native app, Gurugram dateline 13 May 2026: TARA handles cancellations and refunds; background agents monitor flights, alert delays, help with refunds; English, Hindi, Hinglish | 10 Dec 2026`,
        `${SB18_IXIGO} | ixigo: AI handled about 150,000 calls on 1-9 Dec 2025 during the IndiGo disruption; close to 90% of December voice calls; 3.81 million queries in Q3 FY26 (company figures; Storyboard18, 23 Jan 2026) | 10 Dec 2026`,
        `${KPMG_JOB} | KPMG India Services LLP, Gurugram, Assistant Manager - Gen AI: LLMs, RAG pipelines, embeddings, vector DBs, NLP tasks, AI microservices, MLOps, Azure ML / SageMaker / Vertex AI; min 5 years (no posting date shown) | 10 Dec 2026`,
        `dic.gov.in/job-category/software-it/page/1/ | Digital India Corporation careers: MyGov AI Expert, Delhi office (26 Nov 2026); NeGD AI/ML Lead x4, MLOps Engineer, MLOps Lead, AI Safety Researcher, Principal Architect - AI (27 Oct 2026); AI/ML Engineer x6, Data Scientist x4 (23 Oct 2026) | 10 Dec 2026`,
        `${AIM_NOIDA} | re-read: Noida about 200-250 GCCs; Adobe, Oracle, Samsung, HCL, Tech Mahindra, Wipro, Coforge, Genpact (8 Jul 2026) | 10 Dec 2026`,
    ],
};
export const applyDelhiAi = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
