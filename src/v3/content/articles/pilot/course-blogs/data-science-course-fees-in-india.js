import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * Data Science Course Fees in India (course-city plan, client 9 Dec 2026). Owns "data science course fees",
 * "data science course fees in india" and "data science course duration" (Keyword Owners sheet). Never targets a
 * city fee term ("fees in {city}" belongs to the city pages) or "data scientist salary" (the salary guide).
 *
 * Every third-party fee below was read on the program's official page (or official brochure) on 9 Dec 2026:
 * - IIT Madras BS in Data Science and Applications: study.iitm.ac.in/ds/academics.html
 * - BITS Pilani WILP M.Tech Data Science & Engineering: bits-pilani-wilp.ac.in
 * - PGDBA (IIM Calcutta + ISI + IIT Kharagpur): isical.ac.in/~pgdba/Program_Fees.html
 * - NMIMS CDOE MBA (Business Analytics): online.nmims.edu
 * - Jain Online MBA in Data Science and AI: onlinejain.com
 * - Amity Online M.Sc. Data Science: amityonline.com
 * - IIM Calcutta APDS: iimcal.ac.in; IIM Kozhikode (two brochures): iimk.ac.in; IIM Lucknow: iimlucknow.emeritus.org;
 *   IIT Kanpur: online.iitk.ac.in; IIT Delhi CEP (no fee published): iitd.emeritus.org
 * - upGrad + IIIT Bangalore: upgrad.com; Scaler: scaler.com; Intellipaat: intellipaat.com; Coursera: coursera.org
 * - HCL GUVI: guvi.in; Imarticus: imarticus.org; Masai: masaischool.com; AlmaBetter (no fee published): almabetter.com
 * Market figures: Indeed India (updated 29 Nov 2026) and Taggd (25 Nov 2025), both read 9 Dec 2026.
 * Tax: incometax.gov.in (80E, old regime) and BankBazaar (80E conditions), read 9 Dec 2026.
 * Learnbay facts: the program pages (/data-science-genai-program, /datascience/data-science-and-ai-master-certification-program).
 */
