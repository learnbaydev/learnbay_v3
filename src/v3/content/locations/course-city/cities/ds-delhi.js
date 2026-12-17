import { FDE_CENTRES } from "../../pilot/fde-centres";
import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES, FDE_PAGES } from "../links";
/**
 * Data Science Course in Delhi NCR: the live URL /datascience/delhi/data-science-course-training-in-delhi (indexed, kept
 * as it is). Sells the Data Science and GenAI Program (course-ds.ts). Centre: Noida Sector 3 (FDE_CENTRES.delhi).
 * The page ranks around 5 for "AI course in Delhi" by accident; that keyword belongs to the AI Delhi page, so AI terms
 * stay out of this title, H1 and H2s, and the copy links the AI page once ("AI Course in Delhi").
 *
 * Keywords (Semrush India, Keyword Owners sheet, 5,350/month): data science course in Delhi, data science courses in
 * Delhi, data science training in Delhi, data science institute in Delhi, data science course fees in Delhi, data
 * science course in Gurgaon, data science courses in Gurgaon, data science institute in Gurgaon. Gurgaon is covered
 * inside this page (centre section and FAQ); Noida has its own DS page, linked once.
 *
 * Live page claims (data/datascience__delhi__data-science-course-training-in-delhi.json, read 9 Dec 2026):
 * CARRIED
 * - IBM collaboration, IBM course completion and capstone project certificates: kit certificates (IBM and capstone only;
 *   client rule, 10 Dec 2026: data science pages name IBM as the program's partner).
 * - 1:1 doubt sessions and 1:1 mentorship: modes (weekday card) and why cards.
 * - "Job-ready with interview support", resume and portfolio help, company-specific mock interviews, referrals, job
 *   assistance for 1 year after the course: placement lead and bullets.
 * - "Designed for professionals": who cards.
 * - Mentors with 8+ years of industry experience: why cards.
 * - Practical and theory in a 70:30 ratio: about intro.
 * - Special programming classes for non-programmers: who cards (extra coding classes, as in course-ds.ts).
 * - 100% live online classes, weekday or weekend: modes.
 * - Project Innovation Lab, offline project work, hybrid mode (online theory, classroom for capstones and interview prep):
 *   optional classroom labs at Noida Sector 3, centre section and a local FAQ.
 * - Live industry projects in the cloud lab, 15+ to choose from by domain, 2 to 3 capstones: "8 to 15 live industry
 *   projects and 2 to 3 capstones" (the brief's wording for every DS city page), why intro and projects intro.
 * - Group projects with an assigned project mentor: why intro and a local FAQ.
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail): kit keeps the
 *   live elective list; domain intro.
 * - Placement work with firms including IBM, TCS, Accenture, EY and JP Morgan: placement lead.
 * - 700+ graduates of Learnbay's data science courses in leadership and management roles (this page's own figure):
 *   placement lead.
 * - ₹1,20,000 + 18% GST, up to 25% scholarship on profile review: kit fee block, answer, fee FAQ.
 * - No-cost EMI up to 12 months, and the interest-less loan with Aadhaar, PAN and 3 salary slips: fee FAQ (worded
 *   "0% interest loan"; the client rule bars the word that usually goes with it).
 * - 3-year Flexi subscription for this program: modes and why cards.
 * - Tools named (Python, Power BI, Tableau, SQL, MongoDB, Spark, TensorFlow, NLP, AWS): kit tool groups and syllabus.
 * - Alumni quotes, reviews, support block, phone and email: kept by the kit from the live data.
 * - Group discount, job assistance eligibility (70%), refund policy, mentor change: shared questions, left to the data
 *   science course in India hub, linked from this page's FAQ.
 * LEFT OUT
 * - "9-13 months", the five-program list, ₹1,10,000 foundation fee, 200+/250+/400+/500+ hour tracks, 8/12/15/20+
 *   project counts per program, 2-year subscription, per-program capstone counts: facts of other programs, not this one.
 * - "Get a refund if you don't get hired": not a term of this program (placement assistance; the page says no course can
 *   guarantee a job). Flagged for the client.
 * - "500+ aspirants" and "10000+ alumni employed throughout Delhi": the two figures contradict each other and neither
 *   could be verified; the site-wide 35,000+ learners since 2015 is shown. Flagged for the client.
 * - "60% hired within 2-3 months, 30% of the rest within a year": placement-rate claims that could not be verified.
 *   Flagged for the client.
 * - "15-20% scholarship for early birds": replaced by the current up to 25% scholarship on profile review.
 * - "6 to 8 hours" of extra programming classes: the hour figure is the old program's; extra coding classes are kept.
 * - "6 out of 10 job applicants hold a data science course", "USD 378.7 billion market by 2030", "463 exabytes by 2025",
 *   "average data scientist salary in Delhi is close to INR 9.5 lakhs": no source given; replaced by sourced 2026 figures.
 * - Old project cards (Samsung, IBM HR, Amazon, BMW): the kit keeps the live page's own project cards (DS_COURSE.projects
 *   is null), so they still show. projects.pick [2, 3, 1] shows Amazon reviews, BMW used-car pricing and IBM HR in full
 *   (NCR e-commerce, used-car marketplaces and analytics services hire for these); projects.demand maps NCR industries to
 *   them (audit fix, 10 Dec 2026).
 * - Meta title "Data Science Course in Delhi With IBM Certification": retitled; IBM stays in the H1 span and copy.
 */
