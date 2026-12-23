import { FDE_CENTRES } from "../../pilot/fde-centres";
import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { FDE_BLOGS, FDE_PAGES } from "../links";
/**
 * AI Course in Chennai (existing live URL, stays indexed). Sells the GenAI and Agentic AI Master Program, as every AI
 * city page does (client, 9 Dec 2026). Centre: Learnbay Chennai, Haddows Road, Nungambakkam (FDE_CENTRES.chennai).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners list, 9,330/month): ai course in chennai, ai courses in chennai,
 * artificial intelligence course in chennai, ai training in chennai, ai institute in chennai, ai classes in chennai,
 * ai ml course in chennai, ai course fees in chennai, ai and ml course in chennai. "best AI courses in Chennai" stays
 * with the Chennai AI blog. Cannibalisation C4: the ML Chennai page outranks this page for "AI course in Chennai"
 * (881 impressions, position 9); this page owns every AI term above, and the ML page is refocused separately.
 *
 * Live page claims CARRIED (true for this program):
 * - IBM certification, incl. the IBM GenAI certificate: IBM certificate (kit), named in hero, answer and cert copy
 * - Microsoft certification (Azure AI Fundamentals): kit certificates, named in copy
 * - project certificate on capstone completion: kit capstone certificate, named in the why cards
 * - "Job-ready with interview support", resume and portfolio help, referrals, multiple mock interviews: placement bullets
 * - 1:1 doubt sessions: modes (weekday card) and why cards
 * - "Designed for professionals": hero lede ("for working professionals")
 * - domain specialisation with electives (BFSI, Manufacturing, Energy/Oil & Gas, Healthcare, Supply Chain/Retail):
 *   kit keeps the live electives list; domain intro written here
 * - 400 hours of sessions: 400+ live hours (answer, kit facts)
 * - Flexi subscription (1-3 years): 3-year Flexi Pass
 * - support for non-programmers (the old "module 0"): about intro ("Non-programmers get extra help with code")
 * - modules Induction, GenAI foundations, Advanced GenAI, Agentic AI: kit syllabus (same program)
 * - fee ₹1,59,000 + GST, no-cost EMI, up to 25% scholarship: answer, join steps, fee FAQ
 * - group discount 5% / 8% / up to 10%: fee FAQ
 * - classroom and online modes, hybrid (online classes, classroom for projects): optional Nungambakkam labs, offline FAQ
 * - project work in groups with an assigned project mentor: modes third card
 * - roles AI engineer and machine learning engineer: kit roles list
 * - IBM & Microsoft collaboration: kit collab (IBM, Microsoft, IIT Patna, NASSCOM)
 * - Google reviews of the Chennai centre: kit reviews band (Rated 4.7 on Google)
 *
 * Live page claims LEFT OUT (with reason):
 * - H1 "For Managers and Leaders" and its lede: described a different program (Data Science and AI for Managers)
 * - "full AI course fee refund if you do not get placed within 6 months": not a term of the GenAI and Agentic AI
 *   Master Program; its published terms are assured AI job interviews and "no course can guarantee a job", with
 *   refunds under learnbay.co/refund-cancellation-policy. FLAGGED for the client to confirm.
 * - 13-month duration: belonged to the older program; this program is 9 months
 * - "1-8 certificates depending on course", the six-program list, 200+ hour Foundation/Advanced courses, "1 to 3
 *   capstones" and "8-15 projects per course": counts for other Learnbay programs, not this one
 * - "Over 10,000 aspirants have completed our AI and data science course": an older, multi-program figure; the
 *   current figure, 35,000+ learners since 2015, is kept
 * - "6-8 hours of programming classes" in module 0: hour count not confirmed for this program (the support itself is kept)
 * - tools MongoDB and "advanced probability": not in this program's syllabus or tool list
 * - "robotics engineer" as a career: the program does not teach robotics
 * - old project cards (Samsung, IBM HR, Amazon, BMW, with logos): replaced by this program's capstones, as on the
 *   approved Bangalore AI page
 * - EMI "up to 11 months on credit card" and an interest-free loan against Aadhaar, PAN and salary slips: superseded
 *   by the program's 6, 9 and 12-month no-cost EMI; loan terms not confirmed
 * - "15-20% early-bird scholarship": superseded by "up to 25% on profile review" (kept)
 * - "domain electives at no extra charge" and "switch mentor on request": not confirmed for this program
 * - "one of the leading AI training institutes in Chennai", "best AI course": unsourced ranking claims ("best" is the blog's)
 *
 * Market facts: every figure below was read at its source on 9 Dec 2026 (see `sources`). They are third-party market
 * data, never Learnbay outcomes, and the copy says so.
 */
