import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * AI Course in Dubai: the LIVE URL /datascience/dubai/artificial-intelligence-ai-course-training-dubai, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page states
 * the batch times in UAE time (UTC+4, no daylight saving), makes no classroom or lab claim in the UAE and shows the
 * INR fee with a USD / AED conversion tab (client rule, 4 Dec 2026). Sells the GenAI and Agentic AI Master Program
 * (course-ai.ts): IBM, Microsoft and IIT Patna certificates, 400+ live hours. Keyword owner: "ai course in dubai".
 *
 * Live claims (data/datascience__dubai__artificial-intelligence-ai-course-training-dubai.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, live interactive classes, mentors who share work experience: modes, why cards.
 * - "Job-ready with interview support", ATS-friendly resume, portfolio, 1:1 mock interviews, referrals through partner
 *   companies: placement bullets (kit: assured AI job interviews, 350+ hiring partners).
 * - IBM certificates, Microsoft certificate (live FAQ: 4 certificates): kit certificate list (IBM, Microsoft, IIT Patna, capstone).
 * - "Designed for professionals", extra programming classes for non-IT learners: who cards, FAQ.
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail): kept by the
 *   kit from the live list.
 * - 400+ hours of live classes; Flexi Pass for 3 years with batch changes and repeat sessions: kit facts, modes.
 * - Fee ₹1,59,000 excluding GST, no-cost EMI, scholarship on profile review (up to 25%): kit fee block, FAQ.
 * - Group projects with an assigned project mentor, BYOP and AI Co-Lab: projects intro, why cards.
 * - Mentor change on request: centre section.
 * - Eligibility for job assistance (70%), refund policy, group discount: shared questions on the AI India hub.
 * LEFT OUT
 * - H1 "For Managers and Leaders" and "manager within 11 to 13 months", duration 13 months: another program; this page
 *   sells the 9-month GenAI and Agentic AI Master Program.
 * - "Average salary hike of 97%, sometimes 400%-450%": no source; the kit's 129%* (with its note) is shown instead. FLAG
 * - "350+ company collaborations in Dubai": the 350+ hiring partners are Learnbay-wide; no Dubai count is verified. FLAG
 * - "Refund if not placed within 6 months under 100% job assistance": not a term of this program (no course can
 *   guarantee a job; refunds follow the published policy). FLAG
 * - "Classroom and online modes", hybrid classroom projects in Dubai: Learnbay has no centre in the UAE.
 * - "60+ hands-on projects": not on the program page; the program's 15 domain capstones are shown. FLAG
 * - Job assistance "3 years" and "1 year" (the live FAQ says both): the hub states 1 year. FLAG
 * - "15-20% early-bird scholarship", interest-free loan with Aadhaar, PAN and payslips (Indian documents), EMI "up to
 *   9 months": replaced by the program's terms (up to 25% scholarship, 6, 9 or 12-month no-cost EMI). FLAG whether EMI
 *   is open to UAE cards.
 * - "Best" in the meta title: no superlatives (brief).
 * - The live course list (five programs): other programs, linked from the kit's program list.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// Gulf Today, 29 Apr 2024: Dubai Universal Blueprint for AI; chief AI officer in every government entity, AI and Web3
