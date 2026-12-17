import { contactFacts } from "@/v3/content/contact";
import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { FDE_PAGES } from "../links";
/**
 * Data Science Course in Marathahalli: the live URL /datascience/bangalore/data-science-course-training-in-marathahalli,
 * kept indexed. Built on the page's own live data (stories, support, fee block, lab id "bengaluru", domain electives,
 * project cards).
 *
 * CANNIBALISATION GUARD (client, 9 Dec 2026): the DS Bangalore page
 * (/datascience/bangalore/data-science-course-training-in-bangalore) owns every "data science course in Bangalore" term
 * and is never edited. This page speaks to Marathahalli, Outer Ring Road and Whitefield-side learners only; it never
 * uses "data science course in Bangalore" in the title, H1, H2s, lede or answer, and links to that page exactly once
 * in the copy, with the anchor "Data Science Course in Bangalore" (why.whoMore). The city is written "Bengaluru"
 * elsewhere in the prose. (The kit's own sibling link row may also list that page under the same anchor.)
 *
 * Keywords (Semrush India, Keyword Owners sheet): data science course in marathahalli (40/month), data science training
 * in marathahalli, data science institute in marathahalli.
 *
 * Centre: Learnbay's Bengaluru head office and Project Innovation Lab (contact.ts contactFacts.hq): 2nd Floor, 6, Outer
 * Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru 560068. There is no Learnbay centre in Marathahalli;
 * the copy says so and gives the distance: about 13.2 km by road from Marathahalli Bridge, ~15 min by car in light
 * traffic, ~38 min by BMTC bus (rome2rio, read 9 Dec 2026). Hours (Mon-Sat, 7:00 AM - 10:30 PM) as on the approved
 * Bangalore AI page. Kit note for the lead: the kit labels the centre with the city name ("Marathahalli Centre",
 * "Visit our Marathahalli centre", LocalBusiness "Learnbay - Marathahalli"); the address shown is BTM Layout.
 *
 * Live page claims (data/datascience__bangalore__data-science-course-training-in-marathahalli.json, read 9 Dec 2026):
 * CARRIED
 *  - IBM certified, GenAI-enriched modules, 9 months, real-time projects, global certifications: kit certificates
 *    (IBM course completion and capstone project; client, 10 Dec 2026: no other partner on DS pages), syllabus, answer.
 *  - Live projects in chosen domains; domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply
 *    Chain/Retail): kit keeps the live list; 10-12+ real-time projects carried as "8 to 15 live industry projects and 2
 *    to 3 capstone projects".
 *  - Job-ready training and interview support, 1:1 doubt clearing, resume review, mock interviews: placement bullets.
 *  - 350+ leading MNCs and unicorn startups: 350+ hiring partners (kit stats, bullets).
 *  - IT, CS and non-tech graduates; prerequisites (basic maths/statistics, domain knowledge): who, fit.
 *  - Classroom and online training, weekday or weekend, hybrid facility: optional classroom labs at BTM Layout, modes.
 *  - 1000+ alumni working right after the course; 300+ data science leads/managers after the Data Science and AI
 *    program for Managers and Leaders: placement market paragraph.
 *  - No-cost EMI, installments, zero-interest loans within 12 months: kit fee block, local fee FAQ.
 *  - Recorded sessions, batch change and mentor change on request: modes, why intro.
 *  - "Data scientist in Bengaluru earns INR 9-23 lacs": replaced by a sourced Bengaluru figure (Taggd, ₹11.8-15 lakh).
 *  - 24/7 support, phone and WhatsApp, reviews, 9K+ / 175% band, IBM & Microsoft collaboration artwork: kept by the kit.
 * LEFT OUT
 *  - "Best" in title/H1: belongs to the blogs. "Data Science Course Training in Marathahalli | GenAI" title: retitled.
 *  - "Expected annual job growth of 31% till 2030 in Marathahalli": no source given or found.
 *  - "100% placement", "100% career support", "100% support from the Bengaluru government": absolute or unverifiable.
 *  - "MS certification", "two IBM certificates and one certification": Microsoft is not a certificate of this program
 *    (course-ds.ts); flagged for the client.
 *  - "Job support services for three years": conflicts with the published 1-year job assistance term (hub FAQ).
 *  - "Six 1:1 mock interviews with 450+ MNCs": counts not published for this program.
 *  - Early-bird 15-20% discount: superseded by up to 25% scholarship. 70% eligibility, 6 months' experience, group
 *    discount, refund: hub FAQ. Duration 9-13 months: this program is 9 months.
 */