// Sources, each read on 9 Dec 2026
// Indeed India, live counts on 9 Dec 2026 (they change daily): "400" data scientist vacancies in Gurugram (Cars24,
// HCLTech, Bain, EXL Service, American Express, PayU, Maruti Suzuki, Evalueserve on page one), "400" in Noida (Moody's,
// Optum, myKaarma, Amity University), "200" in Delhi (Gap Inc., Bain & Company, HCLTech, WinZO)
const INDEED_GGN = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_NOIDA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const INDEED_DEL = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// JLL, Delhi NCR Grade A office, Q2 2026 (published 14 Aug 2026): Gurgaon 56% and Noida 30% of net absorption
// (fact and URL from pilot/fde-local/delhi.ts, read there 7 Dec 2026)
const JLL_Q2 = "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/";
// JLL newsroom, 17 Feb 2026: Delhi NCR a corporate services GCC hub, strongest in IT, BFSI, e-commerce and retail,
// healthcare, consulting and education (pilot/fde-local/delhi.ts)
const JLL_GCC = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
// Analytics India Magazine, 26 Jun 2026: Haryana GCC Policy 2026, 100+ new GCCs and 30,000+ jobs in five years
// (pilot/fde-local/delhi.ts)
const AIM_HARYANA = "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution";
// Business Today, 1 Jul 2026, foundit Insights Tracker: 64% of new GCC roles in 2026 need AI, data science or automation
const FOUNDIT = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Taggd, "Data Science Jobs in India 2026" (25 Nov 2025): the salary table in course-ds.ts
const TAGGD_DS = "https://taggd.in/blogs/data-science-jobs/";
// Wikipedia, Yellow Line (Delhi Metro): Samaypur Badli to Millennium City Centre Gurugram, 49.02 km, 37 stations;
// Gurugram stops Guru Dronacharya, Sikanderpur, MG Road, IFFCO Chowk, Millennium City Centre
const YELLOW = "https://en.wikipedia.org/wiki/Yellow_Line_(Delhi_Metro)";
// Wikipedia, Magenta Line: 50.18 km, 33 stations; Blue Line interchange at Janakpuri West and Botanical Garden, Yellow at Hauz Khas
const MAGENTA = "https://en.wikipedia.org/wiki/Magenta_Line_(Delhi_Metro)";
// Wikipedia, Rapid Metro Gurgaon: 12.85 km, 11 stations incl. Cyber City; Yellow Line interchange at Sikanderpur;
// run by DMRC for HMRTC, O&M moving to Gurugram Metro Rail Limited from September 2025
const RAPID = "https://en.wikipedia.org/wiki/Rapid_Metro_Gurgaon";
// Analytics India Magazine, 8 Jul 2026: Noida about 200-250 GCC companies; UP target 500 GCCs by 2031
const AIM_NOIDA = "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/";
// Taggd, "Jobs in Delhi" (23 Dec 2025): industries hiring (automotive/EV, BFSI, IT, FMCG, aviation, telecom); SBI, HDFC
// Bank, Star Health, Airtel 5G/6G labs in Gurugram and Noida
const TAGGD_DELHI = "https://taggd.in/blogs/jobs-in-delhi/";
// Wikipedia, Blue Line (Delhi Metro): main line Noida Electronic City to Dwarka Sector 21 via Noida Sector 15, 16, 18;
// Rajiv Chowk interchange with the Yellow Line; branch line Vaishali to Yamuna Bank
const METRO_BLUE = "https://en.wikipedia.org/wiki/Blue_Line_(Delhi_Metro)";
// Read 10 Dec 2026 (audit fix: projects in demand in NCR)
// StockAnalysis, Eternal Limited company profile (updated 6 Dec 2026): headquartered in Gurugram (Pioneer Square);
// businesses Zomato (food delivery), Blinkit (quick commerce), District (going out), Hyperpure (B2B supplies, 4PL)
const ETERNAL = "https://stockanalysis.com/quote/nse/ETERNAL/company";
// Analytics India Magazine, 9 Oct 2024: Zomato and Blinkit hiring AI/ML engineers in Gurgaon for a central GenAI team
// (LLM performance, fine-tuning, RLHF); the team grew from 3 engineers to 20+ in about a year
const AIM_ZOMATO = "https://analyticsindiamag.com/ai-news-updates/zomato-and-blinkit-are-hiring-ai-ml-engineers-to-optimize-llms-and-drive-ai-innovations";
// eFinancialCareers, American Express "Analyst-Data Science", Gurgaon (listed 8 days before 10 Dec 2026): Credit and
// Fraud Risk (CFR) Analytics & Data Science CoE; build, deploy and validate predictive models for risk, fraud, marketing
// job post, no longer linked (client, 11 Dec 2026: no job-post links; the post is gone and no copy could be captured): eFinancialCareers, Amex Analyst-Data Science
// PayU careers, "Data Scientist - Credit Risk 1" (Gurgaon, Mumbai or Bangalore): credit risk scorecards, collections,
// fraud, underwriting for new-to-credit customers, income estimation, GraphML fraud and anomaly detection
const PAYU_CR = "/images/job-posts/careers-payu-job-gurgaon-data-scientist-credit-risk-1.webp";
// GetMeReferred, Airtel "Data Scientist", Gurugram, posted 26/02/2026, 6-8 years: personalisation and cross-sell
// models for about 400 million consumers; A/B and multivariate tests on customer experience and product funnels
const AIRTEL_DS = "/images/job-posts/getmereferred-job-listing-data-scientist-airtel-gurugram-6-to-8-years-experience.webp";
// GetMeReferred, EXL "Senior Data Scientist", Gurugram, posted 12/02/2026, 5-10 years: ML models, NLP and generative
// AI techniques, predictive modelling and deep learning projects
const EXL_DS = "/images/job-posts/getmereferred-job-listing-senior-data-scientist-exl-gurugram-5-to-10-years-experienc.webp";
// CARS24 blog, 10 Apr 2026 (company's own figures): AI pricing uses age, engine variant, fuel type, registration state
// and odometer reading; trained on 1 crore+ inspections; about 10 lakh transactions since 2015
const CARS24_PRICE = "https://www.cars24.com/article/cars24s-ai-pricing-engine-how-data-science-brings-transparency-to-used-car-pricing";
export const DS_DELHI_CITY = {
    course: "ds",
    place: "delhi",
    slug: "data-science-course-training-in-delhi",
    city: "Delhi NCR",
    key: "delhi",
    locality: "Noida",
    region: "Uttar Pradesh",
    centre: { ...FDE_CENTRES.delhi },
    // 58 characters, head term first, no "Best", no AI terms
    title: "Data Science Course in Delhi NCR with Placement - Learnbay",
    description: "Data science course in Delhi NCR: 9 months of live online classes, optional Noida labs and an IBM certificate. ₹1,20,000 + GST with no-cost EMI.",
    ogDescription: "Live data science training for Delhi, Gurugram and Noida professionals: Python, statistics, machine learning, Power BI and GenAI, 8 to 15 live industry projects, optional labs at Noida Sector 3 and placement assistance.",
    keywords: [
        "data science course in Delhi",
        "data science courses in Delhi",
        "data science training in Delhi",
        "data science institute in Delhi",
        "data science course fees in Delhi",
        "data science course in Gurgaon",
        "data science courses in Gurgaon",
        "data science institute in Gurgaon",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Delhi NCR",
    // AI Delhi ends "with Live Projects and Placement Support"; FDE Delhi "for Working Engineers"
    h1Span: "with IBM Certification and Domain Electives",
    // NCR localities with PINs, from the Delhi FDE page's verified list (India Post or two agreeing directories, 4 Dec 2026)
    areas: [
        "Connaught Place [110001]", "Karol Bagh [110005]", "Hauz Khas [110016]", "Saket [110017]", "Nehru Place [110019]", "Okhla Industrial Area [110020]",
        "Lajpat Nagar [110024]", "Jasola Vihar [110025]", "Rajouri Garden [110027]", "Pitampura [110034]", "Netaji Subhash Place [110034]", "Vasant Kunj [110070]",
        "Janakpuri [110058]", "Dwarka Sector 6 [110075]", "Rohini [110085]", "Mayur Vihar Phase 1 [110091]", "Laxmi Nagar [110092]", "Preet Vihar [110092]",
        "Noida Sector 3 [201301]", "Noida Sector 18 [201301]", "Noida Sector 62 [201309]", "Noida Sector 132 [201304]", "Knowledge Park I [201310]",
        "DLF Cyber City [122002]", "Golf Course Road [122002]", "MG Road Gurgaon [122002]", "Sohna Road [122018]", "Udyog Vihar [122016]",
        "IMT Manesar [122052]", "Indirapuram [201014]", "Vaishali [201019]", "Raj Nagar Extension [201017]", "NIT Faridabad [121001]",
    ],
    reviewShuffle: 32,
};
const C = DS_DELHI_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science Program · Delhi, Gurugram, Noida",
        lede: [
            "Learnbay's ",
            k("data science course in Delhi"),
            " NCR teaches Python, statistics, machine learning and analytics to working professionals across the region. Every class is live online, so nobody crosses NCR for a lecture. A Noida lab is also open for project days.",
        ],
    },
    answer: "Learnbay's data science course in Delhi NCR is taught through its Data Science and GenAI Program over 9 months. Every lecture is live online, and project labs at Noida Sector 3 are optional. Fee: ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. Graduates earn IBM and capstone project certificates, and placement assistance also runs alongside.",
    about: {
        h2: "About the Data Science Course in Delhi NCR",
        intro: [
            "One mentor team teaches every NCR batch, so a learner in Rohini and one on Sohna Road follow identical lessons. Practice also outweighs theory, in a 70:30 split. By the final month, you hold three finished pieces of work:",
        ],
        outcomes: [
            { icon: "layers", title: "A demand forecasting model", body: "Trained on real sales history first, then scored on forecast error week by week." },
            { icon: "file", title: "A Power BI dashboard", body: "Raw tables turned into a weekly view, so a manager can act on it." },
            { icon: "brain", title: "An LLM analysis tool", body: "Retrieval over company reports, so every answer is checked line by line against the source." },
        ],
        note: [
            k("Where the work is:"),
            " Between April and June 2026, Gurugram's share of the region's Grade A net absorption was 56%, with Noida at 30% (",
            src("JLL Delhi NCR office market, Aug 2026", JLL_Q2),
            "). Classes are online, so both hubs are within reach.",
        ],
        careerH2: "Is Data Science a Good Career in Delhi NCR in 2027?",
        career: [
            [
                "Yes, but mainly for people with applied skills. Indeed carried about 400 data scientist vacancies for Gurugram and about 400 for Noida on 9 December 2026, plus roughly 200 for Delhi (",
                src("Indeed, Gurugram data scientist search, Dec 2026", INDEED_GGN),
                "). Those counts move daily, so treat them as a snapshot.",
            ],
            [
                "Capability centres also add steady demand. Nearly two in three new GCC roles created in India in 2026 required data science, AI or automation skills (",
                src("foundit via Business Today, Jul 2026", FOUNDIT),
                ").",
            ],
            [
                "Policy adds more. For example, Haryana's 2026 GCC policy wants 100+ additional centres, creating 30,000+ jobs inside five years (",
                src("AIM on Haryana GCCs, Jun 2026", AIM_HARYANA),
                ").",
            ],
            ["Want the bigger picture first? Read Learnbay's roundup of ", link("data science trends to watch", "/blogs/latest-data-science-trends"), "."],
        ],
        stats: [
            { value: "56%", label: "of NCR Grade A office absorption went to Gurugram, Q2 2026 (JLL)" },
            { value: "~400", label: "data scientist openings listed for Gurugram (Indeed)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} JLL and Indeed figures here track the NCR market, not Learnbay results.`,
    },
    modes: {
        h3: "Weekday, Weekend or Noida Lab: Choose Your Format",
        intro: "Evening and weekend learners get the same modules and mentors. So your office hours decide the batch, not your NCR address.",
        weekday: ["Four evenings, close to 10 live hours a week", "1:1 doubt time with a mentor after class", "3-year Flexi subscription if a project at work takes over"],
        weekend: ["Saturday and Sunday mornings, close to 8 live hours", "Live industry projects in Learnbay's cloud lab", "A project mentor assigned to your group"],
        third: ["Theory stays online, but capstones and interview prep can move to the Noida Sector 3 lab", "Closest metro: Noida Sector 15 or 16 (Blue Line); book first"],
    },
    join: {
        h2: "How to Join from Delhi, Gurugram or Noida",
        steps: [
            [k("Sit in on a demo:"), " watch one live data science class, then ask a counsellor about EMI and timings by phone or at Noida Sector 3."],
            [k("Take the 10-minute skill test:"), " it shows which data skills you already have and which ones you still need."],
            [k("Profile review:"), " a counsellor reads your background, recommends an elective and also works out any scholarship, capped at 25%."],
            [k("Reserve your seat:"), " lock in the evening or weekend batch, then pay ₹1,20,000 + GST upfront or split it into no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Evening batch, Monday to Thursday: 8:00-10:30 PM IST. Weekend batch, Saturday and Sunday: 8:00 AM-12:00 PM IST. Also budget a few extra hours each week for projects.",
    },
    why: {
        h2: "Why Learn Data Science with Learnbay in NCR?",
        intro: [
            [
                "Hiring managers at Gurugram banks and Noida product firms test you on real data, not definitions. So every module of this ",
                k("data science training in Delhi"),
                " NCR ends in graded, hands-on work.",
            ],
            ["You also work in a small group with an assigned project mentor, across 8 to 15 live industry projects and 2 to 3 capstones."],
        ],
        cards: [
            { icon: "rocket", title: "Live industry projects", body: "8 to 15 projects from your domain, then 2 to 3 capstones." },
            { icon: "users", title: "Mentors from industry", body: "Instructors with 8+ years in data roles teach every class live." },
            { icon: "infinity", title: "3-year Flexi subscription", body: "Sit any live batch again for three years, so a busy quarter never costs you a topic." },
            { icon: "briefcase", title: "Interview support", body: "Resume and portfolio reviews, MNC-style mock rounds and referrals." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone project certificate once your industry capstone is complete." },
            { icon: "layers", title: "Domain electives", body: "BFSI, healthcare, manufacturing, retail and more, picked with a mentor." },
        ],
        whoH3: "Who Takes This Course in NCR?",
        who: [
            { icon: "cpu", title: "IT and MIS staff", body: "Developers, testers and reporting analysts at NCR firms moving into data roles." },
            { icon: "briefcase", title: "Finance and consulting people", body: "Banking, audit and advisory professionals adding modelling to domain depth." },
            { icon: "brain", title: "Recent graduates", body: "Python starts at the basics, and non-programmers also get extra coding classes." },
        ],
        whoMore: [
            "Living in Noida? The ",
            link("Data Science Course in Noida", COURSE_PAGES.ds.noida.page),
            " page covers the centre and local hiring in more detail. More interested in building GenAI products instead? See the ",
            link("AI Course in Delhi", COURSE_PAGES.ai.delhi.page),
            ".",
        ],
        fitH3: "Does This Course Fit You?",
        fit: {
            yes: ["You want a data scientist or analyst role in NCR", "You have 8-10 spare hours each week", "You learn best by working on real datasets", "You want a portfolio recruiters can open"],
            no: ["You need a job offer within 3 months", "You only want self-paced videos", "You cannot commit to group projects"],
        },
        vsH3: "Learnbay Compared with a Typical Data Science Program",
    },
    domain: {
        h2: "Domain Electives: Data Science for Your Industry",
        intro: [
            "For senior data roles, NCR recruiters look for industry depth, because a generic certificate rarely gets a mid-career profile shortlisted. So choose an elective in your own field, and your past years then count toward the new job.",
        ],
    },
    cert: { h2: "Data Science Certificates: IBM and Capstone", lead: "Two certificates come with the program:" },
    syllabus: {
        h2: "Data Science Syllabus for NCR Learners",
        intro: "The modules run from Python and statistics through machine learning, Power BI, SQL and big data. Open any module to see its chapters.",
        bodies: [
            "First meet the mentors and set up tools, then map NCR data roles from Gurugram desks to Noida product teams.",
            "Core Python for analysts: loops, functions, classes and pattern matching, then the NumPy and Pandas stack with plotting.",
            "Regression, classification, neural networks and introductory NLP through BERT: the modelling core NCR interviewers probe first.",
            "Prompting, Hugging Face, RAG with LangChain or LlamaIndex, fine-tuning, diffusion models, LLMOps and Azure OpenAI in practice.",
            "Multi-agent builds in LangGraph, CrewAI and AutoGen, MCP tool calling, responsible-use rules, then hosting on AWS Bedrock.",
            "Probability, sampling, hypothesis tests, EDA, ensembles, SVMs and time series forecasting, especially the way banking and retail teams use them.",
            "Text work in depth: embeddings, transformers, sequence models, text classification, topic modelling, then how to score them.",
            "Power BI with DAX, then Tableau, so an analysis becomes a decision a manager signs off.",
            "SQL from first queries to analytical window work, plus MongoDB for the document data product companies store.",
            "Hadoop and Spark for datasets too large for one machine: first the basics, then the wider ecosystem.",
        ],
    },
    local: {
        h2: "Studying Data Science from Anywhere in Delhi NCR",
        blocks: [
            {
                k: "p",
                r: ["You can study from home anywhere in NCR, because the only fixed address is the optional Noida lab. Below you will also find who hires in each hub, what a study week looks like, and local project ideas."],
            },
            { k: "h3", t: "Three Hubs, Three Kinds of Data Work" },
            {
                k: "p",
                r: [
                    "Gurugram leans toward cards, payments, consulting and consumer internet. For example, page one of Indeed's data scientist results there on 9 December 2026 showed American Express, EXL, PayU, Bain, Cars24, Maruti Suzuki and Evalueserve (",
                    src("Indeed, Gurugram data scientist search, Dec 2026", INDEED_GGN),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Noida's list on the same day mixed financial analytics, healthcare and software: Moody's, Optum and myKaarma, along with Amity University (",
                    src("Indeed, Noida search, Dec 2026", INDEED_NOIDA),
                    "). Several listings, however, carried analyst or ML engineer titles instead of data scientist.",
                ],
            },
            {
                k: "p",
                r: [
                    "Delhi itself showed fewer openings, about 200, but from employers as varied as Gap Inc., Bain & Company, HCLTech and the gaming company WinZO (",
                    src("Indeed, Delhi search, Dec 2026", INDEED_DEL),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "NCR hubs at a glance: market data from Indeed (9 Dec 2026) and JLL (Q2 2026), not Learnbay placements",
                rowHeads: 1,
                head: ["Hub", "Share of NCR Grade A office absorption, Q2 2026", "Employers seen on Indeed", "Electives that fit"],
                rows: [
                    ["Gurugram", "56%", "American Express, EXL, PayU, Bain, Maruti Suzuki", "BFSI; Supply Chain, E-Commerce & Retail"],
                    ["Noida", "30%", "Moody's, Optum, myKaarma", "BFSI; Healthcare; Manufacturing"],
                    ["Delhi", "Not reported separately", "Gap Inc., Bain, HCLTech, WinZO", "Supply Chain, E-Commerce & Retail"],
                ],
            },
            {
                k: "p",
                r: ["Office shares come from JLL's Q2 2026 report (", src("JLL Delhi NCR office market, Aug 2026", JLL_Q2), "). The electives column is only our suggestion for each hub's industries, so a mentor still helps you choose."],
            },
            { k: "h3", t: "Why Capability Centres Keep Coming to NCR" },
            {
                k: "p",
                r: [
                    "JLL ranks NCR among India's corporate services hubs for global capability centres; the sectors it highlights include consulting, education, healthcare, BFSI, IT and online retail (",
                    src("JLL on India's GCCs, Feb 2026", JLL_GCC),
                    "). In practice, each of those sectors runs on reporting, forecasting and risk models.",
                ],
            },
            {
                k: "p",
                r: [
                    "Both state governments also want more. Haryana's GCC Policy 2026 targets 100+ new centres and 30,000+ jobs in five years, with bigger incentives outside Gurugram, Faridabad included (",
                    src("AIM on Haryana GCCs, Jun 2026", AIM_HARYANA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Meanwhile, on the Uttar Pradesh side, Noida already hosts an estimated 200-250 GCC companies, and the state is aiming for 500 GCCs by 2031 (",
                    src("AIM on Uttar Pradesh GCCs, Jul 2026", AIM_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Beyond IT, Taggd's Delhi jobs guide also lists automotive and EV makers, banks and insurers such as SBI, HDFC Bank and Star Health, FMCG brands, aviation and telecom, including Airtel's 5G and 6G labs in Gurugram and Noida (",
                    src("Taggd NCR jobs guide, Dec 2025", TAGGD_DELHI),
                    ").",
                ],
            },
            { k: "h3", t: "Picking an Elective by NCR Industry" },
            {
                k: "p",
                r: ["Your elective works best when it matches the employers near you. So this table pairs NCR industries with named employers and the data problems each one runs on."],
            },
            {
                k: "table",
                caption: "NCR industries, employers named in Indeed listings (9 Dec 2026) or Taggd's Delhi guide (Dec 2025), and matching electives",
                rowHeads: 1,
                head: ["Industry", "Employers named", "Typical data problems", "Elective"],
                rows: [
                    ["Cards, payments and banking", "American Express, PayU, SBI, HDFC Bank", "Fraud detection, credit scoring, collections", "BFSI"],
                    ["Insurance and healthcare", "Star Health, Optum", "Claims analytics, risk adjustment", "Healthcare"],
                    ["Automotive", "Maruti Suzuki", "Demand planning, warranty and service analytics", "Manufacturing"],
                    ["Consulting and analytics services", "Bain, EXL, Evalueserve", "Client analytics, forecasting, research automation", "Any, matched to your clients"],
                    ["Consumer and online retail", "Gap Inc., Cars24", "Pricing, assortment, customer lifetime value", "Supply Chain, E-Commerce & Retail"],
                ],
            },
            {
                k: "p",
                r: ["Employer names come from Indeed searches for ", src("Indeed, Gurugram data scientist search", INDEED_GGN), ", ", src("Indeed, Noida search", INDEED_NOIDA), " and ", src("Indeed, Delhi search", INDEED_DEL), " (9 Dec 2026) and from ", src("Taggd NCR jobs guide, Dec 2025", TAGGD_DELHI), ". The problems and electives columns, however, are our general guidance, not descriptions of any company's open roles."],
            },
            { k: "h3", t: "Studying from Gurugram, Manesar or Faridabad" },
            {
                k: "p",
                r: [
                    "In fact, Haryana-side learners rarely need the Noida lab at all. Taggd's NCR jobs guide treats Gurugram as a main employment hub and also mentions Manesar and Faridabad (",
                    src("Taggd NCR jobs guide, Dec 2025", TAGGD_DELHI),
                    "), and every class, review and mock interview reaches them online.",
                ],
            },
            {
                k: "p",
                r: ["Came here searching for a data science institute in Gurgaon? The teaching is identical wherever you log in, so a lab visit is occasional, never a weekly trip."],
            },
            { k: "h3", t: "Questions Worth Asking Any NCR Institute" },
            {
                k: "ul",
                items: [
                    [k("Are the classes live?"), " Recorded videos are easier to sell than to learn from, so ask how many hours are taught live."],
                    [k("Who reviews your projects?"), " A named project mentor matters more than the number of projects listed."],
                    [k("What does placement help include?"), " Look for mock interviews, resume work and referrals, and also ask how long support lasts."],
                    [k("Can you visit a lab?"), " Check whether the centre is open to learners for project days, not only for sales meetings."],
                    [k("What happens if work gets busy?"), " Ask whether you can rejoin a later batch instead of paying again."],
                ],
            },
            { k: "h3", t: "A Study Week That Fits an NCR Job" },
            {
                k: "p",
                r: ["Crossing from Gurugram to Noida for an evening lecture after work is not realistic, so every lecture is online. A typical week for a working learner looks like this:"],
            },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 8:00-10:30 PM IST:"), " live classes from home, then doubt time at the end."],
                    [k("Or Saturday and Sunday, 8:00 AM-12:00 PM IST:"), " the weekend batch instead, if weekday evenings belong to your office."],
                    [k("Two or three extra hours:"), " project work in the cloud lab with your group, usually on a weeknight or Sunday afternoon."],
                    [k("Once a month or so, if you like:"), " a capstone or mock-interview session at the Noida Sector 3 lab."],
                    [k("When work spikes:"), " pause, then rejoin a later live batch on the 3-year Flexi subscription."],
                ],
            },
            { k: "h3", t: "Project Ideas Drawn from NCR Industries" },
            {
                k: "p",
                r: ["Pitch any of these as your BYOP or capstone topic. Each is only an idea for what you could build, so none describes an earlier learner's project."],
            },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Card spend anomaly alerts", body: "Flag unusual transactions for a payments team, then explain each alert in plain words." },
                    { icon: "layers", title: "Dealer service demand forecast", body: "Predict weekly workshop visits for car dealers around Gurugram and Manesar." },
                    { icon: "file", title: "Health claim triage", body: "Classify claim notes by urgency so reviewers open the riskiest cases first." },
                    { icon: "chat", title: "Telecom churn early warning", body: "Score subscribers likely to switch, then test which offer keeps them." },
                    { icon: "brain", title: "Winter fog delay model", body: "Use weather and schedule data to estimate morning flight delays at Delhi." },
                    { icon: "rocket", title: "Store sales dashboard", body: "A Power BI view of a Delhi retail chain's daily sales, stock and margins." },
                ],
            },
            { k: "h3", t: "Where Learners Join From, and Reaching the Lab" },
            {
                k: "p",
                r: ["Learners log in from Delhi neighbourhoods such as Dwarka, Rohini, Saket and Laxmi Nagar; from Gurugram's Cyber City, Golf Course Road and Sohna Road; from Noida; and from Indirapuram, Vaishali and Faridabad."],
            },
            {
                k: "p",
                r: [
                    "For the Noida lab, the Blue Line runs from Dwarka Sector 21 to Noida Electronic City, stopping at Noida Sector 15 and Sector 16 near the centre. Gurugram learners first ride the Yellow Line, then change at Rajiv Chowk (",
                    src("Wikipedia, Blue Line, Dec 2026", METRO_BLUE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["From Vaishali or Indirapuram, the Blue Line branch runs to Yamuna Bank, so you switch there to the main line toward Noida. Whatever your route, fix a visit time with us first."],
            },
            { k: "h3", t: "Gurugram by Metro: Yellow Line and Rapid Metro" },
            {
                k: "p",
                r: [
                    "Gurugram learners rarely need a train for class, but the network matters on lab days. The Yellow Line runs 49.02 km from Samaypur Badli to Millennium City Centre Gurugram, with 37 stations (",
                    src("Wikipedia, Yellow Line, Dec 2026", YELLOW),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Its five Gurugram stops are Guru Dronacharya, Sikanderpur, MG Road, IFFCO Chowk and Millennium City Centre. Rapid Metro also adds 11 stations over 12.85 km through Cyber City and Golf Course Road, meeting the Yellow Line at Sikanderpur (",
                    src("Wikipedia, Rapid Metro Gurgaon, Dec 2026", RAPID),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Rapid Metro is run by DMRC for the Haryana Mass Rapid Transport Corporation, and in September 2025 operation and maintenance began moving to Gurugram Metro Rail Limited (",
                    src("Wikipedia, Rapid Metro Gurgaon, Dec 2026", RAPID),
                    "). So check current timings before a lab trip.",
                ],
            },
            {
                k: "table",
                caption: "Lab-day routes from NCR areas to Noida Sector 15 or 16, based on Wikipedia line maps (Dec 2026); confirm on DMRC before you travel",
                rowHeads: 1,
                head: ["Where you start", "Suggested route", "Change at"],
                rows: [
                    ["Cyber City, Golf Course Road", "Rapid Metro to Sikanderpur, Yellow Line north, then Blue Line east", "Sikanderpur, Rajiv Chowk"],
                    ["MG Road, IFFCO Chowk", "Yellow Line to Rajiv Chowk, then Blue Line toward Noida", "Rajiv Chowk"],
                    ["Hauz Khas, South Delhi", "Magenta Line to Botanical Garden, then Blue Line back to Sector 16", "Botanical Garden"],
                    ["Janakpuri, Dwarka", "Blue Line straight through to Noida Sector 15", "None"],
                    ["Kashmere Gate, North Delhi", "Yellow Line to Rajiv Chowk, then Blue Line", "Rajiv Chowk"],
                    ["Vaishali, Indirapuram", "Blue Line branch to Yamuna Bank, then main Blue Line", "Yamuna Bank"],
                ],
            },
            {
                k: "p",
                r: [
                    "The Magenta Line covers 50.18 km and 33 stations, meeting the Blue Line at Janakpuri West and Botanical Garden and the Yellow Line at Hauz Khas (",
                    src("Wikipedia, Magenta Line, Dec 2026", MAGENTA),
                    "). As a result, South Delhi learners can skip Rajiv Chowk entirely.",
                ],
            },
            { k: "h3", t: "From Your Current Gurugram or Delhi Job to a Data Role" },
            {
                k: "p",
                r: ["NCR learners usually arrive from one of a handful of jobs. This table is our planning guidance, but it is not a promise of any role or salary."],
            },
            {
                k: "table",
                caption: "Typical NCR starting jobs and realistic next data roles (Learnbay guidance, not outcomes)",
                rowHeads: 1,
                head: ["Where you are now", "A realistic next role", "What to lean on in the course"],
                rows: [
                    ["MIS or reporting executive at a Gurugram BPO", "Data analyst", "SQL, Power BI and statistics modules"],
                    ["Operations analyst at a payments or card company", "Fraud or risk analyst", "BFSI elective, classification models"],
                    ["Associate at a consulting or research firm", "Analytics consultant", "Case-style projects, forecasting, storytelling with Tableau"],
                    ["Sales or dealer operations at an automaker", "Demand planning analyst", "Time series, Manufacturing elective"],
                    ["Software developer or tester in NCR IT services", "Junior data scientist or ML engineer", "Python depth, ML, NLP, Spark"],
                ],
            },
            { k: "h3", t: "Nine Months at a Glance for an NCR Learner" },
            {
                k: "p",
                r: ["Month bands below are approximate, because your batch calendar sets the exact dates. The order also follows the program's ten modules."],
            },
            {
                k: "ol",
                items: [
                    [k("Weeks 1-2:"), " induction, tool setup and a first read of NCR data job titles."],
                    [k("Months 1-2:"), " Python for data work, then the maths and language-model basics that GenAI needs."],
                    [k("Months 3-4:"), " generative AI and agents, so your later models can sit inside LLM workflows."],
                    [k("Months 4-6:"), " statistics, machine learning and NLP, the stretch Gurugram interviews test most, so plan extra hours."],
                    [k("Months 6-7:"), " Power BI, Tableau, SQL and MongoDB, the daily kit of NCR analyst teams."],
                    [k("Months 8-9:"), " Hadoop and Spark first, then capstones, mock interviews and placement assistance."],
                ],
            },
            { k: "h3", t: "How to Read a Gurugram Data Job Listing" },
            {
                k: "p",
                r: [
                    "On 9 December 2026, Gurugram's data scientist search on Indeed mixed true data scientist roles with analyst and AI/ML engineer titles from firms like EXL Service, American Express and Evalueserve (",
                    src("Indeed, Gurugram data scientist search, Dec 2026", INDEED_GGN),
                    "). So read past the title.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Count the verbs:"), " build, deploy and monitor point to ML engineering, but report, track and present point to analytics."],
                    [k("Find the data stack:"), " SQL and Power BI suggest a dashboard-first team; Spark and cloud instead suggest volume and pipelines."],
                    [k("Look for the client:"), " consulting and analytics-services posts often serve overseas clients, so expect stakeholder calls."],
                    [k("Check experience bands:"), " apply where you meet most of the list, not all of it."],
                ],
            },
            { k: "h3", t: "Preparing for NCR Interview Rounds" },
            {
                k: "p",
                r: ["Interview formats differ by employer, so confirm each round with the recruiter. As general preparation guidance, expect NCR analytics interviews to draw on some of these rounds:"],
            },
            {
                k: "ul",
                items: [
                    [k("SQL screen:"), " joins, window functions and a messy table to clean, often timed."],
                    [k("Statistics and ML:"), " bias and variance, metrics for imbalanced data, why a model overfits."],
                    [k("Business case:"), " for a payments or card employer, for example, sizing a fraud problem before modelling it."],
                    [k("Project walk-through:"), " one capstone explained end to end, and then what you would change next time."],
                ],
            },
            {
                k: "p",
                r: ["Mock interviews in the final months follow this shape. Capstone reviews can also move to the Noida lab if you prefer face to face."],
            },
            { k: "h3", t: "Delhi Itself, Not Only Gurugram" },
            {
                k: "p",
                r: [
                    "Delhi had fewer data scientist listings than Gurugram on 9 December 2026, about 200, but from a varied set: Gap Inc., Bain & Company, HCLTech and the gaming firm WinZO (",
                    src("Indeed, Delhi search, Dec 2026", INDEED_DEL),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For West and North Delhi learners, Kashmere Gate and Rajiv Chowk are the useful interchanges on a lab day, but for everyone else, Delhi simply means logging in from home after work."],
            },
            { k: "h3", t: "Stay in NCR or Relocate?" },
            {
                k: "p",
                r: ["Most NCR learners stay put. Gurugram, Noida and Delhi together already hold large employer pools, so relocation rarely adds much. Moving makes sense mainly if your target industry, for example a specific product company, is based elsewhere."],
            },
            {
                k: "p",
                r: ["If you do plan a move, the course also travels with you. Classes, mentors and the 3-year Flexi subscription are online, and placement assistance covers roles across India."],
            },
            { k: "h3", t: "One Learner: Riya in Dwarka" },
            {
                k: "p",
                r: ["Read the story as an illustration. Riya runs MIS reports for a Gurugram shared-services team, then joins the weekday batch from home in Dwarka."],
            },
            {
                k: "p",
                r: ["She picks the BFSI elective because her reports already track card disputes. Her capstone then predicts which disputes will escalate. She visits the Noida lab twice by Blue Line, once for a capstone review and once for a mock interview."],
            },
            { k: "h3", t: "An NCR Checklist Before You Enrol" },
            {
                k: "ol",
                items: [
                    [k("Pick your batch:"), " weekday evenings suit shorter commutes, but weekends suit long Gurugram workdays."],
                    [k("Choose an elective early:"), " match it to the employers you want, so use the industry table above."],
                    [k("Plan lab days, if any:"), " note your interchange and book a slot with us first."],
                    [k("Sort the fee:"), " decide between upfront payment, no-cost EMI or the 0% interest loan."],
                    [k("Block study time:"), " protect the hours before Gurugram quarter-ends especially, when work gets heavy."],
                ],
            },
            { k: "h3", t: "Payments and Cards: Gurugram's Fraud and Credit Work" },
            {
                k: "p",
                r: [
                    "American Express and PayU both posted data roles in Gurugram on 9 December 2026 (",
                    src("Indeed, Gurugram data scientist search, Dec 2026", INDEED_GGN),
                    "). Card and payment firms live on transaction data, so fraud scoring, credit limits and customer churn are everyday problems there.",
                ],
            },
            {
                k: "p",
                r: ["If that is your target, choose the BFSI elective first, then build one capstone on imbalanced data: few frauds, many normal payments. Interviewers in this field tend to ask how you chose a threshold, not just which model you used."],
            },
            { k: "h3", t: "Consulting and Research Houses Around Cyber City" },
            {
                k: "p",
                r: [
                    "Bain & Co., EXL Service and Evalueserve appeared in the same Gurugram search (",
                    src("Indeed, Gurugram data scientist search, Dec 2026", INDEED_GGN),
                    "). In practice, analytics work in such firms is project-based: a client question, a short deadline and a slide that explains the answer.",
                ],
            },
            {
                k: "p",
                r: ["So practise that rhythm during the course. Take one Tableau dashboard and one forecasting notebook, then rehearse presenting each in five minutes to someone outside data science."],
            },
            { k: "h3", t: "Cars, Plants and Dealer Networks" },
            {
                k: "p",
                r: [
                    "Maruti Suzuki listed data roles in Gurugram (",
                    src("Indeed, Gurugram data scientist search, Dec 2026", INDEED_GGN),
                    "), and Taggd's NCR guide mentions its Kharkhoda plant alongside a Honda EV plant (",
                    src("Taggd NCR jobs guide, Dec 2025", TAGGD_DELHI),
                    "). Auto firms also forecast demand by model, region and dealer.",
                ],
            },
            {
                k: "p",
                r: ["The Manufacturing elective suits warranty claims, part failures and production planning. So a realistic portfolio piece is a dealer-level sales forecast with error bands that a regional manager could actually use."],
            },
            { k: "h3", t: "Telecom Labs in Gurugram" },
            {
                k: "p",
                r: [
                    "Taggd also points to Airtel's 5G and 6G labs in Gurugram and Noida (",
                    src("Taggd NCR jobs guide, Dec 2025", TAGGD_DELHI),
                    "). Network teams analyse call drops, tower load and customer complaints, so the work suits anomaly detection and time-series capstones.",
                ],
            },
            { k: "h3", t: "Working Across Time Zones from Gurugram" },
            {
                k: "p",
                r: ["Capability centres and analytics-services firms in Gurugram often work with parent companies or clients abroad, so some meetings land in your evening. So if your calls run past 8 PM, the weekend batch protects class time better than the weekday one."],
            },
            {
                k: "p",
                r: ["Practise the habit those teams value: a short written summary after every analysis. Each capstone also ends with a write-up, and a mentor can review it like a client note."],
            },
            { k: "h3", t: "Building an NCR Resume Around Projects" },
            {
                k: "ul",
                items: [
                    [k("Lead with one result:"), " the capstone metric that improved, and by how much on your test data."],
                    [k("Name the domain:"), " payments, consulting, automotive or telecom, so Gurugram recruiters see the fit at once."],
                    [k("List tools you used, not studied:"), " SQL, Python, Power BI or Spark only where a project shows them."],
                    [k("Keep it to one page:"), " NCR hiring screens are quick, so a dense second page is rarely read."],
                ],
            },
            { k: "h3", t: "Food Delivery and Quick Commerce: Data Work at Eternal's Gurugram Base" },
            {
                k: "p",
                r: [
                    "Eternal, the company formerly called Zomato, is headquartered in Gurugram. It runs Zomato for food delivery and Blinkit for quick commerce. District covers going out, and Hyperpure supplies restaurants (",
                    src("StockAnalysis, Eternal profile, Dec 2026", ETERNAL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Each of those businesses runs on orders, reviews and delivery times. Zomato and Blinkit were also hiring AI and ML engineers in Gurgaon in October 2024 (",
                    src("AIM, Oct 2024", AIM_ZOMATO),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For a learner, that points to two skills: reading customer text and forecasting demand. So the Amazon review analysis project and the NLP module are the closest practice. Also pair them with the Supply Chain, E-Commerce & Retail elective."],
            },
            { k: "h3", t: "Telecom: What Airtel's Gurugram Data Scientist Brief Asks For" },
            {
                k: "p",
                r: [
                    "Airtel's Gurugram data scientist listing, posted 26 February 2026, asks for 6 to 8 years. It covers personalisation and cross-sell models for about 400 million consumers. A/B and multivariate tests are also part of it (",
                    src("GetMeReferred, Feb 2026", AIRTEL_DS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["That is a senior brief, but its building blocks sit in the program. Hypothesis tests come in the statistics module, and classification models then score who is likely to buy, stay or leave."],
            },
            {
                k: "p",
                r: ["A churn capstone is therefore a sensible first step toward such teams."],
            },
            { k: "h3", t: "Credit Risk at Payments Firms: Reading a PayU Brief" },
            {
                k: "p",
                r: [
                    "PayU lists a Data Scientist, Credit Risk role in Gurgaon, Mumbai or Bangalore. The team builds credit risk scorecards and models for collections and fraud. It also underwrites new-to-credit customers and estimates income (",
                    src("PayU careers, Dec 2026", PAYU_CR),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Scorecards are logistic regression at heart, so the statistics and machine learning module covers the core. Still, the BFSI elective matters here, because lenders expect you to explain default rates, cut-offs and policy rules."],
            },
            { k: "h3", t: "Inside a Cards Analytics Team in Gurgaon" },
            {
                k: "p",
                r: [
                    "American Express lists an Analyst, Data Science role in Gurgaon. It sits in the Credit and Fraud Risk analytics CoE, where the analyst builds, deploys and validates models for risk, fraud and marketing (",
                    "eFinancialCareers, Dec 2026",
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The same listing asks the analyst to present findings to leadership. So pair every model with a one-page note, then rehearse it in a mock interview before applying."],
            },
            { k: "h3", t: "Used-Car Pricing: the Gurugram Problem Behind the BMW Brief" },
            {
                k: "p",
                r: [
                    "Cars24, which appeared in Gurugram's data scientist search on 9 December 2026, prices used cars with an AI model. In its own words, the model reads age, variant, fuel, registration state and odometer (",
                    src("CARS24, Apr 2026", CARS24_PRICE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The company also says the model learns from over one crore past inspections. The program's BMW used-car brief asks the same question. It also prices a car from kilometres driven, price movement and manufacturing date."],
            },
            {
                k: "p",
                r: ["So treat that brief as rehearsal for NCR's auto marketplaces, where a model's price estimate comes before any dealer bids."],
            },
            { k: "h3", t: "Analytics Services Firms and GenAI Work" },
            {
                k: "p",
                r: [
                    "EXL's senior data scientist listing for Gurugram asks for machine learning models, predictive modelling and deep learning. It also asks for NLP and generative AI techniques (",
                    src("GetMeReferred, EXL listing, 2026", EXL_DS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Services firms like this deliver for many clients, so breadth helps more than one niche. For instance, the IBM HR analytics project trains regression models for a client's workforce question. The LLM and agent modules then cover the GenAI half."],
            },
        ],
    },
    genai: {
        h2: "Where LLMs and Agents Fit into Data Science Work",
        body: [
            ["Data jobs now involve language models. So you prompt LLMs, then ground them in company data with RAG and LangChain, and fine-tune small models."],
            [
                "Later modules cover AutoGen, CrewAI, LangGraph, MCP and AWS Bedrock. You then build agents that fetch data, run the analysis and report back. For the career angle, read ",
                link("data science careers in the agentic age", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Data Science Tools You Will Use", lead: "tools across the course, from Pandas and scikit-learn to Power BI, Spark and LangGraph." },
    placement: {
        h2: "Placement Assistance for Data Science Learners in NCR",
        lead: [
            "Support starts while you study. Learnbay also works on placements with firms including IBM, TCS, Accenture, EY and JP Morgan, and 700+ of its data science graduates hold lead or manager roles. You get:",
        ],
        bullets: ["A resume and portfolio rebuilt with a career mentor", "Company-specific mock interviews", "Profile referrals across 350+ hiring partners", "Job assistance for a year after you finish"],
        jobsH2: "Data Science Jobs in Delhi NCR: Who Is Hiring",
        jobsLead: ["Once they finish, learners are ready to apply for roles such as:"],
        market: [
            { k: "p", r: ["Data hiring in NCR splits across three hubs. For example, this is what Indeed showed for data scientist searches on 9 December 2026:"] },
            {
                k: "table",
                caption: "Data scientist openings on Indeed, 9 Dec 2026 (live counts that change daily; market data, not Learnbay placements)",
                rowHeads: 1,
                head: ["Hub", "Openings", "Some employers on page one"],
                rows: [
                    ["Gurugram", "About 400", "American Express, EXL, Bain, PayU, Cars24, Maruti Suzuki, Evalueserve"],
                    ["Noida", "About 400", "Moody's, Optum, myKaarma"],
                    ["Delhi", "About 200", "Gap Inc., HCLTech, Bain, WinZO"],
                ],
            },
            {
                k: "p",
                r: [
                    "Sources: ",
                    src("Indeed, Gurugram data scientist search", INDEED_GGN),
                    ", ",
                    src("Indeed, Noida search", INDEED_NOIDA),
                    ", ",
                    src("Indeed, Delhi search", INDEED_DEL),
                    ". In JLL's view, NCR is a corporate services base for capability centres, with healthcare, banking, consulting and retail among its strengths (",
                    src("JLL on India's GCCs, Feb 2026", JLL_GCC),
                    ").",
                ],
            },
        ],
        salaryH3: "Data Science Salaries in India by Role",
        salaryLead: ["National ranges by role, from Taggd's 2026 data science jobs guide (", src("Taggd data science pay, Nov 2025", TAGGD_DS), "). Gurugram and Noida offers still vary by employer:"],
        salaryNote: ["Entry-level pay usually sits at the low end of each range. So treat these as market benchmarks. Learnbay does not promise any salary; offers turn on experience, skills and the company."],
    },
    projects: {
        h2: "Live Industry Projects and Capstones",
        intro: "You choose live projects from your domain in Learnbay's cloud lab, then take on 2 to 3 capstones that earn a project certificate.",
        // Amazon reviews (e-commerce, quick commerce), BMW used-car pricing (Cars24, auto), IBM HR analytics (analytics services)
        pick: [2, 3, 1],
        demand: {
            h3: "Data Science Projects Delhi NCR Employers Hire For",
            lead: [
                "The three briefs shown in full above match the work NCR employers advertise most. This table maps each NCR industry to a named employer and to matching program work. So you can plan your portfolio by hub.",
            ],
            caption: "NCR industries, employers from listings and company pages read 9-10 Dec 2026, and the program work that matches (market data, not Learnbay placements)",
            head: ["Local industry", "Who hires in Delhi NCR (sourced)", "What you build in the program"],
            rows: [
                [
                    "Food delivery, quick commerce and e-commerce (Gurugram)",
                    "Eternal (Zomato, Blinkit, District, Hyperpure), headquartered in Gurugram; Zomato and Blinkit hired AI and ML engineers there for a GenAI team",
                    "Amazon Customer Review Analysis project; NLP module; Supply Chain, E-Commerce & Retail elective",
                ],
                [
                    "Cards and payments (Gurugram)",
                    "American Express: Credit and Fraud Risk analytics and data science CoE, Gurgaon; PayU: Data Scientist, Credit Risk",
                    "BFSI elective: credit scorecards and fraud classifiers from the statistics and machine learning module",
                ],
                [
                    "Telecom (Gurugram, Noida)",
                    "Airtel: Data Scientist, Gurugram, personalisation and cross-sell models with A/B tests",
                    "Statistics module (hypothesis tests for A/B experiments) and classification models for churn and cross-sell",
                ],
                [
                    "Analytics services and consulting (Gurugram)",
                    "EXL: Senior Data Scientist, Gurugram (ML, NLP, GenAI); Bain and Evalueserve on Indeed's Gurugram search",
                    "IBM HR Analytics project (regression for a client's workforce question); NLP, LLM and agent modules; HR elective",
                ],
                [
                    "Used-car marketplaces and automotive (Gurugram, Manesar)",
                    "Cars24 (AI used-car pricing) and Maruti Suzuki on Indeed's Gurugram search",
                    "BMW Used Car Price Optimization project; time series forecasting; Manufacturing elective",
                ],
            ],
            source: [
                "Sources, read 10 Dec 2026 unless marked: ",
                src("StockAnalysis, Eternal profile", ETERNAL),
                ", ",
                src("Analytics India Magazine, Oct 2024", AIM_ZOMATO),
                ", ",
                "eFinancialCareers, Amex listing",
                ", ",
                src("PayU careers", PAYU_CR),
                ", ",
                src("GetMeReferred, Airtel listing", AIRTEL_DS),
                ", ",
                src("GetMeReferred, EXL listing", EXL_DS),
                ", ",
                src("CARS24 blog, Apr 2026", CARS24_PRICE),
                " and ",
                src("Indeed, Gurugram search (read 9 Dec 2026)", INDEED_GGN),
                ". Listings close and change, so check each employer's careers page before you apply.",
            ],
        },
    },
    centre: {
        h2: "Project Labs at Noida Sector 3, Open to All of NCR",
        body: [
            ["Theory classes are online, so nobody in Gurugram or Dwarka travels for a lecture. Looking for a data science course in Gurgaon? You still join exactly this program, at this fee, with these mentors."],
            ["Prefer hybrid study? Then move capstone work and interview preparation to the Noida lab. Counsellors meet visitors there too; book a slot first."],
        ],
    },
    guidesIntro: "Weighing institutes across Delhi NCR, or planning the switch? These guides also cover data science careers, tools and how to choose a course.",
    faq: [
        {
            q: "What are the data science course fees in Delhi?",
            a: "NCR fees depend on course length and mentoring. Learnbay's nine months cost ₹1,20,000 + GST. Pay through no-cost EMI, or instead take a 0% interest loan with Aadhaar, PAN and three salary slips. Scholarships also go up to 25%.",
        },
        {
            q: "Is there a data science institute in Gurgaon with classroom sessions?",
            a: "Learnbay's NCR classroom lab is in Noida Sector 3, not in Gurugram. So Gurugram learners attend every class live online and visit Noida only for optional labs or counselling. The program, mentors and fee are still identical.",
        },
        {
            q: "Where is the Learnbay centre for Delhi NCR learners?",
            a: "Office No. 3, Ground Floor, Building No. D13, Sector 3, Noida, Uttar Pradesh 201301. Two Blue Line stops, Noida Sector 15 and Noida Sector 16, are the closest. Visits are by appointment, so book before you travel.",
        },
        {
            q: "Which companies hire data scientists in Gurugram, Noida and Delhi?",
            a: "Indeed searches run on 9 December 2026 surfaced American Express, EXL, PayU and Maruti Suzuki in Gurugram, Moody's and Optum in Noida, and Gap Inc. and HCLTech in Delhi. Those are market listings, though, not Learnbay placements.",
        },
        {
            q: "Can I do hybrid data science training in Delhi NCR?",
            a: "Yes. Theory classes are live online, but capstones and interview practice can also happen at the Noida Sector 3 lab. You decide how much of each you use.",
        },
        {
            q: "Are there weekend data science classes in Delhi?",
            a: "They are. Saturday and Sunday classes run 8:00 AM-12:00 PM IST, live online, so about 8 hours a week and none on workdays.",
        },
        {
            q: "How are projects run for Delhi NCR learners?",
            a: "Each small group gets its own project mentor. Expect 8 to 15 live industry projects drawn from your domain and then 2 to 3 capstones, mostly in the cloud lab; capstone days can move to Noida.",
        },
        {
            q: "Which projects suit Gurugram's payments and quick commerce employers?",
            a: "Match the project to the hub. For cards and payments teams such as American Express and PayU, take the BFSI elective and build credit scorecards and fraud classifiers. For food delivery and quick commerce firms such as Eternal, build the Amazon Customer Review Analysis project and use the NLP module.",
        },
    ],
    faqLabel: "Delhi, Gurugram & Noida",
    faqSub: "Fees, the Noida lab, studying from Gurugram, weekend batches and data hiring across NCR",
    courseDescription: "Live data science course for Delhi, Gurugram and Noida professionals: a 9-month syllabus spanning Python, statistics, machine learning, Power BI, SQL, big data and GenAI, with 8 to 15 live industry projects, optional classroom labs at Noida Sector 3, an IBM course completion certificate with a capstone project certificate, and placement support.",
    closing: {
        title: "Unsure where you stand? Take a 10-minute skill test.",
        body: "See how your skills compare with the data roles open across NCR. Prefer a conversation? Call or WhatsApp a counsellor.",
        related: ["Want to deploy AI inside client systems instead? Look at the ", link("Forward Deployed Engineer Course in Delhi NCR", FDE_PAGES.delhi), "."],
    },
    areasLede: "Delhi, Gurugram, Noida, Ghaziabad and Faridabad learners join live online; the optional lab is in Noida Sector 3.",
    sources: [
        "https://in.indeed.com/Data-Scientist-jobs-in-Gurgaon,-Haryana | about 400 data scientist vacancies in Gurugram; Cars24, HCLTech, Bain, EXL, American Express, PayU, Maruti Suzuki, Evalueserve | 9 Dec 2026",
        "https://in.indeed.com/Data-Scientist-jobs-in-Noida,-Uttar-Pradesh | about 400 data scientist vacancies in Noida; Moody's, Optum, myKaarma | 9 Dec 2026",
        "https://in.indeed.com/Data-Scientist-jobs-in-Delhi,-Delhi | about 200 data scientist vacancies in Delhi; Gap Inc., Bain, HCLTech, WinZO | 9 Dec 2026",
        "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/ | JLL Q2 2026: Gurgaon 56%, Noida 30% of NCR Grade A net absorption | 7 Dec 2026 (Delhi FDE page)",
        "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million | JLL, Feb 2026: NCR a corporate services GCC hub (IT, BFSI, retail, healthcare, consulting) | 7 Dec 2026 (Delhi FDE page)",
        "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution | Haryana GCC Policy 2026: 100+ new GCCs, 30,000+ jobs in five years | 7 Dec 2026 (Delhi FDE page)",
        "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01 | foundit: 64% of new GCC roles in 2026 need AI, data science or automation skills | 9 Dec 2026 (AI Delhi page)",
        "https://taggd.in/blogs/data-science-jobs/ | national data science salary bands (course-ds.ts table) | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Yellow_Line_(Delhi_Metro) | Yellow Line: 49.02 km, 37 stations, five Gurugram stops | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Magenta_Line_(Delhi_Metro) | Magenta Line: 50.18 km, 33 stations, interchanges at Janakpuri West, Botanical Garden, Hauz Khas | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Rapid_Metro_Gurgaon | Rapid Metro: 12.85 km, 11 stations, Sikanderpur interchange, GMRL handover from Sep 2025 | 9 Dec 2026",
        "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/ | Noida about 200-250 GCCs; UP target 500 GCCs by 2031 | 9 Dec 2026",
        "https://taggd.in/blogs/jobs-in-delhi/ | Delhi NCR industries hiring; SBI, HDFC Bank, Star Health; Airtel 5G/6G labs in Gurugram and Noida | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Blue_Line_(Delhi_Metro) | Blue Line route, Noida Sector 15/16 stations, Rajiv Chowk Yellow Line interchange, Vaishali-Yamuna Bank branch | 9 Dec 2026",
        "https://stockanalysis.com/quote/nse/ETERNAL/company | Eternal (Zomato, Blinkit, District, Hyperpure) headquartered in Gurugram | 10 Dec 2026",
        "https://analyticsindiamag.com/ai-news-updates/zomato-and-blinkit-are-hiring-ai-ml-engineers-to-optimize-llms-and-drive-ai-innovations | Zomato and Blinkit hiring AI/ML engineers in Gurgaon for a GenAI team (article 9 Oct 2024) | 10 Dec 2026",
        "eFinancialCareers listing (no longer linked) | American Express Analyst-Data Science, Gurgaon, Credit and Fraud Risk Analytics & Data Science CoE; risk, fraud and marketing models | 10 Dec 2026",
        "/images/job-posts/careers-payu-job-gurgaon-data-scientist-credit-risk-1.webp | PayU Data Scientist - Credit Risk (Gurgaon, Mumbai or Bangalore): scorecards, collections, fraud, new-to-credit underwriting, income estimation | 10 Dec 2026",
        "/images/job-posts/getmereferred-job-listing-data-scientist-airtel-gurugram-6-to-8-years-experience.webp | Airtel Data Scientist, Gurugram, posted 26 Feb 2026, 6-8 years: personalisation and cross-sell for about 400 million consumers, A/B tests | 10 Dec 2026",
        "/images/job-posts/getmereferred-job-listing-senior-data-scientist-exl-gurugram-5-to-10-years-experienc.webp | EXL Senior Data Scientist, Gurugram, 5-10 years: ML, NLP, GenAI, predictive modelling | 10 Dec 2026",
        "https://www.cars24.com/article/cars24s-ai-pricing-engine-how-data-science-brings-transparency-to-used-car-pricing | CARS24 AI pricing inputs (age, variant, fuel, registration state, odometer), 1 crore+ inspections (company figures, 10 Apr 2026) | 10 Dec 2026",
    ],
};
export const applyDelhiDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