// CBRE Research via Business Today, 18 Feb 2026: Chennai 6.4% of India's AI job postings (64,500+ AI-tagged Naukri listings)
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// Analytics India Magazine, 30 Sep 2026: "more than 400 GCCs employing over 2.1 lakh professionals" in Chennai
const AIM_GCC = "https://analyticsindiamag.com/gcc/chennais-gcc-boom-is-getting-bigger-but-is-there-room-for-smaller-occupiers";
// Business Today, 1 Jul 2026 (foundit Insights Tracker): Chennai 9% of India's GCC hiring
const BT_FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Analytics India Magazine, 25 Feb 2026: embedUR edge AI centre in Chennai, capacity 100 engineers, ₹500 crore TN investment
const AIM_EMBEDUR = "https://analyticsindiamag.com/ai-news/embedur-systems-launches-modelnova-edge-ai-hub-in-chennai";
// Analytics India Magazine, 23 Oct 2026: LTM BlueVerse Industrial AI Lab in Chennai
const AIM_LTM = "https://analyticsindiamag.com/ai-news/ltm-launches-blueverse-industrial-ai-lab-in-chennai";
// Internshala, updated 30 Jun 2026: AI engineer salary in Chennai ₹12.1-14 LPA
const INTERNSHALA = "https://internshala.com/blog/ai-engineer-salary-in-india/";
// Hyring India Salary Model 2026, updated 27 Nov 2026: AI engineer median in Chennai ₹16,80,000
const HYRING = "https://hyring.com/jobseeker-toolkit/salary/ai-engineer-salary-in-chennai";
// Taggd, 2026: the salary table every AI page shows (course-ai.ts)
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// Uniqueness pass, each read on 9 Dec 2026 (market facts, never Learnbay outcomes):
// Business Today, 13 Jan 2026: TN-Sarvam AI Sovereign AI Park MoU, ₹10,000 crore initial, 1,000+ deep-tech jobs,
// Tamil-first models, Institute for AI in Governance
const SARVAM = "https://www.businesstoday.in/amp/technology/story/tamil-nadu-sarvam-ai-sign-rs-10000-crore-mou-to-build-indias-first-sovereign-ai-park-to-create-1000-deep-tech-jobs-510689-2026-01-13";
// Analytics India Magazine, 5 Aug 2026: TN budget 2026-27, AI Mission widened, ₹398 crore to the AI, IT and Digital
// Services department, IIT Madras curriculum to train 5 lakh youth by 2031, AI/ML trade in 50 ITIs, Namma Arasu 76 to
// 275 services, IT exports ₹2.5 lakh crore+, 20 lakh+ employed
const TN_BUDGET = "https://analyticsindiamag.com/ai-news/ai-industrial-investment-skilling-get-big-push-in-tamil-nadu-budget-2026-27";
// Anarock, 10 Aug 2026: Chennai H1 2026 GCC leasing -37% to 1.75 mn sq ft, 9% of India's GCC leasing
const ANAROCK = "https://anarock.com/blogs/gcc-india-how-global-capability-centres-are-reshaping-commercial-real-estate-demand";
// Indian Infrastructure, 16 Oct 2026: Colt DCS and RMZ, 250 MW committed across Mumbai and Chennai
const COLT = "https://indianinfrastructure.com/2026/10/16/colt-dcs-and-rmz-begin-construction-of-third-data-centre-in-mumbai/";
// DT Next, updated 26 Sep 2026: metro Phase 2 Poonamallee-Vadapalani stretch 14.6 km, part of the 118.9 km Phase 2
const METRO_P2 = "https://www.dtnext.in/news/chennai/pm-modi-to-inaugurate-poonamallee-to-vadapalani-metro-phase-2-on-oct-11";
// Facts first read 7 Dec 2026 for the FDE Chennai page (fde-local/chennai.ts), re-used here in new words:
const DC_GCC = "https://www.deccanchronicle.com/southern-states/tamil-nadu/starbucks-to-open-global-capability-centre-in-chennai-1989247";
const DTNEXT_CORRIDOR = "https://www.dtnext.in/news/business/tns-3-corridor-formula-to-make-chennai-gcc-hub";
const DTNEXT_EXPORTS = "https://www.dtnext.in/news/tamilnadu/tn-records-highest-export-growth-in-the-country-in-fy26-kancheepuram-ranked-second-among-districts";
const DTE_EV = "https://www.downtoearth.org.in/air/india-on-e-wheels-tamil-nadu-is-indias-ev-michigan-courtesy-proactive-state-policies";
const EY_CBE = "https://www.ey.com/en_in/newsroom/2026/09/coimbatore-could-host-nearly-200-gccs-by-2032-up-from-over-75-today";
const SAVILLS_2025 = "https://www.savills.co.uk/research_articles/265150/226871-1";
const CAM_SCHEME = "https://corporate.cyrilamarchandblogs.com/2025/11/tamil-nadu-2030-the-gcc-revolution-powering-the-usd-1-trillion-economy-dream/";
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
const AIM_AICC = "https://analyticsindiamag.com/gcc/2026-the-year-indias-gccs-evolved-into-aiccs-and-shed-the-back-office-label-forever";
// Audit pass (projects by local demand), each read on 10 Dec 2026 (market facts, never Learnbay outcomes):
// The People's Board, 31 Aug 2026 (citing reports of 29 Aug 2026): Ford Business Solutions, Ford's technology and
// business centre in Chennai, plans ~500 hires in 2027, focus technology, data, AI, connected vehicle; 12,000+ in India
const TPB_FORD = "https://www.thepeoplesboard.com/news/fords-india-gcc-to-hire-500-bets-big-on-ai-in-2027/";
// Autocar Professional, 15 Oct 2025: Hyundai Chennai plant (824,000 units a year) as a software-defined factory test
// bed: AI end-of-line confirmation in minutes (vs 30-45 min manual), AI predictive maintenance on vibration and
// temperature data, SPOT robot quality inspection with humans deciding
const AC_HYUNDAI = "https://www.autocarpro.in/news/hyundai-india-embraces-software-defined-manufacturing-with-ai-and-robotics-129265";
// Autocar Professional, 25 Sep 2024: RNTBCI new workspace at Mahindra World City for 2,000 more employees; focus
// simulation, after-sales engineering, software validation and AI
const AC_RNTBCI = "https://www.autocarpro.in/news/renault-nissan-technology-business-centre-india-inaugurates-new-workspace-in-tamil-nadu-122744";
// The Tribune (ANI), 30 Jul 2026: Chubb, first Chennai GCC, about 220 professionals; Nordex, Chennai R&D centre,
// about 1,000 jobs; 1,220 jobs combined
const TRIB_CHUBB = "https://www.tribuneindia.com/news/business/global-giants-chubb-nordex-to-establish-maiden-chennai-centres-as-tamil-nadu-expands-industrial-base/";
// Prop News Time, 20 Mar 2026: U.S. Bancorp leasing more than 650,000 sq ft at Embassy Tech Splendid, Chennai, for its
// first India GCC; build-operate-transfer with Cognizant; technology, analytics, back office; 3,000-5,000 hires over the
// next few years. (Was Outsource Accelerator's write-up of this report; its news site went dead, SEMrush 23 Dec 2026)
const OA_USBANK = "https://propnewstime.com/latestnewsstories/Mjc4MzY=/us-bancorp-plans-6-5-lakh-sq-ft-office-lease-in-chennai-to-establish-first-india-gcc";
// Analytics India Magazine, 17 Jul 2025: Zoho's Zia LLM (1.3B, 2.6B, 7B parameters), 25+ AI agents, an MCP server
const AIM_ZOHO = "https://analyticsindiamag.com/ai-news-updates/zoho-goes-all-in-on-ai-with-25-agents-3-zia-llms-and-an-mcp-server";
// ThePrint (PTI), 18 Sep 2026: Walgreens' first India GCC at DLF Downtown Taramani on the OMR GCC corridor, 250+
// technology and operations jobs in year one
const PRINT_WBA = "https://theprint.in/india/walgreens-to-set-up-gcc-in-chennai-cm-vijay-reviews-overseas-investments/3046404/";
const CENTRE = FDE_CENTRES.chennai;
export const AI_CHENNAI_CITY = {
    course: "ai",
    place: "chennai",
    slug: "artificial-intelligence-ai-course-training-chennai",
    city: "Chennai",
    key: "chennai",
    locality: "Chennai",
    region: "Tamil Nadu",
    centre: {
        area: CENTRE.area,
        address: CENTRE.address,
        street: CENTRE.street,
        postalCode: CENTRE.postalCode,
        geo: CENTRE.geo,
        map: CENTRE.map,
        // same verified facts as FDE_CENTRES.chennai (4 Dec 2026), worded for this page
        reach: "On Haddows Road, Nungambakkam. Thousand Lights metro station (Blue Line) is about 1.1 km away. Open weekdays from 10 AM to 6 PM and Saturdays from 10 AM to 3 PM.",
    },
    // 54 characters / 508px; description 152 characters / 901px at 13px (audit, 10 Dec 2026)
    title: "AI Course in Chennai with Placement Support - Learnbay",
    description: "AI course in Chennai: 9 months, 400+ live hours, GenAI and agent projects, Nungambakkam labs, IIT Patna, IBM, Microsoft certificates. From ₹7,999/month.",
    ogDescription: "Live online AI and ML training for Chennai: build GenAI apps, RAG assistants and AI agents, use the optional Nungambakkam lab, earn IIT Patna, IBM and Microsoft certificates.",
    keywords: [
        "AI course in Chennai",
        "AI courses in Chennai",
        "artificial intelligence course in Chennai",
        "AI training in Chennai",
        "AI institute in Chennai",
        "AI classes in Chennai",
        "AI ML course in Chennai",
        "AI course fees in Chennai",
        "AI and ML course in Chennai",
    ],
    updated: "2026-12-09",
    // the H1 holds the exact head term "AI Course in Chennai" (audit, 10 Dec 2026); the ending differs from the FDE
    // page's "with Mentor-Led Live Projects"
    h1: "AI Course in Chennai",
    h1Span: "with IIT Patna Certification",
    reviewShuffle: 87,
};
const C = AI_CHENNAI_CITY;
const COPY = {
    hero: {
        eyebrow: "Chennai AI Program · Online Classes + Nungambakkam Lab",
        lede: [
            k("AI course in Chennai"),
            " for working professionals and graduates. Mentors teach live online, and optional project labs meet at Nungambakkam. Along the way you build GenAI apps and AI agents, then collect certificates from IIT Patna, IBM and Microsoft, with placement support alongside.",
        ],
    },
    answer: "Learnbay's AI course in Chennai is the GenAI and Agentic AI Master Program, taught over 9 months with 400+ live hours. Classes run live online, and optional classroom labs meet at Nungambakkam. Fees are ₹1,59,000 + GST, with EMI from ₹7,999/month. You earn IBM, Microsoft and IIT Patna certificates, with placement assistance.",
    about: {
        h2: "AI Course in Chennai at a Glance: What You Learn and Ship",
        intro: [
            "This ",
            k("artificial intelligence course in Chennai"),
            " takes you from Python basics to AI agents in production, with a mentor reviewing each build. Non-programmers also get extra help with code early on. So by the end, three pieces of work carry your name:",
        ],
        outcomes: [
            { icon: "rocket", title: "A GenAI app on the cloud", body: "Live and deployed, so a recruiter can open it and try it." },
            { icon: "brain", title: "A document Q&A assistant", body: "Retrieval over real business files, checked for made-up answers." },
            { icon: "zap", title: "Agents that run a process", body: "A multi-step workflow handed to AI agents, from trigger to result." },
        ],
        note: [
            k("Why Chennai, why now:"),
            " the city holds 6.4% of India's AI job postings, in a CBRE study of 64,500+ AI-tagged Naukri listings (",
            src("CBRE Research via Business Today, Feb 2026", CBRE),
            "). That is market data, not a Learnbay outcome.",
        ],
        careerH2: "Is AI a Good Career Choice in Chennai?",
        career: [
            [
                "Yes, and the employer base keeps widening. Analytics India Magazine counts more than 400 global capability centres (GCCs) in Chennai, employing over 2.1 lakh professionals (",
                src("Analytics India Magazine, Sep 2026", AIM_GCC),
                ").",
            ],
            [
                "Those centres are still recruiting: Chennai took 9% of India's GCC hiring in foundit's 2026 tracker (",
                src("foundit via Business Today, Jul 2026", BT_FOUNDIT),
                "). Third-party figures like these describe the market, not Learnbay results.",
            ],
            [
                "Starting from zero? Begin with ",
                link("a plain guide to generative AI", "/blogs/generative-ai-complete-guide"),
                ", then follow ",
                link("the GenAI learning path in order", "/blogs/step-by-step-generative-ai-learning-path"),
                ".",
            ],
        ],
        stats: [
            { value: "6.4%", label: "of India's AI job postings are in Chennai (CBRE)" },
            { value: "400+", label: "GCCs in Chennai (Analytics India Magazine)" },
            { value: "129%*", label: "average hike reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} The first two figures are third-party market data, not Learnbay outcomes.`,
    },
    local: {
        h2: "Learning AI from Chennai: Employers, the Metro and a Realistic Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Chennai works well as a base for an AI learner with a full-time job. Fresh AI investment is landing in the city, and the state is training talent at scale. Meanwhile, live online classes take the cross-city drive out of your week.",
                ],
            },
            { k: "h3", t: "Who Is Building AI Teams in and Around Chennai" },
            {
                k: "p",
                r: [
                    "The largest single bet is Sarvam AI's Sovereign AI Park. Tamil Nadu signed it in January 2026 with an initial ₹10,000 crore, expecting more than 1,000 high-skilled deep-tech jobs (",
                    src("Business Today, Jan 2026", SARVAM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The park is planned around compute, model research labs, Tamil-first foundation models and an Institute for AI in Governance. If language AI interests you, it is therefore a field to watch in this city.",
                ],
            },
            {
                k: "p",
                r: [
                    "Global retail brands are also signing up. Walgreens chose DLF Downtown in Taramani for its first India capability centre, planning 250+ jobs in year one, and Starbucks agreed a technology centre of around 800 roles (",
                    src("Deccan Chronicle, Sep 2026", DC_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Office leasing, however, has cooled for now. Between January and June 2026, capability centres took 1.75 million sq ft in Chennai, 37% less than a year earlier and about 9% of India's total (",
                    src("Anarock, Aug 2026", ANAROCK),
                    ").",
                ],
            },
            { k: "p", r: ["The new hiring announcements above show the pipeline is still moving, even in a slower leasing year."] },
            {
                k: "table",
                caption: "Chennai sectors and the AI skills they reward (market signals, not Learnbay placements)",
                head: ["Sector", "Local signal", "Skills from this course"],
                rows: [
                    ["Language and sovereign AI", ["Sarvam AI's park: Tamil-first models and AI for governance (", src("Business Today, Jan 2026", SARVAM), ")"], "NLP, transformers, fine-tuning"],
                    ["Retail and consumer GCCs", ["Walgreens in Taramani and a Starbucks tech centre, both agreed in September 2026 (", src("Deccan Chronicle, Sep 2026", DC_GCC), ")"], "RAG assistants, forecasting, agents"],
                    ["Semiconductor equipment", ["KLA: land of 12+ acres bought along PT Road for an R&D and capability campus (", src("DT Next, Sep 2026", DTNEXT_CORRIDOR), ")"], "ML on equipment data, deployment"],
                    ["Electric vehicles", ["Nearly 40% of India's EVs are made in Tamil Nadu (", src("Down To Earth, Aug 2026", DTE_EV), ")"], "Computer vision, predictive models"],
                    ["Electronics and exports", ["FY26 exports from Kancheepuram district: $26.4 billion, the second-highest of any district (", src("DT Next, Jul 2026", DTNEXT_EXPORTS), ")"], "Defect detection, supply chain forecasting"],
                    ["AI data centres", ["Colt DCS and RMZ have committed 250 MW of capacity across Mumbai and Chennai (", src("Indian Infrastructure, Oct 2026", COLT), ")"], "Inference serving, LLMOps"],
                ],
            },
            {
                k: "p",
                r: [
                    "Chip design is part of the mix too. Qualcomm's 2nm chip was designed across its centres in Bengaluru, Chennai and Hyderabad (",
                    src("Analytics India Magazine, Dec 2026", AIM_AICC),
                    "), a sign of how deep the engineering work in the city's GCCs now runs.",
                ],
            },
            { k: "h3", t: "Automakers Building AI Teams in Chennai" },
            {
                k: "p",
                r: ["Cars are where Chennai's AI story differs most from other metros. So it pays to know which automakers hire for data and AI work here, and what they ask for."],
            },
            {
                k: "p",
                r: [
                    "Ford Business Solutions, Ford's technology and business centre in Chennai, plans about 500 hires in 2027. Much of that targets technology, data, AI and connected-vehicle roles, and Ford already counts 12,000+ people in India (",
                    src("The People's Board, Aug 2026", TPB_FORD),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Hyundai's Chennai plant, meanwhile, serves as a test bed for its software-defined factory. An AI system finishes end-of-line checks in minutes, and AI reads vibration and temperature data to flag failing machines early (",
                    src("Autocar Professional, Oct 2025", AC_HYUNDAI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Renault Nissan Technology & Business Centre India also grew its Mahindra World City campus, with room for 2,000 more staff. Its stated focus covers simulation, after-sales engineering, software validation and AI (",
                    src("Autocar Professional, Sep 2024", AC_RNTBCI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["In practice, that mix rewards two skills at once: models that read sensor data, and assistants that read service manuals. The Connected-Car Diagnostics Assistant brief on this page joins both."],
            },
            { k: "h3", t: "Insurers and Banks Opening Chennai Centres" },
            {
                k: "p",
                r: [
                    "Financial firms are adding Chennai to their India plans too. Chubb, the Zurich-based property and casualty insurer, signed for its first Chennai capability centre in July 2026, with about 220 professionals planned (",
                    src("The Tribune via ANI, Jul 2026", TRIB_CHUBB),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "U.S. Bancorp, for its part, is reported to be leasing 650,000+ sq ft at Embassy Tech Splendid for its first India centre. Cognizant would build and run it first, and 3,000 to 5,000 hires are expected over the next few years (",
                    src("Prop News Time, Mar 2026", OA_USBANK),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Both centres list analytics and technology work, not only back-office tasks. That is why the claims and underwriting briefs suit Chennai: each pairs a model with documents, rules and a person who signs off."],
            },
            { k: "h3", t: "Wind Turbines, Plants and Industrial AI Labs" },
            {
                k: "p",
                r: [
                    "Energy engineering is a quieter Chennai strength. Nordex, the German wind turbine maker, signed for a Chennai R&D centre in July 2026, with about 1,000 jobs planned (",
                    src("The Tribune via ANI, Jul 2026", TRIB_CHUBB),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Turbines, like factory lines, come with thick manuals, fault codes and field reports. That is exactly why this page shows the Field Maintenance Copilot brief in full: a technician sends a photo and gets the right manual page back."],
            },
            {
                k: "p",
                r: ["LTM's BlueVerse Industrial AI Lab, covered in the jobs section below, points the same way. So if you come from a plant, a utility or field service, multimodal RAG and the Energy elective turn that background into an AI story."],
            },
            { k: "h3", t: "Chennai's SaaS Product Firms and Their AI Stack" },
            {
                k: "p",
                r: [
                    "Chennai also grew a homegrown software-as-a-service (SaaS) scene. Zoho, for example, launched its own Zia LLM in July 2025, in 1.3, 2.6 and 7 billion parameter sizes (",
                    src("Analytics India Magazine, Jul 2025", AIM_ZOHO),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Zoho also shipped 25+ AI agents and a Model Context Protocol (MCP) server, so its apps and agents can work together. Those are the very pieces Modules 3 to 5 teach: model choice, agents, MCP and running LLM apps."],
            },
            {
                k: "p",
                r: ["However, product teams rarely hire for prompts alone. Instead, they check whether you can measure answer quality, control token cost and roll back a bad release, which is what the LLMOps module drills."],
            },
            { k: "h3", t: "Where Chennai's Tech Offices Are" },
            {
                k: "p",
                r: [
                    "Three road corridors hold most of the office demand. In Savills' 2025 count, OMR's first zone took a little over a third of leasing (36%), PT Road about a fifth (21%) and Mount-Poonamallee Road 17% (",
                    src("Savills, 2025 year-end", SAVILLS_2025),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Capability centres made up 38% of the 9.1 million sq ft Chennai absorbed that year, the same report shows. So if you work along OMR or near Guindy, the live online format spares you a weekday trip across the city.",
                ],
            },
            {
                k: "p",
                r: [
                    "Tamil Nadu also pays employers to hire local talent. Its 2024 GCC scheme covers 30%, 20% and 10% of payroll across three years for state-domiciled staff costing ₹1 lakh+ a month (",
                    src("Cyril Amarchand Mangaldas, Nov 2025", CAM_SCHEME),
                    ").",
                ],
            },
            { k: "p", r: ["The scheme runs until 31 March 2027. It favours senior, well-paid roles held by Tamil Nadu residents, which is the level an AI skill set can help you reach."] },
            { k: "h3", t: "What GCCs Across India Are Hiring For" },
            {
                k: "p",
                r: [
                    "National data explains why Chennai's mix of factories and service centres matters. Across India, 30.3% of GCC tech hiring demand in the July-September 2026 quarter was for AI, data or cybersecurity skills (",
                    src("Quess Corp via CXOToday, Nov 2026", QUESS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["By industry, manufacturing and industrial firms led that quarter's demand at 23.7%, with BFSI next at 19.9%. Quess also puts the shortfall of qualified AI, data and analytics talent at 38-42% of demand."],
            },
            {
                k: "p",
                r: ["Coimbatore saw the fastest city-level growth in GCC tech demand, about 30% quarter on quarter, the same study adds. Learners there, in fact, join the Chennai batches online."],
            },
            { k: "h3", t: "Tamil Nadu's AI Programme and What It Means for You" },
            {
                k: "p",
                r: [
                    "The 2026-27 state budget widened the Tamil Nadu AI Mission and gave ₹398 crore to the AI, IT and Digital Services department (",
                    src("Analytics India Magazine, Aug 2026", TN_BUDGET),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["It also funds an AI curriculum designed with IIT Madras, aiming to train five lakh young people in engineering colleges, polytechnics and ITIs by 2031. Fifty government ITIs are adding an AI and ML trade."],
            },
            {
                k: "p",
                r: ["Government is also a user. The Namma Arasu WhatsApp chatbot is set to grow from 76 to 275 public services, the kind of assistant this course teaches you to build and guard."],
            },
            {
                k: "p",
                r: [
                    "The state's IT sector already exports more than ₹2.5 lakh crore a year and supports over 20 lakh jobs, directly and indirectly (",
                    src("Analytics India Magazine, Aug 2026", TN_BUDGET),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["As a result, more AI-trained graduates will reach Chennai's job market every year. For working professionals, then, deployed projects and domain knowledge are what will set a profile apart."],
            },
            {
                k: "p",
                r: ["Experienced hires have one more edge: they can explain why an AI system should, or should not, be trusted with a real business process. The responsible AI module is built around that conversation."],
            },
            { k: "h3", t: "A Study Week That Fits a Chennai Job" },
            {
                k: "p",
                r: ["Most Chennai learners stay employed for the full 9 months. An engineer on day shifts along OMR might plan the weekday batch like this:"],
            },
            {
                k: "table",
                caption: "One way to plan the week (your mentor helps you adjust it)",
                head: ["When", "Activity", "Hours"],
                rows: [
                    ["Monday to Thursday, 8:00 to 10:30 PM IST", "Live class, with questions taken during the session", "About 10"],
                    ["Saturday morning", "The module project, with the brief and notebook open side by side", "2 to 3"],
                    ["Sunday", "Review notes; book a 1:1 doubt slot if something is unclear", "1 to 2"],
                    ["During a capstone", "An optional mentor-led lab session at Nungambakkam", "As booked"],
                ],
            },
            {
                k: "p",
                r: ["On rotating shifts, or supporting US clients late at night? Then the weekend batch keeps weeknights clear: four-hour classes start at 8:00 AM IST every Saturday and Sunday."],
            },
            {
                k: "p",
                r: ["Monsoon weeks and release crunches happen to everyone. Fall behind, though, and the 3-year Flexi Pass lets you pick the module up again with a later batch."],
            },
            { k: "h3", t: "How the 9 Months Build Toward a Chennai AI Role" },
            {
                k: "p",
                r: ["The modules stack, so each one leaves you with a piece of work for your portfolio. This is how they connect to the industries described above:"],
            },
            {
                k: "table",
                caption: "Program stages and their use in Chennai's job market",
                head: ["Stage", "Length", "Portfolio piece", "Where it applies in Chennai"],
                rows: [
                    ["Induction", "3 days", "A learning plan and a chosen target role", "SaaS, GCC, IT services or plant analytics"],
                    ["Python for GenAI", "1.5 months", "Notebooks that clean and chart messy data", "Shop-floor logs, ticket queues, sales sheets"],
                    ["Foundation for GenAI", "1 month", "Classifiers, a small neural network and BERT", "Quality inspection and text classification"],
                    ["Advanced Generative AI", "2 months", "A retrieval assistant and a tuned model", "Service manuals, policies, Tamil and English content"],
                    ["Agentic AI and Automation", "1.5 months", "Agents that call APIs and hand work to each other", "Retail operations, SaaS support, internal IT"],
                    ["LLMOps and Deployment", "1 month", "A deployed app with cost and uptime tracking", "Teams running AI on data centre and cloud capacity"],
                    ["Responsible AI", "2 weeks", "Guardrails and a governance checklist", "Client audits in IT services and regulated sectors"],
                ],
            },
            {
                k: "p",
                r: ["Together the modules take roughly seven and a half months. After that, capstone work and interview preparation complete the 9-month program."],
            },
            { k: "h3", t: "Switching into AI from a Plant, a Hospital or IT Services" },
            {
                k: "p",
                r: ["Chennai's working population spans auto and electronics plants, hospitals, banks and large IT services firms. Each also brings domain knowledge that an AI model cannot learn from code alone."],
            },
            {
                k: "p",
                r: ["A quality engineer understands defect types; a support lead knows which tickets repeat; a hospital administrator knows where paperwork piles up. In other words, those are ready-made capstone problems."],
            },
            {
                k: "p",
                r: ["Non-programmers start with extra Python help in Module 1. Testers and support engineers already in IT, however, can move faster through it and spend more time on agents and deployment."],
            },
            { k: "h3", t: "What the Opening Weeks Look Like" },
            {
                k: "p",
                r: ["Induction takes three days. You set up Python and your accounts, meet the mentor team and agree on a target role, whether that is a SaaS product team, a GCC or plant analytics."],
            },
            {
                k: "p",
                r: ["Module 1 then teaches Python from the ground up. Within a month you should be able to read a CSV of machine readings or support tickets, clean it and plot what changed, without help."],
            },
            {
                k: "p",
                r: ["Already code for a living? Use the early weeks to start an AI Co-Lab brief or your BYOP idea, so the portfolio grows from the first month rather than the fifth."],
            },
            { k: "h3", t: "Working in Sriperumbudur, Oragadam or Mahindra World City?" },
            {
                k: "p",
                r: ["Plant and factory shifts rarely end on time, so the weekend batch suits most people on the industrial belt. Every class is online, too, which means no Sunday drive into the city."],
            },
            {
                k: "p",
                r: ["Your shop-floor knowledge is also a capstone in waiting: defect photos, maintenance logs and supplier delays are exactly the data the vision, forecasting and agent modules work on."],
            },
            { k: "h3", t: "Five Checks Before You Pick an AI Institute in Chennai" },
            {
                k: "ol",
                items: [
                    [k("Live or recorded?"), " Ask to sit in on a real class, not a pre-made demo video."],
                    [k("Batch size:"), " smaller groups mean more mentor time per person; Learnbay keeps batches to 25 seats."],
                    [k("Syllabus depth:"), " look for retrieval, agents and deployment, not only prompts and chatbots."],
                    [k("Proof of work:"), " check that every module ends in a project you could show an interviewer."],
                    [k("Honest placement terms:"), " support should be clearly described, and no one should promise a job."],
                ],
            },
            { k: "h3", t: "Learning from Coimbatore and the Rest of Tamil Nadu" },
            {
                k: "p",
                r: [
                    "Chennai is not the state's only tech base. EY and CII count over 75 GCCs in Coimbatore, see a path to nearly 200 by 2032, and put the city's tech workforce above 3 lakh (",
                    src("EY, Sep 2026", EY_CBE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Learners in Coimbatore, Madurai, Trichy or Salem take the same live classes, mock interviews and project reviews as anyone in Chennai. A trip to Nungambakkam, however, is optional, useful mainly for a capstone lab day."],
            },
            { k: "h3", t: "Reaching Nungambakkam, and Who Needs To" },
            {
                k: "p",
                r: [
                    "The centre is on Haddows Road, about 1.1 km from Thousand Lights station on the Blue Line. Metro Phase 2 adds a 14.6 km Poonamallee-Vadapalani stretch through Porur, part of a 118.9 km network (",
                    src("DT Next, Sep 2026", METRO_P2),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For learners in Porur and Poonamallee, that link to Vadapalani makes a lab visit simpler. Everyone else can still stay online: lab sessions are optional and booked ahead with a counsellor."],
            },
            {
                k: "p",
                r: ["The centre keeps office hours: 10 AM to 6 PM on weekdays and 10 AM to 3 PM on Saturdays. A Saturday slot often works best for anyone with a weekday office job in Guindy or along OMR."],
            },
            {
                k: "p",
                r: ["Driving in from the suburbs? Leave extra time for central Chennai traffic and parking, or instead take the metro to Thousand Lights and walk the last kilometre."],
            },
            { k: "h3", t: "Commute and Batch Planner by Chennai Area" },
            {
                k: "p",
                r: ["Classes need no travel at all, so your area mainly decides which batch is easier. Still, a lab visit is worth planning, because central Chennai traffic can eat an afternoon."],
            },
            {
                k: "table",
                caption: "Which batch tends to fit, by where you live or work (a planning aid; your counsellor can adjust it)",
                head: ["Where you live or work", "What usually shapes your week", "Batch that tends to fit", "If you visit the lab"],
                rows: [
                    ["OMR: Sholinganallur, Thoraipakkam, Siruseri", "Long evening drives home", "Weekday batch from home, or weekends", "Pick a Saturday slot and allow for traffic"],
                    ["Guindy, Alandur and Little Mount", "Offices close to the Blue Line", "Weekday batch", "Blue Line north to Thousand Lights, then about 1.1 km"],
                    ["Sriperumbudur, Oragadam, Mahindra World City", "Plant shifts that overrun", "Weekend batch", "Only for capstone milestones, booked ahead"],
                    ["Anna Nagar, Koyambedu, Ambattur", "A shorter cross-city drive", "Either batch", "Book a counsellor slot first"],
                    ["Velachery, Tambaram, Pallavaram", "Office hours plus family time", "Weekend mornings", "Saturday lab hours run 10 AM to 3 PM"],
                    ["Coimbatore, Madurai, Trichy", "Distance from Chennai", "Either batch, fully online", "Only if you want a capstone day in person"],
                ],
            },
            { k: "h3", t: "From Your Current Chennai Job to an AI Role" },
            {
                k: "p",
                r: ["Most Chennai learners already work in IT services, a plant or a financial centre. So the fastest route usually builds on that job instead of starting over. Here are common starting points:"],
            },
            {
                k: "table",
                caption: "Starting roles, realistic next roles and the program pieces that bridge them (patterns, not promises)",
                head: ["Today you work as", "A realistic next role", "Modules to lean on", "A program project that tells your story"],
                rows: [
                    ["Manual or automation tester in IT services", "AI Automation Engineer", "Agentic AI and Automation; Responsible AI", "Sale-Day Customer Service Agents"],
                    ["Java or .NET developer at a GCC", "Generative AI Engineer", "Advanced Generative AI; LLMOps and Deployment", "Production LLMOps Platform"],
                    ["Quality or maintenance engineer at a plant", "Machine Learning Engineer", "Python for GenAI; Foundation for GenAI", "Connected-Car Diagnostics Assistant"],
                    ["Claims or underwriting staff at an insurer", "AI Engineer", "Advanced Generative AI; Agentic AI and Automation", "Claims Triage & Fraud Agent"],
                    ["Production support or cloud admin", "MLOps / LLMOps Engineer", "LLMOps and Deployment", "Real-Time Fraud Explainer"],
                    ["Final-year student or fresh graduate", "AI Engineer", "All seven, with extra Python support", "Any brief, chosen with your mentor"],
                ],
            },
            {
                k: "p",
                r: ["None of these moves is automatic. Still, they show where your present experience shortens the climb, and which project gives an interviewer a reason to believe it."],
            },
            { k: "h3", t: "How to Read a Chennai AI Job Post" },
            {
                k: "p",
                r: ["Chennai AI listings often stack three layers in one post. First comes the model work: machine learning, LLMs, retrieval or agents. Next comes the platform, usually a named cloud. Finally comes the domain."],
            },
            {
                k: "p",
                r: ["Read the domain layer closely, because it decides the interview. A connected-vehicle team will probe sensor data and noisy labels. An insurer, by contrast, will ask how a model explains a rejected claim."],
            },
            {
                k: "p",
                r: ["Then map each line to a module. LangChain, RAG and vector stores belong to Advanced Generative AI. Multi-agent systems and tool calling belong to the agentic module. Serving, monitoring and cost belong to LLMOps."],
            },
            {
                k: "p",
                r: ["Years of experience in a post are often a range, not a wall. So if you meet most of the skills and can show a deployed project, apply anyway and let the portfolio argue for you."],
            },
            { k: "h3", t: "Preparing for Interviews at Chennai Employers" },
            {
                k: "p",
                r: ["Expect most AI interview loops here to test basics first, then a system you built. Use the program's mock interviews to rehearse each stage in turn:"],
            },
            {
                k: "ul",
                items: [
                    [k("First, a coding round:"), " Python, Pandas and a small ML task, so keep your Module 1 and Module 2 notebooks tidy."],
                    [k("Next, a project deep dive:"), " explain why you chose a model, how you tested it and what failed first."],
                    [k("Then a design question:"), " for instance, a RAG assistant over warranty manuals or claim files, with costs."],
                    [k("Finally, a responsible AI check:"), " especially at insurers and banks, on guardrails, privacy and human review."],
                ],
            },
            {
                k: "p",
                r: ["Ask your mentor to set the design question in your target industry. That way, the practice matches the Chennai teams you plan to apply to, whether they build cars, policies or software."],
            },
            { k: "h3", t: "A First Lab Day at Nungambakkam" },
            {
                k: "p",
                r: ["Lab days are optional, so most learners save them for a capstone milestone. Book the slot with a counsellor first, because sessions are planned ahead around mentor time."],
            },
            {
                k: "p",
                r: ["Bring your laptop with the project notebook already running, plus the one question that blocked you that week. As a result, the mentor's time goes on the hard part, not on setup."],
            },
            {
                k: "p",
                r: ["Saturday hours run from 10 AM to 3 PM. So a weekend learner can finish the 8:00 AM online class, travel across town and still get a lab session the same day."],
            },
            {
                k: "p",
                r: ["Afterwards, write down what changed in your design. Then share the update with your project group, so teammates who stayed online keep pace with you."],
            },
            { k: "h3", t: "Before You Enrol: A Checklist for Chennai Learners" },
            {
                k: "ul",
                items: [
                    ["Block 8-10 hours a week first, especially around release crunches or plant audits."],
                    ["Pick weekday or weekend by your commute and shifts, not by habit."],
                    ["Take the 10-minute skill-gap test, then share the result with your counsellor."],
                    ["Ask about EMI, scholarship and the group discount before you pay, so the plan fits your budget."],
                    ["Choose one target industry, for example auto, insurance or SaaS, so your capstone has a clear reader."],
                    ["Also check that your laptop runs Python and a browser notebook smoothly before induction."],
                ],
            },
            { k: "h3", t: "One Chennai Learner's Route" },
            {
                k: "p",
                r: ["Read the story as an illustration. Meena tests infotainment software at a supplier near Sriperumbudur."],
            },
            {
                k: "p",
                r: ["She chooses the weekend batch, because her weekday shifts often overrun. Then she leans on the extra Python help, since her scripts so far were mostly test macros."],
            },
            {
                k: "p",
                r: ["By the agentic module, she builds an agent that groups failed test logs and drafts a bug note. Next, she grows it into her capstone, with a mentor checking how she evaluates it."],
            },
            {
                k: "p",
                r: ["Finally, she aims at AI automation roles in automotive GCCs, with a portfolio that shows both the domain and the code. Real outcomes differ with effort, experience and the market."],
            },
            { k: "h3", t: "Project Ideas Drawn from Chennai's Industries" },
            {
                k: "p",
                r: ["Use these as starting points for a capstone or a bring-your-own-project brief. Each, though, is a suggestion for you to build; none describes a past learner's project."],
            },
            {
                k: "cards",
                items: [
                    { icon: "chat", title: "Tamil-English service bot", body: "A bilingual assistant for a bank or telecom help desk, scored on mixed-language questions." },
                    { icon: "cpu", title: "Weld and paint defect spotter", body: "A vision model that flags faults in assembly-line photos, built from Module 2's deep learning." },
                    { icon: "file", title: "EV service manual assistant", body: "RAG over workshop manuals: a technician asks a question and gets the right page, cited." },
                    { icon: "zap", title: "Store replenishment agent", body: "Agents read sales and stock data, then draft reorder suggestions for a store manager to approve." },
                    { icon: "layers", title: "Public-service FAQ assistant", body: "Answers questions on government services from official documents, with guardrails against guessing." },
                    { icon: "rocket", title: "SaaS ticket summariser", body: "Condenses support tickets and suggests replies, with token cost tracked as in Module 5." },
                ],
            },
            { k: "h3", t: "Where Chennai Learners Log In From" },
            {
                k: "ul",
                items: [
                    [k("OMR and the southern IT belt:"), " Perungudi, Taramani, Thoraipakkam, Sholinganallur, Siruseri and Velachery."],
                    [k("Guindy and the south-west:"), " Guindy, St. Thomas Mount, Pallavaram, Porur and Poonamallee."],
                    [k("Central Chennai:"), " Nungambakkam, T. Nagar, Mylapore and Teynampet, the closest areas to the centre."],
                    [k("North and west:"), " Anna Nagar, Koyambedu, Ambattur and Perambur."],
                    [k("Across Tamil Nadu:"), " Coimbatore, Madurai and Trichy. Coimbatore alone had 75+ GCCs in 2026 (", src("EY, Sep 2026", EY_CBE), ")."],
                ],
            },
            {
                k: "note",
                r: ["Figures in this section come from news reports, the state budget, Anarock and company announcements. They are market facts, never Learnbay outcomes."],
            },
        ],
    },
    modes: {
        h3: "Your Week on the Course: Evenings, Weekends or the Lab",
        intro: "Pick the batch that sits around your office hours. Both share one syllabus and one mentor team, and the Flexi Pass also lets you move between them.",
        weekday: ["Around 10 live hours over four evenings", "1:1 doubt sessions whenever you are stuck", "Missed a class? Catch it in a later batch on the Flexi Pass"],
        weekend: ["Saturday and Sunday mornings, four hours each", "Startup problems to solve through AI Co-Lab (30+ startups)", "Your own project idea (BYOP), with a mentor checking each step"],
        third: ["Teaching stays live online; Nungambakkam adds face-to-face project time", "Group capstone work alongside your assigned project mentor"],
    },
    join: {
        h2: "Joining the AI Classes in Chennai, Step by Step",
        steps: [
            [k("Sit in on a demo:"), " see a live class, then talk fees, EMI and timings with a counsellor by phone or at Haddows Road."],
            [k("Check your skill gap:"), " a short online test, about 10 minutes long, compares what you know with what AI employers ask for."],
            [k("Profile review:"), " a counsellor builds your learning plan around your background and sets any scholarship, up to 25%."],
            [k("Lock in your batch:"), " weekday or weekend, paid as ₹1,59,000 + GST in one go or from ₹7,999/month on no-cost EMI."],
        ],
        hours: "Weekday classes run 8:00-10:30 PM IST, Monday through Thursday. Weekend classes run 8:00 AM-12:00 PM IST on Saturdays and Sundays. Project work, however, takes extra hours beyond class time.",
    },
    why: {
        h2: "How Learnbay Approaches AI Training in Chennai",
        intro: [
            [
                "Interviewers at Chennai's GCCs and product firms want proof, not slides. Our ",
                k("AI training in Chennai"),
                " closes each module with a mentor-reviewed project, so your portfolio grows month by month.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Startup briefs, not toy demos", body: "AI Co-Lab pairs you with 30+ AI startups on live problems." },
            { icon: "users", title: "25 seats, real mentor time", body: "Small batches, live classes and 1:1 doubt sessions." },
            { icon: "layers", title: "Today's AI stack", body: "Python to LangGraph agents, with RAG, MCP and LLMOps on the cloud." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Repeat any topic in a later live batch for three years." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "With mock rounds, a reworked resume and referrals." },
            { icon: "award", title: "IIT Patna, IBM, Microsoft", body: "Plus a capstone project certificate for your real-time project." },
        ],
        whoH3: "Who Is This Program Built For?",
        who: [
            { icon: "cpu", title: "Engineers in IT services", body: "Developers, testers and production support staff who want AI work on their next project." },
            { icon: "briefcase", title: "Domain professionals", body: "Banking, manufacturing, healthcare or logistics staff who want AI on their side." },
            { icon: "brain", title: "Graduates and freshers", body: "No prerequisites: Python is taught from the basics, with extra mentor help." },
        ],
        whoMore: [
            "Already delivering software to clients? The ",
            link("Forward Deployed Engineer course in Chennai", FDE_PAGES.chennai),
            " goes deeper on client delivery. Writing code all day? Consider ",
            link("GenAI and Agentic AI for Software Developers", "/artificial-intelligence/genai-software-developers"),
            ".",
        ],
        fitH3: "Will This Course Suit You?",
        fit: {
            yes: ["You are aiming for an AI role, from IT or another field", "8-10 hours a week is time you can protect", "Hands-on building suits you better than lectures", "You want work to show, not only a certificate"],
            no: ["A guaranteed job is what you are looking for", "Recorded videos alone would suit you", "Regular project deadlines would not fit your life"],
        },
        vsH3: "Live Mentor-Led Classes vs Recorded Videos vs a Degree",
    },
    domain: {
        h2: "Adding a Domain Elective to Your AI Skills",
        intro: [
            "What you know about your industry counts in AI interviews. So pick an elective that matches your field, with a mentor's help, so this ",
            k("AI and ML course in Chennai"),
            " builds on experience you already have.",
        ],
    },
    cert: { h2: "AI Certification from IIT Patna, IBM and Microsoft", lead: "Each certificate covers a different part of your profile:" },
    syllabus: {
        h2: "What the Syllabus Covers, Module by Module",
        intro: "Seven modules run from Python to responsible AI. Machine learning and deep learning come before GenAI, so it doubles as an AI ML course in Chennai. Open any module for its chapters.",
        bodies: [
            "Three days of setup and goal-setting: tools installed, and a target role chosen, in SaaS, a GCC or factory analytics.",
            "Python through OOP and regex, then Pandas and plotting on data like Chennai's factory logs and SaaS support tickets.",
            "Regression, classification, neural networks and NLP up to BERT, the maths behind every model you will later prompt or tune.",
            "LLMs, prompting, Hugging Face, RAG, fine-tuning, GANs, diffusion and Azure OpenAI: the GenAI core behind assistants and content tools.",
            "Agents that plan and use tools in AutoGen, CrewAI and LangGraph, connected through MCP and A2A, and deployed on AWS Bedrock.",
            "Packaging, serving and watching LLM apps in production: versions, containers, deployment pipelines, cost and reliability.",
            "Risk, guardrails, human checkpoints and audit readiness, so your AI system can pass a client's compliance review.",
        ],
    },
    genai: {
        h2: "GenAI, RAG and AI Agents in Depth",
        body: [
            [
                "Using LangChain, LlamaIndex and Azure OpenAI, you build apps on models like GPT, LLaMA and Claude. You feed them company knowledge through retrieval (RAG) and adapt them with LoRA or QLoRA fine-tuning.",
            ],
            [
                "The agentic module then moves from single prompts to systems: agents that plan, use tools and pass work to each other on LangGraph, CrewAI and AutoGen, connected through MCP. Unsure how the two differ? See ",
                link("our explainer on agentic AI", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
            [
                "For Chennai learners, language is a natural test case. Many local products serve customers in Tamil and English, so you can judge a RAG assistant on mixed-language questions, then add guardrails before it answers anything about money or health.",
            ],
        ],
    },
    tools: { h2: "AI Frameworks and Tools You Will Use", lead: "tools across the course, from NumPy and Pandas notebooks to agent frameworks and cloud deployment." },
    placement: {
        h2: "Placement Support for AI Learners in Chennai",
        lead: ["Job preparation starts while you are still learning. Support covers:"],
        bullets: ["Assured AI job interviews", "Mock interviews styled on MNC and GCC rounds", "A mentor-checked portfolio and a rebuilt resume", "Referrals across 350+ hiring partners"],
        jobsH2: "Which AI Jobs Can You Target in Chennai?",
        jobsLead: ["The course prepares you for roles like these:"],
        market: [
            {
                k: "p",
                r: [
                    "Who is building AI teams locally? In February 2026, embedUR Systems opened an edge AI centre in Chennai with room for 100 engineers, part of a ₹500 crore Tamil Nadu investment (",
                    src("Analytics India Magazine, Feb 2026", AIM_EMBEDUR),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In October 2026, LTM opened its BlueVerse Industrial AI Lab in the city, working on computer vision, industrial AI agents and small language models for factories (",
                    src("Analytics India Magazine, Oct 2026", AIM_LTM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Both, however, are employer announcements, not Learnbay placement results. For a wider view, read ",
                    link("the AI roles Indian employers hire most", "/blogs/ai-jobs-in-india"),
                    ".",
                ],
            },
        ],
        salaryH3: "AI Salaries: Chennai Estimates and India Bands",
        salaryLead: [
            "Chennai estimates differ by source: ₹12.1-14 LPA for AI engineers (",
            src("Internshala, Jun 2026", INTERNSHALA),
            ") and a ₹16.8 LPA median in a 2026 salary model (",
            src("Hyring, Nov 2026", HYRING),
            "). India-wide bands by role (",
            src("Taggd, 2026", TAGGD),
            "):",
        ],
        salaryNote: ["So treat all of these as market data rather than Learnbay results. Your offer depends on your experience, the employer and the work you can show."],
    },
    projects: {
        h2: "Capstone Projects Set in Real Industries",
        intro: "Chennai capstones start from a real business problem, mix skills from several modules and set a measurable target for your build.",
        // by local demand (10 Dec 2026): automotive (Ford, Hyundai, RNTBCI) -> Connected-Car Diagnostics Assistant (14);
        // insurance GCCs (Chubb) -> Claims Triage & Fraud Agent (1); wind energy R&D and industrial AI (Nordex, LTM) ->
        // Field Maintenance Copilot (12), shown in full on no other AI city page; SaaS maps to the LLMOps brief (6) in the table
        pick: [14, 1, 12],
        demand: {
            h3: "AI Projects Chennai Employers Hire For",
            lead: [
                "Chennai hires for AI across cars, insurance, banking, SaaS, energy and retail. So each row below links a local employer signal to a project or module you complete in this program. Employer news is market data, not Learnbay placements.",
            ],
            caption: "Chennai industries, named employers and the matching program work (sources read 10 Dec 2026)",
            head: ["Local industry", "Who hires in Chennai", "What you build in the program"],
            rows: [
                [
                    "Automotive and connected vehicles",
                    ["Ford Business Solutions: about 500 hires planned for 2027 in tech, data, AI and connected-vehicle roles (", src("The People's Board, Aug 2026", TPB_FORD), "); Hyundai's Chennai plant runs AI quality checks and predictive maintenance (", src("Autocar Professional, Oct 2025", AC_HYUNDAI), ")"],
                    "Connected-Car Diagnostics Assistant: anomaly detection on sensor data plus RAG over service manuals",
                ],
                [
                    "Insurance capability centres",
                    ["Chubb: its first Chennai GCC, about 220 professionals (", src("The Tribune via ANI, Jul 2026", TRIB_CHUBB), ")"],
                    "Claims Triage & Fraud Agent: multi-agent document checks with a person reviewing every flag",
                ],
                [
                    "Banking technology and analytics",
                    ["U.S. Bancorp: first India GCC at Embassy Tech Splendid, 3,000 to 5,000 hires expected over the next few years (", src("Prop News Time, Mar 2026", OA_USBANK), ")"],
                    "Loan Underwriting Copilot, plus the BFSI domain elective",
                ],
                [
                    "SaaS products",
                    ["Zoho: in-house Zia LLM, 25+ AI agents and an MCP server (", src("Analytics India Magazine, Jul 2025", AIM_ZOHO), ")"],
                    "Production LLMOps Platform, with MCP and agents from the Agentic AI and Automation module",
                ],
                [
                    "Wind energy and industrial R&D",
                    ["Nordex: a Chennai R&D centre with about 1,000 jobs (", src("The Tribune via ANI, Jul 2026", TRIB_CHUBB), ")"],
                    "Field Maintenance Copilot: multimodal RAG over equipment manuals, plus the Energy domain elective",
                ],
                [
                    "Retail capability centres",
                    ["Walgreens: first India GCC at DLF Downtown Taramani, 250+ jobs in year one (", src("ThePrint via PTI, Sep 2026", PRINT_WBA), ")"],
                    "Sale-Day Customer Service Agents: LangGraph agents with MCP tool calls and a human handover",
                ],
            ],
            // kept under 60 words (the link labels carry screen-reader text); publication dates are in the table
            source: [
                "All read 10 Dec 2026: ",
                src("The People's Board", TPB_FORD),
                ", ",
                src("Autocar Professional", AC_HYUNDAI),
                ", ",
                src("The Tribune", TRIB_CHUBB),
                ", ",
                src("Prop News Time", OA_USBANK),
                ", ",
                src("Analytics India Magazine", AIM_ZOHO),
                ", ",
                src("ThePrint", PRINT_WBA),
                ".",
            ],
        },
    },
    centre: {
        h2: "Learnbay Chennai Centre in Nungambakkam: Optional Classroom Labs",
        body: [
            [
                "Teaching is live online, so learners in Velachery, Porur or Coimbatore join the same batches. Want an ",
                k("AI institute in Chennai"),
                " you can also walk into? Our Nungambakkam centre hosts optional project labs with mentors.",
            ],
            ["Counsellors also meet visitors there, for a talk about the syllabus, fees and EMI options. Book a slot before you visit."],
            ["The lab earns its place during capstones, when a design question is easier to settle across a table. On other weeks, however, the same mentors are a video call away."],
        ],
    },
    guidesIntro: "Comparing AI courses in Chennai, or planning a move from IT services or a plant into AI? These guides explain how to choose, which careers are growing and which skills interviews probe.",
    faq: [
        {
            q: "What are the AI course fees in Chennai?",
            a: "Fees vary with course length and support. Learnbay's 9-month program costs ₹1,59,000 plus GST, with no-cost EMI from ₹7,999/month. Scholarships reach 25% on profile review, and groups of 2, 3 or 4+ get 5%, 8% or up to 10% off.",
        },
        {
            q: "Can I attend AI classes offline in Chennai?",
            a: "Partly. Teaching is live online, and the Nungambakkam centre runs optional classroom labs where mentors guide your project work in person. So you can mix the two: study online through the week and use the lab for project sessions.",
        },
        {
            q: "Where is Learnbay's centre in Chennai?",
            a: `${CENTRE.address}. Thousand Lights metro station on the Blue Line is about 1.1 km away. Please book a slot before you visit.`,
        },
        {
            q: "Are there weekend AI classes in Chennai?",
            a: "Yes. Weekend learners meet live online on Saturday and Sunday mornings, 8:00 AM-12:00 PM IST, about 8 hours a week. It especially suits people with full-time jobs in Chennai's IT and GCC offices.",
        },
        {
            q: "Which companies hire AI engineers in Chennai?",
            a: "Chennai's 400+ GCCs are the largest employer base; Analytics India Magazine names TransUnion, Adidas, Maersk, AstraZeneca and Ford among them (September 2026). AI teams have opened: embedUR Systems' edge AI centre and LTM's BlueVerse Industrial AI Lab, both in 2026.",
        },
        {
            q: "What is the AI engineer salary in Chennai?",
            a: "Estimates vary. Internshala lists ₹12.1-14 LPA for AI engineers in Chennai (June 2026), and Hyring's 2026 salary model puts the median at ₹16.8 LPA, rising with experience. These are market figures, not Learnbay outcomes.",
        },
        {
            q: "Is Chennai a good city to start an AI career?",
            a: "It is a strong option. Chennai holds 6.4% of India's AI job postings (CBRE Research, February 2026) and 9% of India's GCC hiring (foundit, 2026). With online classes, you can also prepare here for AI roles elsewhere.",
        },
        {
            q: "Can I join from Coimbatore or elsewhere in Tamil Nadu?",
            a: "Yes. The course is taught entirely live online, including project reviews and mock interviews, so learners in Coimbatore, Madurai or Trichy sit in the same batches. Visiting Nungambakkam, however, stays optional.",
        },
    ],
    faqLabel: "AI Course in Chennai",
    faqSub: "Local answers: Chennai fees, the Nungambakkam lab, weekend batches, employers and pay",
    courseDescription: "Live online AI course for Chennai learners: 9 months and 400+ live hours of Python, machine learning, GenAI, RAG, AI agents and LLMOps, with optional classroom labs at Nungambakkam, certificates from IIT Patna, IBM and Microsoft, and placement assistance.",
    closing: {
        title: "Not sure yet? Find your AI skill gap in 10 minutes.",
        body: "A quick online test measures how ready you are for the AI jobs open in Chennai. Rather talk first? WhatsApp us, call, or visit Nungambakkam.",
        related: [
            "Comparing providers? Read ",
            link("how India's AI courses stack up", "/blogs/best-ai-courses-in-india-compared"),
            ", or see the ",
            link("best FDE courses in Chennai", FDE_BLOGS.chennai),
            ".",
        ],
    },
    areasLede: "Learners across Chennai, from OMR to Ambattur, join the live online AI classes; the Nungambakkam lab is there for optional face-to-face project work.",
    sources: [
        `${CBRE} | CBRE Research: Chennai 6.4% of India's AI job postings (64,500+ AI-tagged Naukri listings) | Business Today, 18 Feb 2026; read 9 Dec 2026`,
        `${AIM_GCC} | Chennai: more than 400 GCCs, over 2.1 lakh professionals; GCCs named include TransUnion, Adidas, Maersk, AstraZeneca, Ford | Analytics India Magazine, 30 Sep 2026; read 9 Dec 2026`,
        `${BT_FOUNDIT} | foundit Insights Tracker: Chennai 9% of India's GCC hiring (2026) | Business Today, 1 Jul 2026; read 9 Dec 2026`,
        `${AIM_EMBEDUR} | embedUR Systems Edge Intelligence Centre in Chennai, capacity 100 engineers, part of ₹500 crore TN investment | Analytics India Magazine, 25 Feb 2026; read 9 Dec 2026`,
        `${AIM_LTM} | LTM BlueVerse Industrial AI Lab in Chennai: computer vision, industrial AI agents, manufacturing small language models | Analytics India Magazine, 23 Oct 2026; read 9 Dec 2026`,
        `${INTERNSHALA} | AI engineer salary in Chennai ₹12.1-14 LPA (city table, no source named) | Internshala, updated 30 Jun 2026; read 9 Dec 2026`,
        `${HYRING} | AI engineer median in Chennai ₹16.8 LPA (Hyring India Salary Model 2026, modelled estimate) | Hyring, updated 27 Nov 2026; read 9 Dec 2026`,
        `${TAGGD} | India salary bands by AI role (the kit's salary table) | read 2 Dec 2026 (Bangalore AI page)`,
        `${SARVAM} | TN-Sarvam AI Sovereign AI Park MoU: ₹10,000 crore initial, 1,000+ deep-tech jobs, Tamil-first models, Institute for AI in Governance | Business Today, 13 Jan 2026; read 9 Dec 2026`,
        `${TN_BUDGET} | TN budget 2026-27: AI Mission widened, ₹398 crore to the AI, IT and Digital Services dept, IIT Madras curriculum, 5 lakh youth by 2031, AI/ML trade in 50 ITIs, Namma Arasu 76 to 275 services, IT exports ₹2.5 lakh crore+, 20 lakh+ jobs | Analytics India Magazine, 5 Aug 2026; read 9 Dec 2026`,
        `${ANAROCK} | Chennai H1 2026 GCC leasing 1.75 mn sq ft (-37% YoY), 9% of India's GCC leasing | Anarock, 10 Aug 2026; read 9 Dec 2026`,
        `${COLT} | Colt DCS and RMZ: 250 MW committed across Mumbai and Chennai | Indian Infrastructure, 16 Oct 2026; read 9 Dec 2026`,
        `${METRO_P2} | Metro Phase 2 Poonamallee-Vadapalani stretch 14.6 km, part of the 118.9 km Phase 2 | DT Next, updated 26 Sep 2026; read 9 Dec 2026`,
        `${DC_GCC} | Walgreens first India GCC at DLF Downtown, Taramani, 250+ jobs in year one; Starbucks tech centre ~800 roles | Deccan Chronicle, 21 Sep 2026; read 7 Dec 2026 (FDE page)`,
        `${DTNEXT_CORRIDOR} | KLA 12+ acres on the PT Road corridor for a GCC and R&D site | DT Next, 7 Sep 2026; read 7 Dec 2026 (FDE page)`,
        `${DTE_EV} | TN makes nearly 40% of India's EVs | Down To Earth, 25 Aug 2026; read 7 Dec 2026 (FDE page)`,
        `${DTNEXT_EXPORTS} | Kancheepuram district exports $26.4 bn in FY26, second among districts | DT Next, 8 Jul 2026; read 7 Dec 2026 (FDE page)`,
        `${EY_CBE} | Coimbatore 75+ GCCs in 2026, nearly 200 by 2032 (EY-CII), 300,000+ tech workforce | EY press release, 30 Sep 2026; read 7 Dec 2026 (FDE page)`,
        `${SAVILLS_2025} | Chennai 2025 absorption 9.1 mn sq ft, GCCs 38%; OMR Zone 1 36%, PT Road 21%, Mount-Poonamallee Road 17% of leasing | Savills India Chennai Office Year-End 2025; read 7 Dec 2026 (FDE page)`,
        `${CAM_SCHEME} | TN Special Scheme to Promote GCCs 2024: payroll subsidy 30/20/10% over three years, TN-domiciled staff at ₹1 lakh+/month payroll cost, runs to 31 Mar 2027 | Cyril Amarchand Mangaldas, 26 Nov 2025; read 7 Dec 2026 (FDE page)`,
        `${QUESS} | Quess GCC Tech Talent Landscape Q2 FY27: AI, data, cyber 30.3% of GCC tech demand; manufacturing 23.7%, BFSI 19.9%; 38-42% AI/data gap; Coimbatore ~30% QoQ | CXOToday, 5 Nov 2026; read 7 Dec 2026 (FDE page)`,
        `${AIM_AICC} | Qualcomm 2nm chip designed across Bengaluru, Chennai and Hyderabad centres | Analytics India Magazine, 3 Dec 2026; read 7 Dec 2026 (FDE page)`,
        `${TPB_FORD} | Ford Business Solutions (Chennai technology and business centre): ~500 hires planned in 2027, focus technology, data, AI, connected vehicle; 12,000+ people in India (no original outlet named; cites reports of 29 Aug 2026) | The People's Board, 31 Aug 2026; read 10 Dec 2026`,
        `${AC_HYUNDAI} | Hyundai Chennai plant as software-defined factory test bed: AI end-of-line confirmation in minutes, AI predictive maintenance on vibration and temperature data, SPOT quality inspection | Autocar Professional, 15 Oct 2025; read 10 Dec 2026`,
        `${AC_RNTBCI} | RNTBCI new workspace at Mahindra World City for 2,000 more employees; simulation, after-sales engineering, software validation, AI | Autocar Professional, 25 Sep 2024; read 10 Dec 2026`,
        `${TRIB_CHUBB} | Chubb first Chennai GCC, about 220 professionals; Nordex Chennai R&D centre, about 1,000 jobs | The Tribune (ANI), 30 Jul 2026; read 10 Dec 2026`,
        `${OA_USBANK} | U.S. Bancorp first India GCC: more than 650,000 sq ft at Embassy Tech Splendid, Chennai; build-operate-transfer with Cognizant; technology, analytics, back office; 3,000-5,000 hires over the next few years | Prop News Time, 20 Mar 2026; read 23 Dec 2026`,
        `${AIM_ZOHO} | Zoho Zia LLM in 1.3B, 2.6B and 7B sizes; 25+ AI agents; MCP server | Analytics India Magazine, 17 Jul 2025; read 10 Dec 2026`,
        `${PRINT_WBA} | Walgreens first India GCC at DLF Downtown Taramani (OMR GCC corridor), 250+ technology and operational jobs in year one | ThePrint (PTI), 18 Sep 2026; read 10 Dec 2026`,
        "Checked, not used (10 Dec 2026): Ford careers AI job pages for Chennai (search results listed AI, agentic AI and warranty analytics roles, but the pages returned 404 when opened); Freshworks 2026 hiring (only job boards and a 2025 Mint summary; May 2026 layoff news); BioSpectrum, 1 Sep 2026 (its AstraZeneca, GSK and Lilly headcounts refer to Bengaluru, not Chennai)",
    ],
};
export const applyChennaiAi = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