// incubator, AI commercial licence, AI Week in schools, AED 100 billion a year from the digital economy (D33)
const BLUEPRINT = "https://www.gulftoday.ae/News/2024/04/29/Hamdan-launches-the-Dubai-Universal-Blueprint-for-Artificial-Intelligence";
// Khaleej Times, 9 Jun 2024: 22 Chief AI Officers approved, incl. Dubai Customs, Dubai Police, Dubai Civil Aviation
// Authority, DEWA, Dubai Health Authority, RTA, Dubai Municipality, Department of Finance, the Judicial Council
const CAIO = "https://khaleejtimes.com/uae/dubai-22-chief-ai-officers-appointed-in-govt-entities";
// Khaleej Times, 4 Nov 2026, on Michael Page's UAE Salary Guide 2027: agentic AI engineers up to AED 70,000 a month,
// agentic AI architects up to AED 75,000, chief data officers up to AED 120,000; AI and data specialists among the
// most sought-after; employers short of AI and machine-learning engineers and cloud architects
const MP_KT = "https://khaleejtimes.com/business/dh200000-monthly-uaes-top-jobs-in-ai-healthcare-for-2027-revealed";
// Michael Page UAE Salary Guide 2027, AI, Data and Analytics: role list (Agentic AI Engineer, AI Engineer (Applied AI,
// GenAI, LLM, RAG), ML/MLOps Engineer, Model Evaluation Engineer, AI Platform Engineer, Applied Data Scientist ...);
// monthly AED including allowances, excluding bonuses; assignments 1 Jan - 30 Sep 2026
const MP_GUIDE = "https://www.michaelpage.ae/salary-guide/uae/ai-data-and-analytics";
// Levels.fyi, software engineer, UAE, updated 10 Dec 2026: median total pay AED 338K a year (262 salaries); 25th AED
// 240,033, 75th AED 430,006, 90th AED 540,073; Dubai median AED 290,902
const LEVELS = "https://www.levels.fyi/t/software-engineer/locations/united-arab-emirates";
// Dubai AI Campus (DIFC initiative): "largest cluster of AI companies in MENA", AI licences, AI for Civil Service; with
// the Dubai Government HR Department, aims to train 10,000+ people by 2030
const CAMPUS = "https://dubaiaicampus.com/";
// Wikipedia, Workweek and weekend: UAE moved to a Saturday-Sunday weekend in 2022; Friday a half working day
const WEEKEND = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
const AI_HUB = "/datascience/india/artificial-intelligence-ai-course-training-india";
export const AI_DUBAI_COUNTRY = {
    course: "ai",
    place: "dubai",
    slug: "artificial-intelligence-ai-course-training-dubai",
    city: "Dubai",
    key: "dubai",
    locality: "Dubai",
    region: "Dubai",
    centre: null,
    title: "AI Course in Dubai - Live Online, 400+ Hours - Learnbay",
    description: "AI course in Dubai, live online at 6:30 PM UAE time: 9 months and 400+ live hours of GenAI and AI agents. IBM, Microsoft and IIT Patna certificates.",
    ogDescription: "Learn generative AI, RAG and agentic AI live online from Dubai, in UAE evening hours: 15 industry capstones, 25 seats per batch, and certificates from IBM, Microsoft and IIT Patna.",
    keywords: ["AI course in Dubai", "artificial intelligence course in Dubai", "AI training in Dubai", "AI course in UAE", "AI course fees in Dubai"],
    updated: "2026-12-10",
    // audit, 10 Dec 2026: H1 starts with the keyword "AI Course in Dubai" (was "AI (Artificial Intelligence) Course in Dubai")
    h1: "AI Course in Dubai",
    h1Span: "Live Online in UAE Evening Hours",
    reviewShuffle: 61,
    country: {
        name: "United Arab Emirates",
        currencies: ["USD", "AED"],
        zone: {
            label: "UAE time",
            weekday: "6:30 - 9:00 PM UAE time",
            weekend: "6:30 - 10:30 AM UAE time",
            note: "UAE time is UTC+4 with no daylight saving, so class times stay the same all year. Weekend classes fall on Saturday and Sunday.",
        },
    },
};
const C = AI_DUBAI_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "GenAI & Agentic AI · Live Online for the UAE",
        lede: [
            "Our ",
            k("AI course in Dubai"),
            " starts at 6:30 PM UAE time, so you log in after work from Business Bay, Al Barsha or Sharjah. You build GenAI apps, RAG assistants and AI agents with a mentor, live.",
        ],
    },
    answer: "Learnbay's AI course in Dubai is the GenAI and Agentic AI Master Program, taught live online: 9 months and 400+ live hours, with weekday classes at 6:30 PM UAE time. The fee is ₹1,59,000 + GST, charged in INR. You earn IBM, Microsoft and IIT Patna certificates and get placement support.",
    about: {
        h2: "AI Course in Dubai: What the Program Gives You",
        intro: [
            "There is no Learnbay classroom in the UAE, so every class reaches you online. However, the course itself is the full program: the same mentors, capstones and certificates as in India. After nine months you should hold three strong pieces of work:",
        ],
        outcomes: [
            { icon: "rocket", title: "A live GenAI app", body: "Deployed online, so a hiring manager can open it from a link." },
            { icon: "brain", title: "A RAG assistant", body: "It answers from a company's own policy or service documents." },
            { icon: "zap", title: "A working AI agent", body: "It plans steps, calls tools and finishes a business task." },
        ],
        note: [
            k("Why Dubai, why now:"),
            " the Dubai Universal Blueprint for AI asks every government entity to appoint a chief AI officer, and 22 were approved in June 2024 (",
            src("Khaleej Times, Jun 2024", CAIO),
            ").",
        ],
        careerH2: "Is AI a Good Career Move in Dubai?",
        career: [
            [
                "Yes, for people who can build and ship. Michael Page's UAE Salary Guide 2027 places AI and data specialists among the most sought-after hires, and employers report a shortage of AI and machine-learning engineers (",
                src("Khaleej Times, Nov 2026", MP_KT),
                ").",
            ],
            [
                "The state is also a buyer. The blueprint adds an AI business licence and an AI and Web3 incubator, and it ties AI to a target of AED 100 billion a year from the digital economy (",
                src("Gulf Today, Apr 2024", BLUEPRINT),
                ").",
            ],
        ],
        stats: [
            { value: "22", label: "Dubai entities with a chief AI officer (2024)" },
            { value: "AED 70K", label: "monthly ceiling for agentic AI engineers (2027 guide)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The 22 and AED 70K tiles describe Dubai's market, as reported by the press, and say nothing about Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options in UAE Time",
        intro: "Both batches follow one syllabus and one mentor team. Dubai sits 90 minutes behind India, so the weekday batch lands in the early evening and the weekend batch in the morning.",
        weekday: ["Four evenings a week, from Monday to Thursday, roughly ten hours live", "Doubt sessions 1:1 with a mentor after class", "Recordings of every class, in case a late meeting runs over"],
        weekend: ["Two long mornings on your days off, close to eight hours live", "Project work with your mentor group", "Suits shift rosters at airports, hospitals and hotels"],
        third: ["Log in from any emirate; only a laptop and a steady connection are needed", "Swap your batch, slot or mentor if your rota changes"],
    },
    join: {
        h2: "Joining the AI Program from Dubai",
        steps: [
            [k("Book a call:"), " a counsellor talks you through the syllabus, the fee in INR and which batch fits your rota."],
            [k("Take the skill-gap test:"), " ten minutes online, to see where you start."],
            [k("Get a profile review:"), " it shapes your learning plan and any scholarship, up to 25% of the fee."],
            [k("Reserve your seat:"), " pick the weekday or weekend batch. The fee is ₹1,59,000 + GST, so check today's AED estimate in the fee section first."],
        ],
        hours: "Evening learners meet from half past six until nine, four nights a week. Weekend learners meet from half past six until half past ten on both days off. Either way, reserve some extra time for capstone work.",
    },
    why: {
        h2: "Why Learn AI with Learnbay from Dubai?",
        intro: [
            [
                "In short: you build real systems with a mentor checking the work, at an hour that suits a Gulf workday. This ",
                k("AI training in Dubai"),
                " runs 400+ live hours, so the practice is long enough to stick.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Capstones you can demo", body: "Fifteen industry briefs, from fraud checks to rebooking agents." },
            { icon: "layers", title: "The full GenAI stack", body: "Python, ML, LLMs, RAG, agents, deployment and guardrails." },
            { icon: "users", title: "25 seats per batch", body: "Small enough that a mentor knows your project by name." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Travel for work? Rejoin a later live batch and catch up." },
            { icon: "briefcase", title: "Assured AI interviews", body: "Backed by CV edits, portfolio checks and practice panels." },
            { icon: "award", title: "IBM, Microsoft, IIT Patna", body: "Three certificates, plus a capstone certificate." },
        ],
        whoH3: "Who Joins from the UAE?",
        who: [
            { icon: "cpu", title: "Developers and IT staff", body: "Engineers who want to add LLM apps and agents to their skill set." },
            { icon: "briefcase", title: "Finance and operations", body: "Analysts in banks, insurers and trading firms who want to automate work." },
            { icon: "brain", title: "Career switchers", body: "No prerequisites: Python starts at zero, with extra mentor time." },
        ],
        whoMore: [
            "Leading a team that will use AI rather than build it? The ",
            link("AI course in India hub", AI_HUB),
            " lists Learnbay's other AI programs, including a no-code option.",
        ],
        fitH3: "Is This Course Right for You?",
        fit: {
            yes: ["You can protect four evenings or two mornings each week until the program ends", "You want projects that a manager can open and test", "Evening classes after work suit you", "You want mentor feedback, not only videos"],
            no: ["You want a certificate with no build work", "You need a classroom in the UAE", "You expect a job guarantee"],
        },
        vsH3: "Learnbay Next to Self-Paced Videos and a Degree",
    },
    domain: {
        h2: "Which Domain Should You Pair with AI?",
        intro: ["Pick the industry you already know, because your capstone then speaks the language of that sector. For example, a bank analyst picks BFSI, while an engineer at a utility picks energy. A counsellor helps you choose 1:1."],
    },
    cert: { h2: "Certificates You Earn from Dubai", lead: "The same four certificates as every Learnbay AI learner, issued online, so they travel with you to any employer:" },
    syllabus: {
        h2: "AI Syllabus for 2027",
        intro: "Seven modules take you from Python to agents in production. Each one opens to show its chapters, and every module ends with work you can show.",
        bodies: [
            "Meet your mentors, set up Colab and map the AI roles open in Dubai's public and private sectors.",
            "Python from the first line: loops, functions, files, regex and classes, then NumPy, Pandas and charts.",
            "Regression, classification, neural network basics, NLP and BERT: the base every GenAI system stands on.",
            "Large language models up close: prompt design, open models on Hugging Face, retrieval pipelines, tuning, image generation and Azure OpenAI.",
            "Agents built with AutoGen, CrewAI and LangGraph, linked through MCP and run on AWS Bedrock.",
            "Ship it: containers, inference serving, RAG and agent pipelines, then monitoring, cost and uptime.",
            "Guardrails, human review and audit-ready governance, so a system can answer a regulator's questions.",
        ],
    },
    local: {
        h2: "Studying AI from Dubai: Employers, Policy and Your Week",
        blocks: [
            { k: "p", r: ["You can train for AI roles in the UAE without leaving your job. Dubai's government is adopting AI by decree, the financial centre runs an AI campus, and recruiters say engineers are hard to find."] },
            { k: "h3", t: "Who Builds AI in Dubai Today" },
            { k: "p", r: ["The clearest buyers are government entities. Each of the 22 that received a chief AI officer in 2024 now has someone whose job is to run AI programmes (", src("Khaleej Times, Jun 2024", CAIO), ")."] },
            {
                k: "table",
                caption: "Dubai entities named with a chief AI officer, and the AI work their sector suggests (public sources; not Learnbay hiring partners)",
                head: ["Entity", "Sector", "Typical AI use to learn"],
                rows: [
                    ["Dubai Electricity and Water Authority", "Utilities", "Maintenance copilots and demand forecasts"],
                    ["Roads and Transport Authority", "Transport", "Traffic models and service chatbots"],
                    ["Dubai Health Authority", "Health", "Document assistants with strict privacy rules"],
                    ["Dubai Customs", "Trade", "Document checks and risk scoring"],
                    ["Dubai Civil Aviation Authority", "Aviation", "Disruption handling and passenger service"],
                    ["Department of Finance", "Public finance", "Report automation and anomaly checks"],
                ],
            },
            { k: "p", r: ["A chief AI officer is not a job advert. Still, it tells you where budgets and projects will go. So read each entity's careers page, and also watch the suppliers that win their AI contracts."] },
            { k: "h3", t: "The Policy Story in Three Lines" },
            {
                k: "ul",
                items: [
                    [k("The blueprint:"), " launched in April 2024, with AI officers, an AI licence, an AI and Web3 incubator and AI Week in schools (", src("Gulf Today, Apr 2024", BLUEPRINT), ")."],
                    [k("The money target:"), " AED 100 billion a year from the digital economy under the D33 agenda (", src("Gulf Today, Apr 2024", BLUEPRINT), ")."],
                    [k("The talent push:"), " Dubai AI Campus and the government HR department aim to train more than 10,000 people by 2030 (", src("Dubai AI Campus, Dec 2026", CAMPUS), ")."],
                ],
            },
            { k: "p", r: ["Put simply, policy goals create steady demand for people who can turn them into working tools. The targets are plans, not jobs already filled, so treat them as direction, not promise."] },
            { k: "h3", t: "The Financial Centre Angle" },
            { k: "p", r: ["Dubai AI Campus is a DIFC initiative. It calls itself the largest cluster of AI companies in the Middle East and North Africa, and it issues AI business licences (", src("Dubai AI Campus, Dec 2026", CAMPUS), ")."] },
            { k: "p", r: ["Banks, insurers and fintech start-ups sit close by. As a result, finance is one of the best fits for an AI capstone if you work in Dubai. The fraud and underwriting briefs below match that work closely."] },
            { k: "h3", t: "Which AI Roles Recruiters List" },
            { k: "p", r: ["Michael Page's 2027 UAE guide lists roles such as Agentic AI Engineer, AI Engineer for GenAI, LLM and RAG work, ML and MLOps Engineer, AI Platform Engineer and Model Evaluation Engineer (", src("Michael Page, Dec 2026", MP_GUIDE), ")."] },
            { k: "p", r: ["Those titles map closely onto this syllabus. For example, RAG sits in module 3, agents in module 4, MLOps in module 5 and model evaluation runs through every capstone."] },
            { k: "h3", t: "What AI Work Pays in the UAE" },
            { k: "p", r: ["Pay depends on the title, the firm and the allowances. Even so, two public sources give a useful frame:"] },
            {
                k: "ul",
                items: [
                    [k("Software engineers, UAE:"), " median total pay of AED 338,000 a year across 262 reports; the Dubai median is AED 290,902 (", src("Levels.fyi, Dec 2026", LEVELS), ")."],
                    [k("Agentic AI engineers:"), " up to AED 70,000 a month in the 2027 salary guide, with architects up to AED 75,000 (", src("Khaleej Times, Nov 2026", MP_KT), ")."],
                ],
            },
            { k: "p", r: ["Read the guide's numbers as ceilings for senior people, not starting pay. Also note that the Levels.fyi sample leans toward larger tech employers."] },
            { k: "h3", t: "What UAE Time Means for Your Week" },
            { k: "p", r: ["Dubai is 90 minutes behind India and has no daylight saving. So the weekday class runs 6:30 to 9:00 PM all year, and the weekend class runs 6:30 to 10:30 AM."] },
            { k: "p", r: ["The UAE moved to a Saturday and Sunday weekend in 2022 (", src("Wikipedia, read Dec 2026", WEEKEND), "). That means the weekend batch meets on your days off, not on a working day."] },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 6:30 PM:"), " join from home once the Sheikh Zayed Road traffic eases."],
                    [k("Friday:"), " a half day for many, so replay anything you missed and queue up questions for your mentor."],
                    [k("Saturday morning:"), " the weekend batch meets, or weekday learners spend two hours on a project."],
                    [k("Sunday:"), " a short review, then rest before the week starts again."],
                ],
            },
            { k: "h3", t: "Mapping a Gulf Career onto AI Titles" },
            { k: "p", r: ["Professionals in the Emirates usually bring one useful asset already. The table shows common starting points; the paths are typical moves, not promised outcomes."] },
            {
                k: "table",
                caption: "How Gulf job histories often map onto AI titles (examples to plan with, never a promise)",
                head: ["Your role today", "AI title to aim for", "Course focus"],
                rows: [
                    ["Software developer", "GenAI or AI engineer", "RAG, agents, deployment, evaluation"],
                    ["Bank or insurance analyst", "AI analyst or automation lead", "Python, classification, fraud and underwriting capstones"],
                    ["IT support or ops engineer", "MLOps or AI platform engineer", "Containers, serving, monitoring, cost control"],
                    ["Airline or airport operations", "AI product or operations lead", "Agents for disruption handling, guardrails"],
                    ["Utility or plant engineer", "AI engineer for field operations", "Maintenance copilot, sensor data, RAG on manuals"],
                    ["Fresh graduate", "Junior AI developer", "Python from zero, three portfolio projects"],
                ],
            },
            { k: "h3", t: "The Nine Months, Roughly" },
            { k: "p", r: ["The bands below follow the module order. They are approximate, because each batch publishes its own calendar."] },
            {
                k: "table",
                caption: "Rough month bands for a UAE weekday learner (your batch calendar decides the real dates)",
                head: ["Roughly", "Modules", "What you can show"],
                rows: [
                    ["Weeks 1-6", "Induction, Python for GenAI", "Scripts that clean and chart a real table"],
                    ["Months 2-3", "Foundation for GenAI", "A tested classifier and a first NLP model"],
                    ["Months 4-5", "Advanced Generative AI", "A RAG assistant on your own documents"],
                    ["Months 6-7", "Agentic AI and automation", "An agent that calls tools to finish a task"],
                    ["Months 8-9", "LLMOps, responsible AI, capstones", "A deployed app with monitoring and guardrails"],
                ],
            },
            { k: "h3", t: "How to Read a Dubai AI Job Post" },
            { k: "p", r: ["Gulf job ads often bundle several roles into one title. So read past the title and check the tasks:"] },
            {
                k: "ul",
                items: [
                    [k("Stack line:"), " LangChain, vector databases or \"RAG\" point to GenAI work; Kubernetes and monitoring point to MLOps."],
                    [k("Cloud:"), " Azure appears often in the region, which is why Azure OpenAI sits in module 3."],
                    [k("Arabic:"), " some posts ask for Arabic language skills; treat that as a real filter, not a bonus."],
                    [k("Core and optional lines:"), " Gulf ads often list ten skills; if you cover the first five well, send the application anyway."],
                ],
            },
            { k: "p", r: ["Paste three posts into one sheet and tick each skill. After a month, you will know which modules matter most for your target roles."] },
            { k: "h3", t: "Interview Practice for Gulf Panels" },
            { k: "p", r: ["Panels in the region tend to test three things: whether your demo works, how you handle data privacy, and whether you can explain an AI decision to a non-technical manager."] },
            {
                k: "ol",
                items: [
                    ["Run your deployed app live in the interview, then explain one failure and its fix."],
                    ["Explain how you keep personal data out of prompts and logs."],
                    ["Describe the guardrails on your agent: what it may do alone, and what a person approves."],
                    ["Give a two-minute business case: hours saved, errors avoided or customers served."],
                ],
            },
            { k: "p", r: ["The mock interviews in the placement program let you rehearse each of these with feedback first."] },
            { k: "h3", t: "Remote Roles from the UAE" },
            { k: "p", r: ["Some AI teams hire remote engineers across time zones. Because Dubai sits between Europe and Asia, you can often overlap with both. However, contracts and residency rules vary, so check each offer with the employer."] },
            { k: "h3", t: "Project Ideas with a Dubai Angle" },
            { k: "p", r: ["Need a theme that a Dubai panel will recognise? Try one of these with open or synthetic data. We list them as starting points; no past learner built them for us:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Flight disruption agent", body: "Rebook passengers after a delay, with a person approving costly changes." },
                    { icon: "layers", title: "Utility outage assistant", body: "RAG over maintenance manuals, so field crews get answers on site." },
                    { icon: "file", title: "Customs document checker", body: "Extract fields from invoices and flag mismatches for review." },
                    { icon: "brain", title: "Bilingual service bot", body: "Answer English and Arabic questions from one approved knowledge base." },
                    { icon: "cpu", title: "Property listing summariser", body: "Turn long listings into clean summaries with key facts." },
                    { icon: "rocket", title: "Fraud alert explainer", body: "Explain each flagged card payment in plain words for an analyst." },
                ],
            },
            { k: "h3", t: "Where Learners Join From" },
            { k: "p", r: ["Location inside the country does not matter for an online class. Learners can log in from Dubai Marina, Business Bay, Deira or Silicon Oasis, and also from Sharjah, Ajman or Abu Dhabi."] },
            { k: "p", r: ["You need a laptop and steady internet. Then the mentors walk you through installing the tools during orientation."] },
            { k: "h3", t: "Checks Before You Enroll" },
            {
                k: "ul",
                items: [
                    [k("Your rota:"), " block 6:30 to 9:00 PM for a month first, and see whether it survives real work weeks."],
                    [k("Your fee plan:"), " the fee is charged in INR, so check the AED estimate and ask about EMI on your card."],
                    [k("Your domain:"), " list the industry you know best; it shapes your elective and capstone."],
                    [k("Your target:"), " pick two titles from the role list below and read live posts for them."],
                ],
            },
            { k: "p", r: ["All four done? Book a demo class and sit in on one live session before you decide."] },
            { k: "h3", t: "An Example Learner" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Rahul, 31, is an operations analyst at a travel company in Al Garhoud. He joins the weekday batch, because his shifts end by 5 PM."] },
            { k: "p", r: ["By month five he has a RAG assistant on fare rules. By month seven his agent drafts rebooking offers, and a human approves each one. Then he uses the mock rounds to rehearse his demo."] },
            { k: "h3", t: "Studying Through Ramadan and Summer" },
            { k: "p", r: ["Working hours often shift during Ramadan, and many families travel in summer. So tell your mentor early, use the recordings, and use the Flexi Pass to rejoin a later batch if a month is lost."] },
            { k: "h3", t: "Paying a Fee Charged in INR" },
            { k: "p", r: ["The program fee is set in rupees. Therefore the fee section shows a USD and AED estimate at today's rate, plus a 7% conversion fee, and the final amount is fixed when you pay."] },
            { k: "p", r: ["Ask your counsellor which payment methods and EMI plans work with UAE cards before you reserve a seat."] },
            { k: "h3", t: "Making Your Portfolio Easy to Judge" },
            {
                k: "ol",
                items: [
                    ["Pin three projects: a GenAI app, a RAG assistant and an agent."],
                    ["Open each README with the business problem, then the result, then the code."],
                    ["Add a short screen recording, so a recruiter sees it work without running anything."],
                    ["Link the portfolio from your resume and LinkedIn headline."],
                ],
            },
            { k: "h3", t: "If You Work in Aviation or Travel" },
            { k: "p", r: ["Start with the disruption brief, because it mirrors a familiar problem: a delay, a queue of passengers and rules on what each fare allows. Then add one twist from your own desk, such as lounge access or crew limits."] },
            { k: "p", r: ["In practice, the hard part is not the chatbot. Instead, it is deciding which rebookings an agent may make alone and which ones a supervisor signs off. So write those rules down first, then code them."] },
            { k: "h3", t: "If You Work at a Utility or in Energy" },
            { k: "p", r: ["Field crews lose time hunting through manuals. So a maintenance copilot that reads a fault code and finds the right page is a natural first capstone."] },
            { k: "p", r: ["Still, accuracy matters more than speed here. Therefore you also build a test set of real fault questions and check every answer against the manual before you trust it."] },
            { k: "h3", t: "If You Work in Banking or Insurance" },
            { k: "p", r: ["Fraud and underwriting are the two obvious starting points. However, regulators expect a clear reason for each decision, so your model must explain itself in plain words."] },
            { k: "p", r: ["That is why the fraud brief adds an LLM layer that writes a short reason for every blocked payment. As a result, an analyst can check the call quickly instead of reading raw scores."] },
            { k: "h3", t: "If You Work in Healthcare" },
            { k: "p", r: ["Health data is sensitive, so your first project should never touch real patient records. Instead, use synthetic notes and focus on the workflow: draft, review, approve."] },
            { k: "p", r: ["The discharge brief follows that pattern. A model drafts the summary, then a clinician edits it, and only then does it leave the system."] },
            { k: "h3", t: "If You Work in Government Services" },
            { k: "p", r: ["Many public-sector tasks involve long policy documents and repeated citizen questions. So retrieval assistants are often the first AI tool a department asks for."] },
            { k: "p", r: ["But a wrong answer from a government bot costs trust. In short, show your sources on every reply, log each question, and give users a quick way to reach a person."] },
            { k: "h3", t: "Building for Arabic and English Users" },
            { k: "p", r: ["Many Gulf services must work in two languages. So ask your assistant one question in English, ask it again in Arabic, and compare the replies line by line."] },
            { k: "p", r: ["Also check names, dates and numbers, because these often break when text moves between scripts. Even so, keep one approved source of truth, instead of two separate knowledge bases that drift apart."] },
            { k: "h3", t: "A Plan for Shift Workers" },
            { k: "p", r: ["Airport, hospital and hotel staff rarely work fixed hours. Therefore the weekend batch is often the safer choice, since it meets on Saturday and Sunday mornings."] },
            { k: "p", r: ["When a roster clashes anyway, watch the recording the same day, then bring your questions to the next doubt session. Once a whole month clashes, use the Flexi Pass to move batch instead of falling behind."] },
            { k: "h3", t: "How to Check an LLM Before You Ship It" },
            {
                k: "ol",
                items: [
                    ["First, write 30 to 50 real questions your users would ask, with the correct answers."],
                    ["Next, run your assistant on all of them and score each reply: right, partly right or wrong."],
                    ["Then fix the worst failures, usually by improving retrieval rather than the prompt."],
                    ["Finally, rerun the full set after every change, so a fix in one place does not break another."],
                ],
            },
            { k: "p", r: ["This habit separates a demo from a product. Moreover, it gives you a strong story for interviews, because you can show the score rising over time."] },
            { k: "h3", t: "Mistakes to Avoid in Your First Month" },
            {
                k: "ul",
                items: [
                    [k("Skipping Python practice:"), " the later modules assume it, so do the exercises even when they feel easy."],
                    [k("Watching instead of joining:"), " recordings help, but live classes are where mentors spot your errors."],
                    [k("Waiting to ask:"), " book a doubt session the first time you are stuck, not the third."],
                    [k("Choosing a capstone too late:"), " pick your sector early, so you collect ideas as you learn."],
                ],
            },
            { k: "h3", t: "Questions to Ask Your Counsellor" },
            {
                k: "ul",
                items: [
                    ["Which batch suits my working hours in UAE time, and how full is it?"],
                    ["Which payment methods and EMI plans work with my UAE card?"],
                    ["Which elective fits my sector, and which capstones go with it?"],
                    ["Which hiring partners recruit for roles I can take from the UAE or remotely?"],
                ],
            },
            { k: "p", r: ["Write the answers down. Then compare them with what you need before you reserve a seat."] },
            { k: "h3", t: "Reading the 2027 Role List as a Map" },
            { k: "p", r: ["The Michael Page guide groups AI work into builders, operators and leaders (", src("Michael Page, Dec 2026", MP_GUIDE), "). So decide which group you want before you pick a capstone."] },
            {
                k: "ul",
                items: [
                    [k("Builders:"), " AI engineers and agentic AI engineers; therefore focus on modules 3 and 4."],
                    [k("Operators:"), " MLOps and AI platform engineers; in that case, put extra effort into module 5."],
                    [k("Evaluators:"), " model evaluation engineers; for them, the testing habits in every capstone matter most."],
                ],
            },
            { k: "p", r: ["Leadership titles usually need years of delivery first. Still, a strong portfolio is how many people start that path."] },
            { k: "h3", t: "Your First Four Weeks" },
            {
                k: "ol",
                items: [
                    ["Week 1: attend orientation, then block your class evenings in your work calendar."],
                    ["Week 2: practise Python daily, even for 20 minutes, and raise one doubt in class."],
                    ["Week 3: load a public dataset from your sector and clean it with Pandas."],
                    ["Week 4: meet your mentor, review progress and confirm the batch still suits your rota."],
                ],
            },
            { k: "p", r: ["If something slips by week four, speak up then. After all, an early batch change costs far less than a late one."] },
            { k: "h3", t: "Putting Your Capstone on a CV" },
            { k: "p", r: ["Hiring managers in the Gulf read quickly, so put the outcome first. For instance, write \"drafted rebooking offers for a test set of delayed passengers, with a human approval step\", then name the tools."] },
            { k: "p", r: ["Equally, be clear about your data. If it was synthetic, say so, because a straight answer in the interview earns more trust than a vague one."] },
            { k: "h3", t: "Working with Mentors in India" },
            { k: "p", r: ["Your mentors sit 90 minutes ahead of you, which makes contact easy. Even so, save the hardest questions for live class, where they can share a screen and fix the code with you."] },
            { k: "p", r: ["Between classes, meanwhile, post short doubts on the app with a screenshot. As a result, replies come faster and stay useful to the rest of your batch."] },
            { k: "h3", t: "Why a New AI Licence Matters to You" },
            { k: "p", r: ["The blueprint created a commercial AI licence (", src("Gulf Today, Apr 2024", BLUEPRINT), "). Consequently, more small AI firms can register in Dubai, and young firms often hire generalists who can build end to end."] },
            { k: "p", r: ["For that kind of team, a portfolio with one app, one retrieval system and one agent shows range. Meanwhile, larger employers tend to look for depth in one of those areas."] },
            { k: "h3", t: "Keeping Options Open Across Countries" },
            { k: "p", r: ["Many people in Dubai plan careers across more than one country. Fortunately, the skills, projects and certificates in this program are not tied to one market, so they move with you."] },
            { k: "p", r: ["Even so, local rules differ. For example, data handling, employment terms and residency differ by country, so check those with each employer directly."] },
            { k: "h3", t: "More Dubai Bodies with an AI Lead" },
            { k: "p", r: ["The 2024 list goes well beyond utilities and transport. It also names Dubai Police, Dubai Municipality, Dubai Digital Authority, the Department of Economy and Tourism and the Dubai Data and Statistics Establishment (", src("Khaleej Times, Jun 2024", CAIO), ")."] },
            { k: "p", r: ["Moreover, it includes Dubai Corporation for Ambulance Services and Hamdan Bin Mohammed Smart University. So the demand reaches emergency care and education, not only offices and call centres."] },
            {
                k: "table",
                caption: "Further entities on the chief AI officer list, with work worth practising (our reading of each sector, not their stated plans)",
                head: ["Entity", "Skill to practise", "Module that covers it"],
                rows: [
                    ["Dubai Police", "Summarising long case reports with citations", "Module 3, retrieval"],
                    ["Dubai Municipality", "Routing service requests to the right team", "Module 4, agents"],
                    ["Department of Economy and Tourism", "Visitor questions answered from approved guides", "Module 3, RAG"],
                    ["Dubai Data and Statistics Establishment", "Clean, documented datasets for models", "Modules 1 and 2"],
                    ["Dubai Corporation for Ambulance Services", "Triage notes drafted for a clinician to check", "Module 6, human review"],
                ],
            },
            { k: "h3", t: "Who Checks the Chief AI Officers" },
            { k: "p", r: ["Appointing an officer is only step one. According to the blueprint, the Dubai Center for Artificial Intelligence at the Dubai Future Foundation assesses each officer's work (", src("Gulf Today, Apr 2024", BLUEPRINT), ")."] },
            { k: "p", r: ["In practice, that means projects get reviewed against results. Consequently, engineers who can measure what their system changed, such as hours saved or errors avoided, are easier to justify on a team."] },
            { k: "h3", t: "Productivity Is Half the Target" },
            { k: "p", r: ["The blueprint also links AI to a 50% rise in productivity, alongside the AED 100 billion economic goal (", src("Gulf Today, Apr 2024", BLUEPRINT), ")."] },
            { k: "p", r: ["So frame every capstone around time. For example, state how long a task took by hand, how long it takes with your agent, and how often a person still has to step in."] },
            { k: "h3", t: "The Hiring Mood Going into 2027" },
            { k: "p", r: ["Recruiters sound cautiously positive. Khaleej Times reports that 80% of UAE businesses expected to keep or grow hiring in the second half of 2026 (", src("Khaleej Times, Nov 2026", MP_KT), ")."] },
            { k: "p", r: ["Even so, \"keep\" counts as much as \"grow\" in that figure. Therefore treat it as a stable market, not a hiring rush, and plan your search for several months."] },
            { k: "h3", t: "Reading UAE Salary Guides Correctly" },
            { k: "p", r: ["Michael Page quotes monthly pay in AED including allowances but excluding bonuses, based on placements made from January to September 2026 (", src("Michael Page, Dec 2026", MP_GUIDE), ")."] },
            { k: "p", r: ["By contrast, Levels.fyi reports yearly packages. Its 90th percentile for UAE software engineers is AED 540,073 a year, which shows how wide the spread at the top really is (", src("Levels.fyi, Dec 2026", LEVELS), ")."] },
            { k: "p", r: ["Likewise, the AED 120,000 monthly ceiling for chief data officers is a leadership figure (", src("Khaleej Times, Nov 2026", MP_KT), "). Thus compare entry roles with entry rows only, or the gap will look misleading."] },
            { k: "h3", t: "Short Courses Versus a Build Program" },
            { k: "p", r: ["Dubai AI Campus runs programmes such as AI for Business and AI for Civil Service (", src("Dubai AI Campus, Dec 2026", CAMPUS), "). Those suit managers who need to understand AI quickly."] },
            { k: "p", r: ["This program has a different aim. Instead of awareness, it trains you to write the Python, wire the retrieval and ship the agent yourself, over nine months of supervised practice."] },
            { k: "h3", t: "Meeting People at Dubai's AI Events" },
            { k: "p", r: ["The Dubai AI Festival took place on 26-27 October 2026 at Dubai World Trade Centre (", src("Dubai AI Campus, Dec 2026", CAMPUS), "). Events like it are useful for meeting the teams behind job ads."] },
            {
                k: "ul",
                items: [
                    [k("Before you go:"), " pick five exhibitors whose sector matches your capstone."],
                    [k("At the stand:"), " ask what their AI team shipped this year, rather than whether they are hiring."],
                    [k("Afterwards:"), " send a short note with a link to the demo that relates to their work."],
                ],
            },
            { k: "h3", t: "Questions UAE Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Must I hold an engineering degree?"), " Not at all. Module 1 teaches Python to people who have never written a line of it."],
                    [k("Will I miss class on business trips?"), " Possibly, but every class is recorded and the Flexi Pass covers longer gaps."],
                    [k("Will the IBM or Microsoft name open doors alone?"), " Seldom. Recruiters in the Emirates mostly want to see your demos running."],
                    [k("Can Learnbay promise me a UAE job?"), " No, and no honest course can. Instead, you get placement support, including assured AI interviews."],
                ],
            },
            { k: "note", r: ["Each Gulf figure on this page links to the public source it came from. Those figures describe the UAE market; they are not Learnbay outcomes, and none of them promises you a job."] },
        ],
    },
    genai: {
        h2: "Where GenAI and Agents Fit in the Course",
        body: [
            ["Modules 3 and 4 are the heart of the program. First you learn prompting, embeddings and retrieval with LangChain and LlamaIndex, then fine-tuning. After that you build agents with AutoGen, CrewAI and LangGraph."],
            [
                "Module 6 then adds guardrails and governance, which matters in regulated sectors such as banking and health. For the wider picture, read ",
                link("what agentic AI is", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools, from Python and Hugging Face to LangChain, LangGraph, Azure OpenAI and AWS Bedrock, so you practise on the stacks Gulf teams deploy." },
    placement: {
        h2: "Placement Support for Learners in the UAE",
        lead: [
            "Placement support is the same for every Learnbay AI learner. Learnbay does not claim UAE-specific placements; instead, a counsellor confirms which hiring partners recruit for roles you can take from Dubai or remotely. Support includes:",
        ],
        bullets: ["Assured AI job interviews, as the program states", "Resume rebuilt around your capstones", "Portfolio and LinkedIn reviews", "1:1 mock interviews matched to your target roles"],
        jobsH2: "AI Jobs You Can Target from Dubai",
        jobsLead: ["After nine months, these job titles line up with your project work:"],
        market: [
            { k: "p", r: ["UAE hiring for these titles sits in government entities, the financial centre and technology firms. Remote roles with teams in Europe or India are also worth a look."] },
            {
                k: "ul",
                items: [
                    [k("Government:"), " 22 Dubai entities have a chief AI officer to lead AI programmes (", src("Khaleej Times, Jun 2024", CAIO), ")."],
                    [k("Shortage:"), " employers report a lack of AI and machine-learning engineers (", src("Khaleej Times, Nov 2026", MP_KT), ")."],
                    [k("Cluster:"), " Dubai AI Campus in DIFC hosts AI companies and issues AI licences (", src("Dubai AI Campus, Dec 2026", CAMPUS), ")."],
                ],
            },
        ],
        salaryH3: "AI Engineer Salary in the UAE",
        salaryLead: [
            "Public figures for AI pay in the UAE are thin, so the table pairs a large sample with a recruiter guide (",
            src("Levels.fyi, Dec 2026", LEVELS),
            "; ",
            src("Khaleej Times on Michael Page, Nov 2026", MP_KT),
            "):",
        ],
        salaryNote: ["These are market figures, not Learnbay results. The guide figures are monthly maximums including allowances; Levels.fyi figures are yearly total pay, which can include stock and bonus."],
    },
    salary: {
        caption: "AI and software pay in the UAE, in AED (Levels.fyi, Dec 2026; Michael Page 2027 guide via Khaleej Times, Nov 2026; market figures, not Learnbay outcomes)",
        head: ["Role and measure", "Pay in AED", "Source"],
        rows: [
            ["Software engineer, UAE, median total pay", "AED 338,000 a year", "Levels.fyi, 262 reports"],
            ["Software engineer, UAE, 25th to 75th percentile", "AED 240,033 - 430,006 a year", "Levels.fyi"],
            ["Software engineer, Dubai, median total pay", "AED 290,902 a year", "Levels.fyi"],
            ["Agentic AI engineer, top of range", "Up to AED 70,000 a month", "Michael Page 2027 guide"],
            ["Agentic AI architect, top of range", "Up to AED 75,000 a month", "Michael Page 2027 guide"],
        ],
    },
    projects: {
        h2: "AI Capstones Matched to Dubai's Sectors",
        intro: "Each capstone hands you a business brief and a result you must measure. The three shown in full below fit Dubai's aviation, utility and financial work most closely.",
        pick: [13, 12, 5],
        demand: {
            h3: "Projects in Demand Across Dubai",
            lead: ["Every sector here appears in reporting on Dubai's AI plans. Next to it sits the brief you could build for it; that pairing is ours, and it does not mean Learnbay hires for these bodies."],
            caption: "Where Dubai's AI push meets this program's capstones",
            head: ["Dubai sector", "What the source shows", "Brief or module to build"],
            rows: [
                ["Aviation and travel", [src("Dubai Civil Aviation Authority has a chief AI officer (Khaleej Times, Jun 2024)", CAIO)], "Disruption Rebooking Agents; module 4 agents"],
                ["Utilities and energy", [src("DEWA has a chief AI officer (Khaleej Times, Jun 2024)", CAIO)], "Field Maintenance Copilot; energy elective"],
                ["Finance and fintech", [src("DIFC hosts Dubai AI Campus (Dubai AI Campus, Dec 2026)", CAMPUS)], "Real-Time Fraud Explainer; Loan Underwriting Copilot; BFSI elective"],
                ["Health", [src("Dubai Health Authority has a chief AI officer (Khaleej Times, Jun 2024)", CAIO)], "Clinical Discharge Assistant; module 6 guardrails"],
                ["Justice and public finance", [src("Judicial Council and Department of Finance named (Khaleej Times, Jun 2024)", CAIO)], "Contract Review Agent; module 3 RAG"],
            ],
            source: ["Sources: the chief AI officer list (", src("Khaleej Times, Jun 2024", CAIO), ") and the DIFC campus (", src("Dubai AI Campus, Dec 2026", CAMPUS), "), read 10 Dec 2026. None of these bodies is a Learnbay partner; they are simply where the work is."],
        },
    },
    centre: {
        h2: "Learning Live Online from Dubai",
        body: [
            ["You will not find a Learnbay building anywhere in the Emirates, and the course never asks you to visit one. Teaching, code reviews and practice interviews happen on a live video link after the Gulf workday."],
            ["Each lesson is saved for replay, and your classmates and mentors stay reachable on the Learnbay app. Should your rota change, ask to switch to another batch, slot or mentor."],
            ["Learnbay's classrooms and project labs are in India. Learners abroad do not need them, because every part of the program runs online."],
        ],
    },
    guidesIntro: "Planning an AI career from the Gulf? These guides cover course choices, the skills employers test and where generative and agentic AI are heading.",
    faq: [
        {
            q: "What is the AI course fee in Dubai?",
            a: "Learnbay bills ₹1,59,000 plus 18% GST in rupees. To help you budget in dirhams, the fee panel converts that at the current day's rate and adds 7% for currency conversion; your bank fixes the exact figure when you pay. A profile review may cut the fee by up to 25%.",
        },
        {
            q: "What time are the live AI classes in Dubai?",
            a: "Evening learners log in at 6:30 PM Gulf time from Monday to Thursday and finish at 9:00. Weekend learners log in at 6:30 AM on Saturday and Sunday and finish at 10:30. Because the Emirates never shift their clocks, nothing moves in summer or winter.",
        },
        {
            q: "Is there a Learnbay classroom or institute in Dubai?",
            a: "No. Emirates-based learners join every lesson over video, yet they get the identical mentor team, briefs and certificates. Learnbay's classrooms and project labs are in India, and you do not need them to finish the course.",
        },
        {
            q: "Which certificates do I get from the AI course in Dubai?",
            a: "You earn certificates from IBM, Microsoft and IIT Patna, plus a capstone project certificate for your industry project. They are issued online, so you can share them with any employer.",
        },
        {
            q: "What do AI engineers earn in the UAE?",
            a: "Levels.fyi shows a median total pay of AED 338,000 a year for software engineers in the UAE (262 reports, December 2026). Michael Page's 2027 guide puts agentic AI engineers at up to AED 70,000 a month. Treat both as a view of the Gulf market rather than Learnbay results.",
        },
        {
            q: "Does Learnbay help with jobs in Dubai?",
            a: "You get the program's placement support: assured AI job interviews, a resume rebuilt around your projects, portfolio reviews and mock interviews. Learnbay does not claim UAE-specific placements; a counsellor confirms which partners hire for roles you can take. No course can guarantee a job.",
        },
        {
            q: "Can I do this AI course while working full time in Dubai?",
            a: "Yes. The weekday batch starts at 6:30 PM UAE time, and the weekend batch meets on Saturday and Sunday mornings. Classes are recorded, and the 3-year Flexi Pass lets you rejoin a later batch after travel or a busy month.",
        },
        {
            q: "Which Dubai organisations are investing in AI?",
            a: "Government entities lead. In 2024, 22 of them received a chief AI officer, including the Dubai Electricity and Water Authority, the Roads and Transport Authority, Dubai Health Authority and Dubai Customs. Dubai AI Campus, a DIFC initiative, also issues AI business licences. So these are signals of demand, but they are not Learnbay hiring partners.",
        },
    ],
    faqLabel: "AI Course in Dubai",
    faqSub: "Questions from UAE learners: fees in INR and AED, class times, certificates and jobs",
    courseDescription: "Live online AI training for learners in Dubai and the UAE: 9 months and 400+ live hours of Python, machine learning, generative AI, RAG, agentic AI, LLMOps and responsible AI, with 15 industry capstones, IBM, Microsoft and IIT Patna certificates, and placement assistance.",
    closing: {
        title: "Not sure where to start? Check your AI skill gap in 10 minutes.",
        body: "A short online test compares what you know now with what Gulf AI roles ask for. Prefer a conversation? Call or WhatsApp a counsellor instead.",
        related: ["Weighing up programs? Read ", link("how to choose an AI course with placement", "/blogs/how-to-choose-best-ai-course-in-india-with-placement"), "."],
    },
    areasLede: "Learners join the live online classes from across Dubai and the other emirates.",
    sources: [
        `${CAIO} | 22 Chief AI Officers approved in Dubai government entities (incl. DEWA, RTA, Dubai Health Authority, Dubai Customs, Dubai Civil Aviation Authority, Department of Finance, Judicial Council), 9 Jun 2024 | 10 Dec 2026`,
        `${BLUEPRINT} | Dubai Universal Blueprint for AI, 29 Apr 2024: chief AI officers, AI licence, AI and Web3 incubator, AI Week, AED 100 bn a year from the digital economy (D33) | 10 Dec 2026`,
        `${MP_KT} | Michael Page UAE Salary Guide 2027 via Khaleej Times, 4 Nov 2026: agentic AI engineer up to AED 70,000/month, architect up to AED 75,000, CDO up to AED 120,000; AI/data specialists most sought-after; shortage of AI and ML engineers | 10 Dec 2026`,
        `${MP_GUIDE} | Michael Page UAE Salary Guide 2027, AI, Data and Analytics role list (figures gated) | 10 Dec 2026`,
        `${LEVELS} | Levels.fyi software engineer UAE: median total pay AED 338K/yr, 262 reports, 25th AED 240,033, 75th AED 430,006, 90th AED 540,073, Dubai median AED 290,902; updated 10 Dec 2026 | 10 Dec 2026`,
        `${CAMPUS} | Dubai AI Campus (DIFC initiative): AI licences, largest cluster of AI companies in MENA, 10,000+ people to be trained by 2030 with the Dubai Government HR Department | 10 Dec 2026`,
        `${WEEKEND} | UAE Saturday-Sunday weekend since 2022, Friday half day | 10 Dec 2026`,
        "Not verifiable today: UAE salary pages on Indeed, Glassdoor, PayScale, Bayt and Naukrigulf refused automated reads (403/410/timeout).",
    ],
};
export const applyCountry = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
