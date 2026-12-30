import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { NO_IBM_DS_COURSE, noIbmBase } from "../no-ibm-ds";
/**
 * Data Science Course in Chandigarh: a NEW URL (client, 9 Dec 2026: "Build them now with public local data, employers,
 * salaries, Live online study - Plus add all our features and claims on these pages too that are present on other
 * pages"). Live from 29 Dec 2026, indexable. Built on the live DS Jaipur page's data ({ borrowed: true }), so the
 * claims below are carried from datascience__india__data-science-course-training-in-jaipur.json. Online only (no
 * Learnbay centre in the tricity). Covers Chandigarh, Mohali and Panchkula learners.
 * Keywords: data science course in Chandigarh (1,000/month) + courses / training / institute variants.
 *
 * No IBM on this page (client, 21 Dec 2026): see ../no-ibm-ds.js.
 *
 * Claims carried from the base (Jaipur) page: course completion certificate; capstone project certificate; ₹1,20,000 + GST, up to 25% scholarship, no-cost EMI; six domain electives, updated with trends, 1:1
 * counselling; live industry projects (8 to 15) and 2 to 3 capstones, group projects, choose your capstone; 1:1 doubt
 * sessions, recorded classes, batch / timing / mentor change, Learnbay app; weekday or weekend batches; Career Service
 * Pro (70% to qualify, six 1:1 mock interviews, resume building, LinkedIn review, 350+ hiring partners); 6+ months of
 * work experience for placement; 1000+ alumni working after the course; 300+ into project lead or manager roles after
 * the Managers program; CS, IT and non-technical learners welcome; GenAI tools used ethically; AWS and Azure
 * deployment. Stories band (9K+ / 175%) and project cards are the base data's, untouched; 175% is not repeated here.
 *
 * Dropped (same reasons as the Jaipur file): "Best"; "9-13 months" (course is 9 months); classroom / offline option
 * (no centre here); Microsoft and "two IBM certificates" (DS certificates are course completion and capstone); R
 * and DSA (not in the modules); unsourced "INR 7-25 lacs"; early-bird / group discounts and interest-free loans
 * (time-bound offers, FLAG); job-assistance length (live page says both 3 years and 1 year, FLAG).
 * IIT Patna (client, 10 Dec 2026): not named on data science pages.
 *
 * Projects by local demand (10 Dec 2026): pick = Samsung Health (Fortis Mohali, Baddi pharma), Amazon reviews
 * (Everise customer-experience GCC), HR analytics (GCC and IT services hiring); demand table maps tricity industries.
 *
 * Local salary: Indeed's Chandigarh samples are tiny and dated (data scientist: 9 salaries, Mar 2024; data analyst:
 * 4 salaries, Mar 2024), so no local salary figure is quoted; the page says so and shows the India-wide table.
 * Sources read 9 Dec 2026 are listed in COPY.sources.
 */