const SLUG = "data-science-course-fees-in-india";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const READ = "9 Dec 2026";
/* internal pages */
const PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
const MASTER = "/datascience/data-science-and-ai-master-certification-program";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const AI_FEES = "/blogs/ai-course-fees-in-india";
const DS_SALARY = "/blogs/data-scientist-salary-in-india";
const AI_SALARY = "/blogs/ai-engineer-salary-in-india";
const BEST_DS = "/blogs/best-data-science-course-in-india";
const BEST_ML = "/blogs/best-machine-learning-course-in-india";
const DA_FEES = "/blogs/data-analyst-course-fee-guide";
/* official pages, read 9 Dec 2026 */
const IITM = "https://study.iitm.ac.in/ds/academics.html";
const BITS = "https://bits-pilani-wilp.ac.in/m-tech/cluster/data-science-and-engineering.php";
const PGDBA = "https://www.isical.ac.in/~pgdba/Program_Fees.html";
const NMIMS = "https://online.nmims.edu/programs/mba-business-analytics";
const JAIN = "https://onlinejain.com/online-mba/data-science-and-artificial-intelligence";
const AMITY = "https://amityonline.com/msc-in-data-science";
const IIMC = "https://www.iimcal.ac.in/ldp/advanced-programme-data-sciences-apds";
const IIMK_DS = "https://iimk.ac.in/uploads/courseDetails/1162005190_2026-07-09_11-44-27.pdf";
const IIMK_DA = "https://iimk.ac.in/uploads/courseDetails/1705833185_2026-07-10_10-21-12.pdf";
const IIML = "https://iimlucknow.emeritus.org/iiml-executive-programme-in-data-science";
const IITK = "https://online.iitk.ac.in/certificate/data_science";
const IITD = "https://iitd.emeritus.org/iitd-certificate-programme-in-data-science-machine-learning";
const UPGRAD = "https://www.upgrad.com/data-science-pgd-iiitb/";
const SCALER = "https://www.scaler.com/data-science-course/";
const INTELLIPAAT = "https://intellipaat.com/data-science";
const COURSERA_IBM = "https://www.coursera.org/professional-certificates/ibm-data-science";
const COURSERA_PLUS = "https://www.coursera.org/courseraplus";
const GUVI = "https://www.guvi.in/zen-class/data-science-course";
const IMARTICUS = "https://imarticus.org/postgraduate-program-in-data-science-analytics/";
const MASAI = "https://www.masaischool.com/program/iit-roorkee-eict/ai-ds";
const ALMA = "https://www.almabetter.com/courses/full-stack-data-science";
const INDEED = "https://in.indeed.com/career/data-scientist/salaries";
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
const ITD_80E = "https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1";
const BB_80E = "https://www.bankbazaar.com/tax/section-80e.html";
const COVER = `${ASSET}/images/blog/data-science-course-fees-in-india-cover-1200.webp`;
const COVER_ALT = "Data science course fees in India for 2027: degrees, IIT and IIM programs and bootcamps compared on fee, GST, EMI and duration";
/* headings (ids are built from these) */
const H_GLANCE = "Data Science Course Fees in India at a Glance";
const H_TABLE = "Fee Table by Course Type: 22 Programs, Read on 9 December 2026";
const H_DURATION = "Data Science Course Duration: How Long Each Route Takes";
const H_DRIVERS = "What Drives the Price of a Data Science Course";
const H_TCO = "Total Cost of Ownership: The Number That Leaves Your Account";
const H_EMI = "Paying in Parts: No-Cost EMI, Loans and Section 80E";
const H_SCHOLAR = "Scholarships, Fee Waivers and Discounts That Are Actually Published";
const H_ROI = "Is the Fee Worth It? A Plain Payback Calculation";
const H_FLAGS = "Seven Red Flags in Data Science Course Pricing";
const H_COMPARE = "How to Compare Two Data Science Courses on Cost";
const H_PROFILE = "Which Fee Band Fits Your Situation";
/* ---------- top of the article ---------- */
const intro = [
    quick("Data science course fees in India run from about ₹2,099 a month for self-paced Coursera certificates and ₹57,000 to ₹1.9 lakh for bootcamps, to ₹1 lakh to ₹5.7 lakh for IIT and IIM executive programs and up to ₹27 lakh for a two-year campus PGDBA. Most career courses take 6 to 12 months."),
    p("We took those figures from the official pages of 22 named programs on 9 December 2026. First comes a fee table by course type. Then come duration, GST, EMI, total cost and payback."),
    p("The cheapest bootcamp and the campus PGDBA are about 47 times apart. Yet little of that gap is syllabus. Instead, the money buys the issuer's name, live teaching, projects, campus access and career support."),
    {
        type: "table",
        head: ["Quick facts", "What we found"],
        rows: [
            ["Typical career course fee", "₹1 lakh to ₹3 lakh including GST"],
            ["Lowest published route", "Coursera Plus at ₹2,099 a month (self-paced)"],
            ["Highest published route", "PGDBA at ₹27 lakh for two years on campus"],
            ["Typical duration", "6 to 12 months part-time; degrees take 2 to 4 years"],
            ["GST", "18% on top of most private and executive fees"],
            ["EMI", "No-cost EMI is common, from about ₹5,000 a month"],
            ["Learnbay Data Science and GenAI Program", "₹1,20,000 + 18% GST, 9 months, no-cost EMI"],
        ],
        caption: `Fees as published on each official page, read ${READ}. Sources are linked in the fee table below.`,
    },
];
const glance = [
    h2(H_GLANCE, "Fees at a glance"),
    quick("Data science course fees in India fall into five bands. Self-paced certificates cost least, and bootcamps and platforms sit in the middle. IIT and IIM programs then add a brand premium, while degrees cost most in total."),
    {
        type: "table",
        head: ["Course type", "Published fee range", "Typical duration", "Best for"],
        rows: [
            ["Self-paced certificates (Coursera and similar)", "From ₹2,099 a month", "1 to 4 months", "Testing your interest before you commit"],
            ["Bootcamps", "₹57,360 to ₹1,89,900", "6 to 10 months", "Fast, structured upskilling with projects"],
            ["Online learning platforms", "₹70,053 to ₹3,99,000", "7 to 12 months", "Working professionals who want a university partner"],
            ["IIT and IIM executive programs", "₹1,00,300 to ₹5,66,400 with GST", "6 to 12 months", "A premium brand on the certificate"],
            ["University degrees", "₹1,96,000 to ₹27,00,000", "2 to 4 years", "A formal degree, or a campus experience"],
            [`Learnbay (${a(PROGRAM, "Data Science and GenAI Program")})`, "₹1,20,000 + 18% GST (₹1,41,600)", "9 months", "Live, project-led learning alongside a job"],
        ],
        highlight: [5],
        caption: `Ranges are built only from fees we could read on official pages on ${READ}. Where a page adds GST, the range shows the total at 18%.`,
    },
    p("Two patterns stand out. First, bootcamps and Learnbay cluster between ₹1 lakh and ₹2 lakh including GST. Second, executive programs charge two to four times that for a similar syllabus. In short, the brand is part of the price."),
];
/* ---------- the fee table ---------- */
const table = [
    h2(H_TABLE, "Fee table by type"),
    quick("Below are the fees of 22 named data science programs, grouped by course type. Each one is exactly what its official page showed on 9 December 2026. So check whether a fee includes GST before you compare two rows."),
    p("Fees change between batches, and several programs quote a different price after a counselling call. So treat every row as the published starting point, not a quote. Then confirm the figure in writing before you pay anything."),
    h3("University Degrees: MSc, MTech, MBA and BS in Data Science"),
    p("Degrees cost the most in total but often the least per year. Online degrees from recognised universities have also pulled prices down sharply. The campus PGDBA, however, remains the premium outlier."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Duration", "Format"],
        rows: [
            [`${ext(IITM, "IIT Madras")}: BS in Data Science and Applications`, "Foundation ₹48,000; one diploma ₹1,29,000; BSc ₹2,86,000 to ₹3,10,000; BS ₹3,86,000 to ₹4,50,000 (pay per course)", "Up to 8 years", "Online, in-person exams"],
            [`${ext(BITS, "BITS Pilani WILP")}: M.Tech Data Science and Engineering`, "₹3,34,400 in all (₹1,500 application, ₹18,500 admission, ₹78,600 a semester)", "2 years", "Live online, evenings or weekends"],
            [`${ext(AMITY, "Amity Online")}: M.Sc. Data Science`, "₹2,53,000 one-time; ₹2,75,000 paid by semester; 24-month no-cost EMI ₹10,885", "2 years", "Online"],
            [`${ext(NMIMS, "NMIMS CDOE")}: MBA (Business Analytics)`, "₹1,96,000 full; ₹2,10,000 yearly plan; ₹2,20,000 semester plan; exam fees extra", "2 years", "Online, live lectures"],
            [`${ext(JAIN, "Jain Online")}: MBA in Data Science and AI`, "₹1,96,000 one-time; ₹98,000 a year; ₹8,417 a month on EMI; registration and exam fees extra", "2 years", "Online, live weekend classes"],
            [`${ext(PGDBA, "IIM Calcutta + ISI + IIT Kharagpur")}: PGDBA`, "₹27 lakh in 4 instalments, covering tuition, campus lodging and some books", "2 years", "Full-time on campus"],
        ],
        caption: `Read on each official page on ${READ}. None of these degree pages states GST.`,
    },
    p(`IIT Madras is the cheapest way to an IIT degree, because you pay per course. You can also exit early with a certificate or diploma. Still, it is the slowest route, often three to four years alongside a job.`),
    h3("IIT and IIM Executive Programs"),
    p("These are certificate programs for working professionals, usually taught online with a short campus visit. Almost all quote the fee plus 18% GST, so the real price is higher than the headline."),
    {
        type: "table",
        head: ["Program", "Fee as published", "With 18% GST", "Duration"],
        rows: [
            [`${ext(IITK, "IIT Kanpur")}: Advanced Data Science and ML for Business Analytics`, "₹85,000 + 18% GST", "₹1,00,300 (stated)", "6 months, 60 live hours"],
            [`${ext(IIMK_DA, "IIM Kozhikode")}: Data Analytics for Business with Generative AI`, "₹1,25,000 + GST", "₹1,47,500", "6 months"],
            [`${ext(IIMK_DS, "IIM Kozhikode")}: Data Science and AI for Managers`, "₹1,79,900 + GST", "₹2,12,282", "32 weeks, mostly recorded"],
            [`${ext(IIML, "IIM Lucknow")}: Executive Programme in Data Science and AI for Managers`, "₹2,50,000 + GST", "₹2,95,000", "9 months"],
            [`${ext(IIMC, "IIM Calcutta")}: Advanced Programme in Data Sciences`, "₹4,80,000 + applicable taxes", "₹5,66,400", "1 year, 2 campus visits"],
            [`${ext(IITD, "IIT Delhi CEP")}: Data Science, AI and Machine Learning`, "Not published (GST at checkout)", "Not published", "6 months"],
        ],
        caption: `Read on each official page or brochure on ${READ}. The GST column applies 18% where the page says "+ GST" or "+ taxes"; IIT Kanpur states its own total.`,
    },
    p("Check the format column too. For example, IIM Kozhikode's managers' program runs on recorded videos with a weekly doubt session. IIT Kanpur's is 60 hours live on weekends. So the price band is similar, but the contact time is not."),
    h3("Online Learning Platforms"),
    p("Platforms such as upGrad, Scaler and Intellipaat run longer online programs, often with a university or IIT incubator partner. Some quote tax-inclusive prices, while others do not state GST. Most also show a monthly EMI figure."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Duration", "Format"],
        rows: [
            [`${ext(COURSERA_IBM, "Coursera")}: IBM Data Science Professional Certificate`, `Included in ${ext(COURSERA_PLUS, "Coursera Plus")} at ₹2,099 a month`, "About 4 months at 10 hours a week", "Self-paced"],
            [`${ext(INTELLIPAAT, "Intellipaat + iHub IIT Roorkee")}: Data Science Course`, "₹70,053 (online classroom); EMI from ₹5,000; GST not stated", "7 months", "Live online, 2-day campus visit"],
            [`${ext(UPGRAD, "upGrad + IIIT Bangalore")}: Executive Diploma in Data Science and AI`, "₹2,80,000 or ₹3,30,000, taxes included; EMI from ₹6,625", "12 months", "Online, with offline BaseCamps"],
            [`${ext(SCALER, "Scaler")}: Modern Data Science and ML with AI specialisation`, "₹3,99,000; EMI from ₹9,791; GST not stated", "12 months (an FAQ says 15)", "Live online, 3 classes a week"],
        ],
        caption: `Read on each official page on ${READ}.`,
    },
    h3("Data Science Bootcamps"),
    p("Bootcamps compress the syllabus into six to ten months of intensive live classes. Prices are lower than executive programs, but check who issues the certificate and how much of the teaching is live."),
    {
        type: "table",
        head: ["Program", "Fee as published", "Duration", "Format"],
        rows: [
            [`${ext(MASAI, "Masai + E&ICT Academy, IIT Roorkee")}: Certification in Data Science and AI`, "₹52,000 + GST; ₹57,360 with GST paid upfront; EMI ₹7,329 x 9", "6 months", "Online, Monday, Wednesday and Friday"],
            [`${ext(GUVI, "HCL GUVI")}: Data Science and Gen AI Program`, "₹1,14,999; EMI from ₹5,499; GST not stated", "6 months", "Live online, English, Tamil or Hindi"],
            [`${ext(IMARTICUS, "Imarticus Learning")}: PG Program in Data Science and Analytics with GenAI`, "₹1,89,900 including taxes, in 4 instalments", "6 months weekdays or 10 months weekends", "Classroom or live online"],
            [`${ext(ALMA, "AlmaBetter")}: Advanced Certification in Data Science and AI`, "Not published", "6 to 8 months", "Live online"],
        ],
        caption: `Read on each official page on ${READ}.`,
    },
    h3("Learnbay's Data Science Programs"),
    p(`The ${a(PROGRAM, "Data Science and GenAI Program")} is Learnbay's main data science track. The ${a(MASTER, "Advanced Data Science and GenAI Master Certification Program")}, however, is longer and needs a year of work experience.`),
    {
        type: "table",
        head: ["Learnbay program", "Fee", "With 18% GST", "Duration and teaching", "Certificates"],
        rows: [
            ["Data Science and GenAI Program", "₹1,20,000 + 18% GST, no-cost EMI over 6, 9 or 12 months", "₹1,41,600", "9 months, 250+ live hours, 8 to 15 live industry projects and 2 to 3 capstones", "Course completion and capstone project certificates"],
            ["Advanced Data Science and GenAI Master Certification Program", "₹1,59,000 + 18% GST, no-cost EMI", "₹1,87,620", "13 months, 370+ hours; 1 year of experience needed", "Microsoft"],
        ],
        highlight: [0],
        caption: "From the Learnbay program pages. The Data Science and GenAI Program includes a 3-year Flexi Pass, so you can rejoin a live batch if you miss classes.",
    },
    p(`Each batch has 25 seats, and Learnbay is also rated 4.7 on Google, with 35,000+ learners since 2015.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Comparing these fees against your budget?",
        text: "The Data Science and GenAI Program is ₹1,20,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. A counsellor then sends the exact monthly plan for your choice.",
        points: ["Total with GST, in writing", "6, 9 or 12-month no-cost EMI", "Plan sent after one call"],
        cta: "Get My Fee & EMI Plan",
    },
];
/* ---------- duration ---------- */
const duration = [
    h2(H_DURATION, "Course duration"),
    quick("A data science course takes 1 to 4 months if self-paced and 6 to 12 months for a part-time career course or executive program. A degree takes 2 to 4 years. Still, the useful measure is live hours and weekly load, not months."),
    {
        type: "table",
        head: ["Route", "Duration", "Weekly load", "Example from the fee table"],
        rows: [
            ["Self-paced certificate", "1 to 4 months", "5 to 10 hours, at your pace", "IBM on Coursera: about 4 months at 10 hours a week"],
            ["Executive certificate", "6 to 12 months", "One weekend block", "IIT Kanpur: 6 months, 60 live hours"],
            ["Bootcamp", "6 to 10 months", "Three or more evenings, or weekends", "Imarticus: 6 months weekdays or 10 months weekends"],
            ["Career program (Learnbay)", "9 months", "Weekday or weekend batches", "250+ live hours plus projects"],
            ["Online diploma", "12 to 15 months", "8 to 12 hours", "upGrad + IIIT Bangalore: 12 months"],
            ["Degree", "2 to 4 years (up to 8)", "10 to 15 hours", "BITS M.Tech: 2 years; IIT Madras BS: up to 8 years"],
        ],
        caption: `Durations as published on the official pages read on ${READ}. Weekly load is our estimate from each timetable where one is published.`,
    },
    p("Shorter is not cheaper per hour. For instance, IIT Kanpur's 60 live hours cost about ₹1,672 an hour with GST. Learnbay's 250+ live hours, in contrast, work out to at most ₹566 an hour."),
    p("If you are starting from zero, plan on 8 to 10 hours a week for 9 to 12 months. That covers Python, statistics, SQL, machine learning and a GenAI module. It also leaves time for projects a recruiter will open."),
    note("Duration tip", "If a course promises job readiness in 8 to 12 weeks, ask how many live hours that includes. Short courses suit people who already code and need one new skill. Career switchers, however, usually need more time."),
];
/* ---------- what drives fees ---------- */
const drivers = [
    h2(H_DRIVERS, "What drives fees"),
    quick("Six things set a data science course's price: the certificate issuer, live hours, batch size and mentoring, real projects, career services and campus time. GST then adds 18% on most private fees."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Certificate issuer.", html: "In this guide's fee table, for example, IIM certificates cost roughly ₹1 lakh to ₹4.5 lakh more than bootcamps teaching similar tools.", cross: false },
            { title: "Live teaching hours.", html: "Live instructors cost more to run than recorded video, so recorded courses can price far lower.", cross: false },
            { title: "Batch size.", html: "Small batches, such as Learnbay's 25 seats, need more mentors per learner, so they cost more to run.", cross: false },
            { title: "Projects.", html: "Industry projects with mentor reviews also cost more to run than graded quizzes.", cross: false },
            { title: "Career services.", html: "Mock interviews, referrals and resume work add staff time, and so they add to the price.", cross: false },
            { title: "Campus time.", html: "Immersion days add venue costs. You then pay your own travel and stay on top.", cross: false },
        ],
    },
    p("The syllabus itself drives little of the cost. Python, pandas, scikit-learn and SQL are the same tools at ₹50,000 and at ₹5 lakh. So pay for what changes your outcome: live time, feedback on your work and employer introductions."),
    p(`Still deciding between analytics and full data science? Our ${a(DA_FEES, "data analyst course fee guide")} covers the lower-cost analytics route. It suits people who want BI and SQL roles before machine learning.`),
];
/* ---------- total cost of ownership ---------- */
const tco = [
    h2(H_TCO, "Total cost"),
    quick("Total cost is the listed fee plus 18% GST where it applies. Then add application and exam fees, campus travel, a laptop and your hours. On the programs in this guide, tax alone adds ₹15,300 to ₹86,400."),
    p("Here is what four published fees become once you add the extras on each official page. The figures leave out your laptop and travel, though, because those vary by person."),
    {
        type: "table",
        head: ["Program", "Listed fee", "Extras on the page", "What you pay"],
        rows: [
            ["Learnbay Data Science and GenAI Program", "₹1,20,000", "18% GST", "₹1,41,600"],
            ["IIT Kanpur: Advanced Data Science and ML", "₹85,000", "18% GST; ₹1,000 + GST application", "About ₹1,01,480"],
            ["Jain Online MBA in Data Science and AI", "₹1,96,000 one-time", "₹2,500 registration; ₹3,000 exam fee a year", "About ₹2,04,500"],
            ["IIM Calcutta: Advanced Programme in Data Sciences", "₹4,80,000", "Applicable taxes; 10 days on campus", "₹5,66,400 at 18%, plus travel"],
        ],
        highlight: [0],
        caption: `Fees and extras as listed on each official page, read ${READ}. Totals are our arithmetic.`,
    },
    h3("The Costs No Fee Page Lists"),
    {
        type: "ul",
        items: [
            "<strong>A laptop that can run notebooks.</strong> 16 GB of RAM is comfortable for pandas and scikit-learn. Most deep learning, however, runs on cloud notebooks.",
            "<strong>Cloud and API credits.</strong> GenAI modules may call paid model APIs. So ask whether the course provides credits.",
            "<strong>Campus visits.</strong> Immersion days at an IIT or IIM mean travel and a hotel, and sometimes a separate fee.",
            "<strong>Your time.</strong> 8 to 10 hours a week for 9 months is about 350 hours of evenings and weekends.",
        ],
    },
    p("That time cost is why live, scheduled classes often work out cheaper than self-paced ones. For example, a ₹2,099-a-month subscription you drop in week six costs more than a structured course you finish."),
];
/* ---------- EMI and loans ---------- */
const emi = [
    h2(H_EMI, "EMI and loans"),
    quick("You can pay for most data science courses in monthly instalments. No-cost EMI splits the fee into equal parts, and the provider covers the interest. An education loan, however, spreads it longer at a rate you pay."),
    p("The published EMI figures from the fee table show the spread. Still, read each one against the number of months. A low monthly figure over 24 or 48 months can hide a higher total."),
    {
        type: "table",
        head: ["Program", "EMI as published", "Months"],
        rows: [
            ["Masai + E&ICT IIT Roorkee", "₹7,329 a month, GST included", "9"],
            ["Amity Online M.Sc. Data Science", "₹10,885 a month, no-cost", "24"],
            ["Jain Online MBA", "₹8,417 a month", "Not stated"],
            ["upGrad + IIIT Bangalore", "From ₹6,625 a month", "Not stated"],
            ["Scaler", "From ₹9,791 a month, no-cost", "Not stated"],
            ["Learnbay Data Science and GenAI Program", "No-cost EMI on ₹1,20,000 + GST", "6, 9 or 12"],
        ],
        highlight: [5],
        caption: `As published on each official page, read ${READ}.`,
    },
    h3("Five Questions to Ask Before You Sign an EMI"),
    {
        type: "ol",
        items: [
            "Is it a card EMI or a loan from a lending partner in my name?",
            "Is there a processing fee, and is it refunded if I cancel?",
            "Does the no-cost price match the upfront price, or is an upfront discount lost?",
            "Will the loan show on my credit report?",
            "What happens to the EMI if I withdraw in the first month?",
        ],
    },
    p(`Section 80E lets you deduct interest on an education loan from an approved lender. But it applies in the old tax regime only (${ext(ITD_80E, "Income Tax Department, Jul 2026")}).`),
    p(`The deduction also covers interest alone, for 8 years at most (${ext(BB_80E, "BankBazaar, Dec 2026")}).`),
    p("Whether a short certificate course counts as higher education for 80E depends on the course and the lender. So confirm with your tax adviser before you count on it."),
    {
        type: "demoCta",
        lead: "emi",
        title: "Want the monthly figure before you decide?",
        text: "Tell us whether you prefer 6, 9 or 12 months. Then a counsellor calls with the no-cost EMI amount, the total with GST and the lender's document list.",
        points: ["Monthly amount for your plan", "Total with GST", "Documents checklist"],
        cta: "Get My EMI Plan",
    },
];
/* ---------- scholarships ---------- */
const scholar = [
    h2(H_SCHOLAR, "Scholarships"),
    quick("Few providers publish data science scholarships in India. IIT Madras waives up to 75% of its BS fee by family income and category. Most private providers offer early-bird, group or corporate discounts instead."),
    {
        type: "table",
        head: ["Provider", "What the page publishes"],
        rows: [
            ["IIT Madras BS", "Fee waiver from nil to 75% by category and family income, for learners in India"],
            ["IIM Kozhikode", "Up to 10% off on corporate plans; instalments carry convenience charges"],
            ["Jain Online", "Early-bird offer for the first 50 applicants"],
            ["Learnbay", "No-cost EMI over 6, 9 or 12 months; a counsellor confirms any offer open to your profile"],
        ],
        caption: `As published on each official page, read ${READ}.`,
    },
    p("Be wary of a scholarship decided in the first counselling call. A real scholarship has written criteria. A discount that expires tonight is a sales technique. In fact, the same price usually returns with the next batch."),
    p("Your employer may also be the largest scholarship available. Many companies reimburse certification fees for roles that use data. So ask HR for the learning policy before you pay from your own pocket."),
];
/* ---------- ROI ---------- */
const roi = [
    h2(H_ROI, "ROI"),
    quick("A ₹1.4 lakh course pays for itself within a year if it lifts your pay by about ₹1.5 lakh. But the payback depends on landing the role, not on the course itself."),
    {
        type: "stats",
        cols: 3,
        items: [
            { value: "₹12.26 LPA", text: "Average base pay for a data scientist in India, from 282 reported salaries.", source: `${ext(INDEED, "Indeed India")}, updated 29 Nov 2026` },
            { value: "₹10-15 LPA", text: "Typical average data scientist pay; experienced professionals earn ₹30+ LPA.", source: `${ext(TAGGD, "Taggd")}, Nov 2025` },
            { value: "129%*", text: "Average salary hike reported by Learnbay alumni.", source: "Learnbay, self-reported and indicative" },
        ],
    },
    p("These are market figures, not promises. In practice, your result depends on your starting salary, your projects and the roles you apply for. The Learnbay figure comes from alumni reports, so read it as indicative."),
    h3("A Worked Payback Example"),
    {
        type: "table",
        head: ["Step", "Figure"],
        rows: [
            ["Course cost with GST (Learnbay Data Science and GenAI Program)", "₹1,41,600"],
            ["Current salary (example)", "₹6,00,000 a year"],
            ["Salary in a first data role (example)", "₹8,00,000 a year"],
            ["Extra pay a month before tax", "About ₹16,667"],
            ["Months to recover the fee", "About 9"],
        ],
        caption: "An illustration with round numbers, not a Learnbay outcome. Replace the salaries with your own.",
    },
    p(`At the same raise, however, a ₹5.6 lakh executive program takes about 34 months to recover. So pay for a brand only when it moves your salary itself. The ${a(DS_SALARY, "data scientist salary guide")} then shows pay by role and experience.`),
];
/* ---------- red flags ---------- */
const flags = [
    h2(H_FLAGS, "Red flags"),
    quick("Slow down if a course hides its fee or adds GST late. The same goes for recorded videos sold at live prices, job promises and loans pushed before you see the syllabus."),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "A job guarantee.", html: "No course can guarantee a job. So read the clause: it usually asks for attendance and scores you may miss.", cross: true },
            { title: "GST that appears at checkout.", html: "An 18% surprise on ₹2 lakh is ₹36,000. So ask for the total in writing.", cross: true },
            { title: "Struck-through prices and countdown timers.", html: "If the discount resets each batch, then the struck price was never the price.", cross: true },
            { title: "Recorded content priced like live teaching.", html: "Ask for the live hours in the schedule instead of hours of content.", cross: true },
            { title: "A partner certificate that covers part of the course.", html: "Check whose name is on the certificate and which modules it covers.", cross: true },
            { title: "A loan signed on the first call.", html: "Never sign an EMI agreement until you have read the refund policy.", cross: true },
            { title: "No published syllabus.", html: "If the modules are only on a call, then the comparison happens on the seller's terms.", cross: true },
        ],
    },
    {
        type: "skillGapCta",
        title: "Not sure which level of course you need?",
        text: "A 10-minute online test shows where your data and AI skills stand. So you do not pay for modules you already know.",
        cta: "Check Your Skill Gap",
        formLocation: "blog_ds_fees_skillgap",
    },
];
/* ---------- comparing ---------- */
const compare = [
    h2(H_COMPARE, "Compare on cost"),
    quick("Divide each course's total with GST by its months of study. Then check what each month buys: live hours, mentor reviews and career support. Using the same five columns for every course removes most guesswork."),
    {
        type: "table",
        head: ["Program", "Total with GST", "Months", "Cost a month", "Live hours published"],
        rows: [
            ["Masai + E&ICT IIT Roorkee", "₹57,360", "6", "₹9,560", "Not stated"],
            ["Learnbay Data Science and GenAI Program", "₹1,41,600", "9", "₹15,733", "250+"],
            ["IIT Kanpur", "₹1,00,300", "6", "₹16,717", "60"],
            ["HCL GUVI", "₹1,14,999 (GST not stated)", "6", "₹19,167", "Not stated"],
            ["upGrad + IIIT Bangalore", "₹2,80,000", "12", "₹23,333", "Not stated"],
            ["Scaler", "₹3,99,000 (GST not stated)", "12", "₹33,250", "3 classes a week"],
            ["IIM Calcutta APDS", "₹5,66,400", "12", "₹47,200", "Sundays, plus campus days"],
        ],
        highlight: [1],
        caption: `Our arithmetic on fees and durations published on each official page, read ${READ}. Sorted by cost a month.`,
    },
    h3("The Six-Step Cost Check"),
    {
        type: "ol",
        items: [
            "Write down the total with GST and every extra fee.",
            "Divide by the months of study.",
            "Find the live hours in the timetable, not the brochure.",
            "Count the projects that a mentor reviews, not the ones you do alone.",
            "Read what career support includes, and for how long.",
            "Ask for the refund policy before any payment.",
        ],
    },
    h3("Why a Low Fee Is Not the Same as Value"),
    p("A lower fee can still cost more in the end. What matters is what each rupee buys: live teaching, reviewed projects and real career support. So compare cost per live hour and outcomes, not the headline price."),
    {
        type: "ul",
        items: [
            "<strong>Live teaching.</strong> Many lower-priced options are mostly recorded. As a result, nobody answers your question on the day you are stuck.",
            "<strong>Reviewed projects.</strong> A project nobody reviews teaches less. Recruiters also spot it at the first follow-up question.",
            "<strong>Career support with terms.</strong> Without mock interviews, referrals and written support terms, the job search is all yours.",
            "<strong>Access time.</strong> With short access, a missed month is gone. A longer pass, however, lets you rejoin a later batch.",
        ],
    },
    p("Cost per live hour makes this concrete. Learnbay's ₹1,41,600 total over 250+ live hours is at most ₹566 an hour. A course that publishes no live hours gives you nothing to divide, so ask for the timetable first."),
    {
        type: "table",
        head: ["What the Learnbay fee buys", "Data Science and GenAI Program"],
        rows: [
            ["Live teaching", "250+ live, mentor-led hours over 9 months"],
            ["Batch size", "25 seats per batch"],
            ["Projects", "8 to 15 live industry projects and 2 to 3 capstones, with a dedicated project mentor"],
            ["Domain electives", "BFSI, healthcare, supply chain, manufacturing, HR and project management"],
            ["Access", "3-year Flexi Pass to rejoin live batches"],
            ["Certificates", "Course completion and a capstone project certificate"],
            ["Hiring network", "350+ hiring partners"],
            ["Payment", "₹1,20,000 + 18% GST, no-cost EMI over 6, 9 or 12 months"],
        ],
        caption: "From the Learnbay program page. Learnbay is rated 4.7 on Google and has trained 35,000+ learners since 2015.",
    },
    p("Outcomes count too. Learnbay alumni report a 129%* average salary hike (*self-reported and indicative). Still, Learnbay is not the right pick for everyone. If you need a formal degree, an IIT Madras or BITS route fits better."),
    p("Likewise, if you only want to test your interest, a ₹2,099-a-month self-paced certificate is the cheaper first step."),
    p(`For the full program-by-program comparison on syllabus and placement, read our ${a(BEST_DS, "ranking of data science courses in India")}. If your goal is machine learning engineering, then the ${a(BEST_ML, "machine learning course comparison")} covers that track.`),
];
/* ---------- by profile ---------- */
const profile = [
    h2(H_PROFILE, "Fee band by profile"),
    quick("Freshers should start low-cost and structured. Working professionals, in contrast, get the most from a ₹1 lakh to ₹2 lakh live program. Managers can justify an IIM brand, but only degree seekers should pay degree prices."),
    {
        type: "table",
        head: ["Your situation", "Sensible fee band", "Why"],
        rows: [
            ["Student or fresher", "₹2,099 a month to ₹1.2 lakh", "Prove your interest with a self-paced start, then a structured course with projects"],
            ["Working professional switching to data", "₹1 lakh to ₹2 lakh", "Live teaching and reviewed projects matter more than the brand"],
            ["Developer adding ML and GenAI", "₹1 lakh to ₹2 lakh", "Skip the basics; pick depth in ML, GenAI and deployment"],
            ["Manager leading data teams", "₹1.5 lakh to ₹3 lakh", "An IIM or IIT certificate and business cases carry weight here"],
            ["Wants a formal degree", "₹1.96 lakh to ₹4.5 lakh online", "Online degrees cost far less than campus ones and still give you a formal degree"],
        ],
        caption: "Our guidance, based on the published fees in this guide.",
    },
    p(`Leaning towards AI engineering instead? Our ${a(AI_FEES, "AI course fees guide")} covers GenAI, agentic AI and AI/ML programs. The ${a(AI_SALARY, "AI engineer salary guide")} then shows what those roles pay.`),
    p(`For Learnbay's data science course, batch options and counselling in one place, visit the ${a(DS_HUB, "Data Science Course in India")} page.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Settled on a budget? Get the exact plan",
        text: "Learnbay's Data Science and GenAI Program is ₹1,20,000 + 18% GST, payable through no-cost EMI. One short call gives you the monthly figure and the total.",
        points: ["No-cost EMI, 6 to 12 months", "Fee and GST in writing", "No obligation to enrol"],
        cta: "Get My EMI Plan",
    },
];
/* ---------- interlinks panel ---------- */
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Guides",
            items: [
                { label: "Data Scientist Salary in India", href: DS_SALARY },
                { label: "AI Course Fees in India", href: AI_FEES },
                { label: "AI Engineer Salary in India", href: AI_SALARY },
                { label: "Data Science Projects", href: "/blogs/data-science-projects" },
                { label: "Data Science Interview Questions", href: "/blogs/data-science-interview-questions" },
                { label: "Data Science Roadmap", href: "/blogs/data-science-roadmap-beginner-to-specialist" },
                { label: "Data Science vs Data Analytics", href: "/blogs/data-science-vs-data-analytics" },
                { label: "Data Analyst Course Fees", href: DA_FEES },
            ],
        },
        {
            title: "Comparisons",
            items: [
                { label: "Data Science Courses in India, Ranked", href: BEST_DS },
                { label: "Machine Learning Courses in India", href: BEST_ML },
                { label: "Choosing a Data Science Program", href: "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Data Science and GenAI Program", href: PROGRAM },
                { label: "Advanced Data Science and GenAI Master Program", href: MASTER },
                { label: "Data Science Course in India", href: DS_HUB },
            ],
        },
    ],
};
/* ---------- FAQ ---------- */
const FAQ = [
    {
        q: "What is the average data science course fee in India?",
        a: "Most career-focused data science courses cost ₹1 lakh to ₹3 lakh with GST. Bootcamps, for example, run ₹57,000 to ₹1.9 lakh. IIT and IIM programs cost ₹1 lakh to ₹5.7 lakh, while degrees run ₹1.96 lakh to ₹27 lakh.",
    },
    {
        q: "How long is a data science course in India?",
        a: "Self-paced certificates take 1 to 4 months, and bootcamps and executive programs 6 to 12 months. Degrees, however, take 2 to 4 years. So from scratch, plan 9 to 12 months at 8 to 10 hours a week.",
    },
    {
        q: "What is the cheapest way to learn data science with a recognised certificate?",
        a: "Coursera's IBM Data Science Professional Certificate, in Coursera Plus at ₹2,099 a month, is the lowest published route. IIT Madras's BS also starts at a ₹48,000 foundation level, paid per course. Both, however, need self-discipline.",
    },
    {
        q: "Is GST charged on data science course fees?",
        a: "Yes, at 18% on most private and executive programs. For example, IIT Kanpur and IIM Kozhikode add it to their fees. upGrad and Imarticus, however, include taxes. So always ask for the tax-inclusive total.",
    },
    {
        q: "Can I pay a data science course fee in EMI?",
        a: "Yes. Most providers offer no-cost EMI through lending partners, from about ₹5,000 a month. Learnbay, for instance, offers it over 6, 9 or 12 months. Still, check processing fees and whether the EMI is a loan in your name.",
    },
    {
        q: "Are IIT and IIM data science courses worth the higher fee?",
        a: "They are worth it when the brand itself helps your career, as in consulting or management. For hands-on data roles, however, recruiters test projects and skills. So compare live hours and project reviews first.",
    },
    {
        q: "What is the fee for Learnbay's data science course?",
        a: "The Data Science and GenAI Program costs ₹1,20,000 + 18% GST, or ₹1,41,600 in total. You can also pay through no-cost EMI over 6, 9 or 12 months. It runs 9 months with 250+ live hours.",
    },
    {
        q: "Do data science course fees include placement support?",
        a: "It depends. Career programs such as Learnbay's usually include mock interviews, resume reviews and referrals. Most executive certificates, however, include little. No course can guarantee a job, so read what support covers.",
    },
    {
        q: "Can I get a scholarship for a data science course?",
        a: "Few providers publish scholarships. IIT Madras waives up to 75% by family income and category. IIM Kozhikode gives up to 10% on corporate plans, and many employers also reimburse course fees.",
    },
];
/* ---------- the article ---------- */
const body = [...intro, ...glance, ...table, ...duration, ...drivers, ...tco, ...emi, ...scholar, ...roi, ...flags, ...compare, ...profile, panel];
export const article = {
    slug: SLUG,
    layout: "v2",
    // 55 characters
    title: "Data Science Course Fees in India 2027: Full Cost Guide",
    // 148 characters
    description: "Data science course fees in India run ₹1-3 lakh for most career courses. See 22 official fees, from bootcamps to IIT and IIM, plus duration, EMI and ROI.",
    canonical: URL,
    ogImage: COVER,
    keywords: "data science course fees, data science course fees in india, data science course duration, data science course cost, data science course emi",
    h1: "Data Science Course Fees in India (2027): Costs, Duration and EMI",
    h1Highlight: "Costs, Duration and EMI",
    eyebrow: "Course guides · Fees · 2027",
    category: "Data science, Course fees",
    standfirst: "We read the official pages of 22 programs on 9 December 2026, from degrees and IIM programs to bootcamps. So every published data science fee is in one place. Then we work out duration, GST, EMI and the real cost.",
    caption: null,
    facts: [
        { value: "22", label: "programs, fees read on 9 Dec 2026", href: `#${slug(H_TABLE)}` },
        { value: "₹1-3 lakh", label: "typical career course fee with GST", href: `#${slug(H_GLANCE)}` },
        { value: "6-12 months", label: "usual duration, part-time", href: `#${slug(H_DURATION)}` },
        { value: "18%", label: "GST on most private course fees", href: `#${slug(H_TCO)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-24T00:00:00+05:30",
    modified: "2026-12-24T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · 250+ live hours · Completion and capstone certificates · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 3 }],
    finalCta: {
        title: "Get your exact data science course fee and EMI",
        text: "A counsellor walks you through the total with GST, the no-cost EMI options and what the fee includes, in one short call.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Data Science Course Fees in India",
    disclosure: "Learnbay publishes this guide and lists its own program in the fee table. Every other fee comes from the provider's official page as we read it on 9 December 2026.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee table", href: `#${slug(H_TABLE)}` },
        { label: "Duration", href: `#${slug(H_DURATION)}` },
        { label: "EMI", href: `#${slug(H_EMI)}` },
        { label: "ROI", href: `#${slug(H_ROI)}` },
    ],
    itemList: null,
    liveLdTypes: [],
    related: ["data-scientist-salary-in-india", "best-data-science-course-in-india", "data-science-vs-data-analytics"],
    next: null,
    blocks: body,
    leads: {
        program: "Data Science and GenAI Program",
        compared: 1,
        emiLead: "A counsellor calls you with the Data Science and GenAI Program fee, GST and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Data Science ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_fees_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
            title: "See your data science salary band and course ROI",
        },
        heroTitle: "Want the exact fee and EMI for your profile?",
    },
    faq: { heading: "Data Science Course Fees: Your Questions Answered", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
