import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in the UK: the LIVE URL /datascience/uk/data-science-course-training-in-uk, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST: the page states
 * the batch times in UK time (GMT, and BST in summer), makes no classroom or lab claim in the UK, and shows the INR fee
 * with a USD / GBP conversion tab (client rule, 4 Dec 2026). The live page's "$1700" fee figure stays (listedFee).
 * Sells the Data Science and GenAI Program (course-ds.ts); partner: IBM only (client, 10 Dec 2026). Keyword: the UK
 * searches "data science course uk" (Semrush UK, 170/mo; plan 1.3) more than "... in uk" (20/mo), so the title leads
 * with "Data Science Course UK" and the H1 reads "Data Science Course in the UK".
 *
 * Live claims (data/datascience__uk__data-science-course-training-in-uk.json, read 10 Dec 2026)
 * CARRIED
 * - IBM certification, "dual certification from IBM (course completion and project)": kit cert list (IBM course
 *   completion + capstone project certificate).
 * - GenAI-rich syllabus; Python, SQL, statistics, Excel, Power BI, Tableau, big data, ML, NLP, deep learning: syllabus.
 * - Domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain): kept by the kit from the live list.
 * - Six months of prior experience to choose domains / for placement support: fit list, FAQ.
 * - Career Service Pro: 70% in assessments, six mock interviews, resume build-up, LinkedIn review: placement.
 * - 1000+ alumni started working after the course; 300+ moved to project lead / manager after the Managers program.
 * - No prerequisites beyond basic maths and statistics; special classes for non-IT learners: who, FAQ.
 * - Backup classes in other batches, batch change, mentor change on request, group projects with a project mentor,
 *   BYOP: modes, centre section, projects intro.
 * - $1700 fee figure: kept beside the INR fee (country.listedFee), as a one-time payment by internet banking or card.
 * LEFT OUT
 * - "Best" in title and H1: no superlatives (brief).
 * - "£59,431 average in London; £88,334 for a Lead Data Scientist": no source on the page; replaced with sourced
 *   figures (ITJobsWatch, Levels.fyi, National Careers Service, all read 10 Dec 2026). FLAG
 * - "Bureau of Labor Statistics: 35% rise by 2032": a US statistic, not the UK; replaced with UK government data.
 * - "Classroom and online modes", hybrid classroom projects: Learnbay has no centre in the UK.
 * - "100% job and placement support", "job calls from MNCs in the UK and overseas", "450+ partners": not verifiable for
 *   the UK; the page states the Learnbay-wide 350+ hiring partners and says no UK placement is claimed. FLAG
 * - Job support "three years" and "1 year" (the live page says both): left out until the client confirms. FLAG
 * - No-cost EMI up to 9 months, interest-free loan with Aadhaar, PAN and payslips (Indian documents), 15-20% early-bird
 *   scholarship, group discount: the live fee block is a one-time payment; up to 25% scholarship on profile review is
 *   kept. FLAG whether EMI or group discounts apply to UK learners.
 * - "R" and "Data Structures and Algorithms": not in the program's current module list.
 * - "Employers across MNCs in Austin": a copy error on the live UK page.
 * - The list of four programs and the "9-13 months" duration: other programs; this page sells the 9-month program.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// National Careers Service (gov.uk), Data scientist job profile, read 10 Dec 2026: starter £32,000, experienced £83,000;