const INFY = "https://www.businesstoday.in/latest/corporate/story/infosys-to-expand-mohali-development-centre-with-35-lakh-sq-ft-new-facility-to-accomodate-aroud-3000-employees-520300-2026-03-13";
const TRIBUNE = "https://www.tribuneindia.com/news/gccmohali/mohali-on-road-to-becoming-norths-it-services-capital-with-huge-fund-inflow";
const DLF = "https://www.dlf.in/offices/chandigarh/dlf-techpark-chandigarh";
const BADDI = "https://www.outlookindia.com/national/himachal-pradesh-how-spurious-drugs-have-brought-bad-name-regulatory-spotlight-on-state-famed-pharma-industry-news-261661";
const NOIDA = "/datascience/india/data-science-course-training-in-noida";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_CHANDIGARH_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-chandigarh",
    city: "Chandigarh",
    key: "chandigarh",
    locality: "Chandigarh",
    region: "Chandigarh",
    centre: null,
    // isNew left out: indexable, on the release plan for 29 Dec 2026
    title: "Data Science Course in Chandigarh, Live Online - Learnbay",
    description: "Data science course in Chandigarh, live online for Mohali and Panchkula: 9 months of ML and GenAI projects, placement help. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "One online data science program for the whole tricity: live classes, Python to GenAI projects, BFSI and healthcare electives, a capstone certificate and placement help.",
    keywords: ["data science course in Chandigarh", "data science courses in Chandigarh", "data science training in Chandigarh", "data science institute in Chandigarh"],
    updated: "2026-12-29",
    h1: "Data Science Course in Chandigarh",
    h1Span: "for Chandigarh, Mohali and Panchkula",
    areas: [
        "Sector 17 [160017]",
        "Manimajra [160101]",
        "IT Park, Kishangarh [160101]",
        "Mohali Phase 3B2 [160055]",
        "Mohali Industrial Area [160055]",
        "Mohali Phase 7 [160062]",
        "Kharar [140301]",
        "Zirakpur [140603]",
        "Dera Bassi [140507]",
        "Panchkula Sector 8 [134109]",
        "Panchkula Sector 15 [134113]",
        "Pinjore [134102]",
    ],
    reviewShuffle: 61,
};
const C = DS_CHANDIGARH_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Online Across the Tricity",
        lede: [
            "Join a ",
            k("data science course in Chandigarh"),
            " without crossing the tricity for class. Sessions are live online, so you attend from Mohali, Panchkula or Zirakpur, then build Python, ML and GenAI projects with a mentor.",
        ],
    },
    answer: "The data science course in Chandigarh from Learnbay runs the Data Science and GenAI Program live online for 9 months. It covers Python, SQL, statistics, machine learning, GenAI and BI dashboards. Fees are ₹1,20,000 + GST with no-cost EMI, and you earn course completion and capstone project certificates, plus placement assistance.",
    about: {
        h2: "Data Science Course in Chandigarh: The Short Version",
        intro: ["The tricity has no Learnbay classroom, so the whole program is built for live online study. Whether you attend from Sector 17, Mohali or Panchkula, you leave with three pieces of work:"],
        outcomes: [
            { icon: "zap", title: "An analysis notebook", body: "Data cleaned, explored and explained in Python, so you can walk an interviewer through it." },
            { icon: "cpu", title: "A predictive model", body: "From feature work to evaluation, on a business question in your domain." },
            { icon: "file", title: "An LLM report tool", body: "GenAI that drafts insight summaries from your data, then gets checked for errors." },
        ],
        note: [
            k("Why the tricity:"),
            " Infosys broke ground in March 2026 on a 3.5 lakh sq ft block in Mohali for about 3,000 people, up from close to 1,000 today, with work in cloud and AI (",
            src("Business Today, Mar 2026", INFY),
            ").",
        ],
        careerH2: "Are There Data Science Jobs in Chandigarh and Mohali?",
        career: [
            [
                "Yes, and the count is still growing. Everise is planning a GCC in Mohali that will hire 2,000 people, and Punjab reports ₹1.23 lakh crore of investment proposals since March 2022 (",
                src("The Tribune, Nov 2025", TRIBUNE),
                ").",
            ],
            [
                "On the Chandigarh side, DLF Techpark offers about 7.5 lakh sq ft of offices across six towers inside the Rajiv Gandhi Technology Park (",
                src("DLF", DLF),
                "). Hybrid and remote data roles also widen the field further.",
            ],
        ],
        stats: [
            { value: "3,000", label: "seats in Infosys's new Mohali block" },
            { value: "2,000", label: "planned hires at Everise's Mohali GCC" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Infosys and Everise figures are public market data, not Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Class Timings for Tricity Learners",
        intro: "Weekday or weekend, the syllabus and mentors are the same, so pick by your work schedule. Then, if your shifts change, the 3-year Flexi Pass moves you to a later batch.",
        weekday: ["Four evenings, Monday to Thursday, about 10 hours a week", "Mentor doubt clinics, one to one", "Recordings for any class you miss"],
        weekend: ["Two long mornings, about 8 hours a week", "Group project time with a mentor", "Works when weekdays are busy at the office"],
        third: ["Learn from home anywhere in Chandigarh, Mohali or Panchkula", "Your batch and mentors on the Learnbay app"],
    },
    join: {
        h2: "Steps to Join from the Tricity",
        steps: [
            [k("Book a demo:"), " watch a class in progress, then ask a counsellor anything about fees, EMI or batch times."],
            [k("Check your skills:"), " next, a 10-minute online test maps your gaps against data roles."],
            [k("Profile review:"), " a counsellor builds your plan, and scholarships of up to 25% are also set here."],
            [k("Confirm your batch:"), " pay ₹1,20,000 + GST in one go, or by no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Expect two batch options: Monday to Thursday from 8:00 to 10:30 PM IST, or Saturday and Sunday from 8:00 AM to 12:00 PM IST. Projects still need some extra time each week.",
    },
    why: {
        h2: "Why Choose Learnbay's Data Science Courses in Chandigarh?",
        intro: [
            [
                "Hiring managers ask for proof, so the program is built on projects. If you are comparing ",
                k("data science courses in Chandigarh"),
                ", this one pairs live mentor classes with 8 to 15 industry projects and 2 to 3 capstones.",
            ],
        ],
        cards: [
            { icon: "layers", title: "Project-heavy syllabus", body: "Live industry projects and capstones, each with mentor feedback." },
            { icon: "briefcase", title: "Pick a domain", body: "Electives in BFSI, healthcare, manufacturing, supply chain, HR and marketing." },
            { icon: "chat", title: "Doubts cleared 1:1", body: "Book time with a mentor when a concept does not click." },
            { icon: "infinity", title: "Three years of access", body: "Three years to revisit live classes on the Flexi Pass." },
            { icon: "users", title: "Interview practice", body: "Six 1:1 mock interviews, plus resume and LinkedIn reviews." },
            { icon: "award", title: "Two certificates", body: "Course completion and capstone project certificates." },
        ],
        whoH3: "Who Is This Program Built For?",
        who: [
            { icon: "cpu", title: "Tricity IT teams", body: "Engineers in Mohali and IT Park firms moving toward data work." },
            { icon: "briefcase", title: "Bankers and analysts", body: "BFSI and accounts staff who want models, not only spreadsheets." },
            { icon: "brain", title: "Fresh graduates", body: "Start Python from zero, then lean on extra coding support." },
        ],
        whoMore: [
            "Leading a team already? Learnbay's ",
            link("Data Science and AI for Managers", MANAGERS),
            " program suits you better; more than 300 learners have stepped into data project lead or manager roles after it.",
        ],
        fitH3: "Is It the Right Fit?",
        fit: {
            yes: ["You are fine with school-level maths, or ready to relearn it", "You can give 8-10 hours each week", "You want a portfolio recruiters can open", "You want placement help (needs 6+ months of work experience)"],
            no: ["You only want a certificate", "You prefer self-paced videos", "You want a guaranteed job offer"],
        },
        vsH3: "How Learnbay Differs from a Typical Course",
    },
    domain: {
        h2: "Choosing a Domain Elective",
        intro: ["Your past industry is an asset. Pick the elective closest to it, so your projects speak the language of the employers you target. Electives also follow hiring trends, and a counsellor helps you choose."],
    },
    cert: { h2: "Data Science Certification on Completion", lead: "Finish the projects and assessments first; then you earn both of these:" },
    syllabus: {
        h2: "What the Syllabus Covers",
        intro: "Modules move from Python and statistics through machine learning, GenAI and agents, then BI dashboards, SQL and big data tools.",
        bodies: [
            "Orientation week: meet mentors, install your tools and see which data roles suit tricity employers.",
            "Python from basics to OOP and regex, with NumPy, Pandas, Matplotlib and Seaborn for analysis.",
            "Machine learning foundations: regression, classification, neural networks and NLP, ending with the BERT transformer.",
            "Prompt engineering, Hugging Face models, retrieval-augmented generation, fine-tuning, GANs and VAEs, then image models and Azure OpenAI.",
            "Agent design: core components, AutoGen, CrewAI and LangGraph, protocols like MCP and A2A, no-code builders, safety.",
            "Statistical thinking, hypothesis testing and EDA, then regression, clustering, SVMs, boosting and classical forecasting.",
            "Advanced NLP: word embeddings, BERT, sequence models, text classification and topic modelling, measured properly.",
            "Analytics essentials, Power BI visuals with DAX, and Tableau dashboards built for business audiences.",
            "Write SQL from first queries to analytical work, and model NoSQL data in MongoDB.",
            "Distributed processing with the Hadoop ecosystem and Spark, including its advanced tools.",
        ],
    },
    local: {
        h2: "Data Careers in the Tricity: Employers, Growth and How You Study",
        blocks: [
            { k: "p", r: ["The tricity's data jobs cluster in Mohali's IT corridor and Chandigarh's IT Park, and both are expanding. So you can prepare for them online from any sector of Chandigarh, Mohali or Panchkula."] },
            { k: "h3", t: "Employers and Investments on the Public Record" },
            {
                k: "table",
                caption: "Tech employers and projects in the tricity (public sources; market facts, not Learnbay placements)",
                head: ["Company or site", "What is happening", "Source"],
                rows: [
                    ["Infosys, Mohali", "Groundbreaking in March 2026 on a 3.5 lakh sq ft block for about 3,000 staff, up from close to 1,000; cloud, AI and digital work for BFSI, retail and healthcare clients", [src("Business Today, Mar 2026", INFY)]],
                    ["Infosys, Mohali phases", "Phase I: ₹285.5 crore and 2,500 direct jobs; Phase II: workforce scaling toward 5,000 within five years", [src("The Tribune, Nov 2025", TRIBUNE)]],
                    ["Everise", "Plans a Mohali GCC that will hire 2,000 employees", [src("The Tribune, Nov 2025", TRIBUNE)]],
                    ["Satyam data centre", "An upcoming data centre on a 2-acre campus in Mohali", [src("The Tribune, Nov 2025", TRIBUNE)]],
                    ["DLF Techpark", "About 7.5 lakh sq ft across six towers in the Rajiv Gandhi Technology Park, Chandigarh", [src("DLF", DLF)]],
                ],
            },
            { k: "p", r: ["The two Infosys reports, four months apart, give slightly different numbers. Yet both point the same way: more technology roles in Mohali over the next few years."] },
            { k: "h3", t: "Which Sectors Use Data Science Here" },
            {
                k: "p",
                r: [
                    "Infosys says its Mohali teams serve banking, retail and healthcare clients (",
                    src("Business Today, Mar 2026", INFY),
                    "). Healthcare is growing locally too: Fortis is putting ₹1,000 crore into its Mohali campus (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    ").",
                ],
            },
            { k: "p", r: ["Finance and healthcare are both electives on this program, so you can point your projects at the industries hiring around you."] },
            { k: "p", r: ["Pharma adds a third pillar just across the Himachal border. In fact, Outlook counted nearly 700 pharma companies in the Baddi-Barotiwala-Nalagarh belt, Cipla and Sun Pharma among them (", src("Outlook, Feb 2023", BADDI), ")."] },
            {
                k: "p",
                r: [
                    "Across Punjab, the state reports ₹1.23 lakh crore of investment proposals since March 2022, with potential for 4.7 lakh jobs (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    "). Only some will be data roles, though, so read it as momentum rather than a job count.",
                ],
            },
            { k: "h3", t: "Skills to Prioritise for Tricity Roles" },
            { k: "p", r: ["Not sure where to focus? First match your target role to the modules that matter most for it:"] },
            {
                k: "table",
                caption: "Role targets and where the course covers them",
                head: ["If you are aiming for", "Prioritise these modules", "Show this in your portfolio"],
                rows: [
                    ["Analyst roles in IT services", "Python, SQL, Power BI", "A cleaned dataset and a dashboard that answers one question"],
                    ["Data science in BFSI delivery", "Statistics and ML, ensembles", "A credit or fraud model with explained features"],
                    ["Healthcare analytics", "EDA, classification, NLP", "A patient-flow or claims study on public data"],
                    ["GenAI features in client work", "Generative AI, agentic AI", "A RAG app tested for wrong answers"],
                ],
            },
            { k: "h3", t: "A Week of Study from Mohali or Panchkula" },
            { k: "p", r: ["The commute question disappears, because you study from home. A typical weekend-batch week runs like this:"] },
            {
                k: "ul",
                items: [
                    [k("Weekend mornings:"), " live classes, with time to ask questions as you go."],
                    [k("Two weekday evenings:"), " an hour each on assignments and the week's project task."],
                    [k("Any evening:"), " a 1:1 doubt session booked with a mentor once you need one."],
                    [k("Before the next class:"), " a quick replay of any topic that felt rushed."],
                ],
            },
            { k: "p", r: ["On the weekday batch instead? Then weekends become project time."] },
            { k: "h3", t: "Project Ideas Rooted in the Region" },
            { k: "p", r: ["Capstones follow your elective. So here are directions you could take with public or synthetic data:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Crop yield predictor", body: "Model wheat or paddy yields from public rainfall and soil data." },
                    { icon: "file", title: "Hospital wait-time study", body: "Analyse outpatient flow to find peak hours and staffing gaps." },
                    { icon: "layers", title: "Retail basket analysis", body: "Find product pairings in transaction data for a retail elective." },
                    { icon: "brain", title: "Card fraud flags", body: "Spot unusual transactions with ensembles and anomaly checks." },
                    { icon: "cpu", title: "City traffic board", body: "Visualise traffic or EV charging data in Tableau." },
                    { icon: "rocket", title: "Circular Q&A assistant", body: "A RAG tool that answers questions from long PDF circulars." },
                ],
            },
            { k: "h3", t: "Joining from Across the Tricity" },
            { k: "p", r: ["You can log in from Sector 17, Manimajra or the IT Park side of Chandigarh, from Mohali's Phase 3B2, Phase 7 or industrial area, from Kharar and Zirakpur, or from Panchkula and Pinjore."] },
            { k: "p", r: ["Live further out, in Ambala, Ludhiana or Shimla? You still join the same live batches. A Python-capable laptop and dependable broadband are all the kit required."] },
            { k: "h3", t: "Electives That Line Up with Tricity Industry" },
            { k: "p", r: ["Your elective works best when it points at an industry with local demand. For instance, public reports name four clusters worth knowing:"] },
            {
                k: "table",
                caption: "Tricity sectors in recent news and the elective that fits each (public sources; not Learnbay hiring partners)",
                head: ["Sector", "What the news reports", "Elective that fits"],
                rows: [
                    ["IT services for banks and retailers", ["Infosys Mohali serves BFSI, retail and healthcare clients (", src("Business Today, Mar 2026", INFY), ")"], "BFSI or supply chain"],
                    ["Hospitals", ["Fortis is expanding its Mohali campus with ₹1,000 crore (", src("The Tribune, Nov 2025", TRIBUNE), ")"], "Healthcare"],
                    ["Semiconductors", ["CDIL Semiconductor is expanding its operations (", src("The Tribune, Nov 2025", TRIBUNE), ")"], "Manufacturing"],
                    ["New GCCs", ["Everise plans a Mohali GCC with 2,000 hires (", src("The Tribune, Nov 2025", TRIBUNE), ")"], "Marketing or HR"],
                ],
            },
            { k: "p", r: ["The elective you pick shapes your capstone and the interview stories you can tell. So a counsellor will walk through the options with you before you commit."] },
            { k: "h3", t: "Local Job or Remote Role?" },
            { k: "p", r: ["Tricity learners usually weigh three options: an IT services role in Mohali, a GCC seat as new centres open, or a remote job for a company elsewhere. The course prepares you for all three."] },
            { k: "p", r: ["The difference is in how you present yourself. Mohali services firms look for client-ready SQL and reporting skills. GCCs, by contrast, care about depth in one business domain. Remote employers instead want a portfolio that speaks for itself."] },
            { k: "p", r: ["Decide early which one you are aiming at, because it changes your elective, your capstone and the way your resume is written during Career Service Pro. A counsellor can also help you choose on a short call."] },
            { k: "h3", t: "How Mohali Is Building for Tech Growth" },
            {
                k: "p",
                r: [
                    "Infosys first came to Mohali in 2017. Its Phase I adds 3 lakh sq ft of new space, and Phase II adds another 4.8 lakh sq ft within five years (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The state is also working on the basics: a redesign of Mohali IT City, a new power substation in 12 to 18 months, and an Invest Punjab portal that promises approvals within 45 days (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The same report says the upcoming Satyam data centre supports Mohali's role as a data centre and cloud hub, alongside the STPI ecosystem (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    "). As a result, data centres and cloud work create demand for engineers who handle large datasets.",
                ],
            },
            { k: "h3", t: "Punjab's Wider Investment Pipeline" },
            {
                k: "p",
                r: [
                    "Punjab ran investor roadshows in Delhi, Gurugram, Bengaluru, Hyderabad and Chennai, and reports record interest across IT, GCCs, data centres, semiconductors, healthcare, retail and e-mobility (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Other projects named in the same report include a 140-acre industrial focal point at Jhanjheri and a Phoenix Mall investment of nearly ₹2,000 crore (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    "). Retail and industry both generate data, so both will need analysts.",
                ],
            },
            { k: "h3", t: "Data Centres and the Data Engineer Role" },
            { k: "p", r: ["A data centre on its own employs mostly infrastructure staff. Instead, the data jobs come from the firms that build on that capacity: pipelines, warehouses and models running in the cloud."] },
            { k: "p", r: ["That is the data engineer's territory. So if you enjoy building systems more than presenting findings, lean into the SQL, MongoDB, Hadoop and Spark modules and the cloud deployment work."] },
            { k: "p", r: ["A good capstone here is an end-to-end pipeline: raw files in, cleaned tables out, then a scheduled job and a dashboard on top."] },
            { k: "h3", t: "Healthcare Data in Mohali" },
            {
                k: "p",
                r: [
                    "Fortis is upgrading its Mohali hospital into a tertiary-care complex with a ₹1,000 crore investment (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    "). Larger hospitals, in turn, produce more records, scans and billing data.",
                ],
            },
            { k: "p", r: ["Healthcare analytics covers bed planning, claims, readmission risk and patient feedback. The healthcare elective therefore lets you build projects in this space, but with public or synthetic data, never real patient records."] },
            { k: "h3", t: "The Talent Pool You Will Compete With" },
            {
                k: "p",
                r: [
                    "Mohali's employers draw on a deep graduate supply. The CEO of Netsmartz, quoted by The Tribune, pointed to more than 100 engineering colleges in the region (",
                    src("The Tribune, Nov 2025", TRIBUNE),
                    ").",
                ],
            },
            { k: "p", r: ["That is good for employers but a challenge for you, because a degree alone will not stand out among thousands of fresh engineers each year."] },
            { k: "p", r: ["What does stand out is work experience plus proof. A professional who can show a reviewed model, a working GenAI app and real domain knowledge is a different candidate from a fresher with the same certificate."] },
            { k: "h3", t: "Mapping Your Background to a Tricity Role" },
            {
                k: "table",
                caption: "Common starting points and realistic first targets (illustrative; outcomes depend on you and the market)",
                head: ["Your background", "First role to aim for", "Course focus that bridges the gap"],
                rows: [
                    ["Bank branch or loan processing staff", "Credit or collections analyst", "SQL, logistic regression, BFSI capstone"],
                    ["Hospital billing, lab or pharma sales", "Healthcare data analyst", "EDA, dashboards, healthcare elective"],
                    ["Java, .NET or QA engineer in Mohali", "ML or data engineer", "Model building, Spark, deployment on AWS or Azure"],
                    ["Retail store or e-commerce operations", "Category or pricing analyst", "Forecasting, basket analysis, Power BI"],
                    ["Armed forces or government service", "Operations or planning analyst", "Python from zero, statistics, supply chain elective"],
                ],
            },
            { k: "p", r: ["Not on the list? Then bring your resume to a counsellor call. Most roles map to at least one elective and a sensible first target."] },
            { k: "h3", t: "Checkpoints Across the Nine Months" },
            { k: "p", r: ["Think of the program as five checkpoints, in syllabus order. Timings are approximate, though, and depend on your batch."] },
            {
                k: "ol",
                items: [
                    [k("Around month 1:"), " Python is comfortable, and you can load, clean and chart a real table."],
                    [k("Around month 3:"), " core ML and deep learning are in place, so the GenAI module has a base."],
                    [k("Around month 5:"), " you have built a retrieval app and also a small agent workflow."],
                    [k("Around month 7:"), " statistics, forecasting and text models are tested on project data."],
                    [k("Around month 9:"), " dashboards, SQL, Spark and finally your capstones are finished and reviewed."],
                ],
            },
            { k: "p", r: ["Missed a checkpoint because of work? The 3-year Flexi Pass lets you repeat a module with a later live batch instead of falling behind."] },
            { k: "h3", t: "Decoding a Mohali Job Listing" },
            { k: "p", r: ["Many tricity listings come from services firms working for overseas clients. Still, a few lines tell you most of what the job involves."] },
            {
                k: "ul",
                items: [
                    [k("\"Client-facing\" or \"stakeholder\":"), " you will explain results, so presentation and dashboards matter as much as code."],
                    [k("Shift timing:"), " a US or UK shift is common in client work; check it before applying if your study slot depends on it."],
                    [k("\"Azure\", \"AWS\" or \"Databricks\":"), " the team deploys at scale, so mention your cloud and Spark practice."],
                    [k("\"Gen AI\" or \"LLM\":"), " then be ready to walk through your RAG or agent project in detail."],
                ],
            },
            { k: "h3", t: "What Services and GCC Interviews Usually Test" },
            { k: "p", r: ["Rounds differ by firm, but the pattern is familiar: an online test, a technical round, a manager or client round, then HR."] },
            { k: "p", r: ["The online test often covers aptitude, SQL and Python basics. Technical rounds go deeper into one project, so pick the one you can defend line by line."] },
            { k: "p", r: ["Manager rounds ask how your work changes a business decision. So practise that answer in your mock interviews until it fits in two minutes."] },
            { k: "h3", t: "Staying in the Tricity or Moving Out" },
            { k: "p", r: ["The tricity offers a shorter commute and lower costs than the big metros, and Mohali's tech base is growing. As a result, many learners will reasonably want to stay."] },
            { k: "p", r: ["Moving makes sense when a specific offer is much stronger. Delhi NCR is the nearest large market, but remote roles let you take metro work without leaving home."] },
            { k: "p", r: ["Whichever you choose, the course does not change. You study online either way, and your portfolio goes with you."] },
            { k: "h3", t: "One Learner's Story" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Harpreet, 30, runs billing reports for a private hospital in Panchkula. She takes the weekend batch so weekday evenings stay with her family, and chooses the healthcare elective."] },
            { k: "p", r: ["Her first project tracks outpatient wait times. Next, her capstone predicts no-show appointments from synthetic records, and she presents it in a Tableau view built for a hospital manager."] },
            { k: "p", r: ["She then targets healthcare analyst roles in Mohali and remote health-tech teams, using the mock interviews to rehearse her capstone story."] },
            { k: "h3", t: "If You Choose the Weekday Batch" },
            { k: "p", r: ["The week shown earlier follows the weekend batch. But if your weekends are taken by family or a second job, the weekday batch works like this:"] },
            {
                k: "ul",
                items: [
                    [k("Four weekday nights:"), " class from home in Mohali, Panchkula or Chandigarh, after dinner."],
                    [k("Friday:"), " no class, so just a light review of the week's notebook."],
                    [k("Saturday morning:"), " two or three hours on your project."],
                    [k("Sunday:"), " kept for rest, but with a recording if you missed a night."],
                ],
            },
            { k: "h3", t: "Presenting Your Work to Tricity Recruiters" },
            { k: "p", r: ["Hiring managers in services firms see many similar resumes, so show them work they can open in a minute."] },
            {
                k: "ul",
                items: [
                    ["A GitHub profile with three tidy, documented projects in different areas."],
                    ["One dashboard published as a link or a short video, so nobody needs to install anything."],
                    ["A GenAI demo that shows a question, the retrieved source and the answer."],
                    ["A one-page summary of your capstone that a non-technical manager can follow."],
                ],
            },
            { k: "p", r: ["Your mentors review each project, and Career Service Pro then helps you shape the resume and LinkedIn profile around them."] },
            { k: "h3", t: "The First Four Weeks" },
            { k: "p", r: ["Orientation comes first: meet the mentors, set up Python and decide which roles you are aiming for. Coding begins straight after."] },
            { k: "p", r: ["Most of the work in month one is practice, not theory. Write small scripts every week, even when the class feels easy, so the later ML modules rest on solid ground."] },
            { k: "p", r: ["Stuck on a concept? Book a 1:1 doubt session early, because gaps are easier to close in week three than in month five."] },
            { k: "h3", t: "Common Questions from the Tricity" },
            {
                k: "ul",
                items: [
                    [k("Does Learnbay have a Chandigarh office I can visit?"), " No. Instead, the course runs fully online for tricity learners."],
                    [k("Can I switch batches later?"), " Yes. You can ask for a batch or timing change, and the Flexi Pass also covers three years."],
                    [k("Which elective is most useful locally?"), " BFSI and healthcare line up with the employers in the news, so choose the one closest to your experience."],
                    [k("How much time does it take?"), " Live classes plus a few hours of project work each week."],
                ],
            },
            { k: "h3", t: "Where Tricity Openings Appear" },
            { k: "p", r: ["Services firms, new GCCs and hospitals all advertise differently, so cast a wide net:"] },
            {
                k: "ul",
                items: [
                    ["Set job alerts for Mohali, Chandigarh and Panchkula separately, because listings often name only one."],
                    ["Watch the careers pages of the firms named in the news sections above."],
                    ["Also join local tech meetups and alumni groups of the region's engineering colleges, where referrals circulate."],
                    ["Add remote roles to your search so a thin local week does not stall you."],
                ],
            },
            { k: "h3", t: "Using GenAI Responsibly at Work" },
            { k: "p", r: ["Client firms take data protection seriously. Pasting client data into a public chatbot can break a contract, so learn the safe way first."] },
            { k: "p", r: ["The course teaches ethical use of tools such as ChatGPT, and the GenAI modules also cover enterprise options like Azure OpenAI. Knowing the difference is a point worth making in interviews."] },
            { k: "p", r: ["A simple rule: test prompts on synthetic or public data, and use approved company tools for anything real."] },
            { k: "h3", t: "Could Your Employer Sponsor You?" },
            { k: "p", r: ["Many tricity firms serve clients who now ask for AI and analytics work. If your company does, raise the course with your manager before you pay."] },
            { k: "p", r: ["Frame it around the team's needs, for example a dashboard you could build or a report you could automate. Some employers then fund training or offer a project that doubles as your capstone."] },
            { k: "h3", t: "Learning Alongside Colleagues" },
            { k: "p", r: ["Say two or three people from the same Mohali office join. You can then share notes, test each other before interviews and build a team project around a real internal problem."] },
            { k: "p", r: ["Ask a counsellor how group enrolments are handled, since terms change from time to time."] },
            { k: "h3", t: "Learners Beyond the Tricity" },
            { k: "p", r: ["Ludhiana's manufacturers, Ambala's traders and Shimla's tourism businesses all generate data. So learners from those towns join the same live classes and can aim at Mohali employers or remote teams."] },
            { k: "p", r: ["Still, the question to settle early is the same everywhere: which industry you know, and which role you want next."] },
            { k: "h3", t: "Checklist Before You Pay" },
            {
                k: "ul",
                items: [
                    ["First attend a demo class, then check the slot against your real week, including overtime."],
                    ["Take the skill-gap test so your mentor knows where you start."],
                    ["Pick an elective tied to your current industry, or to the one you want to enter."],
                    ["Decide between full payment and no-cost EMI over 6, 9 or 12 months."],
                    ["Ask about the scholarship review, which can cut up to 25% of the fee."],
                ],
            },
            { k: "note", r: ["Everything in this section is public market data from named sources. So none of it is a Learnbay placement record or a promise of a job."] },
        ],
    },
    genai: {
        h2: "GenAI and Agents Inside the Program",
        body: [
            ["You use LLMs the way data teams now do: prompts, embeddings, retrieval-augmented generation and fine-tuning, with LangChain and LlamaIndex. Safe, ethical use of tools like ChatGPT is also part of it."],
            ["The agent module then covers AutoGen, CrewAI, LangGraph and MCP. New to the topic? Start with ", link("what generative AI is", "/blogs/generative-ai-complete-guide"), "."],
        ],
    },
    tools: { h2: "Data Science Tools and Platforms", lead: "tools across the course, including Excel, Python, Power BI, Tableau, Spark and LLM frameworks, plus deployment on AWS and Azure." },
    placement: {
        h2: "Job Assistance for Tricity Learners",
        lead: ["Over 1,000 Learnbay alumni began working right after the course. Placement help switches on when you score 70% or above in course tasks and exams, and covers:"],
        bullets: ["Six one-to-one mock interviews", "A resume rebuilt around your projects", "A LinkedIn profile review", "Referrals through 350+ hiring partners"],
        jobsH2: "Data Roles Hiring in Chandigarh and Mohali",
        jobsLead: ["Common roles for graduates of the program:"],
        market: [
            { k: "p", r: ["Most local openings sit in Mohali's IT corridor and Chandigarh's IT Park. In short:"] },
            {
                k: "ul",
                items: [
                    [k("Infosys Mohali:"), " a new block for about 3,000 staff, with AI and cloud work (", src("Business Today, Mar 2026", INFY), ")."],
                    [k("Everise:"), " a planned Mohali GCC with 2,000 hires (", src("The Tribune, Nov 2025", TRIBUNE), ")."],
                    [k("IT Park:"), " DLF Techpark's six towers in the Rajiv Gandhi Technology Park (", src("DLF", DLF), ")."],
                ],
            },
        ],
        salaryH3: "Data Science Pay in the Tricity",
        salaryLead: ["Public salary samples for Chandigarh are too small and too old to quote, so here are India-wide ranges by role:"],
        salaryNote: ["Market figures, not Learnbay outcomes. Local offers also vary with experience and employer, and with whether the role is local or remote."],
    },
    projects: {
        h2: "Hands-On Data Science Projects",
        intro: "You work in a project group with a mentor. Choose a capstone that fits your elective and leave with a project certificate.",
        // Samsung Health (Fortis Mohali, Baddi pharma), Amazon reviews (Everise customer-experience GCC), HR analytics (GCC and IT services hiring)
        pick: [0, 2, 1],
        demand: {
            h3: "Data Science Projects Chandigarh and Mohali Employers Hire For",
            lead: [
                "Tricity hiring leans on four things: IT services for banks, hospitals, pharma plants across the Himachal border and new GCCs. So the table below links each one to named employers and to the program project, module or elective that prepares you for it.",
            ],
            caption: "Tricity and Punjab-Himachal industries, who hires and the matching program work (names from the sources below; not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in the tricity or the state", "What you build in the program"],
            rows: [
                [
                    "IT services for banks and insurers",
                    ["Infosys Mohali, which serves BFSI, retail and healthcare clients from a new 3.5 lakh sq ft block for about 3,000 people (", src("Business Today, Mar 2026", INFY), ")"],
                    "BFSI elective: a card fraud or credit model, then Spark jobs from the big data module to score it at volume",
                ],
                [
                    "Pharma manufacturing",
                    ["Cipla, Sun Pharma, Dr Reddy's, Torrent and Glenmark, among nearly 700 companies in the Baddi-Barotiwala-Nalagarh belt (", src("Outlook, Feb 2023", BADDI), ")"],
                    "Healthcare elective, plus hypothesis testing from the Statistics and ML module for batch-quality checks",
                ],
                [
                    "Hospitals",
                    ["Fortis Mohali, with a ₹1,000 crore tertiary-care expansion (", src("The Tribune, Nov 2025", TRIBUNE), ")"],
                    "Samsung Health Monitor App project on activity data, plus a bed or appointment forecast for the healthcare elective",
                ],
                [
                    "Customer-experience GCCs",
                    ["Everise, setting up a Mohali GCC that will hire 2,000 people (", src("The Tribune, Nov 2025", TRIBUNE), ")"],
                    "Amazon Customer Review Analysis project, then the Advanced ML for text module for ticket and chat data",
                ],
                [
                    "Workforce analytics in growing campuses",
                    ["Infosys Mohali, scaling its workforce toward 5,000 in Phase II (", src("The Tribune, Nov 2025", TRIBUNE), ")"],
                    "HR Analytics project on employee performance data, with the HR elective",
                ],
                [
                    "Semiconductors and data centres",
                    ["CDIL Semiconductor, expanding, and the upcoming Satyam data centre on a 2-acre Mohali campus (", src("The Tribune, Nov 2025", TRIBUNE), ")"],
                    "Manufacturing elective, plus SQL, MongoDB and Hadoop work for pipeline and yield data",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Business Today, 13 Mar 2026", INFY),
                "; ",
                src("The Tribune, 21 Nov 2025", TRIBUNE),
                "; ",
                src("Outlook, Feb 2023 (updated Jan 2024)", BADDI),
                ". Company names show where demand sits, not a vacancy list; check current openings on each careers page.",
            ],
        },
    },
    centre: {
        h2: "Studying Online from the Tricity",
        body: [
            ["Learnbay has no centre in Chandigarh, Mohali or Panchkula. Instead, the full program is live online: classes, project reviews and mock interviews."],
            ["Each session is recorded. Mentors and classmates are also a message away on the Learnbay app, and you can request a different batch or mentor if needed."],
            ["The closest Learnbay lab is in Noida Sector 3, Delhi NCR. Details are on the ", link("Data Science Course in Noida", NOIDA), " page."],
        ],
    },
    guidesIntro: "Weighing up options from the tricity? These guides help you compare programs, plan a learning path and see what employers ask for.",
    faq: [
        {
            q: "How much does a data science course in Chandigarh cost?",
            a: "Learnbay charges ₹1,20,000 + GST for the 9-month program, the same in every city. No-cost EMI over 6, 9 or 12 months is available, and scholarships of up to 25% depend on a profile review.",
        },
        {
            q: "Is there an offline Learnbay data science institute in Chandigarh?",
            a: "No. Learnbay has no classroom in the tricity; the program is fully live online. If you want to visit a lab, the nearest one is in Noida Sector 3.",
        },
        {
            q: "Can learners from Mohali and Panchkula join?",
            a: "Yes. Every class is online, so it makes no difference whether you live in Mohali, Panchkula, Zirakpur or Kharar. You only need a laptop and a stable connection.",
        },
        {
            q: "Which companies hire data professionals in Mohali?",
            a: "Infosys is expanding its Mohali centre to about 3,000 staff (Business Today, March 2026), and Everise plans a GCC there with 2,000 hires (The Tribune, November 2025). Remote roles add more options.",
        },
        {
            q: "How big is the data science job market in Chandigarh?",
            a: "Growing, but smaller than the metros. Mohali's IT corridor is expanding, and Punjab reports ₹1.23 lakh crore of investment proposals since 2022. Hybrid and remote roles with teams elsewhere also widen the options.",
        },
        {
            q: "Which data science projects help with tricity employers?",
            a: "Pick the industry first. For example, a fraud or credit model suits Infosys Mohali's banking clients, a health-data project suits Fortis and the Baddi pharma belt, and review or chat analysis suits customer-experience GCCs such as Everise. The program's Samsung Health, Amazon review and HR analytics briefs cover these.",
        },
        {
            q: "Are weekend data science classes available for working people in Chandigarh?",
            a: "Yes. Weekend batches meet Saturday and Sunday, 8:00 AM to 12:00 PM IST. Weekday batches meet Monday to Thursday evenings, 8:00 to 10:30 PM IST.",
        },
        {
            q: "What do data scientists earn in Chandigarh?",
            a: "Public samples for the city are too small to quote reliably. India-wide, Taggd puts data scientists at ₹4-28.9 LPA, averaging ₹10-15 LPA (November 2025). Experience, domain and the employer will shape any offer.",
        },
    ],
    faqLabel: "Data Science Course in Chandigarh",
    faqSub: "For learners in Chandigarh, Mohali and Panchkula: fees, online study, employers and pay",
    courseDescription: "A 9-month data science program streamed live to Chandigarh, Mohali and Panchkula: Python, statistics, ML, generative AI, agents, BI and Hadoop or Spark work, 8 to 15 industry projects, course completion and capstone certificates, placement assistance.",
    closing: {
        title: "Find your data skill gap in 10 minutes.",
        body: "Take a quick online test against the roles open to tricity learners. Would you rather speak to someone? Call or WhatsApp our team.",
        related: ["Still comparing? See ", link("the best data science courses in India, compared", "/blogs/best-data-science-course-in-india"), "."],
    },
    areasLede: "From Sector 17 to Zirakpur and Pinjore, any tricity address works for the live online batches.",
    sources: [
        `${INFY} | Infosys Mohali: groundbreaking 12 Mar 2026, ~3.5 lakh sq ft, ~3,000 employees, close to 1,000 today; BFSI, retail, healthcare clients; cloud, AI (13 Mar 2026) | 9 Dec 2026`,
        `${TRIBUNE} | Infosys Phase I ₹285.5 cr, 2,500 direct jobs, Phase II toward 5,000; Everise GCC 2,000 hires; Satyam data centre 2 acres; Fortis ₹1,000 cr; CDIL Semiconductor expanding; Infosys in Mohali since 2017, Phase I 3 lakh sq ft, Phase II 4.8 lakh sq ft; Mohali IT City redesign; substation in 12-18 months; Invest Punjab approvals within 45 days; Satyam data centre supports cloud-hub role; Netsmartz CEO: 100+ engineering colleges in region; roadshows in Delhi, Gurugram, Bengaluru, Hyderabad, Chennai; record interest across IT, GCCs, data centres, semiconductors, healthcare, retail, e-mobility; Jhanjheri 140-acre focal point; Phoenix Mall ~₹2,000 cr; Fortis tertiary-care upgrade; Punjab ₹1.23 lakh cr proposals since Mar 2022, 4.7 lakh jobs potential (21 Nov 2025) | 9 Dec 2026`,
        `${DLF} | DLF Techpark in Rajiv Gandhi Technology Park, ~7.5 lakh sq ft, 6 towers | 9 Dec 2026`,
        "https://in.indeed.com/career/data-scientist/salaries/Chandigarh--Chandigarh | ₹2,81,359, 9 salaries, Mar 2024: too thin and dated, not used | 9 Dec 2026",
        "PIN codes: bankbazaar.com Mohali list (Phase 7 160062, Phase 3B2 / Industrial Area 160055, Kharar 140301, Zirakpur 140603, Dera Bassi 140507); search results for Sector 17 160017, Manimajra 160101, Panchkula Sector 8 134109, Sector 15 134113, Pinjore 134102 | 9 Dec 2026",
        "Taggd salary table: from course-ds.ts",
        `${INFY} | re-read: Infosys Mohali ~350,000 sq ft, ~3,000 people, close to 1,000 today; BFSI, retail, healthcare clients; cloud, AI | 10 Dec 2026`,
        `${TRIBUNE} | re-read: Infosys Phase II toward 5,000; Everise GCC 2,000; Fortis ₹1,000 cr; CDIL expanding; Satyam data centre 2 acres; no banks named | 10 Dec 2026`,
        `${BADDI} | Outlook (12 Feb 2023, updated 18 Jan 2024): nearly 700 pharma companies in Baddi-Barotiwala-Nalagarh; names Dr Reddy, Torrent, Alkem, Cipla, Sun Pharma, Unichem, Glenmark, USV | 10 Dec 2026`,
    ],
};
export const applyChandigarhDs = (d) => buildCourseCity(noIbmBase(d), NO_IBM_DS_COURSE, C, COPY, { borrowed: true });