// Sources, each read on 9 Dec 2026
// People Matters, 19 Aug 2026: more than 500 companies along the ORR, about 1.3 million employees
const PM = "https://www.peoplematters.in/news/business/over-500-firms-reject-wfh-proposal-warn-of-disruption-across-bengalurus-tech-corridor-51521";
// Business Today, 18 Aug 2026: ORRCA represents 500+ companies; Rs 450 crore revamp of the 17 km Silk Board-KR Puram
// stretch; Namma Metro Blue Line expected around June 2027
const BT = "https://businesstoday.in/india/story/work-from-home-cant-be-substitute-for-bengaluru-orr-firms-oppose-rs450-crore-road-revamp-before-metro-opens-549753-2026-08-18";
// Colliers via NBM&CW, 24 Jul 2026: ORR among the "most prominent GCC micro markets"; Whitefield among other key GCC hubs
const COLLIERS = "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html";
// Zinnov, 13 Jul 2026 (Nasscom-Zinnov FY26E): Bengaluru 1,080 of India's 3,728 GCC units, 34% of 2.36 Mn GCC professionals
const ZINNOV = "https://zinnov.com/centers-of-excellence/5-reasons-why-bengaluru-is-top-choice-for-your-next-gcc-setup-blog/";
// Indeed India: "800 Data Scientist Job Vacancies in Marathahalli, Bengaluru, Karnataka" (radius search); Siemens
// Healthineers, Bosch, Shell, Optum, Airbus, Societe Generale, Deloitte among employers
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India: "2,000 Data Analyst job vacancies in Marathahalli, Bengaluru"; Myntra, Capgemini, PhonePe, HSBC, BlackRock
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 20 Nov 2025: Data Scientists in Bangalore earn INR 11.8-15 lakh a year; 27,000+ open Data Scientist positions
// in Bangalore (LinkedIn talent data, as Taggd cites it)
const TAGGD_BLR = "https://taggd.in/blogs/jobs-in-bangalore-top-roles-industries-hiring/";
// Taggd, 25 Nov 2025: national data science salary table in course-ds.ts
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// rome2rio: Marathahalli Bridge to BTM Layout about 13.2 km by road, ~15 min drive; BMTC bus ~38 min to BTM Layout 16th Main
const ROME2RIO = "https://www.rome2rio.com/s/Marathahalli-Bridge/BTM-Layout";
// Sources read on 10 Dec 2026
// Analytics India Magazine, 6 Jun 2025: ORR 31 km, 4 lakh+ professionals; Embassy TechVillage 103 acres, 50+ firms,
// 50,000+ people (JP Morgan Chase, Wells Fargo, Flipkart, Eli Lilly, Rubrik, Intuit, Sony, Quest Global, Fractal
// Analytics); Cessna Business Park (Walmart, Sapiens, Citibank, GE Healthcare, Akamai); Global Technology Park (EPAM
// Systems); Embassy REIT Rs 100 crore to the 17 km, 16-station Metro ORR project
const AIM = "https://analyticsindiamag.com/gcc/how-bengalurus-orr-became-a-gcc-magnet";
// Flipkart Stories, 13 Mar 2026: Flipkart headquarters at the ETV (Embassy Tech Village) campus, Bengaluru
const FK = "https://stories.flipkart.com/green-by-design-building-a-sustainable-culture-at-flipkart-headquarters";
// Samsung Research: SRI-B research areas include Artificial Intelligence and Data Intelligence
const SRIB = "https://research.samsung.com/sri-b";
// Wikipedia: SRI-B main office moved in 2012 to Bagmane Constellation Business Park near Doddanekkundi
const SRIB_WIKI = "https://en.wikipedia.org/wiki/Samsung_R%26D_Institute_India,_Bengaluru";
const DS_BLR = "/datascience/bangalore/data-science-course-training-in-bangalore";
const DS_INDIA_BLOG = "/blogs/best-data-science-course-in-india";
export const DS_MARATHAHALLI_CITY = {
    course: "ds",
    place: "bangalore",
    slug: "data-science-course-training-in-marathahalli",
    city: "Marathahalli",
    key: "marathahalli",
    locality: "Bengaluru",
    region: "Karnataka",
    centre: {
        label: "Bangalore (BTM)",
        area: "BTM Layout",
        address: contactFacts.hq.address,
        street: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
        postalCode: "560068",
        geo: null,
        map: contactFacts.hq.map,
        reach: "About 13 km from Marathahalli via Bellandur and Silk Board on the Outer Ring Road: around 15 minutes by car off-peak or 40 by BMTC bus. Open 7:00 AM - 10:30 PM, Monday to Saturday, by booked slot.",
    },
    // 59 characters, head term first, no "Best"
    title: "Data Science Course in Marathahalli with BTM Lab - Learnbay",
    description: "Data science course in Marathahalli: live evening or weekend classes, IBM certificate, industry projects, optional BTM labs. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Live data science training for professionals in Marathahalli, Whitefield and along the Outer Ring Road: ML, BI and LLM projects, optional BTM Layout labs, plus IBM and capstone certificates.",
    keywords: ["data science course in Marathahalli", "data science training in Marathahalli", "data science institute in Marathahalli"],
    updated: "2026-12-09",
    h1: "Data Science Course in Marathahalli",
    h1Span: "for Outer Ring Road Professionals",
    reviewShuffle: 45,
};
const C = DS_MARATHAHALLI_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online + BTM Layout Lab",
        lede: [
            "Built for Outer Ring Road professionals, Learnbay's ",
            k("data science course in Marathahalli"),
            " runs live after office hours or on weekend mornings. It teaches Python, ML and LLM tools through real projects, so your portfolio grows as you learn. An optional lab also sits 13 km away in BTM Layout.",
        ],
    },
    answer: "Learnbay's data science course in Marathahalli is the 9-month Data Science and GenAI Program: live online classes, with optional classroom labs at BTM Layout, about 13 km down the Outer Ring Road. It costs ₹1,20,000 + GST with no-cost EMI over 6, 9 or 12 months, and it also includes an IBM certificate, a capstone project certificate and placement assistance.",
    about: {
        h2: "Data Science Course in Marathahalli: Overview",
        intro: [
            "The schedule suits people who already work long days on the ORR, because classes start after office hours. Nine months cover Python, statistics, ML, LLM apps and big data. Three builds then stand out in your portfolio:",
        ],
        outcomes: [
            { icon: "cpu", title: "An anomaly detector", body: "Spots unusual transactions or sensor readings, then ranks them for review." },
            { icon: "chat", title: "A support-ticket classifier", body: "NLP that tags and routes tickets, then reports precision and recall." },
            { icon: "rocket", title: "A RAG analytics helper", body: "Answers business questions from internal reports, so every answer cites a source." },
        ],
        note: [
            k("The ORR corridor:"),
            " more than 500 companies operate along Bengaluru's Outer Ring Road, supporting about 1.3 million employees (",
            src("People Matters, Aug 2026", PM),
            ").",
        ],
        careerH2: "Should ORR and Whitefield Professionals Move into Data Science?",
        career: [
            [
                "Yes, because Colliers ranks the Outer Ring Road among the most prominent GCC micro-markets, with Whitefield among the city's other key GCC hubs (",
                src("Colliers India report, July 2026", COLLIERS),
                ").",
            ],
            [
                "Data roles are also plentiful nearby. An Indeed search centred on Marathahalli returned 800 data scientist vacancies (",
                src("Indeed search, 9 Dec 2026", INDEED),
                "). Still, the count covers a wide radius and changes daily.",
            ],
            ["Still choosing a direction? Read ", link("which domains suit data science and AI best", "/blogs/best-domains-for-data-science-and-ai"), "."],
        ],
        stats: [
            { value: "1.3M", label: "employees along the Outer Ring Road (People Matters)" },
            { value: "800", label: "data scientist vacancies near Marathahalli on Indeed, Dec 2026" },
            { value: "129%*", label: "self-reported average hike among Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} The corridor, GCC and vacancy numbers come from People Matters, Colliers and Indeed; none is a Learnbay result.`,
    },
    modes: {
        h3: "Marathahalli Schedules: After Office, Weekends or the BTM Lab",
        intro: "Pick a slot that survives ORR traffic. Whichever you choose, every batch still shares the same mentors, modules and projects.",
        weekday: ["Four evenings from 8:00 PM, near 10 hours of live teaching", "One-on-one doubt help and class recordings, so nothing is lost", "Late meeting? Then the 3-year Flexi subscription moves you to a later batch"],
        weekend: ["Weekend mornings before traffic builds, near 8 hours live", "Turn a ticket from your team's backlog into your project, so work and study overlap", "Also optional: AI Co-Lab work with startups"],
        third: ["Classes stay online, but project sessions can be face to face", "About 13 km from Marathahalli via the Outer Ring Road and Silk Board"],
    },
    join: {
        h2: "How to Join from Marathahalli",
        steps: [
            [k("Sit in on a demo:"), " join a live class online or drop by BTM Layout, then clear your EMI and timing doubts with a counsellor."],
            [k("Test your skills:"), " a 10-minute online check then compares your profile with the data roles you are targeting."],
            [k("Plan with a counsellor:"), " your background becomes a study plan; this is also when any scholarship of up to 25% is decided."],
            [k("Lock your batch:"), " choose evenings or weekends, then pay ₹1,20,000 + GST outright or via no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Evening batch: 8:00 to 10:30 PM IST, Monday to Thursday. Weekend batch: 8:00 AM to 12:00 PM IST, Saturday and Sunday. Also budget extra time each week for project work.",
    },
    why: {
        h2: "Why Learnbay for Data Science Training in Marathahalli?",
        intro: [
            ["On the ORR, hiring managers expect working models, not theory. So Learnbay's ", k("data science training in Marathahalli"), " builds that proof: every module ends in a project a mentor reviews and approves."],
            ["Projects happen in small teams, and each team gets its own mentor from the first week. Should the fit feel wrong, ask for a different mentor; timings can also shift on request."],
        ],
        cards: [
            { icon: "rocket", title: "Proof, not just theory", body: "8 to 15 live industry projects, then 2 to 3 capstones." },
            { icon: "layers", title: "Analytics to agents", body: "First SQL, Power BI and Spark, then RAG, LangGraph and MCP." },
            { icon: "users", title: "Live mentors", body: "Interactive classes, 1:1 doubt slots and a project mentor." },
            { icon: "infinity", title: "3-year Flexi subscription", body: "Rejoin a live batch whenever a release week eats your evenings." },
            { icon: "briefcase", title: "Placement assistance", body: "Mock interviews, CV and LinkedIn reviews, and referrals." },
            { icon: "award", title: "IBM and capstone", body: "Two certificates: IBM course completion, then your capstone project." },
        ],
        whoH3: "Who Joins from Marathahalli and Whitefield?",
        who: [
            { icon: "cpu", title: "Software and QA engineers", body: "From ORR tech parks, adding ML and analytics to their profile." },
            { icon: "briefcase", title: "Analysts and domain experts", body: "Finance, supply chain or healthcare people who want to model their own data." },
            { icon: "brain", title: "Graduates new to the city", body: "IT, CS or non-tech; Python is taught from zero, with extra coding classes." },
        ],
        whoMore: [
            "More drawn to shipping AI on customer sites than to analysis? Compare Learnbay's ",
            link("Forward Deployed Engineer course in Bangalore", FDE_PAGES.bangalore),
            ". Looking for Learnbay's main city-wide data science page? Visit the ",
            link("Data Science Course in Bangalore", DS_BLR),
            ".",
        ],
        fitH3: "Does This Course Fit Your Week?",
        fit: {
            yes: ["You want to move from engineering or analysis into data science", "You can protect 8-10 hours a week", "Basic statistics and school maths are fine with you", "You want a portfolio, not only a certificate"],
            no: ["You need a job promise in weeks", "You will only watch recordings", "You cannot commit to regular project work"],
        },
        vsH3: "How Learnbay Stacks Up Against an Average Course",
    },
    domain: {
        h2: "Specialise by Domain",
        intro: ["Data skills tied to an industry are easier to sell, because a hiring manager sees the fit at once. Your elective can be banking, manufacturing, energy, healthcare, or retail and supply chain; a mentor then helps you match it to your experience."],
    },
    cert: { h2: "Certification: IBM and Capstone Project", lead: "Completing the program earns you two certificates:" },
    syllabus: {
        h2: "Data Science Curriculum: 10 Modules, 9 Months",
        intro: "Orientation and Python come first. Then the course climbs through ML foundations, GenAI, agents, applied statistics, text analytics, BI dashboards, databases, and Hadoop with Spark. Expand a module for its chapters.",
        bodies: [
            "Kick-off: meet mentors, set up your stack, then pick a target: product company, GCC or consultancy.",
            "Python the way engineers write it: clean functions, classes, regex and exception handling, then NumPy and Pandas.",
            "ML fundamentals first: regression, classification, deep learning and NLP basics, up to the BERT transformer.",
            "Prompt engineering, Hugging Face, RAG on LangChain or LlamaIndex, fine-tuning, diffusion models and LLMOps on Azure OpenAI.",
            "Agent design with AutoGen, CrewAI and LangGraph, MCP, ACP and A2A protocols, and AWS Bedrock deployment.",
            "Statistical thinking, hypothesis tests and EDA, then the supervised, unsupervised, ensemble and time series methods interviews probe.",
            "Advanced NLP: text preprocessing, embeddings, transformers, seq2seq, classification and topic modelling, with proper evaluation.",
            "Power BI with DAX and Tableau, especially for the weekly dashboards product and operations teams review.",
            "SQL from fundamentals to advanced analytics queries, then MongoDB and other NoSQL stores for semi-structured data.",
            "Hadoop and Spark for event, log and clickstream data, so pipelines hold up at product-company scale.",
        ],
    },
    local: {
        h2: "Learning Data Science from Marathahalli: Employers, Commute and Routine",
        blocks: [
            { k: "p", r: ["Marathahalli sits in the middle of one of India's busiest tech corridors. That shapes the jobs within reach, and it also shapes how you plan your study week."] },
            { k: "h3", t: "The Outer Ring Road and Whitefield job market" },
            {
                k: "p",
                r: [
                    "In fact, more than 500 companies operate along the Outer Ring Road, which supports about 1.3 million employees (",
                    src("People Matters, Aug 2026", PM),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Colliers also ranks the ORR among the most prominent GCC micro-markets, and names Whitefield among the other key hubs (", src("Colliers India, July 2026", COLLIERS), ")."],
            },
            {
                k: "p",
                r: ["Across the city, meanwhile, Nasscom-Zinnov data puts 1,080 of India's 3,728 GCC units in Bengaluru, employing 34% of the country's 2.36 million GCC professionals (", src("Zinnov, Jul 2026", ZINNOV), ")."],
            },
            { k: "h3", t: "East Bengaluru employers with open data roles" },
            { k: "p", r: ["Indeed's searches centred on Marathahalli on 9 December 2026 cover a wide radius, so read them as a measure of the east Bengaluru market rather than one neighbourhood."] },
            {
                k: "table",
                caption: "Indeed radius search around Marathahalli, run 9 Dec 2026. Counts and company names reflect the job market only.",
                head: ["Query", "Results", "Sample of recruiters", "Data from"],
                rows: [
                    ["Data Scientist", "800", "Siemens Healthineers, Bosch, Shell, Optum, Airbus, Société Générale, Deloitte", [src("Indeed, Dec 2026", INDEED)]],
                    ["Data Analyst", "2,000", "Myntra, Capgemini, PhonePe, HSBC, BlackRock", [src("Indeed, Dec 2026", INDEED_DA)]],
                ],
            },
            {
                k: "p",
                r: ["The names span healthcare technology, engineering, energy, banking, consumer internet and consulting. That spread is also why the domain electives matter: the same SQL and ML skills read differently at a bank and at an e-commerce firm."],
            },
            {
                k: "p",
                r: ["Taggd counts 27,000+ open data scientist positions in the city, citing LinkedIn, and puts typical pay at ₹11.8-15 lakh a year (", src("Taggd, Nov 2025", TAGGD_BLR), "). Still, both describe the market, not Learnbay results."],
            },
            { k: "h3", t: "Which skills those employers' teams lean on" },
            { k: "p", r: ["The employers in that table fall into a few groups. Here, then, is how each group's typical data work maps onto the program, in Learnbay's own reading of the listings."] },
            {
                k: "table",
                caption: "Learnbay's mapping of employer types near Marathahalli to program modules; employer names come from the Indeed results above",
                head: ["Employer type", "Examples from the listings", "Data work you would meet", "Modules that prepare you"],
                rows: [
                    ["Banks and asset managers", "Société Générale, HSBC, BlackRock", "Risk scoring, fraud checks, reporting", "Statistics and ML; DBMS; Power BI"],
                    ["Engineering and energy", "Bosch, Shell, Airbus, Siemens Healthineers", "Sensor data, forecasting, quality models", "Statistics and ML; Big Data"],
                    ["Consumer internet", "Myntra, PhonePe", "Funnels, experiments, recommendations", "Python and Pandas; SQL; Big Data"],
                    ["Consulting and services", "Deloitte, Capgemini", "Client analytics and GenAI pilots", "Generative AI; Agentic AI; Tableau"],
                ],
            },
            {
                k: "p",
                r: ["The program places its GenAI and agents modules early, ahead of statistics and machine learning in depth. So by mid-course you can prototype an LLM feature as well as build a classic model, which helps when a team asks for both."],
            },
            { k: "h3", t: "Whitefield or Marathahalli: online first, lab when useful" },
            {
                k: "p",
                r: ["From Whitefield, Brookefield or Kundalahalli the BTM lab is further away still, and the drive uses the same congested ORR stretch. So on that side, weekday classes online plus an occasional Saturday lab is the practical mix."],
            },
            {
                k: "p",
                r: ["Learners living near Bellandur, HSR Layout or Sarjapur Road are closer to Silk Board, so regular lab days are easier. In short, nothing in the course, the projects or the certificates depends on how often you visit."],
            },
            { k: "h3", t: "A study week around ORR traffic" },
            {
                k: "p",
                r: [
                    "The 17 km Silk Board to KR Puram stretch faces a ₹450 crore revamp, and the Namma Metro Blue Line is due around June 2027 (",
                    src("Business Today, Aug 2026", BT),
                    "). Until then, live online classes keep your evenings out of that traffic.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Weekday batch:"), " Monday to Thursday, 8:00-10:30 PM IST, from home once you are back from the office."],
                    [k("Weekend batch:"), " Saturday and Sunday, 8:00 AM-12:00 PM IST, so you finish before the roads fill up."],
                    [k("Lab days:"), " an optional, booked session at BTM Layout on a Saturday, because the ORR is lighter then than on weekdays."],
                    [k("Busy release week?"), " Watch the recording first, then use the 3-year Flexi subscription to repeat a module later."],
                ],
            },
            { k: "h3", t: "Getting to the BTM Layout centre" },
            {
                k: "p",
                r: [
                    "The lab sits at 2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068. Head south-west from Marathahalli Bridge, and you then stay on the ORR almost the whole way.",
                ],
            },
            {
                k: "p",
                r: ["By road it is around 15 minutes off-peak via Bellandur and Silk Board junction, or about 40 minutes on a BMTC bus to BTM Layout 16th Main (", src("rome2rio", ROME2RIO), "). Rush hours run longer, so book around them."],
            },
            { k: "h3", t: "Project ideas from east Bengaluru's industries" },
            { k: "p", r: ["Use one for Bring Your Own Project, or rework it with your team's data. These are our suggestions for what you could build; no past learner's work is being described."] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Release risk predictor", body: "Use past build, test and incident data to flag risky software releases before they ship." },
                    { icon: "layers", title: "Fraud screening model", body: "Score card or UPI-style payments for fraud risk, with a plain reason attached to every alert." },
                    { icon: "file", title: "Clickstream funnel dashboard", body: "Process app events in Spark, then show drop-off by step in Power BI." },
                ],
            },
            { k: "h3", t: "Joining from the ORR and Whitefield belt" },
            {
                k: "p",
                r: ["Every class is online, so anywhere on the east side works: Marathahalli, Kundalahalli, Brookefield, Whitefield, Kadubeesanahalli, Bellandur, Sarjapur Road and HSR Layout. Those nearer Silk Board are closest to the BTM lab."],
            },
            { k: "h3", t: "Getting the most from a BTM lab day" },
            {
                k: "ul",
                items: [
                    [k("Book ahead:"), " lab slots are reserved through your counsellor, so ask a few days before the Saturday you want."],
                    [k("Bring a blocker, not a blank page:"), " come with a specific problem from your project, for example a model that will not converge or a messy join."],
                    [k("Leave with a next step:"), " agree with the mentor what you will finish online before your next review."],
                    [k("Combine errands:"), " also use the same visit for a counselling chat about electives, scholarships or placement preparation."],
                ],
            },
            { k: "p", r: ["Once the Blue Line opens, a metro leg may cut part of the road trip, but check the final route and stations when they are announced. Until then, plan lab days around Saturday mornings."] },
            { k: "p", r: ["Learners who never visit still lose nothing in the course itself. The lab is simply there for people who think better at a shared table than alone at a laptop."] },
            { k: "h3", t: "East-side neighbourhoods and the BTM lab" },
            { k: "p", r: ["Only the Marathahalli figure below is measured, so treat the rest as a rough guide based on where each area sits relative to Silk Board."] },
            {
                k: "table",
                caption: "Lab access from east Bengaluru areas; Marathahalli timing from rome2rio, others Learnbay's rough guide",
                head: ["You live or work in", "Trip to BTM 1st Stage", "Suggested mix"],
                rows: [
                    ["Marathahalli Bridge", [src("About 13 km, ~15 min off-peak by car", ROME2RIO)], "Online weekdays, Saturday lab as needed"],
                    ["Bellandur, HSR Layout, Sarjapur Road", "Shorter, nearer Silk Board", "Regular lab days are realistic"],
                    ["Kadubeesanahalli, Kundalahalli", "Similar to Marathahalli, along the ORR", "Lab for milestones and reviews"],
                    ["Whitefield, Brookefield", "Longer, before joining the ORR", "Mostly online, occasional visits"],
                    ["KR Puram, Mahadevapura", "Long ORR run to the south-west", "Online, with lab visits for capstones"],
                ],
            },
            { k: "h3", t: "Your ORR job today and the data role it leads to" },
            { k: "p", r: ["People on the corridor rarely start from scratch, so the table pairs common ORR roles with a next step. These are Learnbay's planning suggestions, not outcomes from earlier batches."] },
            {
                k: "table",
                caption: "Planning pairs for Outer Ring Road professionals, prepared by Learnbay",
                head: ["Current role", "Data role to target", "Portfolio piece to build"],
                rows: [
                    ["Backend or full-stack developer", "ML engineer", "A model served behind an API, with monitoring notes"],
                    ["QA or automation engineer", "Data quality or analytics engineer", "Test-failure clustering and a release risk score"],
                    ["SRE or DevOps engineer", "Data engineer", "A Spark job that turns logs into daily metrics"],
                    ["Business analyst at a bank GCC", "Data scientist, risk", "A credit model with fairness and error checks"],
                    ["Product or programme manager", "Product analyst", "A funnel and cohort study with clear recommendations"],
                ],
            },
            { k: "p", r: ["First tell your own manager about your new skills, before looking outside. An internal move to an analytics team, where one exists, can also carry less risk than a new employer."] },
            { k: "h3", t: "Three quarters, ten modules (approximate)" },
            { k: "p", r: ["Think of the nine months as three quarters, much like a product roadmap. The split is approximate, though, and varies by batch."] },
            {
                k: "ul",
                items: [
                    [k("Quarter one:"), " orientation, Python, model foundations and generative AI; then demo a RAG assistant over your team's documents."],
                    [k("Quarter two:"), " agentic AI, statistics and machine learning, and advanced NLP; next, ship a tested model with an error analysis."],
                    [k("Quarter three:"), " dashboards in Tableau and Power BI, then databases and big data tools, plus 2 to 3 capstones; present them like a release review."],
                ],
            },
            { k: "h3", t: "Reading an ORR data job post" },
            { k: "p", r: ["With hundreds of posts near Marathahalli on any day, filtering fast matters, so use four signals:"] },
            {
                k: "ul",
                items: [
                    [k("GCC or product company?"), " Capability centres often describe global stakeholders and governance; product firms instead talk about experiments and users."],
                    [k("Ownership words:"), " 'own the model end to end' means deployment questions in interviews, but 'support the team' points to analysis."],
                    [k("Data scale:"), " mentions of Spark, streaming or terabytes signal engineering depth, which the Big Data module also covers."],
                    [k("Domain hints:"), " banking, healthcare or energy in the text is your cue, so lead with the matching elective."],
                ],
            },
            { k: "h3", t: "Interview preparation for corridor employers" },
            {
                k: "p",
                r: ["The Indeed results near Marathahalli included banks such as Société Générale and HSBC, product firms such as Myntra and PhonePe, engineering groups such as Bosch and Airbus, and consultancies such as Deloitte (", src("Indeed, Dec 2026", INDEED), ")."],
            },
            {
                k: "ul",
                items: [
                    [k("Bank GCCs:"), " revise model validation and class imbalance first, then how you would explain a rejected application."],
                    [k("Product companies:"), " practise A/B test reasoning and SQL on event tables, especially metric design."],
                    [k("Engineering groups:"), " expect sensor or time series data, so revise forecasting error."],
                    [k("Consultancies:"), " rehearse a crisp client-style walkthrough of one capstone, including its limits."],
                ],
            },
            { k: "p", r: ["Then ask your career consultant to run each 1:1 mock interview in the style of the employer type you are targeting."] },
            { k: "h3", t: "A first lab day at BTM Layout" },
            {
                k: "ol",
                items: [
                    ["First reserve a Saturday slot through your counsellor and name the project you will bring."],
                    ["Leave early enough to beat the ORR build-up, or plan the return after lunch."],
                    ["Open with a two-minute summary of the problem, then what you have tried."],
                    ["Work through the blocker with the mentor, then agree the next milestone."],
                    ["Finally, use any spare time for a counselling chat about electives or placement preparation."],
                ],
            },
            { k: "h3", t: "Why GCC hiring on the corridor matters for data skills" },
            {
                k: "p",
                r: ["Bengaluru hosts 1,080 of India's 3,728 GCC units (", src("Zinnov, Jul 2026", ZINNOV), "). Colliers also expects GCC demand to widen beyond the technology sector, with the ORR among the most prominent micro-markets (", src("Colliers India, July 2026", COLLIERS), ")."],
            },
            {
                k: "p",
                r: ["Centres for banks, healthcare firms and manufacturers bring domain data with them. So a domain elective plus solid statistics sets you apart from candidates who only know the tools."],
            },
            { k: "h3", t: "The tech parks around Marathahalli, and what they build" },
            {
                k: "p",
                r: ["Marathahalli is not one office cluster but several, strung along the ORR. For example, Embassy TechVillage in Bellandur spans 103 acres. It holds more than 50 firms and over 50,000 people (", src("Analytics India Magazine, Jun 2025", AIM), ")."],
            },
            {
                k: "p",
                r: ["Its tenants include JP Morgan Chase, Wells Fargo, Intuit, Eli Lilly, Rubrik and Sony. Flipkart also keeps its headquarters on the same campus (", src("Flipkart Stories, Mar 2026", FK), ")."],
            },
            {
                k: "p",
                r: ["Further along, Cessna Business Park houses Walmart, Citibank, GE Healthcare, Akamai Technologies and Sapiens. Global Technology Park, in turn, lists EPAM Systems among its occupants (", src("Analytics India Magazine, Jun 2025", AIM), ")."],
            },
            {
                k: "p",
                r: [
                    "Samsung R&D Institute India-Bangalore has run its main office at Bagmane Constellation Business Park, near Doddanekkundi, since 2012 (",
                    src("Wikipedia, read Dec 2026", SRIB_WIKI),
                    "). Its research areas also include artificial intelligence and data intelligence (",
                    src("Samsung Research, read Dec 2026", SRIB),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["AIM counts more than four lakh professionals along the 31 km ORR. They work in fields such as AI, semiconductors, fintech and digital health (", src("Analytics India Magazine, Jun 2025", AIM), "). The People Matters count above is larger, so read each figure with its own source."],
            },
            { k: "p", r: ["Either way, the same SQL, statistics and ML skills open doors at banks, retailers, device makers and SaaS firms nearby. So the domain elective is where you choose which door to knock on first."] },
            {
                k: "p",
                r: ["The metro will also change the map. Embassy REIT has committed ₹100 crore to the Metro ORR project. That line will run 17 km, with 16 stations (", src("Analytics India Magazine, Jun 2025", AIM), "). Until it opens, though, evening classes from home remain the easier route."],
            },
            { k: "h3", t: "Matching a tech park to a portfolio piece" },
            { k: "p", r: ["These pairings are our suggestions, not hiring rules. Still, a portfolio that speaks a park's language gets read for longer."] },
            {
                k: "ul",
                items: [
                    [k("Bank and fintech teams:"), " first build a risk or fraud model in the Statistics & Machine Learning module, then add the BFSI elective."],
                    [k("Retail and e-commerce teams:"), " the Amazon Customer Review Analysis project shows NLP on product reviews, so pair it with a Power BI sales view."],
                    [k("Device and health teams:"), " the Samsung Health Monitor App project works with activity data, which also suits the healthcare elective."],
                    [k("SaaS and security firms:"), " log and usage data at scale calls for the Big Data Analytics module, so show one Spark job end to end."],
                    [k("Services and analytics firms:"), " the IBM HR Analytics project models workforce data, especially for teams that staff large client accounts."],
                ],
            },
            { k: "h3", t: "Before you enrol from Marathahalli" },
            {
                k: "ul",
                items: [
                    ["First attend a live demo after a normal workday, to test whether 8:00 PM suits you."],
                    ["Next, check your release calendar and pick the batch that clashes least with sprint deadlines."],
                    ["Then decide whether you want BTM lab days, and roughly how often."],
                    ["Pick a domain elective that fits your current employer or your next one."],
                    ["Finally, choose the payment route: upfront, no-cost EMI over 6, 9 or 12 months, or a zero-interest loan."],
                ],
            },
            { k: "h3", t: "Surviving release crunches mid-course" },
            { k: "p", r: ["Every ORR professional knows the week before a big release. So plan for it instead of hoping it will not clash with a module."] },
            {
                k: "ul",
                items: [
                    [k("Warn your mentor early:"), " a note in the batch group before the crunch buys flexibility on a project deadline."],
                    [k("Watch recordings at 1.5x:"), " catch up on the concepts first, then do the exercises once the release ships."],
                    [k("Lean on Flexi:"), " if a whole module collides with a launch, repeat it with a later live batch."],
                    [k("Protect one slot:"), " even in a crunch week, one weekend hour still keeps the thread alive."],
                ],
            },
            { k: "h3", t: "Questions to put to a counsellor at BTM Layout" },
            {
                k: "ul",
                items: [
                    ["Which batch has fewer clashes with typical sprint calendars, weekday or weekend?"],
                    ["How do I book Saturday lab slots, and what is the usual lead time?"],
                    ["Can my capstone use anonymised data from my employer, and what are the rules?"],
                    ["How does placement assistance work if I mainly want an internal move?"],
                    ["Which elective suits a bank GCC, and which suits a product company instead?"],
                ],
            },
            { k: "h3", t: "A weekday-batch week on the corridor" },
            {
                k: "table",
                caption: "One way an ORR professional could arrange a weekday-batch week",
                head: ["Day", "Evening plan", "Approx. hours"],
                rows: [
                    ["Monday-Thursday", "Live class from home, 8:00-10:30 PM IST", "10"],
                    ["Friday", "No study; rest after the work week", "0"],
                    ["Saturday", "Project work, or a booked BTM lab session", "3-4"],
                    ["Sunday", "Short revision and next week's reading", "1"],
                ],
            },
            { k: "h3", t: "Office attendance on the ORR, and why evening classes help" },
            {
                k: "p",
                r: ["Corridor employers want people in the office. In August 2026, for example, more than 500 firms represented by the ORR companies' association pushed back on a work-from-home proposal tied to the road works (", src("People Matters, Aug 2026", PM), ")."],
            },
            {
                k: "p",
                r: ["Their stated view was that remote work cannot substitute for the office while the ₹450 crore revamp runs ahead of the metro (", src("Business Today, Aug 2026", BT), "). So for learners, daily commutes are likely to continue."],
            },
            { k: "p", r: ["In practice, a course that starts at 8:00 PM IST at home fits that reality better than a classroom after a long drive. Recordings also serve as a backstop."] },
            { k: "h3", t: "Jargon in corridor job posts, decoded" },
            {
                k: "table",
                caption: "Common terms in ORR data listings and where the program teaches them",
                head: ["Term in the post", "Plain meaning", "Covered in"],
                rows: [
                    ["LLMOps", "Running language models reliably in production", "Generative AI module"],
                    ["RAG", "Answering questions from your own documents with an LLM", "Generative AI module"],
                    ["Agent orchestration", "Coordinating AI agents that call tools", "Agentic AI module (LangGraph, CrewAI, AutoGen)"],
                    ["Feature engineering", "Turning raw columns into useful model inputs", "Statistics and ML module"],
                    ["ETL at scale", "Moving and reshaping large datasets on a schedule", "Big Data module (Hadoop, Spark)"],
                    ["Self-serve BI", "Dashboards business users explore themselves", "Data Analytics and Visualization module"],
                ],
            },
            { k: "h3", t: "Appraisal cycles and quarter-end pressure" },
            {
                k: "p",
                r: ["Quarter-end reviews and annual appraisals land at predictable times in most corridor companies. So put them in your study calendar on day one, then plan lighter project weeks around them."],
            },
            { k: "p", r: ["A finished project you can show your manager also strengthens an appraisal conversation, especially if it used your team's own data."] },
            { k: "h3", t: "Is your capstone ready for an ORR interview?" },
            {
                k: "ul",
                items: [
                    ["The repository has a README that explains the problem, data, approach and result in plain words."],
                    ["You can say what you would change if the data were ten times larger."],
                    ["There is a simple evaluation table comparing at least two models or prompts."],
                    ["You can demo it in under five minutes on a shared screen."],
                ],
            },
            { k: "p", r: ["Run through this list before your 1:1 mock interviews, then again before real applications."] },
            { k: "h3", t: "One Marathahalli learner" },
            { k: "note", r: ["Read the story as an illustration."] },
            {
                k: "p",
                r: ["Take Karthik, a QA lead at an ORR product company. He joins the weekday batch, then clusters two years of test failures as his own project. He also spends three Saturdays at the BTM lab during capstones."],
            },
            {
                k: "p",
                r: ["He finishes with a release risk model his team trials, a clickstream dashboard and a RAG helper for test documentation. He first discusses an internal move to the analytics team, then applies outside."],
            },
        ],
    },
    genai: {
        h2: "Where LLMs and Agents Enter the Course",
        body: [
            ["From the fourth module, the course turns to large language models: prompt design, embeddings, RAG with vector stores, LangChain, LlamaIndex and fine-tuning, plus image models such as Stable Diffusion."],
            [
                "The agents module then follows: agents that call tools and pass work between them in CrewAI, AutoGen and LangGraph, linked with MCP on AWS Bedrock. Our blog ranks ",
                link("the 8 most demanded data science tools", "/blogs/8-most-demanded-data-science-tools"),
                ".",
            ],
        ],
    },
    tools: { h2: "The Tool Stack You Will Use", lead: "tools across the program, from Colab notebooks and XGBoost to Tableau, MongoDB and Azure OpenAI." },
    placement: {
        h2: "Placement Support for Marathahalli Learners",
        lead: ["Career support starts while you study. It covers:"],
        bullets: ["CV and LinkedIn reviews with a career consultant", "1:1 mock interviews like product and GCC rounds", "A portfolio of mentor-reviewed projects", "Introductions to a 350+ hiring partner network"],
        jobsH2: "Data Science Jobs Around Marathahalli and the ORR",
        jobsLead: ["Learners finishing the program target roles such as:"],
        market: [
            {
                k: "p",
                r: ["Employers on Indeed's Marathahalli-centred data scientist search included Siemens Healthineers, Bosch, Shell, Optum, Airbus, Société Générale and Deloitte (", src("Indeed, Dec 2026", INDEED), ")."],
            },
            { k: "p", r: ["From Learnbay's alumni data: 1,000+ graduates had a job lined up when the course finished, and over 300 later led data science teams or managed them, with the Data Science and AI program for Managers and Leaders behind them."] },
            { k: "p", r: ["Vacancy counts and company names describe the market, but they are not Learnbay placements."] },
        ],
        salaryH3: "Data Scientist Salary in Bengaluru and India",
        salaryLead: ["Taggd puts data scientist pay in Bengaluru at about ₹11.8-15 lakh a year (", src("Taggd, Nov 2025", TAGGD_BLR), "). Its national bands by role (", src("Taggd, Nov 2025", TAGGD), ") are below:"],
        salaryNote: ["New entrants earn less than these figures, and none of them is a Learnbay outcome. In the end, an offer depends on skills, experience and the employer."],
    },
    projects: {
        h2: "Hands-On Data Science Projects",
        intro: "Projects use real datasets and business briefs. You finish 8 to 15 live industry projects and 2 to 3 capstones, then present each result to your mentor.",
        // Marathahalli's mix: e-commerce (Flipkart, Walmart), device R&D (Samsung SRI-B), then workforce analytics for big ORR employers
        pick: [2, 0, 1],
        demand: {
            h3: "Data science projects Marathahalli employers hire for",
            lead: [
                "The tech parks a short ride from Marathahalli house banks, retailers, device makers, healthcare firms and SaaS teams. So each row pairs one local industry with a program project, module or domain elective that builds the matching skill.",
            ],
            caption: "Local industries around Marathahalli and the program work that matches them (employer locations sourced; the mapping is Learnbay's)",
            head: ["Local industry", "Who hires in Marathahalli (sourced)", "What you build in the program"],
            rows: [
                ["E-commerce and retail tech", "Flipkart (headquarters at Embassy TechVillage); Walmart (Cessna Business Park)", "Amazon Customer Review Analysis project; Advanced Machine Learning module (NLP)"],
                ["Device and electronics R&D", "Samsung R&D Institute India-Bangalore (Bagmane Constellation, near Doddanekkundi); Sony (Embassy TechVillage)", "Samsung Health Monitor App project; Big Data Analytics module (Hadoop, Spark)"],
                ["Banking, payments and fintech", "JP Morgan Chase, Wells Fargo and Intuit (Embassy TechVillage); Citibank (Cessna Business Park)", "BFSI domain elective; Statistics & Machine Learning module (risk and fraud models)"],
                ["Healthcare and life sciences", "Eli Lilly (Embassy TechVillage); GE Healthcare (Cessna Business Park)", "Healthcare domain elective; Samsung Health Monitor App project"],
                ["SaaS, cloud and security", "Rubrik (Embassy TechVillage); Akamai Technologies and Sapiens (Cessna Business Park)", "Data Analytics & Visualization Tools module (Power BI, Tableau); Database Management Systems module"],
                ["Analytics and engineering services", "Fractal Analytics and Quest Global (Embassy TechVillage); EPAM Systems (Global Technology Park)", "IBM HR Analytics project; HR domain elective"],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Analytics India Magazine, Jun 2025", AIM),
                " (ORR tech park tenants); ",
                src("Flipkart Stories, Mar 2026", FK),
                " (Flipkart's Embassy Tech Village headquarters); ",
                src("Samsung Research, Dec 2026", SRIB),
                " and ",
                src("Wikipedia, Dec 2026", SRIB_WIKI),
                " (SRI-B research areas and office). Names show where firms sit, not open roles or Learnbay placements.",
            ],
        },
    },
    centre: {
        h2: "Learnbay's Nearest Centre: BTM Layout, 13 km from Marathahalli",
        body: [
            ["Learnbay has no centre in Marathahalli itself. Instead, the closest is the head office and Project Innovation Lab at BTM 1st Stage, on the same Outer Ring Road, about 13 km south-west of Marathahalli Bridge."],
            ["Classes stay live online, so you make the trip only when you want a hands-on lab or a face-to-face talk with a counsellor. Hours run 7:00 AM to 10:30 PM, Monday to Saturday; book a slot first."],
        ],
    },
    guidesIntro: "Comparing courses, or planning a move from engineering into data? These Learnbay guides cover programs, data careers and the skills interviewers test.",
    faq: [
        {
            q: "Where is the nearest Learnbay data science institute to Marathahalli?",
            a: "Learnbay has no centre in Marathahalli itself. The nearest is at 2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068, about 13 km along the ORR. Classes are live online, so visits are only for optional labs or counselling.",
        },
        {
            q: "How do I get from Marathahalli to Learnbay's BTM Layout centre?",
            a: "Follow the Outer Ring Road south-west through Bellandur to Silk Board junction; BTM 1st Stage is just beyond. The 13 km trip takes about 15 minutes by car off-peak or 40 by BMTC bus (rome2rio), but longer at rush hour.",
        },
        {
            q: "What does data science training in Marathahalli cost?",
            a: "Learnbay's 9-month program is ₹1,20,000 + 18% GST, online or with BTM lab sessions. Pay upfront, by no-cost EMI over 6, 9 or 12 months, or with a zero-interest loan. A scholarship can also cut up to 25%.",
        },
        {
            q: "Which companies near Marathahalli hire data scientists?",
            a: "Indeed's Marathahalli-centred search on 9 December 2026 listed 800 data scientist vacancies, with employers such as Siemens Healthineers, Bosch, Shell, Optum, Airbus, Société Générale and Deloitte. Those firms were advertising, but they are not Learnbay placement claims.",
        },
        {
            q: "Can I manage the course with a long ORR commute?",
            a: "Yes. Weekday classes start at 8:00 PM IST, once most commutes are over, and the weekend batch meets early on Saturday and Sunday. Recordings also cover missed classes, and the 3-year Flexi subscription lets you shift batches.",
        },
        {
            q: "What does a data scientist earn in Bengaluru?",
            a: "Taggd's November 2025 guide puts data scientist pay in the city at about ₹11.8-15 lakh a year, with more than 27,000 open positions. Entry-level offers are lower, though, and the figures reflect the market, not Learnbay results.",
        },
        {
            q: "Is Marathahalli a good base for a data science career?",
            a: "Yes, because it is close to a large job market. The Outer Ring Road hosts more than 500 companies and about 1.3 million employees (People Matters, August 2026), and Colliers names the ORR and Whitefield among the city's key GCC hubs.",
        },
        {
            q: "Which data science projects match employers near Marathahalli?",
            a: "Start with the industry next door. E-commerce teams such as Flipkart and Walmart match the Amazon Customer Review Analysis project. Device R&D teams such as Samsung R&D Institute match the Samsung Health Monitor App project. For banks such as JP Morgan Chase at Embassy TechVillage, in turn, pick the BFSI elective.",
        },
    ],
    faqLabel: "Marathahalli Questions",
    faqSub: "Answers for Marathahalli, Whitefield and ORR learners: the BTM centre, fees, timings, employers and pay",
    courseDescription: "A live data science program for working professionals in Marathahalli, Whitefield and the Outer Ring Road belt, with optional classroom labs at BTM Layout. Nine months cover Python, statistics, ML, LLMs, agents, Power BI, SQL and big data across 8 to 15 industry projects and 2 to 3 capstones, ending with an IBM course completion certificate, a capstone project certificate and placement assistance.",
    closing: {
        title: "Where do you stand against ORR data roles?",
        body: "Ten minutes of online questions compare your skills with what ORR employers ask for. Would a conversation help instead? Message us on WhatsApp, phone the team or book a BTM Layout visit.",
        related: ["Want a side-by-side view? Read ", link("our comparison of data science courses in India", DS_INDIA_BLOG), "."],
    },
    areasLede: "Learners from Marathahalli, Whitefield, Bellandur and Kadubeesanahalli join live online, with optional labs at BTM Layout.",
    sources: [
        `${PM} | ORR: 500+ companies, ~1.3 million employees (19 Aug 2026) | read 9 Dec 2026`,
        `${BT} | ORRCA 500+ companies; Rs 450 cr revamp of 17 km Silk Board-KR Puram stretch; Blue Line expected ~June 2027 (18 Aug 2026) | read 9 Dec 2026`,
        `${COLLIERS} | ORR among the most prominent GCC micro markets; Whitefield among other key GCC hubs (24 Jul 2026) | read 9 Dec 2026`,
        `${ZINNOV} | Bengaluru 1,080 of 3,728 GCC units, 34% of 2.36 Mn GCC professionals (13 Jul 2026) | read 9 Dec 2026`,
        `in.indeed.com/Data-Scientist-jobs-in-Marathahalli,-Bengaluru,-Karnataka | 800 data scientist vacancies near Marathahalli; Siemens Healthineers, Bosch, Shell, Optum, Airbus, Societe Generale, Deloitte | read 9 Dec 2026`,
        `in.indeed.com/Data-Analyst-jobs-in-Marathahalli,-Bengaluru,-Karnataka | 2,000 data analyst vacancies near Marathahalli; Myntra, Capgemini, PhonePe, HSBC, BlackRock | read 9 Dec 2026`,
        `${TAGGD_BLR} | Bangalore data scientists INR 11.8-15 lakh; 27,000+ open DS positions (LinkedIn, per Taggd) (20 Nov 2025) | read 9 Dec 2026`,
        `${ROME2RIO} | Marathahalli Bridge to BTM Layout ~13.2 km, ~15 min drive; BMTC ~38 min | read 9 Dec 2026`,
        `${TAGGD} | national data science salary bands (course-ds.ts table, 25 Nov 2025) | course file`,
        `${AIM} | ORR 31 km, 4 lakh+ professionals; Embassy TechVillage 103 acres, 50+ firms, 50,000+ people; tenants of Embassy TechVillage, Cessna Business Park, Global Technology Park; Embassy REIT Rs 100 cr to 17 km, 16-station Metro ORR (6 Jun 2025) | read 10 Dec 2026`,
        `${FK} | Flipkart headquarters at the ETV (Embassy Tech Village) campus, Bengaluru (13 Mar 2026) | read 10 Dec 2026`,
        `${SRIB} | SRI-B research areas include Artificial Intelligence and Data Intelligence | read 10 Dec 2026`,
        `${SRIB_WIKI} | SRI-B main office at Bagmane Constellation Business Park near Doddanekkundi since 2012 | read 10 Dec 2026`,
    ],
};
export const applyMarathahalliDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