// 37-39 hours a week; routes: degree or postgraduate conversion, Level 6 degree apprenticeship (2-3 years), direct
// application, Civil Service Fast Stream; employers: NHS, financial and professional services, IT, retail, government
const NCS = "https://nationalcareers.service.gov.uk/job-profiles/data-scientist";
// ITJobsWatch, Data Scientist, 6 months to 10 Dec 2026: UK median £80,000 (£70,000 a year earlier), 690 permanent ads,
// 10th £55,000, 90th £100,000; London median £90,000 (273 ads); UK excl. London £78,344 (404); North of England £83,774
// (129); South East £90,000 (107)
const ITJW_DS = "https://www.itjobswatch.co.uk/jobs/uk/data%20scientist.do";
// ITJobsWatch, Data Analyst: median £57,250 (£42,500 a year earlier), 1,029 ads, London £65,000
const ITJW_DA = "https://www.itjobswatch.co.uk/jobs/uk/data%20analyst.do";
// ITJobsWatch, Data Engineer: median £70,000 (unchanged), 2,301 ads, London £75,000
const ITJW_DE = "https://www.itjobswatch.co.uk/jobs/uk/data%20engineer.do";
// ITJobsWatch, Machine Learning Engineer: median £70,000 (£75,000 a year earlier), 103 ads, London £65,000
const ITJW_ML = "https://www.itjobswatch.co.uk/jobs/uk/machine%20learning%20engineer.do";
// ITJobsWatch job search, Data Scientist jobs in the UK, read 10 Dec 2026: 430 ads; Trainline (London), Naimuri
// (Salford Quays), Zonda / CoStar Group (Glasgow), Jumping Rivers (Newcastle), a major government agency in Cardiff via
// Michael Page (£45,000-£50,000), SC-cleared role in Corsham via Sanderson Government and Defence (£60,000-£75,000), DV
// cleared contract £600-£700/day, Lead Data Scientist in Leeds via Michael Page (£80,000-£95,000), remote UK roles
const ITJW_ADS = "https://www.itjobswatch.co.uk/find/Data-Scientist-jobs-in-the-UK";
// Levels.fyi, Data Scientist, UK, updated 9 Dec 2026: median total pay £86,208 (370 reports); 25th £59,525, 75th
// £115,503; London £94,002; top-paying: Meta, JPMorgan Chase, Google, Expedia Group, Lloyds Banking Group
const LEVELS_DS = "https://www.levels.fyi/t/data-scientist/locations/united-kingdom";
// Levels.fyi, Data Analyst, UK, updated 9 Dec 2026: median £51,991 (110 reports); Wise, Bloomberg, Revolut, HSBC listed
const LEVELS_DA = "https://www.levels.fyi/t/data-analyst/locations/united-kingdom";
// DCMS, Quantifying the UK data skills gap, 18 May 2021: 178,000-234,000 data roles to fill; 48% of businesses recruiting
// for data roles; 46% struggled to recruit for data skills over two years
const SKILLS_GAP = "https://www.gov.uk/government/publications/quantifying-the-uk-data-skills-gap/quantifying-the-uk-data-skills-gap-full-report";
// DSIT, AI Opportunities Action Plan, 13 Jan 2025: train tens of thousands of AI professionals by 2030; 46,000 AI-relevant
// graduates in 2022; 22% of people in AI and data science are women; AI could add £400 billion to the economy by 2030
const AI_PLAN = "https://www.gov.uk/government/publications/ai-opportunities-action-plan/ai-opportunities-action-plan";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_UK_COUNTRY = {
    course: "ds",
    place: "uk",
    slug: "data-science-course-training-in-uk",
    city: "the UK",
    key: "uk",
    locality: "London",
    region: "England",
    centre: null,
    title: "Data Science Course UK - Live Online with IBM - Learnbay",
    description: "Data science course UK learners take live online: 9 months of Python, ML, GenAI and real projects, with IBM certificates. ₹1,20,000 + GST, charged in INR.",
    ogDescription: "A live online data science program for UK professionals: Python, statistics, machine learning, GenAI and dashboards over 9 months, domain projects, IBM certificates and the fee in INR with a GBP estimate.",
    keywords: ["data science course UK", "data science course in UK", "online data science course UK", "data science training UK", "data science course fees UK"],
    updated: "2026-12-10",
    h1: "Data Science Course in the UK",
    h1Span: "Live Online for UK Professionals",
    reviewShuffle: 101,
    country: {
        name: "United Kingdom",
        currencies: ["USD", "GBP"],
        zone: {
            label: "UK time",
            weekday: "2:30 - 5:00 PM GMT",
            weekend: "2:30 - 6:30 AM GMT",
            note: "Times shown are GMT (late October to late March). During British Summer Time every class is one hour later: 3:30 - 6:00 PM on weekdays and 3:30 - 7:30 AM at weekends.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_UK_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for the UK",
        lede: [
            "This ",
            k("data science course"),
            " brings UK learners into live classes run from India. You learn Python, SQL, statistics, machine learning and GenAI with a mentor, then show it in projects a UK hiring panel can test.",
        ],
    },
    answer: "Learnbay's data science course for UK learners is the Data Science and GenAI Program: 9 months of live online classes in Python, statistics, machine learning, GenAI and Power BI. Weekday classes run 2:30 to 5:00 PM GMT. The fee is ₹1,20,000 + GST, charged in INR, and you earn IBM certificates.",
    about: {
        h2: "Data Science Course in the UK: Program at a Glance",
        intro: [
            "Learnbay has no UK campus, so the whole course runs live online. That still means real teaching: a mentor, a batch of 25, and work that gets reviewed. By the final month you should have three things to show:",
        ],
        outcomes: [
            { icon: "layers", title: "A stakeholder dashboard", body: "Power BI on data you cleaned yourself in Python and SQL." },
            { icon: "brain", title: "A model you can defend", body: "Trained, tested and explained in plain English for a manager." },
            { icon: "rocket", title: "A small GenAI tool", body: "A RAG assistant that answers questions from real documents." },
        ],
        note: [
            k("UK context:"),
            " a UK government study found that 46% of businesses had struggled to recruit for roles that need data skills (",
            src("DCMS, May 2021", SKILLS_GAP),
            ").",
        ],
        careerH2: "Is Data Science Still a Good Career in the UK?",
        career: [
            [
                "Yes, though the bar is higher than it was. Advertised pay has held up: the median UK data scientist advert offered £80,000 in the six months to December 2026, up from £70,000 a year earlier (",
                src("ITJobsWatch, Dec 2026", ITJW_DS),
                ").",
            ],
            [
                "Volume is the harder part. That same window logged 690 permanent data scientist adverts, so employers can be choosy. As a result, a portfolio and a clear domain story matter more than a certificate alone.",
            ],
        ],
        stats: [
            { value: "£80,000", label: "median UK data scientist advert (6 months to Dec 2026)" },
            { value: "46%", label: "UK firms that struggled to hire data skills (2021)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The first two figures describe the UK market, so they are not Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options in UK Time",
        intro: "Both batches share one syllabus and one mentor team. Because India is 5 hours 30 minutes ahead of GMT, the weekday batch falls in a UK afternoon and the weekend batch in the early morning. So pick the slot your week can really hold.",
        weekday: ["Monday to Thursday afternoons, about 10 live hours a week", "Suits part-time staff, shift workers and flexible contracts", "Backup classes in another batch if you miss one"],
        weekend: ["Saturday and Sunday before breakfast, about 8 live hours a week", "Keeps your whole UK working week clear", "Project time with your mentor group"],
        third: ["Every class, review and mock interview reaches you online in the UK", "Ask to change your batch, timing or mentor"],
    },
    join: {
        h2: "Enrolling from the UK: Step by Step",
        steps: [
            [k("Talk to a counsellor:"), " by call or WhatsApp, about the syllabus, the INR fee and whether a batch fits UK hours."],
            [k("Take the skill-gap test:"), " ten minutes online, so you know your starting point."],
            [k("Get your profile reviewed:"), " it shapes your plan and any scholarship of up to 25%."],
            [k("Reserve a seat:"), " the fee is ₹1,20,000 + GST, paid once by internet banking or card. First, check today's GBP estimate in the fee section."],
        ],
        hours: "Weekday classes run 2:30 to 5:00 PM GMT, Monday to Thursday. Weekend classes run 2:30 to 6:30 AM GMT on Saturday and Sunday. In summer, add one hour to both. Also keep some weekly time for project work.",
    },
    why: {
        h2: "Why Learn Data Science with Learnbay from the UK?",
        intro: [
            [
                "Because you get live teaching and reviewed projects, not a video library. This ",
                k("online data science course"),
                " runs 8 to 15 live industry projects and 2 to 3 capstones, and each one is checked by a mentor.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Projects with feedback", body: "Group projects under a project mentor, plus capstones in your field." },
            { icon: "layers", title: "Domain electives", body: "BFSI, healthcare, retail supply chain, manufacturing, HR or marketing." },
            { icon: "users", title: "25 seats per batch", body: "A small batch, so your questions get answered in class." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Rejoin a later live batch whenever a module needs a second pass." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six 1:1 mock interviews, resume work and LinkedIn review." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate and a capstone certificate." },
        ],
        whoH3: "Who Joins from the UK?",
        who: [
            { icon: "cpu", title: "Analysts and developers", body: "People who already code or query data and want models and GenAI." },
            { icon: "briefcase", title: "Finance and public sector staff", body: "Report owners in banks, councils or the NHS who want deeper analysis." },
            { icon: "brain", title: "Career changers", body: "Graduates from any subject; coding starts at zero, with extra classes." },
        ],
        whoMore: [
            "Already lead people and want to steer data work, not code it? Then look at ",
            link("Data Science and AI for Managers", MANAGERS),
            " instead. After that program, 300+ learners stepped into data science project lead or manager jobs.",
        ],
        fitH3: "A Quick Fit Check for UK Learners",
        fit: {
            yes: ["A UK afternoon or a very early weekend slot works for you", "You can give 8-10 hours a week", "You want a portfolio, not only a certificate", "You have 6+ months of work experience (for placement support)"],
            no: ["You need a UK degree or a university credential", "You want in-person classes in the UK", "You expect a job guarantee"],
        },
        vsH3: "How Learnbay Differs from Most Online Courses",
    },
    domain: {
        h2: "Picking a Sector Elective as a UK Learner",
        intro: ["Choose the sector you already know. A finance analyst gains most from BFSI, while someone from an NHS trust may pick healthcare. That way your capstone speaks the language of your next interview. A counsellor helps you decide, 1:1."],
    },
    cert: { h2: "Certificates You Earn from the UK", lead: "Two certificates, issued online and the same for every learner, wherever you study:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "Ten modules run from Python basics through statistics, machine learning and GenAI to dashboards, databases and Spark. Open any module to see its chapters.",
        bodies: [
            "Meet the mentors, set up your tools and map UK data roles, from analyst to data scientist.",
            "Python from the first line: functions, OOP and regex, then Pandas tables and clear charts.",
            "How models learn: regression, classification, neural networks and language models up to BERT.",
            "Prompt design, LLMs, Hugging Face, RAG with LangChain, fine-tuning and LLMOps on Azure OpenAI.",
            "Agents with AutoGen, CrewAI and LangGraph that plan, call tools and connect through MCP.",
            "Probability, sampling, hypothesis tests and EDA, then the models UK interviews test, up to forecasting.",
            "Text data: cleaning, embeddings, transformers, topic models and how to score an NLP model.",
            "Excel analysis, then Power BI with DAX and Tableau reports a busy manager can read.",
            "SQL from joins to window functions, then MongoDB for data that does not fit in tables.",
            "Hadoop and Spark for data too large for one laptop, as in retail and telecom work.",
        ],
    },
    local: {
        h2: "The UK's Data Science Scene: Jobs, Pay and Your Week",
        blocks: [
            { k: "p", r: ["You can retrain for UK data roles without a university year. However, you need to be clear-eyed about time zones, hiring volume and what UK panels test. This section sets out each one, with sources."] },
            { k: "h3", t: "How Big Is the UK Need for Data Skills?" },
            { k: "p", r: ["The best national estimate is still the government's own. It counted between 178,000 and 234,000 data roles that UK employers were trying to fill (", src("DCMS, May 2021", SKILLS_GAP), ")."] },
            {
                k: "table",
                caption: "The UK data skills gap in four numbers (DCMS study, published May 2021; market facts, not Learnbay results)",
                head: ["Measure", "Figure"],
                rows: [
                    ["Data roles employers were trying to fill", "178,000 to 234,000"],
                    ["Businesses recruiting for data roles", "48%"],
                    ["Businesses that struggled to recruit data skills", "46%"],
                    ["Sector that rated data skills most important", "Manufacturing, at 91%"],
                ],
            },
            { k: "p", r: ["The study is from 2021, so treat the totals as a scale marker, not today's count. Still, the pattern holds: most of the need sits inside ordinary firms, not only in tech companies."] },
            { k: "h3", t: "Who Is Advertising Data Scientist Roles Right Now" },
            { k: "p", r: ["On 10 December 2026 one UK job board listed 430 data scientist jobs (", src("ITJobsWatch, Dec 2026", ITJW_ADS), "). The first page alone shows how mixed the market is:"] },
            {
                k: "table",
                caption: "A sample of UK data scientist adverts on 10 Dec 2026 (employers and recruiters as named in the ads; not Learnbay hiring partners)",
                head: ["Employer or recruiter", "Where", "What the ad shows"],
                rows: [
                    ["Trainline", "London", "Data scientist, travel booking platform"],
                    ["Naimuri", "Salford Quays", "Senior data scientist"],
                    ["Zonda (CoStar Group)", "Glasgow", "Data scientist II, property data"],
                    ["Jumping Rivers", "Newcastle", "Data scientist, data consultancy"],
                    ["Major government agency, via Michael Page", "Cardiff", "Data scientist, £45,000 to £50,000"],
                    ["Lead role, via Michael Page", "Leeds", "Lead data scientist, £80,000 to £95,000"],
                ],
            },
            { k: "p", r: ["Notice the spread. Travel, property, consulting and the public sector all hire, and many roles sit outside London. So you do not need to aim at one city or one industry."] },
            { k: "h3", t: "London Is Not the Whole Market" },
            { k: "p", r: ["In the six months to 10 December 2026, 404 of the data scientist adverts were outside London, against 273 inside it (", src("ITJobsWatch, Dec 2026", ITJW_DS), ")."] },
            {
                k: "table",
                caption: "Data scientist adverts and median advertised pay by UK region, 6 months to 10 Dec 2026 (ITJobsWatch)",
                head: ["Region", "Adverts", "Median advertised pay"],
                rows: [
                    ["London", "273", "£90,000"],
                    ["UK excluding London", "404", "£78,344"],
                    ["North of England", "129", "£83,774"],
                    ["South East", "107", "£90,000"],
                ],
            },
            { k: "p", r: ["Advertised pay is not the same as pay received. Also, only ads with a stated salary count. Even so, the table shows that strong roles exist in Manchester, Leeds and Newcastle, not just the capital."] },
            { k: "h3", t: "What the AI Opportunities Action Plan Signals" },
            { k: "p", r: ["The government's January 2025 plan aims to train tens of thousands of extra AI professionals by 2030. It also estimates that AI adoption could add £400 billion to the economy by then (", src("DSIT, Jan 2025", AI_PLAN), ")."] },
            { k: "p", r: ["Two more figures from the same plan are worth knowing. The UK produced 46,000 graduates from AI-relevant courses in 2022, and only 22% of people working in AI and data science are women (", src("DSIT, Jan 2025", AI_PLAN), ")."] },
            { k: "p", r: ["For a learner, that means competition from new graduates, but also a stated push to widen who works in data. A practical portfolio is how a career changer stands out next to a fresh degree."] },
            { k: "h3", t: "The Honest Time-Zone Picture" },
            { k: "p", r: ["Classes are set in India Standard Time, which does not change. The UK moves its clocks, so your local class time shifts by an hour twice a year:"] },
            {
                k: "table",
                caption: "Learnbay batch times converted to UK time",
                head: ["Batch", "India (IST)", "UK in winter (GMT)", "UK in summer (BST)"],
                rows: [
                    ["Weekday, Monday to Thursday", "8:00 - 10:30 PM", "2:30 - 5:00 PM", "3:30 - 6:00 PM"],
                    ["Weekend, Saturday and Sunday", "8:00 AM - 12:00 PM", "2:30 - 6:30 AM", "3:30 - 7:30 AM"],
                ],
            },
            { k: "p", r: ["Be honest with yourself here. The weekday slot overlaps a standard UK office day, and the weekend slot starts before dawn. So this course suits some UK learners far better than others."] },
            { k: "h3", t: "Who These Hours Actually Suit" },
            {
                k: "ul",
                items: [
                    [k("Part-time and compressed-hours staff:"), " a spare afternoon is rare, but a four-day week or a 9-to-2 contract often leaves one."],
                    [k("Shift workers:"), " hospital, airport and contact-centre rotas often leave weekday afternoons open."],
                    [k("Early risers:"), " the weekend batch ends by 6:30 AM in winter, before family plans begin."],
                    [k("People between roles:"), " a full-time study block for nine months, with mentor contact every week."],
                ],
            },
            { k: "p", r: ["If none of these is you, that is useful to know before you pay. Ask a counsellor whether a different batch time is planned; then decide."] },
            { k: "h3", t: "Three Week Plans That Work from the UK" },
            { k: "p", r: [k("Plan A, the four-day week:"), " take Monday to Thursday afternoons for class, and then use Friday morning for project work and doubt sessions."] },
            { k: "p", r: [k("Plan B, the weekend riser:"), " join Saturday and Sunday at 2:30 AM GMT, sleep a little after, and then spend two weekday evenings on assignments."] },
            { k: "p", r: [k("Plan C, the shift rota:"), " take weekday afternoons on rest days, and swap to backup classes in another batch when a shift clashes."] },
            { k: "p", r: ["Whichever plan you choose, also block the time in your calendar for the first month. If it holds for four weeks, it will usually hold for nine months."] },
            { k: "h3", t: "From Your Current UK Job to a Data Role" },
            { k: "p", r: ["Most UK learners already hold part of the skill set. This table shows typical starting points; the paths are illustrations, not promised results."] },
            {
                k: "table",
                caption: "Common starting points for UK learners (examples of direction only; outcomes vary)",
                head: ["Your job today", "A sensible first target", "Course parts to lean on"],
                rows: [
                    ["Excel or MIS reporting in finance", "Data analyst", "SQL, Python, Power BI with DAX"],
                    ["NHS or council performance analyst", "Healthcare data analyst", "Statistics, forecasting, healthcare elective"],
                    ["Software engineer or QA", "Data engineer or ML engineer", "Spark, model tuning, deployment practice"],
                    ["Retail or e-commerce merchandiser", "Commercial or pricing analyst", "Regression, segmentation, review mining"],
                    ["Marketing executive", "Marketing analyst", "A/B testing, clustering, dashboards"],
                    ["Recent graduate in any subject", "Junior data analyst", "Python from zero and two portfolio projects"],
                ],
            },
            { k: "h3", t: "Nine Months, Module by Module" },
            { k: "p", r: ["Each batch issues its own calendar, so read these bands as rough guides. Still, they show when each skill arrives, which helps you plan holidays around the heavier months."] },
            {
                k: "table",
                caption: "When each skill lands, roughly (bands are estimates; your batch calendar decides)",
                head: ["About when", "Module block", "Proof you could share"],
                rows: [
                    ["Month 1", "Induction, Python for GenAI", "Scripts that tidy a real public dataset"],
                    ["Months 2-3", "Foundation for GenAI", "A churn classifier for a UK subscription box"],
                    ["Months 3-4", "Generative AI", "A RAG helper over public GOV.UK guidance"],
                    ["Month 5", "Agentic AI", "A small agent that calls tools"],
                    ["Months 6-7", "Statistics and ML, text analytics", "A tested forecast and an NLP notebook"],
                    ["Months 8-9", "BI, SQL and MongoDB, Spark, capstones", "A Power BI report plus a capstone in your chosen sector"],
                ],
            },
            { k: "h3", t: "How to Read a UK Data Scientist Advert" },
            { k: "p", r: ["UK adverts pack a lot into a few lines. Read past the title and check these points first:"] },
            {
                k: "ul",
                items: [
                    [k("Salary band:"), " many ads state a range. A wide one often means the employer will hire at two levels."],
                    [k("Hybrid pattern:"), " \"two days in the office\" tells you where you must live, even if most work is remote."],
                    [k("Security clearance:"), " some government and defence roles ask for SC or DV clearance (", src("ITJobsWatch, Dec 2026", ITJW_ADS), "). Check that requirement before you apply."],
                    [k("Stack line:"), " SQL and Power BI point to analyst work; Python, scikit-learn and cloud point to data science."],
                ],
            },
            { k: "p", r: ["Collect five adverts you like and mark each skill. Then compare them with the module list. In practice, two or three skills will repeat in every ad, and those deserve extra practice."] },
            { k: "h3", t: "Interview Practice for UK Panels" },
            { k: "p", r: ["UK data interviews often mix three parts: a competency round, a technical exercise and a stakeholder conversation."] },
            {
                k: "ol",
                items: [
                    ["Prepare two competency stories in the STAR shape: situation, task, action, result."],
                    ["Practise a timed take-home task, then explain your choices in ten minutes."],
                    ["Practise joins, window functions and grouping in timed SQL drills."],
                    ["Pitch one model to a busy line manager, leading with money or time saved."],
                ],
            },
            { k: "p", r: ["Career Service Pro gives you six 1:1 mock interviews. Use them to drill each round, so the real panel holds fewer surprises."] },
            { k: "h3", t: "Course, Degree or Apprenticeship?" },
            { k: "p", r: ["The UK has several routes into data science. The National Careers Service lists a degree or postgraduate conversion course, a Level 6 degree apprenticeship of 2 to 3 years, direct application and the Civil Service Fast Stream (", src("National Careers Service, Dec 2026", NCS), ")."] },
            { k: "p", r: ["This course fits the direct-application route. It does not award a degree. Instead, it gives you skills, mentor-reviewed projects and IBM certificates, which you then show to employers."] },
            { k: "p", r: ["So if a target employer insists on a degree, a conversion master's may suit you better. If it hires on evidence of work, a portfolio is your strongest card."] },
            { k: "h3", t: "What UK Data Work Pays" },
            { k: "p", r: ["Pay depends on level, sector and region, and sources measure it differently. Three public views:"] },
            {
                k: "ul",
                items: [
                    [k("Government careers profile:"), " £32,000 for a starter and £83,000 when experienced (", src("National Careers Service, Dec 2026", NCS), ")."],
                    [k("Self-reported total pay:"), " a median of £86,208 across 370 data scientist reports, with London at £94,002 (", src("Levels.fyi, Dec 2026", LEVELS_DS), ")."],
                    [k("Data analysts:"), " a median of £51,991 in total pay across 110 reports (", src("Levels.fyi, Dec 2026", LEVELS_DA), ")."],
                ],
            },
            { k: "p", r: ["Levels.fyi leans toward large tech and finance firms, so its numbers run high. The government starter figure is a safer guide for a first data role."] },
            { k: "h3", t: "Project Ideas with a UK Angle" },
            { k: "p", r: ["Your capstone can follow your elective. These directions use public or synthetic data; they are suggestions, not past learner projects:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Rail delay predictor", body: "Model delays from timetable and weather data, then chart the worst routes." },
                    { icon: "layers", title: "House price explainer", body: "A regression on public sale records, with the drivers shown in Power BI." },
                    { icon: "file", title: "Credit risk scorecard", body: "A BFSI classification model with features a risk team can follow." },
                    { icon: "brain", title: "Hospital demand forecast", body: "Forecast admissions by season for a healthcare elective capstone." },
                    { icon: "cpu", title: "Energy use clusters", body: "Group households by usage pattern to plan tariffs or advice." },
                    { icon: "rocket", title: "Policy document assistant", body: "A RAG tool that answers questions from public guidance." },
                ],
            },
            { k: "h3", t: "Before You Enroll: A UK Checklist" },
            {
                k: "ol",
                items: [
                    ["Check the batch time against your rota for both winter and summer clock changes."],
                    ["Read today's GBP estimate in the fee section, then confirm the final amount with a counsellor."],
                    ["List the sector you know best; it decides your elective and your capstone."],
                    ["Save five UK adverts for your target role and compare them with the syllabus."],
                    ["Book a demo class to judge the pace before you commit."],
                ],
            },
            { k: "h3", t: "A Sketch of One UK Learner" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Priya, 31, works a four-day week as a performance analyst for a hospital trust in Birmingham. She joins the weekday batch on her Thursday off and Monday to Wednesday afternoons, by agreement with her manager."] },
            { k: "p", r: ["By month four she has a RAG assistant built on public NHS guidance. Next, her capstone forecasts clinic demand by season. Then she rehearses explaining it in a mock interview before applying for healthcare analyst roles."] },
            { k: "h3", t: "Questions UK Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Will UK employers know the IBM certificate?"), " IBM is a known name, but the projects carry more weight. Lead with what you built."],
                    [k("Is this a recognised UK qualification?"), " No. It is a professional program with certificates, not a UK degree or a regulated award."],
                    [k("Can I study while on a visa?"), " Study terms depend on your own visa conditions, so check them yourself; this page does not give immigration advice."],
                    [k("Does Learnbay place people in UK jobs?"), " No UK placement is claimed. A counsellor can tell you which hiring partners recruit for UK or remote roles."],
                ],
            },
            { k: "h3", t: "Permanent Roles and Contracts" },
            { k: "p", r: ["The UK also has a contract market for data work. For example, one cleared contract ad offered £600 to £700 a day (", src("ITJobsWatch, Dec 2026", ITJW_ADS), "). Contracts usually expect several years of experience, though, so most career changers start with a permanent role."] },
            { k: "h3", t: "A Sunday Review Habit" },
            { k: "p", r: ["Block 20 minutes every Sunday for a short review: note what you finished, where you are stuck and what ships next. Then post the stuck point to your mentor on Monday. Small, steady fixes beat a rushed final month."] },
            { k: "h3", t: "Choosing an Elective for the UK Market" },
            { k: "p", r: ["The government study also asked which sectors rate data skills as most important. Manufacturing came first at 91%, then computer services at 88% and education at 85% (", src("DCMS, May 2021", SKILLS_GAP), ")."] },
            { k: "p", r: ["So the manufacturing elective is not a niche pick in the UK. Factories, food producers and engineering firms all need people who can forecast demand and spot faults early. However, if you work in a bank or an insurer, BFSI is still the faster route, because your domain knowledge counts from day one."] },
            { k: "p", r: ["In short, pick the elective where your past job gives you an edge. Then aim your capstone at a problem that sector would pay to solve."] },
            { k: "h3", t: "Open UK Data You Can Practise On" },
            { k: "p", r: ["UK learners have a real advantage here: a lot of national data is published openly. For example, you can practise on these public sources while you study:"] },
            {
                k: "ul",
                items: [
                    [k("Office for National Statistics:"), " labour market, prices and population tables, good for forecasting practice."],
                    [k("data.gov.uk:"), " thousands of datasets from departments and councils, handy for a public-sector capstone."],
                    [k("NHS published statistics:"), " waiting times and activity data, a natural fit for the healthcare elective."],
                    [k("Met Office and transport open data:"), " weather and journey data, useful for delay or demand models."],
                ],
            },
            { k: "p", r: ["Because these sources are public, a recruiter can check your work against the same numbers. That makes a project far more convincing than a tidy toy dataset."] },
            { k: "h3", t: "Writing a UK CV for a Data Role" },
            { k: "p", r: ["UK recruiters skim fast, so keep the CV to two pages. Also leave out a photo and your date of birth; UK employers do not expect them."] },
            {
                k: "ul",
                items: [
                    [k("Open with a profile line:"), " one sentence on the role you want and the domain you know."],
                    [k("Then list projects before courses:"), " each with the question, the method and the result in numbers."],
                    [k("Show the stack plainly:"), " Python, SQL, Power BI and the cloud you used, in that order."],
                    [k("Finally, link your work:"), " a GitHub or portfolio link near the top, not on page two."],
                ],
            },
            { k: "p", r: ["Career Service Pro reviews your CV against these points. Even so, start the habit with your first project, so you are not rewriting everything in month nine."] },
            { k: "h3", t: "Talking to Your Manager About Study Time" },
            { k: "p", r: ["The weekday batch overlaps UK office hours, so many learners need their employer's help. A short, specific request works better than a vague one."] },
            { k: "p", r: ["For example, ask for two afternoons a week for nine months, and offer something back: a dashboard or a model your team can use. Because the course runs on real problems, your capstone can often be one your manager already wants solved."] },
            { k: "p", r: ["If the answer is no, then the weekend batch is the fallback. It asks more of your sleep, but nothing of your working week."] },
            { k: "h3", t: "Your First 90 Days in a UK Data Job" },
            { k: "p", r: ["Landing the role is only half the story. Most new analysts spend the first month learning where the data lives and who owns it. Next, they fix one small report that people rely on."] },
            { k: "p", r: ["By the third month, the best newcomers ship one piece of work that saves someone time. That is why the course ends each project with a presentation: you practise explaining value, not just code."] },
            { k: "h3", t: "If You Live Outside England" },
            { k: "p", r: ["Learners in Scotland, Wales and Northern Ireland follow exactly the same classes. Moreover, the advert sample above already includes roles in Glasgow and Cardiff (", src("ITJobsWatch, Dec 2026", ITJW_ADS), "), so strong options exist outside England too."] },
            { k: "p", r: ["Remote UK roles widen the choice further. Still, many employers ask for occasional office days, so check the travel before you apply."] },
            { k: "h3", t: "UK GDPR and Your Portfolio" },
            { k: "p", r: ["British employers take personal data seriously, because UK GDPR governs how it is stored and used. Consequently, a candidate who shows care with data stands out early in a hiring process."] },
            { k: "p", r: ["So build that habit into every project. For instance, drop names and postcodes you do not need, explain why you kept each field, and never paste customer records into a public chatbot. Then mention those choices when you present your work."] },
            { k: "h3", t: "Learning from Mentors in Another Country" },
            { k: "p", r: ["Your mentors work in India, which some UK learners worry about at first. In fact, it mirrors modern data teams, where colleagues in Bengaluru, London and Kraków share one codebase every day."] },
            { k: "p", r: ["Besides, the mentors come from firms such as Walmart, PayPal and Kyndryl, so they review work the way a global employer would. Meanwhile, you practise the remote habits UK hybrid roles expect: clear tickets, tidy notebooks and short written updates."] },
            { k: "note", r: ["We read each source above on 10 December 2026. The numbers describe UK hiring and pay in general; none of them is a Learnbay outcome or a job offer."] },
        ],
    },
    genai: {
        h2: "How GenAI Fits into Data Science Work",
        body: [
            ["Many UK analysts already draft code or summaries with an LLM. The course turns that habit into a skill: you write prompts that hold up, store text as embeddings, retrieve it through LangChain or LlamaIndex, and fine-tune a model when prompting is not enough. Throughout, you keep personal data out of the prompt, which UK employers check closely."],
            [
                "Later, you build agents with AutoGen, CrewAI and LangGraph, linked through MCP. For a wider view, read ",
                link("where agentic AI leaves data scientists", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools that UK data teams use week to week: spreadsheets and notebooks, BI dashboards, Spark and LLM frameworks, deployed on Azure and AWS, the clouds UK adverts mention most." },
    placement: {
        h2: "Placement Support for UK Learners",
        lead: [
            "Job support starts when your work is ready. Once your assessments average 70% or more, Career Service Pro switches on; across Learnbay, over 1,000 alumni began new jobs straight after finishing. From the UK, you get:",
        ],
        bullets: ["Six mock interviews, one to one, shaped around UK-style panels", "A CV rebuilt to lead with your projects", "Feedback on your LinkedIn headline and profile", "Introductions via Learnbay's 350+ hiring partners, where one recruits for your role"],
        jobsH2: "Which Data Science Jobs Suit UK Learners?",
        jobsLead: ["Job titles that match what you will have built:"],
        market: [
            { k: "p", r: ["Learnbay does not claim placements in the UK. Instead, you get interview practice, portfolio reviews and resume help, and a counsellor tells you which hiring partners recruit for UK or remote roles. Meanwhile, public data shows where UK demand sits:"] },
            {
                k: "ul",
                items: [
                    [k("Live adverts:"), " 430 data scientist jobs listed on one UK board on 10 Dec 2026 (", src("ITJobsWatch, Dec 2026", ITJW_ADS), ")."],
                    [k("Employers in the ads:"), " Trainline, Naimuri, Zonda (CoStar Group) and Jumping Rivers, among others (", src("ITJobsWatch, Dec 2026", ITJW_ADS), ")."],
                    [k("Who hires directly:"), " the NHS, financial and professional services, IT firms, retailers and government departments (", src("National Careers Service, Dec 2026", NCS), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in the UK",
        salaryLead: [
            "The median advertised salary for a UK data scientist was £80,000 in the six months to 10 December 2026, with London at £90,000 (",
            src("ITJobsWatch, Dec 2026", ITJW_DS),
            "). By role:",
        ],
        salaryNote: ["These are advertised medians for permanent roles, so they reflect the jobs that state pay. Treat them as market figures, not Learnbay results; level, sector and region all move the number."],
    },
    salary: {
        caption: "Median advertised salaries for permanent UK roles, 6 months to 10 Dec 2026 (ITJobsWatch; market figures, not Learnbay outcomes)",
        head: ["Role", "UK median", "London median", "Permanent adverts"],
        rows: [
            ["Data Scientist", "£80,000", "£90,000", "690"],
            ["Data Engineer", "£70,000", "£75,000", "2,301"],
            ["Machine Learning Engineer", "£70,000", "£65,000", "103"],
            ["Data Analyst", "£57,250", "£65,000", "1,029"],
        ],
    },
    projects: {
        h2: "Data Science Projects for UK Learners",
        intro: "You work in a group under a project mentor, and you can steer a capstone toward your elective. Each brief ends with a result you can present.",
        pick: [2, 3],
        demand: {
            h3: "Projects in Demand in the UK",
            lead: ["The program's projects line up with the sectors in today's UK adverts. Here is how each one maps to that demand:"],
            caption: "UK sectors hiring data talent, the public evidence, and the matching program project or module",
            head: ["UK sector", "Evidence (named, dated)", "Program project or module"],
            rows: [
                ["Travel and online retail", [src("Trainline data scientist ad, ITJobsWatch, Dec 2026", ITJW_ADS)], "Amazon Customer Review Analysis; advanced ML for text"],
                ["Banking and fintech", [src("Lloyds, HSBC, Wise and Revolut in UK pay data, Levels.fyi, Dec 2026", LEVELS_DA)], "BFSI elective; statistics and ML (classification)"],
                ["Property and pricing data", [src("Zonda (CoStar Group) ad in Glasgow, ITJobsWatch, Dec 2026", ITJW_ADS)], "BMW Used Car Price Optimization (price regression)"],
                ["Health and public services", [src("NHS and government employers, National Careers Service, Dec 2026", NCS)], "Samsung Health Monitor App; healthcare elective"],
                ["Workforce and people analytics", [src("46% of firms struggled to hire data skills, DCMS, May 2021", SKILLS_GAP)], "IBM HR Analytics; HR elective"],
            ],
            source: ["Employers are named as they appear in public adverts and pay data; they are not Learnbay hiring partners or clients."],
        },
    },
    centre: {
        h2: "Learning Live Online from the UK",
        body: [
            ["There is no Learnbay centre in the UK, and the course does not depend on one. Classes, project reviews and mock interviews all run live online, in the slots shown above."],
            ["Miss a class? Join a backup class in another batch, or move to a later batch with your Flexi Pass. You can also ask for a different timing or mentor."],
            ["Learnbay's classrooms are in India, so UK learners take the program fully online, the same way as the rest of its global learners."],
        ],
    },
    guidesIntro: "Comparing UK options, or still choosing between analytics and data science? These guides cover course choice, the skills panels test and where the field is heading.",
    faq: [
        {
            q: "What is the fee for this data science course in the UK?",
            a: "The program fee is ₹1,20,000 + 18% GST, charged in INR and paid once by internet banking or card. The fee section shows today's GBP and USD estimate at the day's rate plus a 7% conversion fee. This page also lists $1,700 for international learners, so confirm the final amount with a counsellor.",
        },
        {
            q: "What time are the classes in the UK?",
            a: "Weekday classes run 2:30 to 5:00 PM GMT, Monday to Thursday. Weekend classes run 2:30 to 6:30 AM GMT on Saturday and Sunday. During British Summer Time each class is one hour later.",
        },
        {
            q: "Does Learnbay have a classroom in London?",
            a: "No. Learnbay teaches UK learners live online, and its classrooms are in India. Every class, project review and mock interview happens online.",
        },
        {
            q: "What does a data scientist earn in the UK?",
            a: "The median advertised salary was £80,000 in the six months to 10 December 2026, and £90,000 in London (ITJobsWatch). The National Careers Service gives £32,000 for a starter. These are market figures, not Learnbay outcomes.",
        },
        {
            q: "Is this course a UK degree?",
            a: "No. It is a 9-month professional program with an IBM course completion certificate and a capstone project certificate. If an employer requires a degree, a UK conversion master's may suit you better.",
        },
        {
            q: "Will Learnbay help me find a job in the UK?",
            a: "Learnbay does not claim UK placements. Career Service Pro gives six mock interviews, resume help and LinkedIn review once you score 70% in course tasks; a counsellor confirms which hiring partners recruit for UK or remote roles.",
        },
        {
            q: "Can a beginner in the UK join?",
            a: "Yes. Python starts from the basics, and non-IT learners get extra classes. You need basic maths and statistics. Placement support needs 6+ months of work experience.",
        },
        {
            q: "Are UK data science jobs only in London?",
            a: "No. In the six months to 10 December 2026, 404 data scientist adverts were outside London, against 273 inside it (ITJobsWatch). The North of England median was £83,774. Recent ads also came from Salford Quays, Glasgow, Newcastle, Cardiff and Leeds, so you can aim beyond the capital.",
        },
    ],
    faqLabel: "Data Science Course in the UK",
    faqSub: "Questions from UK learners: fees in GBP, class times, pay and job support",
    courseDescription: "Live online data science training for UK learners: 9 months of Python, statistics, machine learning, GenAI and agents, Power BI, SQL and Spark, with 8 to 15 live industry projects, an IBM course completion certificate, a capstone certificate and Career Service Pro.",
    closing: {
        title: "Unsure where you stand? Check your skill gap in 10 minutes.",
        body: "A short online test shows the gap between your skills today and the UK data roles you want. Rather talk first? Book a call or WhatsApp a counsellor.",
        related: ["Still comparing programs? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), ", or see the ", link("data science course in India hub", DS_HUB), "."],
    },
    areasLede: "Learners join the live online classes from across England, Scotland, Wales and Northern Ireland.",
    sources: [
        `${NCS} | Data scientist profile: starter £32,000, experienced £83,000; 37-39 hours; routes incl. Level 6 apprenticeship and Fast Stream; employers NHS, finance, IT, retail, government | 10 Dec 2026`,
        `${ITJW_DS} | Data Scientist, 6 months to 10 Dec 2026: median £80,000 (£70,000 a year earlier), 690 ads, London £90,000, UK excl. London £78,344, North of England £83,774, South East £90,000 | 10 Dec 2026`,
        `${ITJW_DA} | Data Analyst: median £57,250, 1,029 ads, London £65,000 | 10 Dec 2026`,
        `${ITJW_DE} | Data Engineer: median £70,000, 2,301 ads, London £75,000 | 10 Dec 2026`,
        `${ITJW_ML} | Machine Learning Engineer: median £70,000, 103 ads, London £65,000 | 10 Dec 2026`,
        `${ITJW_ADS} | 430 data scientist jobs; Trainline, Naimuri, Zonda (CoStar Group), Jumping Rivers, government agency in Cardiff via Michael Page, SC / DV cleared roles, Lead DS Leeds £80,000-£95,000, DV contract £600-£700/day | 10 Dec 2026`,
        `${LEVELS_DS} | Data Scientist UK: median total pay £86,208 (370), London £94,002; Meta, JPMorgan Chase, Google, Expedia, Lloyds Banking Group | 10 Dec 2026`,
        `${LEVELS_DA} | Data Analyst UK: median £51,991 (110); Wise, Bloomberg, Revolut, HSBC | 10 Dec 2026`,
        `${SKILLS_GAP} | DCMS 18 May 2021: 178,000-234,000 data roles; 48% recruiting; 46% struggled; manufacturing 91% | 10 Dec 2026`,
        `${AI_PLAN} | DSIT 13 Jan 2025: tens of thousands of AI professionals by 2030; 46,000 AI-relevant graduates (2022); 22% women; £400bn by 2030 | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
