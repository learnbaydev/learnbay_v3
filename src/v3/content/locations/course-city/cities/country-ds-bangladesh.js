import { DS_COURSE, DS_HUB } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Bangladesh: the LIVE URL /datascience/bangladesh/data-science-course-training-in-bangladesh,
 * moved onto the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST;
 * the page states the batch times in Bangladesh time (UTC+6, no daylight saving), makes no classroom or lab claim in
 * Bangladesh and shows the INR fee with a USD / BDT conversion tab (client rule, 4 Dec 2026). Sells the Data Science and
 * GenAI Program (course-ds.ts). Partner: IBM only (client, 10 Dec 2026). This page covers the national picture; the
 * Dhaka page (country-ds-dhaka.ts) covers the capital, so the two do not repeat each other.
 *
 * Live claims (data/datascience__bangladesh__data-science-course-training-in-bangladesh.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, live sessions by industry experts, "designed for professionals": modes, why cards, who.
 * - IBM alliance; IBM course completion certificate and a project certificate: kit certificate list (IBM, capstone).
 * - Prerequisite: basic maths or statistics; special classes for non-programmers: fit list, who.
 * - Eligibility for placement support: 6+ months of work experience; Career Service Pro at 70% in assessments; six
 *   1:1 mock interviews, resume review, LinkedIn profiling, 350+ hiring partners: placement bullets, fit list.
 * - Six domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain): kept by the kit from the live list.
 * - Group projects with an assigned project mentor; BYOP; live projects in the electives: projects intro, why.
 * - Backup classes in other batches, batch change, mentor change on request, Flexi Pass (3 years on this program):
 *   modes, centre section.
 * - 1000+ alumni started working after the course; 300+ moved to project lead or manager roles after the Managers
 *   program: placement lead, whoMore.
 * - Fee ₹1,20,000 exclusive of GST, scholarship on profile review (up to 25%), one-time payment by internet banking or
 *   card (live fee block): kit fee block, FAQ. The INR fee is shown with today's USD and BDT estimate.
 * - The "9K+ / 175%" stories band and the live project cards come from the base data and are untouched.
 * LEFT OUT
 * - "Best" in title and H1: no superlatives (brief).
 * - "IBM (MS)", "IBM & MS" alliance and certificates: Microsoft is not a partner on this program (client, 10 Dec 2026).
 * - "100% job support", "job offers with hikes across Bangladesh and overseas", "global placements": no course can
 *   guarantee a job, and no hiring in Bangladesh is verified; a counsellor confirms which partners hire for roles open
 *   to Bangladesh learners. FLAG
 * - "All government and private sector works depend on two prime data centers": no source found.
 * - "Classroom and online modes", hybrid classroom capstones: Learnbay has no centre in Bangladesh.
 * - Duration "9-13 months": this program runs 9 months (13 months is the master's program).
 * - "R" and "DSA" in the skills list: not in the program's current modules.
 * - Job assistance "3 years" (live Job section) and "1 year" (live FAQ): conflicting; left out. FLAG
 * - No-cost EMI on a credit card for up to 9 months, interest-free loan with Aadhaar, PAN and payslips: Indian
 *   documents, and the live fee block lists one-time payment only (country.oneTime). FLAG whether EMI is open to
 *   Bangladeshi cards.
 * - "15-20% early-bird scholarship" and group discounts: replaced by the program's up to 25% scholarship. FLAG
 * - The live FAQ's list of three programs and 10 electives: other programs' terms; the kit keeps this program's six.
 * - Full project briefs: one (Samsung Health Monitor App) shows in full; the other three stay listed by title and domain,
 *   because the long briefs repeat on every DS page (uniqueness rule).
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// The Business Standard, 10 Nov 2025: ICT exports $724.6 mn in FY2024-25 (target $5 bn); computer services 87%
// ($629.5 mn); 4,500+ software and ITES companies; reasons for the miss incl. skills shortages; top exporters per BASIS
// incl. BJIT, Therap (BD), Brain Station 23, Cefalo Bangladesh, KAZ Software, Dynamic Solution Innovators
const TBS_ICT = "https://www.tbsnews.net/economy/5b-ict-export-target-missed-huge-margin-heres-why-1281591";
// The Daily Star, 18 Feb 2026: IT exports Jul-Nov FY26 $269.84 mn, up 13.54%; IT-enabled services $235.72 mn; growth
// put down to global AI adoption (custom solutions, automation, AI-integrated apps)
const DS_IT = "https://www.thedailystar.net/business/economy/news/it-exports-14-jul-nov-ai-driven-demand-4108691";
// Digibanglatech, 27 Jan 2026: BASIS marks 10,000 IT exporters; members export to 104+ countries; top destinations the
// United States, Japan, the United Kingdom, South Korea, Norway, Denmark, the Netherlands, Hong Kong, Singapore, Canada
const BASIS = "https://digibanglatech.news/165494";
// The Daily Star, 26 Jan 2026: draft National AI Policy Bangladesh 2026-2030; Bangla LLM, compute at the National Data
// Center, AI Innovation Fund Tk 200-250 crore, AI education from grades 8-9, risk-based rules; priority sectors
// agriculture (16 mn farming households) and healthcare; warns automation may threaten up to 60.8% of garment jobs by 2041
const AI_POLICY = "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431";
// Asia News Network (The Daily Star), 22 Oct 2026: Sylhet Hi-Tech Park, Companiganj, 22 km north of Sylhet city;
// about 400 jobs against a 20,000 target; two of 14 allotted firms operational; gas and power problems
const SYLHET = "https://asianews.network/five-years-on-bangladeshs-sylhet-hi-tech-park-struggles-to-take-off/";
// The Financial Express (BSS), 25 Aug 2025: Rajshahi Hi-Tech Park, 31 acres by the Padma; tenants incl. BRAC IT,
// Chaldal, PRAN-RFL, Agni Systems, Starlink; about 3,000 jobs expected
const RAJSHAHI = "https://today.thefinancialexpress.com.bd/print/rajshahi-hi-tech-park-to-create-jobs-for-3000-youths-1756062884";
// The Financial Express, 7 Jul 2026 (EPB data): RMG exports $38.70 bn in FY26, down 1.64%; EU $19.06 bn, US $7.74 bn
const RMG = "https://thefinancialexpress.com.bd/home/eu-share-erodes-as-bangladesh-rmg-exports-slip-164pc-to-3870b-in-fy26";
// The Financial Express, 2 Jul 2026 (Chittagong Port Authority): 3,518,841 TEUs in FY2025-26, up 6.76%
const CTG = "https://thefinancialexpress.com.bd/trade/ctg-port-handles-record-352m-teus-in-fy26";
// The Business Standard, 13 May 2026: bKash Q1 2026, over 8 crore (80 mn) customers, 3.5 lakh agents; BRAC Bank 51%
const BKASH = "https://www.tbsnews.net/economy/stocks/bkash-reports-tk184cr-profit-jan-mar-1438551";
// Grameenphone Q3 2026 release (26 Oct 2026): 86.8 mn subscribers, 0.6 mn added in the quarter
const GP = "https://www.inderes.fi/releases/grameenphone-results-for-the-third-quarter-2026";
// The Daily Star, 22 Jul 2017, on the Oxford Internet Institute's Online Labour Index: Bangladesh second with 16% of
// online workers; strong in software development and data entry
const OII = "https://www.thedailystar.net/bytes/bangladesh-second-in-supplying-online-labourers-says-study-by-oxford-internet-institute-1437082";
// Levels.fyi, updated 10 Dec 2026: data scientist, Bangladesh, median BDT 989K a year (12 salaries), 25th BDT 728,460,
// 75th BDT 1,564,306; software engineer median BDT 1.17M (59 salaries); data analyst median BDT 364K
const LV_DS = "https://www.levels.fyi/t/data-scientist/locations/bangladesh";
const LV_SWE = "https://www.levels.fyi/t/software-engineer/locations/bangladesh";
const LV_DA = "https://www.levels.fyi/t/data-analyst/locations/bangladesh";
// Wikipedia, Khulna (read 10 Dec 2026): economy mainly marine, seaport and local industry; next to the Port of Mongla
const KHULNA = "https://en.wikipedia.org/wiki/Khulna";
// Wikipedia, Workweek and weekend: Bangladesh works Sunday to Thursday; Friday and Saturday weekend
const WEEKEND = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
// timeanddate.com: Bangladesh Standard Time, UTC+6, no clock change 2020-2029
const TZ = "https://www.timeanddate.com/time/zone/bangladesh/dhaka";
const DHAKA = "/datascience/bangladesh/data-science-course-training-in-dhaka";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_BANGLADESH_COUNTRY = {
    course: "ds",
    place: "bangladesh",
    slug: "data-science-course-training-in-bangladesh",
    city: "Bangladesh",
    key: "bangladesh",
    locality: "Bangladesh",
    region: "Bangladesh",
    centre: null,
    title: "Data Science Course in Bangladesh, Live Online - Learnbay",
    description: "Data science course in Bangladesh, live online at 8:30 PM local time: 9 months of Python, ML and GenAI with an IBM certificate. Fee in INR, BDT estimate.",
    ogDescription: "Learn data science live online from Chattogram, Sylhet, Rajshahi or Khulna: evening classes in Bangladesh time, real projects in your domain, an IBM certificate and Career Service Pro.",
    keywords: [
        "data science course in Bangladesh",
        "data science courses in Bangladesh",
        "data science training in Bangladesh",
        "online data science course Bangladesh",
        "data science certification Bangladesh",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Bangladesh",
    h1Span: "Live Online, Evenings in Bangladesh Time",
    reviewShuffle: 131,
    country: {
        name: "Bangladesh",
        currencies: ["USD", "BDT"],
        oneTime: 1,
        collab: ["ibm"],
        zone: {
            label: "Bangladesh time",
            weekday: "8:30 - 11:00 PM Bangladesh time",
            weekend: "8:30 AM - 12:30 PM Bangladesh time",
            note: "Bangladesh time is UTC+6 with no daylight saving, 30 minutes ahead of IST. The work week runs Sunday to Thursday, so Saturday's class falls on a day off but Sunday's falls on a working morning.",
        },
    },
};
const C = DS_BANGLADESH_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Bangladesh",
        lede: [
            "Our ",
            k("data science course in Bangladesh"),
            " starts at 8:30 PM local time, so you log in after work from Chattogram, Sylhet, Rajshahi or Khulna. First learn Python, SQL, machine learning and GenAI; after that, a mentor reviews a project for each skill.",
        ],
    },
    answer: "Learnbay's data science course in Bangladesh is the Data Science and GenAI Program, taught live online over 9 months. Weekday classes begin at 8:30 PM Bangladesh time. The fee is ₹1,20,000 + GST, billed in INR, so the fee section also shows a BDT estimate. Graduates hold an IBM certificate and can use Career Service Pro.",
    about: {
        h2: "Data Science Course in Bangladesh: Inside the Program",
        intro: [
            "Learnbay runs no classroom in Bangladesh, so every lesson reaches you over the internet. Even so, nothing is trimmed: mentors, projects and certificates match what Indian batches receive. By month nine, you should hold three pieces of work:",
        ],
        outcomes: [
            { icon: "layers", title: "An export dashboard", body: "Shipment or sales data cleaned in Python and SQL, then shown in Power BI." },
            { icon: "brain", title: "A risk or churn model", body: "Trained and tested, with the metrics a lender or telco panel asks about." },
            { icon: "rocket", title: "A Bangla-aware assistant", body: "A RAG app that answers questions from your own documents." },
        ],
        note: [
            k("Why now:"),
            " Bangladesh's IT exports grew 13.54% in July to November of FY26, and The Daily Star tied the rise to global AI adoption (",
            src("The Daily Star, Feb 2026", DS_IT),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Bangladesh?",
        career: [
            [
                "Yes, especially if you can work with data that millions of people create every day. For example, bKash alone reported over 80 million customers in early 2026 (",
                src("TBS, May 2026", BKASH),
                ").",
            ],
            [
                "The export side matters too. In fact, BASIS says its member firms now sell software and IT services to more than 104 countries (",
                src("Digibanglatech, Jan 2026", BASIS),
                "). So a Bangladeshi analyst can serve clients far beyond Dhaka.",
            ],
        ],
        stats: [
            { value: "80M+", label: "bKash customers (Q1 2026)" },
            { value: "104+", label: "countries buying BASIS members' IT services" },
            { value: "129%*", label: "self-reported alumni salary hike" },
        ],
        statsNote: `The first two numbers describe the Bangladeshi market, so read them as context rather than Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options in Bangladesh Time",
        intro: "One syllabus and one mentor team run both slots. Because Bangladesh sits 30 minutes ahead of India, the weekday batch begins at 8:30 PM and the weekend batch at 8:30 AM.",
        weekday: ["Monday to Thursday nights, so roughly 10 live hours a week", "1:1 doubt sessions with a mentor once class ends", "Recordings of every class, so load-shedding or late work never costs you a lesson"],
        weekend: ["Saturday and Sunday mornings, about 8 live hours a week", "Saturday is a day off, but Sunday is a Bangladeshi working morning", "Suits shift rosters, business owners and anyone whose Sunday starts late"],
        third: ["Lessons, project reviews and mock interviews also reach you anywhere in Bangladesh", "Missed a session? Then sit in on a backup class in another batch"],
    },
    join: {
        h2: "Enrolling from Bangladesh: Step by Step",
        steps: [
            [k("First, speak with a counsellor:"), " over a call or WhatsApp, go through the syllabus, the INR fee and the slot that fits a Sunday-to-Thursday week."],
            [k("Next, take the skill-gap test:"), " it takes ten minutes online and shows your starting point."],
            [k("Then get a profile review:"), " a mentor maps your study plan and checks whether a scholarship (as much as 25%) applies."],
            [k("Finally, pay and reserve a seat:"), " ₹1,20,000 + GST as a one-time payment by internet banking or card. Before paying, check today's BDT estimate in the fee section."],
        ],
        hours: "Weekday classes run 8:30 to 11:00 PM Bangladesh time, Monday to Thursday, whereas weekend classes run 8:30 AM to 12:30 PM on Saturday and Sunday. On top of that, set aside a few hours each week for project work.",
    },
    why: {
        h2: "Why Learn Data Science with Learnbay from Bangladesh?",
        intro: [
            [
                "In short, you learn by building, and a mentor checks each build. This ",
                k("data science training in Bangladesh"),
                " runs 8 to 15 live industry projects and 2 to 3 capstones, all framed around the domain you pick.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Mentored projects", body: "Group projects with an assigned mentor, then capstones you can present." },
            { icon: "layers", title: "Six domain electives", body: "BFSI, HR, marketing, manufacturing, healthcare or supply chain, so your past job counts." },
            { icon: "users", title: "25 seats per batch", body: "Small enough that your mentor knows your project by name." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Lost a month to Eid travel or a deadline? Then rejoin a later batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six 1:1 mock interviews, plus resume work and LinkedIn feedback." },
            { icon: "award", title: "IBM certificate", body: "IBM course completion, and also a certificate for your capstone." },
        ],
        whoH3: "Who Joins from Bangladesh?",
        who: [
            { icon: "cpu", title: "Software and ITES staff", body: "Developers, testers and BPO analysts who also want modelling in their toolkit." },
            { icon: "briefcase", title: "Bank, MFS and telco staff", body: "MIS and operations people who want to predict, not just report." },
            { icon: "brain", title: "Non-IT graduates", body: "Python is taught from the first line, with extra classes for non-programmers." },
        ],
        whoMore: [
            "Leading people rather than writing code? Then Learnbay's ",
            link("Data Science and AI for Managers", MANAGERS),
            " course suits you instead; over 300 of its learners have since stepped into project lead or manager roles in data science.",
        ],
        fitH3: "Does This Program Match Your Situation?",
        fit: {
            yes: ["Basic maths and statistics feel familiar, or you will brush them up first", "You can set aside 8-10 hours each week for nine months", "You want project work a client or interview panel can open", "You have worked 6+ months, so placement support applies"],
            no: ["You need a physical classroom inside Bangladesh", "Watching recordings alone is your plan", "You want a promise of a job at the end"],
        },
        vsH3: "How Learnbay Measures Up Against a Typical Program",
    },
    domain: {
        h2: "Picking an Industry Elective in Bangladesh",
        intro: ["Choose the sector you already understand, because your capstone then speaks its language. For example, merchandisers pick supply chain, while MFS analysts pick BFSI. Unsure? Then settle it in a one-to-one call with a counsellor, well before any payment."],
    },
    cert: { h2: "Certificates You Earn from Bangladesh", lead: "Both certificates are issued online, so they travel with you to any employer or client:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "Ten modules climb from first Python lines to statistics, machine learning, GenAI and agents. Dashboards, databases and Spark then follow; expand any module for its chapters.",
        bodies: [
            "Meet your mentors and install the tools first, then map the data roles open to Bangladesh learners, local and export-facing.",
            "Python from line one: loops, functions, regex and OOP. Next come NumPy, Pandas and charts on shipment tables.",
            "How models learn: regression, classification and neural networks, then on to transformers and BERT for language.",
            "Prompts, LLMs, Hugging Face, RAG with LangChain and fine-tuning, so you can build assistants over local documents.",
            "Agents with AutoGen, CrewAI and LangGraph that plan, call tools and connect through MCP on AWS Bedrock.",
            "Probability, sampling, hypothesis tests and EDA, then the models and forecasts every interview panel probes.",
            "Text in depth: cleaning, embeddings, transformers and topic models, especially useful for mixed Bangla and English text.",
            "Excel analysis first, then Power BI with DAX and Tableau views for buyers, lenders and managers.",
            "SQL from basics to window functions, then MongoDB for the semi-structured data that apps produce.",
            "Hadoop and Spark for data too big for one laptop, for example port, telecom or payment logs.",
        ],
    },
    local: {
        h2: "Bangladesh's Data Science Scene: Sectors, Cities and Your Week",
        blocks: [
            { k: "p", r: ["You can train for data work from anywhere in Bangladesh, so there is no need to move to Dhaka first. The country's data sits in exports, mobile money, telecom and ports. Moreover, much of its IT work already ships abroad."] },
            { k: "h3", t: "Where Bangladesh's Data Lives" },
            { k: "p", r: ["Data science follows the data. In Bangladesh, a handful of sectors produce most of it, and each one needs people who can clean, model and explain it."] },
            {
                k: "table",
                caption: "Data-heavy sectors in Bangladesh (public sources; market facts, not Learnbay placements)",
                head: ["Sector", "Scale the source reports", "Source"],
                rows: [
                    ["Readymade garments", "Exports of $38.70 billion in FY26, with the EU and US the largest buyers", [src("Financial Express, Jul 2026", RMG)]],
                    ["Mobile financial services", "bKash: over 80 million customers and 3.5 lakh agents", [src("TBS, May 2026", BKASH)]],
                    ["Telecom", "Grameenphone: 86.8 million subscribers at the end of September 2026", [src("Grameenphone, Oct 2026", GP)]],
                    ["Ports and logistics", "Chattogram handled 3,518,841 TEUs in FY2025-26, a record", [src("Financial Express, Jul 2026", CTG)]],
                    ["Software and ITES exports", "ICT exports of $724.6 million in FY25; 4,500+ software and ITES firms", [src("TBS, Nov 2025", TBS_ICT)]],
                ],
            },
            { k: "p", r: ["Each row is a data problem in waiting. For instance, garments need demand forecasts, whereas MFS needs fraud checks. Likewise, telecom needs churn models, and ports need throughput planning."] },
            { k: "h3", t: "The Export Story: Selling Skills Abroad" },
            { k: "p", r: ["Bangladesh's IT exports remain small next to garments. Even so, they keep rising. Computer services made up about 87% of ICT exports in FY25, or $629.5 million (", src("TBS, Nov 2025", TBS_ICT), ")."] },
            { k: "p", r: ["Then, in January 2026, BASIS marked 10,000 IT exporters. Its top buyers include the United States, Japan, the United Kingdom, South Korea and Norway (", src("Digibanglatech, Jan 2026", BASIS), ")."] },
            { k: "p", r: ["That matters for a learner. Export clients often ask for data cleaning, dashboards and AI features, so a portfolio built here can serve a buyer in Oslo or Osaka."] },
            { k: "p", r: ["However, the same TBS report also lists skills shortages among the reasons FY25 exports fell far short of a $5 billion target (", src("TBS, Nov 2025", TBS_ICT), "). In other words, firms want more trained people than they can find."] },
            { k: "h3", t: "Working Hours with Foreign Clients" },
            { k: "p", r: ["Export work also changes your clock. Japanese and Korean clients start their day before you do, so morning calls suit them. By contrast, European clients overlap with your afternoon."] },
            { k: "p", r: ["American clients are the hardest fit, because their morning lands late in your evening. Therefore, check which market an employer serves before you accept a remote role, especially if your class nights are fixed."] },
            { k: "h3", t: "Freelancing and Remote Work" },
            { k: "p", r: ["Bangladesh has long supplied online work. Back in 2017, the Oxford Internet Institute counted it second worldwide, with 16% of online workers (", src("The Daily Star, Jul 2017", OII), ")."] },
            { k: "p", r: ["That figure is old, so treat it as history rather than a current count. Still, it shows a habit of remote delivery. Data work fits that habit well, because a model or dashboard travels as a link."] },
            { k: "p", r: ["However, freelance data jobs reward proof. A profile with three reviewed projects beats a long list of tools; in fact, that proof is exactly what the course builds."] },
            { k: "h3", t: "Beyond Dhaka: Chattogram, Sylhet, Rajshahi and Khulna" },
            { k: "p", r: ["Most tech jobs cluster in the capital, and the ", link("Data Science Course in Dhaka", DHAKA), " page covers that market. Still, each division city has its own data story."] },
            {
                k: "ul",
                items: [
                    [k("Chattogram:"), " the port handled a record 3.52 million TEUs in FY26 (", src("Financial Express, Jul 2026", CTG), "). So shipping, freight and customs teams run on schedules and forecasts."],
                    [k("Rajshahi:"), " the hi-tech park beside the Padma lists BRAC IT, Chaldal and PRAN-RFL among its tenants, and it also expects about 3,000 jobs (", src("Financial Express, Aug 2025", RAJSHAHI), ")."],
                    [k("Sylhet:"), " the hi-tech park in Companiganj has created about 400 jobs against a 20,000 target (", src("Asia News Network, Oct 2026", SYLHET), "). For now, then, remote work is the realistic route there."],
                    [k("Khulna:"), " an economy built on marine trade, the seaport and local industry, next to the Port of Mongla (", src("Wikipedia, read Dec 2026", KHULNA), "). Logistics data is therefore the obvious entry point."],
                ],
            },
            { k: "p", r: ["The honest takeaway: outside Dhaka, local data roles are fewer. As a result, many learners in these cities aim at remote roles or export firms first, then decide whether a move makes sense."] },
            { k: "h3", t: "Hi-Tech Parks: Promise Versus Progress" },
            { k: "p", r: ["Parks outside the capital show both sides. Rajshahi's lists named tenants. In contrast, Sylhet's has struggled with gas and power, with only two of 14 allotted firms running in late 2026 (", src("Asia News Network, Oct 2026", SYLHET), ")."] },
            { k: "p", r: ["So do not plan a career around one park opening on time. Instead, build skills that work for any employer, and treat a nearby park as a bonus."] },
            { k: "h3", t: "What the Draft National AI Policy Signals" },
            { k: "p", r: ["In January 2026, the government published a draft National AI Policy for 2026 to 2030. It proposes a Bangla-language national LLM and a shared GPU pool at the National Data Center (", src("The Daily Star, Jan 2026", AI_POLICY), ")."] },
            { k: "p", r: ["It also plans an AI Innovation Fund of Tk 200 to 250 crore and names agriculture and healthcare as priority sectors (", src("The Daily Star, Jan 2026", AI_POLICY), ")."] },
            { k: "p", r: ["The same draft warns that automation may threaten up to 60.8% of garment jobs by 2041. That is a warning, not a hiring forecast. Yet it explains why data skills now look like a safer bet than routine roles."] },
            { k: "p", r: ["Remember, though, that a draft is not law. So use it as a direction of travel, and check the final text once it is adopted."] },
            { k: "h3", t: "Agriculture and Health: The Policy's Priority Sectors" },
            { k: "p", r: ["The draft points AI at agriculture, which reaches about 16 million farming households, and at public health (", src("The Daily Star, Jan 2026", AI_POLICY), "). Both fields generate messy, local data."] },
            { k: "p", r: ["For instance, crop advice depends on weather, soil and market prices, while clinics juggle patient records and stock. In practice, the healthcare elective and the Samsung Health Monitor project prepare you for this kind of work."] },
            { k: "h3", t: "What Data Work Pays in Bangladesh" },
            { k: "p", r: ["Public pay data for Bangladesh is thin, so read every number with care. Levels.fyi gives the clearest view, although its samples are small:"] },
            {
                k: "ul",
                items: [
                    [k("Data scientist:"), " a median total pay of BDT 989,000 a year, from just 12 reports (", src("Levels.fyi, Dec 2026", LV_DS), ")."],
                    [k("Software engineer:"), " a median of BDT 1.17 million a year, from 59 reports (", src("Levels.fyi, Dec 2026", LV_SWE), ")."],
                    [k("Data analyst:"), " a median of BDT 364,000 a year, yet with a very wide spread (", src("Levels.fyi, Dec 2026", LV_DA), ")."],
                ],
            },
            { k: "p", r: ["These samples lean toward export firms and multinationals, which tend to pay more. So a local first job may start lower, whereas a remote role may pay on a different scale altogether."] },
            { k: "h3", t: "What Bangladesh Time Means for Your Week" },
            { k: "p", r: ["Bangladesh runs on UTC+6 all year, with no daylight saving (", src("timeanddate.com, read Dec 2026", TZ), "). As a result, class times never shift."] },
            { k: "p", r: ["The work week runs Sunday to Thursday, and the weekend is Friday and Saturday (", src("Wikipedia, read Dec 2026", WEEKEND), "). That, in turn, shapes your batch choice."] },
            {
                k: "table",
                caption: "How the two batches land in a Bangladeshi week",
                head: ["Batch", "Bangladesh time", "Your day"],
                rows: [
                    ["Weekday", "Monday to Thursday, 8:30 - 11:00 PM", "Working evenings; Thursday's class runs into your weekend"],
                    ["Weekend", "Saturday, 8:30 AM - 12:30 PM", "Your day off"],
                    ["Weekend", "Sunday, 8:30 AM - 12:30 PM", "A working morning: you need leave, a late start or a flexible role"],
                ],
            },
            { k: "p", r: ["So most office workers pick the weekday batch. By contrast, the weekend batch suits business owners, shift workers and anyone whose Sunday starts late."] },
            { k: "h3", t: "A Study Week for a Working Learner" },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 8:30 PM:"), " join class from home, once dinner and the day's travel are done."],
                    [k("Friday:"), " catch up on any missed recording, then note your doubts for the mentor."],
                    [k("Saturday:"), " spend two or three hours on your project, and also book a 1:1 doubt session whenever a bug blocks you."],
                    [k("Sunday morning:"), " a short revision, so the work week starts with the material fresh."],
                ],
            },
            { k: "p", r: ["Ramadan changes evening routines for many learners. If iftar clashes with class, then watch the recording that night and bring questions to the next live session."] },
            { k: "h3", t: "From Your Current Job to a Data Role" },
            { k: "p", r: ["Your past work counts. In fact, most Bangladeshi professionals already hold part of the puzzle, and the course fills in the rest. The paths below are typical moves, not promised outcomes."] },
            {
                k: "table",
                caption: "Common starting points and realistic first targets (illustrative, not guaranteed)",
                head: ["Your job today", "A sensible first data role", "Skills the course adds"],
                rows: [
                    ["Garment merchandising or planning", "Supply chain or demand analyst", "Forecasting, Power BI, supply chain elective"],
                    ["MFS or bank operations", "Risk or fraud analyst", "SQL, classification models, BFSI elective"],
                    ["Telco MIS or call-centre reporting", "Customer or churn analyst", "Python, clustering, marketing elective"],
                    ["Software developer or QA at an export firm", "Data engineer or ML engineer", "Statistics, Spark, model deployment"],
                    ["BPO or ITES analyst", "Data analyst", "Python, SQL and two portfolio projects"],
                    ["Fresh graduate or researcher", "Junior data analyst", "Python from zero, statistics, a capstone"],
                ],
            },
            { k: "p", r: ["Placement support needs 6+ months of work experience. Fresh graduates still learn the full syllabus, but they build a longer project record first."] },
            { k: "h3", t: "How the Nine Months Unfold for a Bangladeshi Learner" },
            { k: "p", r: ["The table follows the syllabus order shown above. Dates differ from batch to batch, so treat each month band as a loose marker."] },
            {
                k: "table",
                caption: "Rough module sequence for Bangladesh learners (indicative months only)",
                head: ["Approximate month", "Modules covered", "Proof you will hold"],
                rows: [
                    ["First month", "Induction, Python for GenAI", "A script that tidies a garment order or shipment file"],
                    ["Second and third", "Foundation for GenAI", "An early classifier plus a compact neural net"],
                    ["Around the fourth month", "Generative AI", "A chatbot that replies from buyer manuals or bank circulars"],
                    ["Mid-course", "Agentic AI", "An agent that checks shipment status and drafts an update"],
                    ["Later months", "Statistics and ML, text in depth", "An export-volume forecast and a Bangla-English review study"],
                    ["Final stretch", "BI, SQL and MongoDB, Hadoop and Spark, capstones", "A buyer-ready dashboard and your elective capstone"],
                ],
            },
            { k: "p", r: ["Project work runs in parallel with lessons. That way, you finish with several reviewed pieces instead of one rushed final project."] },
            { k: "h3", t: "How to Read a Bangladeshi Data Job Post" },
            { k: "p", r: ["Many posts mix MIS, analyst and data science duties under one title. So skip past the title and study the task list instead."] },
            {
                k: "ul",
                items: [
                    [k("Tools:"), " Excel and SQL point to reporting, whereas Python and scikit-learn point to modelling; \"LLM\" or LangChain also signals GenAI work."],
                    [k("Verbs:"), " \"prepare reports\" is MIS work, but \"train and ship models\" is data science."],
                    [k("Domain words:"), " remittance, wallet or KYC mean MFS; similarly, buyer, PO or lead time mean garments."],
                    [k("Must-haves:"), " apply once the core requirements fit, because nobody ticks every optional box."],
                ],
            },
            { k: "p", r: ["Paste five Dhaka or Chattogram posts into a sheet and mark each skill you hold. After a few weeks, the blank cells show what to revise next."] },
            { k: "h3", t: "Interview Practice for Export Firms and Local Employers" },
            { k: "p", r: ["Panels differ by employer type. Export software firms often test code and English communication with a foreign client in mind. Banks and MFS firms, on the other hand, lean on SQL, risk logic and data privacy."] },
            {
                k: "ol",
                items: [
                    ["Write SQL by hand for joins and window functions, then check it against a real table."],
                    ["Walk a merchandising head through your forecast in plain English, in under two minutes."],
                    ["Describe a messy-data problem: what broke, what you tried, and finally what you learned."],
                    ["Prepare a short answer on handling personal data responsibly, because MFS and telecom panels ask it."],
                ],
            },
            { k: "p", r: ["Then rehearse each one in your Career Service Pro mock interviews, so the real panel feels familiar."] },
            { k: "h3", t: "Project Ideas with a Bangladesh Angle" },
            { k: "p", r: ["Your capstone can follow your elective. Below are directions you could take with public or synthetic data; they are ideas, not past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Garment order forecast", body: "Predict monthly order volumes by buyer region with time series models." },
                    { icon: "zap", title: "Port dwell-time model", body: "Estimate container dwell time from arrival and cargo features." },
                    { icon: "file", title: "Wallet fraud scoring", body: "Flag unusual mobile-money transfers with an explainable classifier." },
                    { icon: "users", title: "Telco churn segments", body: "Group prepaid users by usage and predict who may leave." },
                    { icon: "brain", title: "Bangla review insights", body: "Mine mixed Bangla and English reviews for themes with NLP." },
                    { icon: "rocket", title: "Farm advisory assistant", body: "A RAG bot over public crop guides, in line with the policy's agriculture focus." },
                ],
            },
            { k: "h3", t: "Stay Put, Move to Dhaka, or Work Remotely?" },
            { k: "p", r: ["Start where you are. After all, fee, mentors and timings are identical in Rajshahi and Gulshan, and you keep your income while you study."] },
            { k: "p", r: ["Then weigh three routes. Local roles suit people tied to family or business. Dhaka, meanwhile, offers the most employers. Finally, remote and export work suits people with strong English and a portfolio."] },
            { k: "p", r: ["Many learners combine them: a remote contract first, then a Dhaka role once the portfolio speaks for itself."] },
            { k: "h3", t: "Tanvir's Nine Months" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Tanvir, 26, plans production for a knitwear exporter in Chattogram and tracks orders in Excel. So he joins the weekday batch at 8:30 PM and picks the supply chain elective."] },
            { k: "p", r: ["By month four, he has an assistant that answers buyer-compliance questions from PDF manuals. Then, by month seven, he has a forecast of monthly orders, and his capstone predicts shipment delays on synthetic port data."] },
            { k: "p", r: ["After that, he uses the mock interviews to practise explaining the delay model, and only then applies to supply chain analyst roles and remote analytics contracts."] },
            { k: "h3", t: "What Remote Data Work Looks Like" },
            { k: "p", r: ["A remote analyst usually works from tickets. First a client asks a question; next you pull data and test an idea; then you send a chart with a short note."] },
            { k: "p", r: ["Communication is half the job. Clear written updates, tidy notebooks and calm video calls build trust faster than clever code. Besides, a client who trusts your notes sends repeat work."] },
            { k: "h3", t: "Power, Internet and Your Setup" },
            { k: "p", r: ["Outages still happen in many districts, so plan for them early. A charged laptop, a small UPS for the router and a mobile data pack will save several classes over nine months."] },
            { k: "p", r: ["Also, keep your project files in cloud storage. That way, a dead laptop or a flooded road does not cost you weeks of work."] },
            { k: "h3", t: "Bangla Language Data: A Local Edge" },
            { k: "p", r: ["Most language tools were built for English first. So Bangla text, especially mixed with English in chats and reviews, still trips up many models."] },
            { k: "p", r: ["The draft AI policy's plan for a Bangla-language LLM shows the gap is now a national priority (", src("The Daily Star, Jan 2026", AI_POLICY), "). Therefore, anyone who can clean and model Bangla text holds a rare skill."] },
            { k: "p", r: ["In the course, the NLP and GenAI modules give you the tools. Then a capstone on Bangla reviews, complaints or public notices turns them into proof."] },
            { k: "h3", t: "Before You Enroll: A Checklist" },
            {
                k: "ul",
                items: [
                    [k("Your hours:"), " mark the class nights in your diary for four weeks, then check whether they survived."],
                    [k("Your power and internet:"), " a laptop that runs Python, a steady connection, and a backup for outages."],
                    [k("Your domain:"), " name the sector you know best, because it decides your elective and capstone."],
                    [k("Your targets:"), " list three job titles, and also read live posts for them."],
                    [k("Your budget:"), " check today's BDT estimate in the fee section, since the rate moves daily."],
                ],
            },
            { k: "p", r: ["Got all five? Then ask for a demo seat and watch one real class from home before deciding."] },
            { k: "h3", t: "Questions Bangladeshi Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Do I need a CS degree?"), " No. Non-IT graduates study beside engineers, and Python is taught from line one."],
                    [k("Can I keep my job?"), " Yes. The weekday batch starts once office hours in Bangladesh are over."],
                    [k("Will the certificate alone get me hired?"), " Rarely. Instead, projects, interviews and domain knowledge carry most of the weight."],
                    [k("Is there a job guarantee?"), " No. Instead, Career Service Pro gives you structured placement support."],
                ],
            },
            { k: "note", r: ["Every market number on this page comes from a public source. Therefore it describes the market, not Learnbay results, and it is never a promise of a job."] },
        ],
    },
    genai: {
        h2: "How GenAI Fits a Data Scientist's Job in Bangladesh",
        body: [
            ["Modern data roles now sit next to LLMs. So the program covers prompt design, embeddings, retrieval built on LangChain and LlamaIndex, and fine-tuning. It also covers using tools such as ChatGPT responsibly, especially when client data is involved."],
            [
                "Later modules then add agents built with AutoGen, CrewAI and LangGraph. For the wider view, read ",
                link("how AI agents reshape data science roles", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools that Bangladeshi data teams and offshore clients expect, covering spreadsheets, notebooks, BI dashboards, Spark and LLM frameworks, deployed on AWS and Azure." },
    placement: {
        h2: "Placement Support for Learners in Bangladesh",
        lead: [
            "Over a thousand Learnbay alumni began working right after the program. Reach a 70% average across tasks and exams, and Career Service Pro becomes available to you. It covers:",
        ],
        bullets: ["Six one-to-one mock interviews, each tuned to a role you are chasing", "A resume rebuilt around your project work", "Feedback on your LinkedIn profile", "Referrals through 350+ hiring partners, although a counsellor first confirms which recruit for roles open to you"],
        jobsH2: "Which Data Science Jobs Suit Bangladeshi Learners?",
        jobsLead: ["Once you finish, these titles are within reach:"],
        market: [
            { k: "p", r: ["Learnbay does not claim placements inside Bangladesh. Instead, aim at three markets: local employers in finance, telecom and garments; export software firms; and remote roles abroad."] },
            {
                k: "ul",
                items: [
                    [k("Export software firms:"), " BASIS's top exporters include BJIT, Therap (BD), Brain Station 23, Cefalo Bangladesh and KAZ Software (", src("TBS, Nov 2025", TBS_ICT), ")."],
                    [k("AI demand:"), " exporters also report clients asking for automation tools and AI-integrated apps (", src("The Daily Star, Feb 2026", DS_IT), ")."],
                    [k("Division cities:"), " for example, the Rajshahi Hi-Tech Park lists BRAC IT and Chaldal among tenants (", src("Financial Express, Aug 2025", RAJSHAHI), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Bangladesh",
        salaryLead: [
            "For data scientists nationwide, Levels.fyi shows a BDT 989,000 yearly median, though it rests on only 12 reports (",
            src("Levels.fyi, Dec 2026", LV_DS),
            "). The table sets it beside related roles:",
        ],
        salaryNote: ["These are market figures, not Learnbay results. Small samples swing easily; moreover, experience, employer and local versus remote work all move the number."],
    },
    salary: {
        caption: "Total pay in Bangladesh by role (Levels.fyi, updated 10 Dec 2026; market figures, not Learnbay outcomes)",
        head: ["Role", "Median a year", "25th to 75th percentile", "Reports"],
        rows: [
            ["Data Scientist", "BDT 989,000", "BDT 728,460 - 1,564,306", "12"],
            ["Software Engineer", "BDT 1,170,000", "BDT 602,903 - 1,696,567", "59"],
            ["Data Analyst", "BDT 364,000", "BDT 296,770 - 1,641,988", "Not stated"],
        ],
    },
    projects: {
        h2: "Data Science Projects for Bangladesh Learners",
        intro: "You build projects in a small group, guided by an assigned mentor, inside your elective. Alternatively, bring a capstone from your own sector; either way, it earns a project certificate.",
        pick: [0],
        demand: {
            h3: "Projects in Demand in Bangladesh",
            lead: ["Which program work maps to Bangladesh's biggest data sectors? Each row pairs a sourced sector with the project, module or elective that trains for it."],
            caption: "Local sectors matched to program projects and electives (sector facts sourced; matches are Learnbay's own syllabus)",
            head: ["Sector", "Evidence", "Program project or module"],
            rows: [
                ["Garments", [src("RMG exports $38.70 bn, FY26", RMG)], "Supply chain elective; forecasting in Statistics and ML"],
                ["Mobile money", [src("bKash 80M+ customers, 2026", BKASH)], "BFSI elective; classification models"],
                ["Telecom", [src("Grameenphone 86.8M subscribers", GP)], "IBM HR Analytics (attrition logic carries to churn); marketing elective"],
                ["Ports", [src("Chattogram 3.52M TEUs, FY26", CTG)], "Hadoop and Spark; supply chain elective"],
                ["IT exports", [src("AI-driven export growth, FY26", DS_IT)], "Amazon Customer Review Analysis; Generative AI module"],
                ["Healthcare", [src("Draft AI policy priority sector", AI_POLICY)], "Samsung Health Monitor App; healthcare elective"],
            ],
            source: ["Sector figures come from the linked public sources, read 10 Dec 2026. They describe the market, not Learnbay placements."],
        },
    },
    centre: {
        h2: "Learning Live Online from Bangladesh",
        body: [
            ["Learnbay has no centre in Bangladesh, and you will not need one. Instead, every lesson, review and mock interview runs live online, during Bangladeshi evening hours."],
            ["Missed a class? Then open its recording, or join a backup class in another batch. You can also ask to switch batch, timing or mentor."],
            ["All of Learnbay's classroom labs sit in India. So Bangladeshi learners take the whole program online, yet with identical mentors and certificates."],
        ],
    },
    guidesIntro: "Planning a data career from Bangladesh, whether for a local employer or a client abroad? Begin with these reads on comparing programs, planning a roadmap and the jobs that follow.",
    faq: [
        {
            q: "What is the data science course fee in Bangladesh?",
            a: "₹1,20,000 + 18% GST, billed in Indian rupees and paid once by internet banking or card. Because rates move daily, the fee section shows a USD and BDT estimate at today's rate plus a 7% conversion fee. Scholarships reach 25%.",
        },
        {
            q: "What time are the live classes in Bangladesh?",
            a: "Weekday classes run Monday to Thursday, 8:30 to 11:00 PM Bangladesh time. Weekend classes run Saturday and Sunday, 8:30 AM to 12:30 PM. However, Sunday is a working day in Bangladesh, so most office workers choose the weekday batch.",
        },
        {
            q: "Does Learnbay have a classroom in Bangladesh?",
            a: "No. Learners in Bangladesh study live online, with recorded sessions, backup classes and 1:1 doubt sessions. Learnbay's classroom labs are in India; even so, the online course carries the same mentors and certificates.",
        },
        {
            q: "Which sectors in Bangladesh need data science skills?",
            a: "Readymade garments, mobile financial services, telecom, ports and software exports all run on large datasets. For example, bKash reports over 80 million customers, and Chattogram handled 3.52 million TEUs in FY26. Remote roles with foreign clients are another route.",
        },
        {
            q: "What is a data scientist's salary in Bangladesh?",
            a: "Levels.fyi puts the national median for data scientists at BDT 989,000 a year (December 2026). That rests on only 12 reports, though, so treat it as a rough guide: employer, experience and remote work all change pay a lot.",
        },
        {
            q: "Can I join from Chattogram, Sylhet, Rajshahi or Khulna?",
            a: "Yes. Every class, review and mock interview happens online, so any city works. You need a laptop that runs Python and a steady internet connection, and ideally a backup for power cuts.",
        },
        {
            q: "Do Bangladesh's IT export firms need data skills?",
            a: "Increasingly, yes. The Daily Star reported that IT exports grew 13.54% in July to November of FY26, and it linked the rise to clients adopting AI. As a result, export firms want people who build data and AI features.",
        },
        {
            q: "Is the IBM certificate recognised outside Bangladesh?",
            a: "You receive an IBM course completion certificate and a capstone project certificate, both issued online. Employers weigh them alongside your projects and interviews, so the portfolio you build matters just as much.",
        },
    ],
    faqLabel: "Data Science Course in Bangladesh",
    faqSub: "Questions from learners across Bangladesh: fees in INR, class times, sectors and salaries",
    courseDescription: "Live online data science training for learners in Bangladesh, in Bangladesh evening hours: 9 months on Python, statistics, ML, GenAI and agents, dashboards, databases and Spark, with 8 to 15 live industry projects, an IBM certificate, a capstone certificate and Career Service Pro.",
    closing: {
        title: "Unsure of your starting point? Take a 10-minute skill-gap check.",
        body: "The online check compares your current skills with the data roles open to Bangladeshi learners, locally and abroad. Rather speak to someone first? Then call or WhatsApp a counsellor.",
        related: ["Still comparing options? Our guide on ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " helps, and so does the ", link("data science course in India hub", DS_HUB), "."],
    },
    areasLede: "Learners join the live online classes from every division of Bangladesh.",
    sources: [
        `${TBS_ICT} | ICT exports $724.6 mn FY25 vs $5 bn target; computer services 87% ($629.5 mn); 4,500+ firms; skills shortages among the reasons; top exporters BJIT, Therap (BD), Brain Station 23, Cefalo Bangladesh, KAZ Software (TBS, 10 Nov 2025) | 10 Dec 2026`,
        `${DS_IT} | IT exports Jul-Nov FY26 $269.84 mn, up 13.54%; ITES $235.72 mn; growth tied to global AI adoption (The Daily Star, 18 Feb 2026) | 10 Dec 2026`,
        `${BASIS} | BASIS 10,000 IT exporters; exports to 104+ countries; top destinations US, Japan, UK, South Korea, Norway (Digibanglatech, 27 Jan 2026) | 10 Dec 2026`,
        `${AI_POLICY} | draft National AI Policy 2026-2030: Bangla LLM, compute at National Data Center, AI Innovation Fund Tk 200-250 crore, agriculture (16 mn farming households) and healthcare priorities, 60.8% garment jobs at risk by 2041 (The Daily Star, 26 Jan 2026) | 10 Dec 2026`,
        `${SYLHET} | Sylhet Hi-Tech Park: 400 jobs vs 20,000 target; two of 14 allotted firms operational; gas and power problems (Asia News Network / The Daily Star, 22 Oct 2026) | 10 Dec 2026`,
        `${RAJSHAHI} | Rajshahi Hi-Tech Park: tenants BRAC IT, Chaldal, PRAN-RFL, Agni Systems, Starlink; about 3,000 jobs expected (Financial Express / BSS, 25 Aug 2025) | 10 Dec 2026`,
        `${RMG} | RMG exports $38.70 bn FY26, down 1.64%; EU $19.06 bn, US $7.74 bn (Financial Express, 7 Jul 2026, EPB data) | 10 Dec 2026`,
        `${CTG} | Chattogram port 3,518,841 TEUs FY2025-26, up 6.76% (Financial Express, 2 Jul 2026) | 10 Dec 2026`,
        `${BKASH} | bKash Q1 2026: over 80 mn customers, 3.5 lakh agents; BRAC Bank 51% (TBS, 13 May 2026) | 10 Dec 2026`,
        `${GP} | Grameenphone Q3 2026: 86.8 mn subscribers (release, 26 Oct 2026) | 10 Dec 2026`,
        `${OII} | Oxford Internet Institute Online Labour Index: Bangladesh second, 16% of online workers (The Daily Star, 22 Jul 2017) | 10 Dec 2026`,
        `${LV_DS} | data scientist, Bangladesh: median BDT 989K/yr, 12 salaries, 25th BDT 728,460, 75th BDT 1,564,306 (updated 10 Dec 2026) | 10 Dec 2026`,
        `${LV_SWE} | software engineer, Bangladesh: median BDT 1.17M/yr, 59 salaries, 25th BDT 602,903, 75th BDT 1,696,567 | 10 Dec 2026`,
        `${LV_DA} | data analyst, Bangladesh: median BDT 364K/yr, 25th BDT 296,770, 75th BDT 1,641,988; sample size not stated | 10 Dec 2026`,
        `${KHULNA} | Khulna economy marine, seaport and local industry; next to the Port of Mongla | 10 Dec 2026`,
        `${WEEKEND} | Bangladesh: Sunday-Thursday work week, Friday-Saturday weekend | 10 Dec 2026`,
        `${TZ} | Bangladesh Standard Time UTC+6, no clock change 2020-2029 | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
