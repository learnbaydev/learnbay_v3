import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * AI Course in Mumbai (existing live URL, stays indexed). Plan: seo-plan/AI-CITY-PLAN-2026-12-09.md, sections 3, 4, 6.
 * Sells the GenAI and Agentic AI Master Program, as every AI city page does. No FDE page in Mumbai, so FDE links go to
 * the FDE India page. Centre: the Churchgate Project Innovation Lab (content/contact.ts labsSection).
 *
 * Keywords (Semrush India, Keyword Owners list, 6,510/month): AI course in Mumbai, AI courses in Mumbai, artificial
 * intelligence course in Mumbai, AI training in Mumbai, AI institute in Mumbai, AI classes in Mumbai, AI ML course in
 * Mumbai, AI course fees in Mumbai, AI and ML course in Mumbai. "best AI courses in Mumbai" stays with the city blog.
 *
 * Live page claims (data/datascience__mumbai__artificial-intelligence-ai-course-training-mumbai.json), read 9 Dec 2026.
 * CARRIED:
 * - IBM certificate, "IBM Certified" eyebrow, IBM & Microsoft collaboration: kit certs and collab (IBM, Microsoft).
 * - "IBM Project Certificate" / "Project certification": the capstone project certificate (kit certLines).
 * - Microsoft certification: kit certLines.
 * - "1:1 Doubt Session": modes (weekday card) and why cards.
 * - "Job-ready with interview support", resume prep, soft skills, mock interviews, portfolio, referrals: placement bullets.
 * - "Designed For Professionals" / "AI for working professionals": the H1 ending "for Working Professionals".
 * - "10+ live projects" (meta): projects intro (the program page lists 12+ capstone projects, so it holds).
 * - 400+ hours of live sessions, all classes live and interactive: answer, syllabus intro.
 * - Mentors from product-based companies: kit mentors row (Walmart, PayPal, Paytm, Kyndryl).
 * - Support for non-programmers, no prerequisites: syllabus intro, "who" card, FAQ.
 * - 1-3 year Flexi membership: the 3-year Flexi Pass (this program's term).
 * - Classroom and online modes; hybrid (online theory, classroom for capstones and interview prep): modes, centre, FAQ.
 * - Domain specialisation (BFSI, Manufacturing, Energy, Healthcare, Supply Chain) at no extra charge: kit domain list
 *   (the live list is kept) and domain intro.
 * - Group projects, each group with a project mentor: projects intro.
 * - MNC / product-company interviews: "Assured AI job interviews".
 * - "More than 1000 Learnbay alumni ... in AI and ML job roles across Mumbai and all over India": placement market.
 * - "Partnered with leading MNCs & unicorn startups" + referrals through partner consultancies: 350+ hiring partners,
 *   placement bullet.
 * - Fee ₹1,59,000 excluding GST: answer, join, FAQ, kit fee block.
 * - No-cost EMI; zero-interest loan on Aadhaar, PAN and 3 salary slips: local fee FAQ.
 * - Group discount 5% / 8% / up to 10%; job-assistance eligibility (70% score etc.); 1 year of job assistance:
 *   answered on the AI course in India FAQ hub (AI_COURSE.coreFaq), linked from this page's FAQ.
 * - Alumni stories (Preksha Mishra and others), 24x7 learner support: kept from the live data by the kit.
 * LEFT OUT (with reason):
 * - H1 ending "For Managers and Leaders" and the lede "become a data science manager/leader within 11 to 13 months":
 *   they described a different program (Data Science and AI for Managers and Leaders), not the one this page sells.
 * - Duration "13 months" / workload P13M: this program is 9 months.
 * - "Nearly 200 hours" (foundational and advanced courses), 1 to 8 IBM certificates, 1-3 capstones and 8-15 projects
 *   "per course": counts for the five older programs the page used to list, not this one.
 * - "Refunds course fees in case of unsuccessful placement" (one specific course): not a term of this program; the kit
 *   says no course can guarantee a job.
 * - "15-20% early-bird scholarship": replaced by the current "up to 25% scholarship on profile review".
 * - EMI "up to 9 months": the current plans are 6, 9 or 12 months (kit).
 * - A separate "Gen-AI from IBM" certificate (4 certificates): the program's set is IBM, Microsoft, IIT Patna and the
 *   capstone certificate (course-ai.ts); a second IBM GenAI certificate could not be confirmed for this program.
 * - Syllabus topics "search algorithms, logical reasoning, graph theory": not in the current seven-module syllabus.
 * - Live project cards (Samsung, IBM HR, Amazon, BMW): replaced by the program's own domain projects (kit).
 * - "Change your mentor on request": a support policy not confirmed for this program; not repeated.
 * - Section titles naming Canada and Bangalore (copy errors on the live page).
 */
// Sources, all read on 9 Dec 2026 (market facts are never Learnbay outcomes)
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
const ZINNOV = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
const JPM = "https://www.outlookbusiness.com/corporate/jpmorgan-to-add-1000-tech-roles-at-india-gcc-despite-ai-driven-workforce-gains";
const SAVILLS = "https://analyticsindiamag.com/ai-news-updates/mumbai-tops-office-leasing-for-bfsi-gccs-despite-bengalurus-talent-edge";
const FLEXIPLE = "https://flexiple.com/salary/artificial-intelligence-engineer/mumbai";
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
const FDE_INDIA = "/artificial-intelligence/forward-deployed-engineer-course-in-india";
// Uniqueness pass, each read on 9 Dec 2026 (market facts, never Learnbay outcomes):
// Anarock, 10 Aug 2026: MMR H1 2026 GCC leasing nearly tripled to 2.7 mn sq ft, share 14% (from 5%); BFSI still most of
// MMR's occupier base
const ANAROCK = "https://anarock.com/blogs/gcc-india-how-global-capability-centres-are-reshaping-commercial-real-estate-demand";
// W.Media, 20 Mar 2026 (Cushman & Wakefield): Mumbai operational DC capacity 768 MW in Q4 2025, about half of India's
const WMEDIA = "https://w.media/?p=38648";
// Indian Infrastructure, 16 Oct 2026: Colt DCS and RMZ, 64 MW AI-ready Mumbai 3 at the Navi Mumbai campus, first
// hyperscale customer signed
const COLT = "https://indianinfrastructure.com/2026/10/16/colt-dcs-and-rmz-begin-construction-of-third-data-centre-in-mumbai/";
// Analytics India Magazine, 29 Apr 2026: Maharashtra AI Policy 2026: ₹10,000 crore investment, 1.5 lakh jobs, six AI
// CoEs, five AI Innovation Cities, 2 lakh youth trained, 2,000 GPUs, ₹500 crore VC fund (state ₹250 crore), 5,000
// MSMEs, 50 AI tools, Marathi and regional-language datasets
const MAHA = "https://analyticsindiamag.com/ai-news/maharashtra-approves-ai-policy-2026-with-10000-crore-investment-targets-15-lakh-jobs";
// Free Press Journal, 9 Oct 2025: Metro Line 3 fully operational, 33.5 km, 27 stations, Cuffe Parade to Aarey JVLR,
// Churchgate and CSMT named, trains every five minutes at peak, under an hour end to end, access to BKC and SEEPZ/MIDC
const METRO3 = "https://www.freepressjournal.in/mumbai/mumbai-metro-line-3-becomes-fully-operational-promises-faster-sustainable-commute-across-city";
// CXOToday, 15 Sep 2026 (apna data): satellite MMR markets 44.1% of BFSI postings in FY26 vs 44.8% core; Q1 FY27 YoY
// Navi Mumbai +26.0%, Thane +11.2%; technology-tagged BFSI postings more than tripled from a low base
const APNA = "https://cxotoday.com/media-coverage/apna-report-satellite-markets-drive-44-of-mmrs-bfsi-jobs-in-fy26/";
// YourStory, 15 Nov 2026: Sebi chairman Tuhin Kanta Pandey: detailed guidelines for responsible AI use coming, with
// disclosures, accountability of regulated entities and a human-in-the-loop approach; consultation paper June 2025
const SEBI = "https://yourstory.com/2026/11/sebi-issue-ai-usage-guidelines-investor-protection";
// Audit pass (projects in demand), each read on 10 Dec 2026 (market facts, never Learnbay outcomes). Head offices in
// Mumbai (NPCI, ICICI Lombard, JioStar, NSE) are the companies' public addresses, not claims from these articles.
// TechCrunch, 27 Jun 2026: NPCI MD and CEO Dilip Asbe: use AI "to find fraud, and to find mules", to extend credit to
// users and merchants with digital footprints, and for voice and multilingual onboarding; UPI over 750 million daily
// transactions, goal over a billion
const NPCI_TC = "https://techcrunch.com/?p=3134924";
// Free Press Journal, 30 Jun 2026 (citing ET): NPCI pilots an AI system that tracks stolen money across bank accounts in
// real time, so banks can act before funds spread
const NPCI_FPJ = "https://www.freepressjournal.in/tech/npci-pilots-ai-model-to-track-stolen-money-in-real-time-stop-digital-frauds";
// Business Today, 3 Aug 2026: ICICI Lombard: 70% of inbound calls handled by a bot or WhatsApp chatbot (10% a year
// earlier); about one million inbound and outbound bot calls a month; voice bot takes a customer from proposal to
// payment; about 1.5% of annual topline on new technology (CFO Gopal Balachandran)
const ICICIL = "https://www.businesstoday.in/latest/corporate/story/how-icici-lombard-is-using-ai-driven-tech-to-boost-efficiencies-546973-2026-08-03";
// afaqs!, 3 Jun 2026: JioStar plans to hire around 80 AI specialists and engineers; 100-episode AI-generated
// Mahabharat series on JioHotstar drew 6.5 million first-day views; more AI-made series, a Hanuman film, micro-dramas
const JIOSTAR = "https://www.afaqs.com/news/digital/jiostar-plans-more-ai-generated-shows-after-mahabharat-series-gains-traction-11902956";
// Business Today, 19 Jun 2026: JioStar GenAI Media Studio (JAMS), unveiled at Reliance's 49th AGM: one AI-native
// workflow from ideation and script to image, audio, video and publishing
const JAMS = "https://www.businesstoday.in/technology/artificial-intelligence/story/reliance-agm-2026-akash-ambani-unveils-ai-powered-content-studio-what-is-jams-538099-2026-06-19";
// WION, 12 Sep 2026: NSE Chief Business Development Officer Sriram Krishnan: AI surveillance reads behavioural patterns
// to detect manipulation and insider trading; homegrown algorithms for the last two or three years; no detection
// figures published
const NSE = "https://www.wionews.com/india-news/national-stock-exchange-of-india-using-ai-to-track-curb-malpractices-1789228630943";
const ADDRESS = "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020";
export const AI_MUMBAI_CITY = {
    course: "ai",
    place: "mumbai",
    slug: "artificial-intelligence-ai-course-training-mumbai",
    city: "Mumbai",
    key: "mumbai",
    locality: "Mumbai",
    region: "Maharashtra",
    centre: {
        area: "Churchgate",
        address: ADDRESS,
        street: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate",
        postalCode: "400020",
        geo: null,
        map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
        // office-hub.com listing (3 Dinshaw Vacha Rd, near K.C. College): Churchgate station 8 mins walk; listing pin
        // 18.9296, 72.8275 (coworkingcafe.com) is about 650 m south of the station; Wikipedia: Western Line terminus
        reach: "On Dinshaw Vacha Road near K.C. College, about an 8-minute walk from Churchgate station, the southern end of the Western Line. Visits are by appointment, so call or WhatsApp first.",
    },
    // 10 Dec 2026 audit: head term first (56 characters, 520px); description 149 characters, 868px at 13px
    title: "AI Course in Mumbai for Working Professionals - Learnbay",
    description: "AI course in Mumbai: 9 months, 400+ live hours of GenAI, AI agents and ML, IBM, Microsoft and IIT Patna certificates, and an optional Churchgate lab.",
    ogDescription: "Mumbai, Thane and Navi Mumbai professionals: learn GenAI, AI agents and ML live online, earn IBM, Microsoft and IIT Patna certificates, and use the optional Churchgate lab.",
    keywords: [
        "artificial intelligence course in Mumbai",
        "AI course in Mumbai",
        "AI courses in Mumbai",
        "AI training in Mumbai",
        "AI institute in Mumbai",
        "AI classes in Mumbai",
        "AI ML course in Mumbai",
        "AI course fees in Mumbai",
        "AI and ML course in Mumbai",
    ],
    updated: "2026-12-10",
    h1: "AI Course in Mumbai",
    h1Span: "for Working Professionals",
    reviewShuffle: 80,
};
const C = AI_MUMBAI_CITY;
const COPY = {
    hero: {
        eyebrow: "AI & ML Program · Live Online + Churchgate Lab",
        lede: [
            "A live ",
            k("artificial intelligence course in Mumbai"),
            " for people with a full-time job, from Colaba to Thane and Navi Mumbai. Classes stream after office hours or on weekend mornings, so the local train never sets your study time.",
        ],
    },
    answer: "Learnbay's artificial intelligence course in Mumbai runs 9 months, with 400+ live hours, under the name GenAI and Agentic AI Master Program. Classes are online, with optional classroom labs at Churchgate. It costs ₹1,59,000 plus GST, or ₹7,999 a month on EMI. You also get placement assistance, plus IBM, Microsoft and IIT Patna certificates.",
    about: {
        h2: "About the Artificial Intelligence Course in Mumbai",
        intro: [
            "The program is planned around a Mumbai working week. Mentors teach live and every module ends in something you ship, so progress shows early. Learners near Churchgate can also add lab sessions. By the end, three builds sit in your portfolio:",
        ],
        outcomes: [
            { icon: "rocket", title: "A deployed GenAI product", body: "Running on the cloud, with a public link a hiring manager can open." },
            { icon: "brain", title: "A document Q&A assistant", body: "Answers from policy or research files, checked for made-up replies." },
            { icon: "zap", title: "A working agent pipeline", body: "Agents that carry a back-office task, such as a KYC check, end to end." },
        ],
        note: [
            k("Why Mumbai:"),
            " the city holds 56 of India's 333 BFSI capability-centre units, second only to Bengaluru (",
            src("Zinnov, Jun 2026", ZINNOV),
            "). Banks, insurers and market firms keep their risk and data teams close to head office here.",
        ],
        careerH2: "Is AI a Strong Career Bet in Mumbai for 2027?",
        career: [
            [
                "Yes, because the demand is broad. CBRE Research went through more than 64,500 Naukri listings and ranked Mumbai third for AI roles, so the city holds 19.2% of the country's AI-tagged openings, behind only Bengaluru and Delhi NCR (",
                src("CBRE Research via Business Today, Feb 2026", CBRE),
                ").",
            ],
            [
                "Capability centres add to that. foundit puts Mumbai at 11% of India's GCC hiring. Nearly two in three new GCC roles in 2026 (64%) also want AI, data science or automation skills (",
                src("foundit via Business Today, Jul 2026", FOUNDIT),
                ").",
            ],
            [
                "Want the basics first? Read ",
                link("our generative AI guide", "/blogs/generative-ai-complete-guide"),
                " or follow the ",
                link("step-by-step GenAI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                ".",
            ],
        ],
        stats: [
            { value: "19.2%", label: "Mumbai's slice of Indian AI job ads (CBRE)" },
            { value: "56", label: "BFSI GCC units in Mumbai, 2nd in India (Zinnov)" },
            { value: "129%*", label: "average hike reported by Learnbay alumni" },
        ],
        statsNote: STAR_NOTE,
    },
    local: {
        h2: "Learning AI from Mumbai: Finance Employers, Long Commutes and the Churchgate Lab",
        blocks: [
            {
                k: "p",
                r: [
                    "Mumbai rewards AI skills that hold up inside regulated businesses. Banks, insurers and capability centres drive the demand. The commute, however, decides when you can study, so classes run live online at night and on weekend mornings.",
                ],
            },
            { k: "h3", t: "Who Is Hiring for AI in Mumbai" },
            {
                k: "p",
                r: [
                    "Capability centres are taking space quickly. In the first half of 2026, Mumbai-region GCC leasing almost tripled to 2.7 million sq ft, so the region's slice of the national total jumped from 5% to 14% (",
                    src("Anarock, Aug 2026", ANAROCK),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Even so, banks and financial firms still fill most of the region's offices, Anarock notes. That is why Mumbai's AI roles cluster in risk, compliance, operations and customer service."],
            },
            {
                k: "p",
                r: [
                    "Mumbai is also India's data centre capital. Its operational capacity reached 768 MW at the end of 2025, about half of the national total (",
                    src("W.Media on Cushman & Wakefield data, Mar 2026", WMEDIA),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Mumbai-region AI signals by sector (company and market announcements, not Learnbay placements)",
                head: ["Sector", "Signal", "Where the course fits"],
                rows: [
                    ["Banking GCCs", ["Zinnov counts 333 BFSI centre units nationally; Mumbai hosts 56 of them, a close second to Bengaluru (", src("Zinnov, Jun 2026", ZINNOV), ")"], "Document RAG, risk models, compliance guardrails"],
                    ["Global banks", ["JPMorgan is adding roughly 1,000 technologists to its India GCC, and AI data pipelines are on the list (", src("Outlook Business, Jul 2026", JPM), ")"], "Data pipelines, LLMOps"],
                    ["AI-ready data centres", ["Colt DCS and RMZ: a 64 MW AI-ready building on their Navi Mumbai campus, with a hyperscale client already signed (", src("Indian Infrastructure, Oct 2026", COLT), ")"], "Model serving, monitoring, cost control"],
                    ["State programmes", ["Maharashtra AI Policy 2026: a ₹10,000 crore investment target and 1.5 lakh jobs (", src("Analytics India Magazine, Apr 2026", MAHA), ")"], "Agents for citizen services, Marathi-language data"],
                ],
            },
            {
                k: "p",
                r: [
                    "Finance hiring is also spreading beyond the island city. In FY26, Navi Mumbai, Thane and other satellite markets posted 44.1% of the region's BFSI openings, so the core city's 44.8% lead is now very thin (",
                    src("CXOToday on apna data, Sep 2026", APNA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The growth kept going in April-June 2026: BFSI postings rose 26% on the year in Navi Mumbai and 11.2% in Thane. Tech-tagged BFSI postings more than tripled too, although they started from a small base."],
            },
            { k: "h3", t: "Why Regulation Shapes AI Work in Mumbai" },
            {
                k: "p",
                r: [
                    "Mumbai is home to India's market and banking regulators, so AI here is built under close rules. Sebi's chairman has said detailed guidelines on responsible AI use in capital markets are coming soon (",
                    src("YourStory, Nov 2026", SEBI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["They are expected to cover disclosures, the accountability of regulated firms and a human-in-the-loop approach, so that people still review critical decisions. Sebi first consulted on AI principles in June 2025."],
            },
            {
                k: "p",
                r: ["That is why the course gives responsible AI a module of its own. Module 6 covers guardrails, human sign-off and audit readiness, the controls a broker, fund house or bank will ask you to explain."],
            },
            { k: "h3", t: "Maharashtra's AI Policy, in Brief" },
            {
                k: "p",
                r: [
                    "The state cabinet approved its AI Policy 2026 on 29 April 2026. It plans six AI Centres of Excellence and five AI Innovation Cities (",
                    src("Analytics India Magazine, Apr 2026", MAHA),
                    ").",
                ],
            },
            { k: "p", r: ["A ₹500 crore venture fund will back AI startups, with ₹250 crore of it coming from the state."] },
            {
                k: "p",
                r: ["It also promises 2,000 GPUs of shared compute, AI training for about two lakh young people and help for 5,000 MSMEs adopting AI. Funding for Marathi and other regional-language datasets is part of the plan."],
            },
            {
                k: "p",
                r: ["For a working learner, the signal is simple: more AI projects will need people who can build, deploy and govern them. Policy targets like these are not Learnbay outcomes."],
            },
            { k: "h3", t: "Planning a Study Week Around the Mumbai Commute" },
            {
                k: "p",
                r: ["Most Mumbai learners stay in their jobs throughout. Here is one way to plan a weekday-batch week if you usually reach home by about 7:30 PM:"],
            },
            {
                k: "table",
                caption: "A sample weekday-batch week (adjust it with your mentor)",
                head: ["When", "What happens", "Tip"],
                rows: [
                    ["Monday to Thursday, 8:00 PM IST", "Live class, ending at 10:30 PM", "Join from home or a quiet room, not a crowded train"],
                    ["Saturday", "Two to three hours on the module project", "Mornings tend to be the quietest hours"],
                    ["Sunday", "Revision, plus a 1:1 doubt session when needed", "Book the slot during the week"],
                    ["Capstone weeks", "Optional mentor session at the Churchgate lab", "Arrange it with a counsellor in advance"],
                ],
            },
            {
                k: "p",
                r: ["Quarter-end late nights, or a six-day week? Switch to the weekend batch, which runs four hours each Saturday and Sunday, starting 8:00 AM IST."],
            },
            {
                k: "p",
                r: [
                    "The lab also got easier to reach once Metro Line 3 opened fully in October 2025. The line runs from Cuffe Parade up to Aarey JVLR over 33.5 km, with 27 stops, and Churchgate is one of them (",
                    src("FPJ, Oct 2025", METRO3),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["At peak, a train comes every five minutes. The line also stops at BKC and SEEPZ-MIDC, so an Andheri East office worker can reach Churchgate without the Western Line crush."],
            },
            { k: "h3", t: "How the Course Starts" },
            {
                k: "p",
                r: ["Three days of induction come first: tools, accounts, the mentor team and a clear target role. Module 1, Python for GenAI, then begins with variables and loops, so nobody is left behind on day one."],
            },
            {
                k: "p",
                r: ["A month in, you should be able to take a trade blotter, a claims register or a sales export, clean it in Pandas and chart it. That alone can save hours of spreadsheet work at a Mumbai desk."],
            },
            {
                k: "p",
                r: ["Stuck on a concept after a late class? Book a 1:1 doubt session for the weekend. Coders who find Module 1 easy can start an AI Co-Lab startup brief early."],
            },
            { k: "h3", t: "The 9 Months, Seen from a Mumbai Desk" },
            {
                k: "p",
                r: ["Every stage ends with work you can show. Here is how each module connects to the finance, data centre and services work around Mumbai:"],
            },
            {
                k: "table",
                caption: "Program stages and their relevance to Mumbai employers",
                head: ["Stage", "Length", "You leave with", "Mumbai relevance"],
                rows: [
                    ["Induction", "3 days", "A set-up laptop and a role you are aiming for", "Bank, GCC, fintech or AI startup"],
                    ["Python for GenAI", "1.5 months", "Scripts that tidy and chart trade or claims data", "Replaces hours of manual spreadsheet checks"],
                    ["Foundation for GenAI", "1 month", "Credit-style classifiers and a BERT text model", "The model basics risk and analytics teams use"],
                    ["Advanced Generative AI", "2 months", "A cited Q&A tool over circulars or research", "Compliance desks, research teams, wealth advisers"],
                    ["Agentic AI and Automation", "1.5 months", "A reconcile-check-draft agent team", "Back-office operations in banks and insurers"],
                    ["LLMOps and Deployment", "1 month", "A served model with cost and latency tracking", "Teams running AI on the region's data centres"],
                    ["Responsible AI", "2 weeks", "Guardrails, human review and an audit log", "The oversight regulators are asking for"],
                ],
            },
            {
                k: "p",
                r: ["The modules run for about seven and a half months in total. The rest of the 9 months goes to capstone projects and interview preparation."],
            },
            { k: "h3", t: "Moving from Banking Operations into AI" },
            {
                k: "p",
                r: ["Much of Mumbai's finance workforce sits in operations, credit, compliance or customer service rather than code. That background helps: you already know where processes break and which checks cannot be skipped."],
            },
            {
                k: "p",
                r: ["Start with the extra Python support for non-programmers, then build a capstone from a problem your own desk faces. A reconciliation agent or a policy Q&A tool speaks directly to a BFSI interviewer."],
            },
            {
                k: "p",
                r: ["Domain electives in BFSI help too. They let you show both sides, the business process and the AI system, in one portfolio."],
            },
            {
                k: "p",
                r: ["Insurance staff can follow the same route. Underwriting notes, claim files and policy wordings are long, repetitive documents, which makes them good material for retrieval, summarisation and checking agents."],
            },
            {
                k: "p",
                r: ["Whichever desk you come from, ask your mentor to review the capstone brief early. A problem you know well gives you better test cases and a stronger story to tell in interviews."],
            },
            { k: "h3", t: "Comparing AI Institutes in Mumbai: A Short Checklist" },
            {
                k: "table",
                caption: "What to ask, and what Learnbay's answer is",
                head: ["Ask the institute", "Why it matters", "Learnbay"],
                rows: [
                    ["Who teaches, and is it live?", "Recorded lectures cannot answer your questions", "Live classes with mentors, plus 1:1 doubt sessions"],
                    ["How big is a batch?", "Large groups leave little mentor time", "25 seats per batch"],
                    ["Does it go past chatbots?", "Employers ask about retrieval, agents and deployment", "RAG, multi-agent systems and LLMOps modules"],
                    ["Is responsible AI taught?", "Regulated firms need guardrails and audit trails", "A dedicated module on guardrails and governance"],
                    ["What if work gets busy?", "Quarter-ends and audits will clash with class", "A 3-year Flexi Pass to rejoin a later batch"],
                    ["What does placement help cover?", "Vague promises are a warning sign", "Assured AI job interviews and referrals; no job guarantee"],
                ],
            },
            { k: "h3", t: "Data Centre and AI Infrastructure Roles" },
            {
                k: "p",
                r: ["Mumbai's data centre build-out creates a second kind of AI work: keeping models running. Serving, scaling, monitoring and cost control all sit in Module 5, alongside container and deployment pipeline practice."],
            },
            {
                k: "p",
                r: ["If you come from infrastructure, networking or cloud support, that module is your bridge. Pair it with an agent or RAG capstone and you can show both the application and the platform under it."],
            },
            { k: "h3", t: "Project Ideas from Mumbai's Industries" },
            {
                k: "p",
                r: ["Pick one of these as a capstone or bring-your-own-project brief. Think of them as suggestions, not a record of what earlier learners built."],
            },
            {
                k: "cards",
                items: [
                    { icon: "file", title: "Circular change tracker", body: "RAG over regulator circulars that says which rule changed and cites the exact paragraph." },
                    { icon: "zap", title: "Trade break investigator", body: "Agents compare two settlement files, explain each mismatch and draft a fix for a person to approve." },
                    { icon: "chat", title: "Marathi, Hindi and English help desk", body: "A three-language assistant for a utility or bank, tested on code-mixed questions." },
                    { icon: "brain", title: "Research note summariser", body: "Turns long equity or credit research PDFs into short, sourced briefs for a relationship manager." },
                    { icon: "cpu", title: "Shipping document reader", body: "Extracts fields from bills of lading and invoices for a freight forwarder's back office." },
                    { icon: "layers", title: "GPU cost and latency board", body: "Tracks a deployed model's spend and response time, built with Module 5's monitoring chapter." },
                ],
            },
            { k: "h3", t: "Four Mumbai Employers and the AI Work They Describe" },
            {
                k: "p",
                r: ["Four organisations run from Mumbai show how wide the AI work here is. Each is described from a news report, so read them as signs of demand, not as Learnbay hiring links."],
            },
            {
                k: "p",
                r: [
                    "First, NPCI, which runs UPI. Its CEO, Dilip Asbe, wants AI used to find fraud and money mules (",
                    src("TechCrunch, Jun 2026", NPCI_TC),
                    "). He also sees it extending credit and making voice onboarding simpler.",
                ],
            },
            {
                k: "p",
                r: [
                    "NPCI is also piloting an AI system that follows stolen money across bank accounts in real time, so banks can act before it scatters (",
                    src("FPJ, Jun 2026", NPCI_FPJ),
                    "). For a learner, that is fraud modelling against a live clock.",
                ],
            },
            {
                k: "p",
                r: [
                    "Next, ICICI Lombard, the general insurer. A bot or WhatsApp chatbot now takes 70% of its inbound calls, up from 10% a year earlier, and its bots handle about a million calls a month (",
                    src("Business Today, Aug 2026", ICICIL),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Its voice bot can even take a buyer from proposal to payment on one call. In short, Mumbai insurers need agents that talk, check rules and pass the hard cases to a person."],
            },
            {
                k: "p",
                r: [
                    "Media is the third strand. JioStar plans to hire around 80 AI specialists and engineers, after its AI-made Mahabharat series drew 6.5 million views on day one (",
                    src("afaqs!, Jun 2026", JIOSTAR),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "It has also unveiled JAMS, a single GenAI workflow from script to image, audio, video and publishing (",
                    src("Business Today, Jun 2026", JAMS),
                    "). As a result, image models, prompt design and brand checks now matter in entertainment jobs too.",
                ],
            },
            {
                k: "p",
                r: [
                    "Finally, capital markets. At the National Stock Exchange, AI surveillance reads trading behaviour to spot manipulation and insider trading, with in-house algorithms in use for two or three years (",
                    src("WION, Sep 2026", NSE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["NSE does not publish how many cases these tools catch. Even so, the work shows why explainable models and clean audit trails carry so much weight in market roles."],
            },
            { k: "h3", t: "Your Mumbai Desk Today, Your AI Role Next" },
            {
                k: "p",
                r: ["Your current job is a starting point, not a barrier. So find your desk below, then look at the modules to lean on and a capstone that fits the work you already know."],
            },
            {
                k: "table",
                caption: "From a Mumbai job today to an AI role (a planning guide, not a placement promise)",
                head: ["If you work in", "A realistic next role", "Modules to lean on", "Capstone angle"],
                rows: [
                    ["Credit or loan operations", "AI Engineer on a lending team", "Foundation for GenAI, Advanced Generative AI", "Loan Underwriting Copilot"],
                    ["Payments or fraud operations", "Machine Learning Engineer", "Foundation for GenAI, LLMOps and Deployment", "Real-Time Fraud Explainer"],
                    ["Insurance claims or a call centre", "AI Automation Engineer", "Agentic AI and Automation", "Claims Triage & Fraud Agent"],
                    ["Compliance or KYC", "Generative AI Engineer", "Advanced Generative AI, Responsible AI", "Circular change tracker (idea above)"],
                    ["Media, content or marketing", "Generative AI Engineer", "Advanced Generative AI", "Content Localisation Studio"],
                    ["IT support, cloud or data centre teams", "MLOps / LLMOps Engineer", "LLMOps and Deployment", "Production LLMOps Platform"],
                ],
            },
            {
                k: "p",
                r: ["Treat each row as a direction to explore with your mentor. Still, a capstone built on your own desk's problem is the easiest switch to explain to a panel."],
            },
            { k: "h3", t: "How to Read a Mumbai BFSI AI Job Post" },
            {
                k: "p",
                r: ["Bank and insurer job posts pack a lot into a few lines. So translate each phrase into a skill first, then check which module teaches it. Common phrases, decoded:"],
            },
            {
                k: "ul",
                items: [
                    [k("\"GenAI with RAG on internal documents\":"), " a retrieval assistant over policies or circulars. Advanced Generative AI covers it, from embeddings to checking answers."],
                    [k("\"Model risk\" or \"explainability\":"), " you must show why a model decided as it did. That is why the Loan Underwriting Copilot cites the lending policy in every note."],
                    [k("\"Agentic workflows\" or \"process automation\":"), " agents that check, reconcile and draft while a person approves. You build these on LangGraph, CrewAI and AutoGen."],
                    [k("\"LLMOps\", \"monitoring\" or \"cost\":"), " keeping a live model fast, cheap and correct. The LLMOps and Deployment module teaches serving, versioning and cost tracking."],
                    [k("\"Human in the loop\" or \"governance\":"), " sign-off steps and audit logs. Responsible AI gets two weeks of its own, so you can explain them to a risk team."],
                    [k("\"Python and cloud\":"), " the base layer. Python starts from scratch in Module 1, and later deployment work runs on AWS and Azure."],
                ],
            },
            {
                k: "p",
                r: ["Also note what a post leaves out. A listing that asks for five years of production LLM work is a stretch role; however, a live capstone can still earn you the first call."],
            },
            { k: "h3", t: "Interview Preparation for Mumbai Employers" },
            {
                k: "p",
                r: ["Prepare for two kinds of questions in a Mumbai finance interview: can you build it, and can you defend it? So practise both from your first module onwards."],
            },
            {
                k: "p",
                r: [
                    "Coding tests often come first at large employers. For example, JPMorgan's India GCC uses HackerRank-based tests on coding, data structures, algorithms and system architecture (",
                    src("Outlook Business, Jul 2026", JPM),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Next comes the project round. Walk through one capstone end to end: the data, the model, the guardrails and what it costs to run each month."],
            },
            {
                k: "p",
                r: ["Then expect a risk or domain round. In practice, a bank panel may ask how your RAG tool avoids made-up answers, or who signs off when an agent is unsure."],
            },
            {
                k: "ul",
                items: [
                    ["Rehearse a two-minute story for each capstone, especially the trade-offs you chose."],
                    ["Keep one notebook ready to share on screen, because a first round may well be online."],
                    ["Book mentor mock interviews styled on bank, GCC and MNC rounds in your last two months."],
                    ["Revise your Responsible AI notes before a BFSI panel; for instance, be ready to walk through a bias check."],
                ],
            },
            {
                k: "p",
                r: ["Media and market roles call for different proof. For a content team, show the Content Localisation Studio. For an exchange or broker, however, show how your fraud model explains every flag."],
            },
            { k: "h3", t: "A First Lab Day at Churchgate" },
            {
                k: "p",
                r: ["The lab is optional, so treat a visit as a working session rather than a lecture. First, book a slot through a counsellor, because visits are by appointment only."],
            },
            {
                k: "p",
                r: ["Then bring your laptop, your capstone brief and the questions that stalled you that week. A mentor can go through your data, prompts or agent design with you at the table."],
            },
            {
                k: "p",
                r: ["Afterwards, write the next steps into your project tracker. The rest of the week then carries on online, exactly as before."],
            },
            {
                k: "p",
                r: ["Coming by train? The centre sits near K.C. College, roughly eight minutes on foot from Churchgate station. Metro Line 3 also stops at Churchgate, so BKC commuters have a second route."],
            },
            { k: "h3", t: "Before You Enrol: A Mumbai Checklist" },
            {
                k: "ul",
                items: [
                    ["Block four weeknight evenings, or both weekend mornings, for nine months; then tell your family and your manager."],
                    ["Check your laptop and home internet first, because every class streams live."],
                    ["Take the 10-minute skill-gap test, so your counsellor plans from facts rather than guesses."],
                    ["Ask about EMI, the zero-interest loan on Aadhaar, PAN and payslips, and a scholarship of up to 25%."],
                    ["Pick a target employer type, such as a bank, insurer, exchange, media house or GCC, so your capstone can match it."],
                    ["Mark your quarter-end and audit weeks too, because the 3-year Flexi Pass lets you rejoin a later batch if work runs over."],
                    ["Plan a Churchgate visit only if you want one; otherwise, stay fully online."],
                ],
            },
            { k: "h3", t: "Two Commutes, One Batch Plan" },
            {
                k: "p",
                r: ["Read these stories as illustrations. They show how the batches fit a Mumbai week."],
            },
            {
                k: "p",
                r: ["Asha works in credit operations at a bank in BKC and lives in Thane. She is usually home by 7:30 PM, so she picks the weekday batch and logs in at 8:00 PM."],
            },
            {
                k: "p",
                r: ["Rohan edits video for a media house in Andheri, and his shoots often run late on weekdays. Instead of evenings, he takes the weekend batch, four hours on Saturday and Sunday mornings."],
            },
            {
                k: "p",
                r: ["Both follow one syllabus with one mentor team. Asha aims her capstone at a loan copilot, whereas Rohan builds a localisation pipeline. In the end, each portfolio speaks to a different Mumbai employer."],
            },
            { k: "h3", t: "Talking to Your Manager Before You Start" },
            {
                k: "p",
                r: ["A short talk with your manager can save months of friction. After all, quarter-end closes, audits and month-end reports will clash with class at some point."],
            },
            {
                k: "ul",
                items: [
                    ["Ask which weeks of the year are fixed crunch periods, so you can plan catch-up batches early."],
                    ["Find out whether a real but anonymised problem from your team can become your capstone, because that makes the project useful at work too."],
                    ["Check your firm's data rules first; for instance, never upload client or customer data to a public AI tool."],
                    ["Agree on how you will share progress, especially if an internal AI team might later take you on."],
                ],
            },
            { k: "h3", t: "Three Habits That Help Mumbai Learners Finish" },
            {
                k: "p",
                r: ["Nine months is long, and Mumbai weeks are crowded. Still, three habits make the stretch easier to hold."],
            },
            {
                k: "p",
                r: ["First, protect the class slot like a meeting. Then, when a train delay or a late call costs you a session, book a 1:1 doubt session that weekend instead of letting the gap grow."],
            },
            {
                k: "p",
                r: ["Second, ship small. A Pandas clean-up of a claims sheet in month two counts as progress; so does a first RAG answer that cites the right circular."],
            },
            {
                k: "p",
                r: ["Third, use the Flexi Pass early rather than late. If a quarter-end swallows two weeks, rejoin those topics in the next batch, then carry on with your own group."],
            },
            { k: "h3", t: "Stay in Mumbai or Move for an AI Role?" },
            {
                k: "p",
                r: [
                    "Most learners here do not need to move. Mumbai already has the third-largest share of the country's AI-tagged openings, at 19.2% (",
                    src("CBRE via Business Today, Feb 2026", CBRE),
                    "), so the home market is big on its own.",
                ],
            },
            {
                k: "p",
                r: ["Bengaluru still leads that count, though. If you want a pure product-AI team, a move may widen your options later in your career."],
            },
            {
                k: "p",
                r: ["Finance AI, on the other hand, is where Mumbai stands out. With 56 BFSI centre units and rising GCC leasing, a banking or insurance AI career can grow without leaving the region."],
            },
            { k: "h3", t: "Where Mumbai Learners Join From" },
            {
                k: "ul",
                items: [
                    [k("South Mumbai:"), " Colaba, Cuffe Parade, Nariman Point, Fort and Marine Lines, all close to the Churchgate centre."],
                    [k("Central Mumbai:"), " Lower Parel, Worli, Prabhadevi and Dadar, on the Western Line or Metro Line 3."],
                    [k("BKC, Kurla and Powai:"), " finance and tech offices; most learners here join online straight after work."],
                    [k("Western suburbs:"), " Bandra, Andheri, Goregaon, Malad, Borivali and Mira-Bhayandar, with Churchgate at the end of the Western Line."],
                    [k("Thane and the Central Line:"), " Thane, Mulund, Dombivli and Kalyan. Classes are online, so the train timetable never sets your study hours."],
                    [k("Navi Mumbai:"), " Vashi, Airoli, Ghansoli, Belapur and Kharghar, near the AI-ready data centre campuses in the table above."],
                ],
            },
            {
                k: "p",
                r: ["Learners elsewhere in Maharashtra, such as Nashik or Aurangabad, also join the same live batches. The Churchgate lab is optional for everyone."],
            },
            { k: "h3", t: "From Your Station to the Churchgate Lab" },
            {
                k: "p",
                r: ["Every class is online, so this table only matters on lab days. Still, it helps to know your route before a capstone week."],
            },
            {
                k: "table",
                caption: "Rail routes to the Churchgate centre from common Mumbai areas (lab visits are optional)",
                head: ["Where you live or work", "Route to Churchgate", "A good use of the lab"],
                rows: [
                    ["Colaba, Fort, Nariman Point", "A short walk or taxi ride", "Lunchtime counselling before you enrol"],
                    ["Dadar, Lower Parel", "Western Line south to its last stop, Churchgate", "An evening project review after work"],
                    ["Bandra, Andheri, Borivali", "Western Line all the way to Churchgate", "A weekend capstone session"],
                    ["BKC, Andheri East (SEEPZ)", "Metro Line 3, which stops at Churchgate", "Mock interview practice in your final months"],
                    ["Thane, Mulund, Kalyan", "Central Line to Dadar, then the Western Line", "One visit per module at most; the rest online"],
                    ["Vashi, Belapur, Kharghar", "Harbour Line towards CSMT, then a short taxi ride", "A capstone check-in during a quiet week"],
                ],
            },
            {
                k: "note",
                r: ["Numbers in this section come from Anarock, Zinnov, W.Media, CBRE, the state's policy note and the news reports linked beside each one. They describe Mumbai's job market; none of them is a Learnbay result."],
            },
        ],
    },
    modes: {
        h3: "AI Classes in Mumbai: Evenings, Weekends or the Lab",
        intro: "Choose the slot that fits around your commute. Both batches are live, so you get one syllabus and one mentor team either way.",
        weekday: ["Log in after work, from home or the office", "Doubts cleared 1:1 with a mentor once class ends", "3-year Flexi Pass for the weeks a quarter-end runs late"],
        weekend: ["Two long mornings that suit a six-day work week", "Startup builds through AI Co-Lab (30+ AI startups)", "Bring a problem from your own team as your project"],
        third: [
            "Face-to-face project time near Churchgate station, for learners who want a room and a mentor",
            "Book a slot first; all coursework stays live online",
        ],
    },
    join: {
        h2: "How to Enroll from Mumbai, Thane or Navi Mumbai",
        steps: [
            [k("Talk to a counsellor:"), " on a call, on WhatsApp or at the Churchgate centre. First, ask about fees, EMI and when the next batch starts."],
            [k("Take the skill-gap test:"), " 10 minutes online, so your level is measured against the AI jobs you have in mind."],
            [k("Get a profile review:"), " a counsellor maps your experience to a study plan, and also fixes any scholarship (up to 25%) at this step."],
            [k("Reserve your seat:"), " lock in an evening or weekend slot. Then pay ₹1,59,000 plus GST upfront, or choose a no-cost EMI plan (₹7,999 a month and up)."],
        ],
        hours: "Weekday classes begin at 8:00 PM IST and finish at 10:30 PM, Monday to Thursday. At weekends, class runs four hours from 8:00 AM IST on Saturday and Sunday. Projects need time outside class too, so plan for it.",
    },
    why: {
        h2: "Why Mumbai Professionals Pick Learnbay for AI",
        intro: [
            [
                "Hiring teams at Mumbai's banks and capability centres want to see working systems, not certificates alone. So each module of this ",
                k("AI training in Mumbai"),
                " ends in a build a mentor reviews, and capstones are scored on a business result.",
            ],
            ["Certificates still count, of course. But a reviewer at a Nariman Point bank or a Powai GCC may well open your project link first, so the build has to stand on its own."],
        ],
        cards: [
            { icon: "rocket", title: "Builds you can demo", body: "Business-case capstones and startup projects through AI Co-Lab (30+ startups)." },
            { icon: "layers", title: "A current AI stack", body: "Agents, MCP, RAG and LLMOps, with deployment on AWS and Azure." },
            { icon: "users", title: "Mentors, live", body: "Interactive classes and 1:1 doubt sessions, never a video library." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Sit in on any live batch for three years to revisit a topic." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "Backed by resume rewrites, mock rounds and referrals." },
            { icon: "award", title: "IBM, Microsoft, IIT Patna", body: "Certificates from all three, and one for your capstone project." },
        ],
        whoH3: "Who Joins the AI Course from Mumbai?",
        who: [
            { icon: "briefcase", title: "BFSI and fintech staff", body: "Analysts, risk and operations teams who want to build the AI their desks use." },
            { icon: "cpu", title: "IT and GCC engineers", body: "Developers, QA and support engineers moving into AI roles." },
            { icon: "brain", title: "Graduates and career switchers", body: "Python from the first line, and more mentor hours if you come from a non-IT role." },
        ],
        whoMore: [
            "Writing production code already? Try ",
            link("GenAI and Agentic AI for Software Developers", "/artificial-intelligence/genai-software-developers"),
            ". Keen to roll out AI inside client systems? See the ",
            link("Forward Deployed Engineer course in India", FDE_INDIA),
            ", taught live online.",
        ],
        fitH3: "Will This AI Course Suit You?",
        fit: {
            yes: ["You want to move into AI from tech, finance or another field", "Your week has room for 8-10 study hours", "Building things appeals more than watching videos", "A portfolio matters to you as much as a certificate"],
            no: ["You need a new job inside 3 months", "You want recorded lectures only", "A project every few weeks feels like too much"],
        },
        vsH3: "Learnbay Compared with Self-Paced Videos and a Degree",
    },
    domain: {
        h2: "Why Add a Domain to Your AI Skills in Mumbai?",
        intro: [
            "Mumbai hires heavily in banking, insurance and capital markets, where knowing the business matters as much as the model. So, with 4+ years in one industry, pick a domain elective inside this ",
            k("AI ML course in Mumbai"),
            ", at no extra charge.",
        ],
    },
    cert: { h2: "Certificates You Earn: IBM, Microsoft, IIT Patna", lead: "Your certificates carry three names hiring teams already know:" },
    syllabus: {
        h2: "What the AI and ML Syllabus Covers (2027)",
        intro: "Seven modules move from Python basics to agents running in production, across 400+ live hours. Non-programmers also get extra support from week one. Open any module for its chapters.",
        bodies: [
            "Three days to install your tools and choose a target: a bank, a capability centre or an AI startup.",
            "Python from scratch to OOP and regex, then Pandas and charts on trade, claims or sales tables.",
            "Regression, classification, deep learning and NLP through BERT: the model basics that risk and analytics teams still test.",
            "Prompts, LLMs, Hugging Face, RAG, fine-tuning, GANs, Stable Diffusion and Azure OpenAI, used on circulars, policies and research notes.",
            "Single and multi-agent systems on AutoGen, CrewAI and LangGraph, with MCP, low-code agent builders and AWS Bedrock.",
            "Shipping LLM apps: versioning, containers, serving, RAG and agent pipelines, plus the monitoring and cost control finance teams ask about.",
            "Guardrails, human review and audit trails: the controls a regulated bank or insurer checks before any AI goes live.",
        ],
    },
    genai: {
        h2: "GenAI and Agentic AI Modules, Explained",
        body: [
            [
                "Generative AI comes first. You work with GPT, LLaMA and Claude, ground their replies in your own documents via retrieval and a vector database, adapt open models through LoRA or QLoRA, and package it with LangChain, LlamaIndex or Azure OpenAI.",
            ],
            [
                "Agentic AI follows. A single agent learns to plan and call tools; then several agents split one job on LangGraph, CrewAI or AutoGen, talking through MCP.",
            ],
            [
                "For example, picture a Fort loan desk: one agent reads the file, a second checks policy, a third writes the note. The ",
                link("agentic AI guide", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                " covers where agents and GenAI differ.",
            ],
        ],
    },
    tools: { h2: "AI Tools You Will Use in Class", lead: "tools and libraries in all: notebooks, vector databases, LLM APIs and agent frameworks, on the cloud platforms Mumbai employers run." },
    placement: {
        h2: "Placement Support After Your AI Course in Mumbai",
        lead: ["Job preparation starts in the early months, not after the last class. So placement help for Mumbai learners covers:"],
        bullets: [
            "Assured AI job interviews",
            "A project portfolio reviewed by mentors",
            "Mock interviews styled on bank, GCC and MNC rounds, plus a resume rewrite",
            "Referrals to 350+ hiring partners, including partner consultancies",
        ],
        jobsH2: "AI Jobs You Can Target in Mumbai",
        jobsLead: ["Roles open to you after the course include:"],
        market: [
            {
                k: "p",
                r: [
                    "Finance drives much of the demand. For instance, JPMorgan is recruiting roughly a thousand technologists for its India GCC, with cloud, security and AI data pipelines in focus. It is also building a Mumbai campus meant to seat around 30,000 staff by 2029 (",
                    src("Outlook Business, Jul 2026", JPM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Besides, no Indian city leased more office space to BFSI capability centres than Mumbai, Savills found (",
                    src("Savills India via Analytics India Magazine, Dec 2025", SAVILLS),
                    "). Both points describe the city's market; neither is a Learnbay placement figure.",
                ],
            },
            {
                k: "p",
                r: [
                    "Payments, insurance, media and the stock exchange add more openings, as the employer notes above show. NPCI, ICICI Lombard, JioStar and NSE all describe AI work in recent reports.",
                ],
            },
            { k: "p", r: ["On Learnbay's side, more than 1,000 alumni already work in AI and ML roles in Mumbai and across India."] },
            {
                k: "p",
                r: [
                    "Read more on ",
                    link("the AI roles employers want most", "/blogs/ai-jobs-in-india"),
                    " and ",
                    link("how AI is changing work in India", "/blogs/impact-of-ai-on-indias-job-market"),
                    ".",
                ],
            },
        ],
        salaryH3: "AI Pay in Mumbai and Across India",
        salaryLead: ["Mid and senior pay across India, by role (", src("Taggd, 2026", TAGGD), "):"],
        salaryNote: [
            "For Mumbai alone, Flexiple's sample of AI engineers shows a ₹8.5 LPA median. Half of the sample sits between ₹6 LPA and ₹15.9 LPA, while one in ten earns over ₹20 LPA (",
            src("Flexiple, Aug 2026", FLEXIPLE),
            "). That is city pay data, so read it apart from any Learnbay outcome.",
        ],
    },
    projects: {
        h2: "AI Projects Built on Real Business Cases",
        intro: "Each capstone hands you a problem from a sector such as banking, insurance or retail and asks for a result you can measure. You complete 10+ live projects in small groups, each with its own project mentor.",
        // Mumbai hires most for lending, payments and media (demand table below): Loan Underwriting Copilot, Real-Time
        // Fraud Explainer, Content Localisation Studio
        pick: [0, 5, 11],
        demand: {
            h3: "AI Projects Mumbai Employers Hire For",
            lead: [
                "Mumbai's AI demand comes from money, risk and media. So the three full briefs above are lending, payments and content projects, and the table below links each local industry to work you build in the program.",
            ],
            caption: "Mumbai industries, the employers reporting AI work, and the matching program project or module (news reports, not Learnbay placements)",
            head: ["Local industry", "Who hires in Mumbai", "What you build in the program"],
            rows: [
                [
                    "Banking GCCs",
                    ["JPMorgan: about 1,000 India GCC tech roles, including AI data pipelines, and a Mumbai campus for some 30,000 people by 2029 (", src("Outlook Business, Jul 2026", JPM), ")"],
                    "Loan Underwriting Copilot (BFSI), plus the LLMOps and Deployment module",
                ],
                [
                    "Payments and fintech",
                    ["NPCI: AI to find fraud and mules (", src("TechCrunch, Jun 2026", NPCI_TC), "), and a pilot that tracks stolen money across accounts in real time (", src("FPJ, Jun 2026", NPCI_FPJ), ")"],
                    "Real-Time Fraud Explainer (Fintech & Payments)",
                ],
                [
                    "Insurance",
                    ["ICICI Lombard: bots and a WhatsApp chatbot handle 70% of inbound calls; about a million bot calls a month (", src("Business Today, Aug 2026", ICICIL), ")"],
                    "Claims Triage & Fraud Agent (Insurance), with the Agentic AI and Automation module",
                ],
                [
                    "Media and entertainment",
                    ["JioStar: around 80 AI specialists and engineers to be hired (", src("afaqs!, Jun 2026", JIOSTAR), "), and the JAMS GenAI studio (", src("Business Today, Jun 2026", JAMS), ")"],
                    "Content Localisation Studio (Media & Entertainment)",
                ],
                [
                    "Capital markets",
                    ["NSE: AI surveillance for manipulation and insider trading, on in-house algorithms (", src("WION, Sep 2026", NSE), ")"],
                    "Foundation for GenAI (classification models) and the Responsible AI module",
                ],
            ],
            source: [
                "Sources: the seven dated reports linked in the table, published June to September 2026 and each read on 10 Dec 2026. Employer plans come from those reports, so they are not Learnbay placements or partner claims.",
            ],
        },
    },
    centre: {
        h2: "Learnbay's AI Institute in Mumbai: the Churchgate Centre",
        body: [
            ["The Mumbai centre is in Apeejay House on Dinshaw Vacha Road, a short walk from Churchgate station. Come for a counselling visit or for optional lab sessions on your projects."],
            ["Many learners save the lab for capstone work and interview practice. The rest of the course runs online, so the centre is never a weekly trip."],
            ["Living in Thane, Navi Mumbai or the western suburbs? Lectures, reviews and mock interviews all happen online. So travel only when you want a mentor across the table."],
            ["If you work in Nariman Point, Fort or Ballard Estate, however, the centre is close enough for a lunchtime counselling chat. Bring your questions on EMI, scholarships and batch timings."],
        ],
    },
    guidesIntro: "Shortlisting institutes in Mumbai, or mapping a switch from banking or IT into AI? Then start with these Learnbay guides on courses, jobs and interview skills.",
    faq: [
        {
            q: "How much does an AI course cost in Mumbai?",
            a: "Tool workshops cost a few thousand rupees, but mentor-led programs cost more. Learnbay charges ₹1,59,000 plus GST for 9 months, or EMIs from ₹7,999 a month. Scholarships reach 25%. Zero-interest loans are also arranged against Aadhaar, PAN and three months of payslips.",
        },
        {
            q: "Where is Learnbay's AI centre in Mumbai?",
            a: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai 400020. It is near K.C. College, about an 8-minute walk from Churchgate station. Visits are by appointment, so book a slot with a counsellor first.",
        },
        {
            q: "Can I join the AI course from Thane or Navi Mumbai?",
            a: "Yes. Every class, project review and mock interview runs live online, so learners in Thane, Navi Mumbai, Kalyan or Vasai join from home. The Churchgate lab is optional, for days you want to work beside a mentor.",
        },
        {
            q: "Can I attend AI classes offline in Mumbai?",
            a: "Teaching is live online, but the Churchgate centre adds optional classroom lab sessions. Learners often use them for capstone work and interview practice. Book each session with a counsellor in advance.",
        },
        {
            q: "Are there weekend AI classes in Mumbai?",
            a: "Yes. The weekend batch meets online for four hours from 8:00 AM IST each Saturday and Sunday, handy if your weekdays end late or start with a long train ride. Prefer evenings? Then the weekday batch runs Monday to Thursday.",
        },
        {
            q: "Which companies hire AI engineers in Mumbai?",
            a: "Banks, insurers, fintechs and capability centres lead, with 56 BFSI GCC units in the city (Zinnov, June 2026). For example, JPMorgan is hiring for AI data pipelines, NPCI is piloting AI fraud tracking and JioStar plans about 80 AI hires. These are news reports, not Learnbay claims.",
        },
        {
            q: "What is the salary of an AI engineer in Mumbai?",
            a: "Across levels, Mumbai AI engineers earn a median of ₹8.5 LPA in Flexiple's August 2026 sample. Half fall between ₹6 LPA and ₹15.9 LPA, and the top tenth earn over ₹20 LPA. So treat it as city pay data, not a Learnbay outcome.",
        },
        {
            q: "Can I learn AI in 2 months in Mumbai?",
            a: "Two months covers tools like ChatGPT or basic Python, but not the skills of a job-ready AI engineer. Deploying models, RAG apps and agents takes practice, so Learnbay spreads it over 9 months alongside your job.",
        },
        {
            q: "Which AI projects suit Mumbai employers?",
            a: "Lending, payments, insurance and media projects match the city's hiring. So this page shows the Loan Underwriting Copilot, the Real-Time Fraud Explainer and the Content Localisation Studio in full. You can also bring a problem from your own desk as a capstone.",
        },
    ],
    faqLabel: "AI Course in Mumbai",
    faqSub: "Local answers for Mumbai, Thane and Navi Mumbai learners: the centre, classes, fees, jobs and pay",
    courseDescription: "Live online AI and ML program for Mumbai learners: 9 months, 400+ hours of Python, ML, deep learning, LLMs with retrieval, agents and LLMOps through projects. Includes placement assistance, an optional Churchgate lab and three certificates (IBM, Microsoft, IIT Patna).",
    closing: {
        title: "Not sure where you stand? Test your AI skills in 10 minutes.",
        body: "A short online test maps your skills against the AI roles hiring in Mumbai. Rather speak to someone first? Then call or WhatsApp a counsellor.",
        related: ["Weighing other options? Read ", link("our comparison of AI courses in India", "/blogs/best-ai-courses-in-india-compared"), "."],
    },
    areasLede: "Learners from South Mumbai to Thane, Navi Mumbai and the western suburbs join the live classes; the optional lab is at Churchgate.",
    sources: [
        "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18 | CBRE Research: Mumbai 19.2% of AI-related job postings, third (64,500+ Naukri listings), 18 Feb 2026 | 9 Dec 2026",
        "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01 | foundit Insights Tracker: Mumbai 11% of GCC hiring; 64% of new 2026 GCC roles need AI, data science or automation skills, 1 Jul 2026 | 9 Dec 2026",
        "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/ | Zinnov: 333 BFSI GCC units in India; Bengaluru 80, Mumbai 56 (second), 16 Jun 2026 | 9 Dec 2026",
        "https://www.outlookbusiness.com/corporate/jpmorgan-to-add-1000-tech-roles-at-india-gcc-despite-ai-driven-workforce-gains | JPMorgan: ~1,000 India GCC tech hires (cloud, cybersecurity, AI data pipelines); 2M sq ft Mumbai GCC campus by 2029, ~30,000 people, 23 Jul 2026 | 9 Dec 2026",
        "https://analyticsindiamag.com/ai-news-updates/mumbai-tops-office-leasing-for-bfsi-gccs-despite-bengalurus-talent-edge | Savills India: Mumbai highest office leasing by BFSI GCCs, 15 Dec 2025 | 9 Dec 2026",
        "https://flexiple.com/salary/artificial-intelligence-engineer/mumbai | AI engineer, Mumbai: median ₹8.5L, middle 50% ₹6L-15.9L, top 10% ₹20L+ (36 records), updated Aug 2026 | 9 Dec 2026",
        "https://taggd.in/blogs/ai-engineer-salary/ | India salary bands by role (course table) | 2 Dec 2026 (Bangalore AI page)",
        "https://www.office-hub.com/in/properties/3-dinshaw-vacha-rd-near-kc-college-churchgate-mumbai-maharashtra-a0vQg00000GPBezIAH | Apeejay House near K.C. College; Churchgate station 8 mins walk (search listing text) | 9 Dec 2026",
        "https://www.coworkingcafe.com/coworking-property/in/mh/mumbai/apeejay-business-centre-churchgate/ | Apeejay House pin 18.9296, 72.8275 (about 650 m from Churchgate station) | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Churchgate_railway_station | Churchgate: southern terminus of the Western Line | 9 Dec 2026",
        `${ANAROCK} | MMR H1 2026 GCC leasing nearly tripled to 2.7 mn sq ft; share 14% (from 5%); BFSI still most of MMR's occupier base | Anarock, 10 Aug 2026; read 9 Dec 2026`,
        `${WMEDIA} | Mumbai operational data centre capacity 768 MW in Q4 2025 (from 542 MW), about half of India's (Cushman & Wakefield) | W.Media, 20 Mar 2026; read 9 Dec 2026`,
        `${COLT} | Colt DCS and RMZ Mumbai 3: 64 MW AI-ready facility on the Navi Mumbai campus, first hyperscale customer signed | Indian Infrastructure, 16 Oct 2026; read 9 Dec 2026`,
        `${MAHA} | Maharashtra AI Policy 2026 (cabinet, 29 Apr 2026): ₹10,000 crore, 1.5 lakh jobs, six CoEs, five AI Innovation Cities, 2 lakh youth, 2,000 GPUs, ₹500 crore VC fund (₹250 crore state), 5,000 MSMEs, Marathi datasets | Analytics India Magazine, 29 Apr 2026; read 9 Dec 2026`,
        `${APNA} | apna data: satellite MMR markets 44.1% of BFSI postings in FY26 vs 44.8% core; Q1 FY27 YoY Navi Mumbai +26.0%, Thane +11.2%; technology-tagged BFSI postings more than tripled from a low base | CXOToday, 15 Sep 2026; read 9 Dec 2026`,
        `${SEBI} | Sebi chairman: detailed responsible-AI guidelines for capital markets coming (disclosures, accountability, human-in-the-loop); June 2025 consultation | YourStory, 15 Nov 2026; read 9 Dec 2026`,
        `${METRO3} | Metro Line 3 fully operational 9 Oct 2025: 33.5 km, 27 stations, Cuffe Parade to Aarey JVLR, Churchgate named, five-minute peak frequency, access to BKC and SEEPZ/MIDC | Free Press Journal, 9 Oct 2025; read 9 Dec 2026`,
        `${JPM} | Re-read for the demand table: ~1,000 India GCC tech roles (cloud architecture, cybersecurity, AI data pipelines); HackerRank-based tests on coding, data structures, algorithms and system architecture; 2M sq ft Mumbai campus by 2029, ~30,000 people | Outlook Business, 23 Jul 2026; read 10 Dec 2026`,
        `${NPCI_TC} | NPCI MD and CEO Dilip Asbe: AI to find fraud and mules, extend credit, voice and multilingual onboarding; UPI over 750 million daily transactions | TechCrunch, 27 Jun 2026; read 10 Dec 2026`,
        `${NPCI_FPJ} | NPCI pilots an AI system that tracks stolen money across bank accounts in real time (citing ET) | Free Press Journal, 30 Jun 2026; read 10 Dec 2026`,
        `${ICICIL} | ICICI Lombard: 70% of inbound calls by bot or WhatsApp chatbot (10% a year earlier); ~1 million bot calls a month; voice bot from proposal to payment; ~1.5% of topline on new technology | Business Today, 3 Aug 2026; read 10 Dec 2026`,
        `${JIOSTAR} | JioStar to hire around 80 AI specialists and engineers; AI-generated Mahabharat (100 episodes) 6.5 million first-day views | afaqs!, 3 Jun 2026; read 10 Dec 2026`,
        `${JAMS} | JioStar GenAI Media Studio (JAMS) at Reliance's 49th AGM: one AI-native workflow from ideation to publishing | Business Today, 19 Jun 2026; read 10 Dec 2026`,
        `${NSE} | NSE (Sriram Krishnan): AI surveillance for manipulation and insider trading; homegrown algorithms for two or three years; no detection figures published | WION, 12 Sep 2026; read 10 Dec 2026`,
    ],
};
export const applyMumbaiAi = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
