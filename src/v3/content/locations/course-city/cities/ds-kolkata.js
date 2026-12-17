import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES } from "../links";
/**
 * Data Science Course in Kolkata: the live URL /datascience/india/data-science-course-training-in-kolkata, kept indexed.
 * Built on the page's own live data (stories, support, fee block, lab id "kolkata", domain electives, project cards).
 * Sells the Data Science and GenAI Program, as every DS city page does (course-ds.ts).
 *
 * Keywords (Semrush India, Keyword Owners sheet, 2,910/month): data science course in kolkata, data science courses in
 * kolkata, data science training in kolkata, data science institute in kolkata, data science course fees in kolkata.
 * The AI terms belong to the Kolkata AI page (cities/ai-kolkata.ts, a new URL): no AI term in this page's headings, and
 * one link to it ("AI Course in Kolkata") only once COURSE_PAGES.ai.kolkata.page is defined (built and registered).
 *
 * Centre: Ambuja Neotia EcoCentre, 15th Floor, EM-4, EM-Block, Sector 5, Kolkata 700091 (contact.ts labsSection).
 * geo null; map is a Google Maps search. Reach: Salt Lake Sector-V station is the Green Line terminus (Wikipedia, read
 * 9 Dec 2026); an office listing for the EcoCentre (office-hub.com, seen in search results 9 Dec 2026) gives about a
 * 7-minute walk from that station, so the copy says "a short walk".
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-kolkata.json, read 9 Dec 2026):
 * CARRIED
 *  - IBM course completion and project certificates: kit certificates (IBM, capstone). Client, 10 Dec 2026: IIT Patna is
 *    not named on data science pages, so no line ties this program to it.
 *  - GenAI-rich modules (ChatGPT and LLM tools): genai section, syllabus, tools.
 *  - 12+ / 10-12+ real-time projects, capstone projects in your domain, choose your own capstone: carried as the course
 *    file's "8 to 15 live industry projects and 2 to 3 capstone projects" (the live counts sit inside that range), plus
 *    Bring Your Own Project (kit projects block and modes).
 *  - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-commerce/Retail): kit keeps
 *    the live list; domain intro.
 *  - Classroom and online sessions, hybrid learning, weekday or weekend batches: optional classroom labs in Sector V,
 *    modes, local FAQ.
 *  - 1:1 doubt sessions, live instructor-led classes, missed classes recorded, batch change on request: modes, cards.
 *  - Mentor change if the teaching style does not suit you; group projects with a mentor: why intro.
 *  - Job-readiness: resume building, LinkedIn profile review, 1:1 mock interviews, referrals: placement bullets.
 *  - "Designed for professionals", tech or non-tech graduates, basic maths/statistics as a prerequisite: who, fit.
 *  - 1000+ alumni working right after the course; 300+ in data science lead or manager roles after the Data Science
 *    and AI program for Managers and Leaders: placement market paragraph (with that program named and linked).
 *  - No-cost EMI, zero-interest loan, installments within 12 months: kit fee block; local fee FAQ.
 *  - Skills list (Python, SQL, statistics, EDA, predictive modelling, ML, NLP, deep learning, Power BI, Tableau, big
 *    data, deployment on AWS and Azure): kit modules and tools.
 *  - ₹1,20,000 + 18% GST, up to 25% scholarship: kit fee block, answer, FAQ.
 *  - 350+ hiring partners, 24/7 learner support, phone and WhatsApp: kit stats and support block.
 *  - Real alumni stories, reviews and the 9K+ / 175% band: kept by the kit from the live data (the 175% is not repeated).
 * LEFT OUT
 *  - "Best" in title/H1 ("Best Online Data Science Course in Kolkata"): "best" belongs to the city blogs.
 *  - Duration 9-13 months: this program is 9 months (course-ds.ts).
 *  - "INR 920,000 per year in Kolkata": no source given and none found that is current and well sampled (Indeed's
 *    Kolkata page shows 3 salaries, Sep 2023); the course's Taggd national table is shown instead.
 *  - "100% job assistance", "crack interviews with 100% success", "endless job calls": absolute promises; the kit says
 *    no course can guarantee a job.
 *  - "Job and placement services for three years": conflicts with the published 1-year job assistance term (hub FAQ).
 *  - "Six mock interviews with 450+ MNCs": the count and the 450+ figure are not published for this program; kept as
 *    1:1 mock interviews and Learnbay's 350+ hiring partners.
 *  - 15-20% early-bird discount: superseded by up to 25% scholarship. Group discount, 70% eligibility, refund: hub FAQ.
 *  - "MS Excel" and "R" learning outcomes: not in this program's modules or tool list.
 *  - Old role list extras (MIS Specialist, Data Quality Assurance Engineer, Database Manager, Data Architect): the kit
 *    shows the course's own role list.
 */
// Sources, each read on 9 Dec 2026
// Indeed India: "200 Data Scientist Job Vacancies in Kolkata, West Bengal"; employers on the page include UST, Accenture,
// PwC, Genpact, Nihilent and Ericsson (live count, changes daily)
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// EY India, 16 Jan 2026, "How Eastern India can lead the next GCC wave": over 20 GCCs in Eastern India, over half
// headquartered in the US and Europe; Kolkata centres range from lean teams to several hundred professionals
const EY = "https://www.ey.com/en_in/insights/consulting/global-capability-centers/how-eastern-india-can-lead-the-next-gcc-wave";
// foundit Insights Tracker via Business Today, 1 Jul 2026: 64% of new GCC roles in 2026 need AI, data science or
// intelligent automation skills
const FOUNDIT = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Wikipedia, Salt Lake Sector-V metro station: Green Line terminus; diagonally opposite Wipro, near TCS Gitobitan and
// PS Srijan Techpark
const METRO = "https://en.wikipedia.org/wiki/Salt_Lake_Sector-V_metro_station";
// Wikipedia, Green Line (Kolkata Metro): runs from Salt Lake Sector-V to Howrah Maidan, under the Hooghly
const GREEN = "https://en.wikipedia.org/wiki/Green_Line_(Kolkata_Metro)";
// YourStory, 16 Jan 2026: Bengal Silicon Valley (New Town) 250 acres, 41 companies allotted land, Rs 30,000 crore
// expected, at least 7,500 jobs, focus AI, data centres, GCCs; West Bengal 2,800+ IT/ITES companies, 2 lakh+ employed,
// 32 government and 60+ private IT parks; TCS 54,000-55,000 staff in the state; software exports Rs 8,000 cr to Rs 40,000+ cr
const YS_BSV = "https://yourstory.com/2026/01/west-bengal-silicon-valley-project-to-attract-rs-30000-cr-investment";
// Indeed India: "100 Data Analyst Job Vacancies in Kolkata, West Bengal"; Genpact, Accenture, PwC, Mendine Pharmaceuticals
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, "Data Science Jobs in India 2026" (25 Nov 2025): the national salary table in course-ds.ts
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// Projects-in-demand table, each read on 10 Dec 2026
// The Week, 18 Dec 2024: Infosys campus at New Town, Rajarhat; the CM: "We already have Wipro, TCS, Tech Mahindra and many
// other big companies in Kolkata."
const WEEK = "https://www.theweek.in/news/biz-tech/2024/12/18/mamata-banerjee-inaugurates-infosys-campus-in-kolkata.html";
// UCO Bank recruitment advertisement, 13 Jan 2026: posts include Data Analyst, Data Scientist, AI/ML Engineer; "Head Office
// 10 BTM Sarani Kolkata-700001"
const UCO = "https://www.uco.bank.in/documents/d/guest/advertisement-generalist-specialist-13-01-2026";
// Bandhan Bank job posting, 25 Mar 2026: "Location: Head Office, Kolkata"; role covers "capability enhancement in areas such
// as data analytics"
const BANDHAN = "https://bandhan.bank.in/sites/default/files/2026-03/Bandhan-Bank-is-Hiring-for-Leadership-Position-CAE-25032026.pdf";
// ITC careers page (live): registered office Virginia House, 37 J. L. Nehru Road, Kolkata
const ITC = "https://itcportal.com/careers";
// Campaign India, Jun 2025: "ITC's analytics centre of excellence, Lighthouse, underpins many of these decisions."
const ITC_AN = "https://www.campaignindia.in/article/from-cookies-to-clicks-itc-foods-multi-speed-marketing-play/502848";
// BestMediaInfo, Aug 2026: Emami is building "an Analytics Hub ... for data and AI-led decision-making"; Emami's registered
// office is Emami Tower, Anandapur, E.M. Bypass, Kolkata (AGM notice, Jul 2026)
const EMAMI = "https://bestmediainfo.com/mediainfo/mediainfo-marketing/emami-shifts-55-of-atl-spends-to-digital-quick-commerce-drives-35-of-e-commerce-sales-12435318";
// Digital Health News, Jul 2025: Charnock Hospital, Woodlands Hospital and Manipal Hospitals use AI tools in Kolkata
const DHN = "https://www.digitalhealthnews.com/charnock-woodlands-manipal-hospitals-usher-in-ai-era-in-kolkata-healthcare";
// Maritime Gateway, Oct 2026: Syama Prasad Mookerjee Port Kolkata gate system; Adani and JSW Infrastructure took part
const PORT = "https://www.maritimegateway.com/balagarh-port-gate-system/";
const ADDRESS = "Ambuja Neotia EcoCentre, 15th Floor, EM-4, EM-Block, Sector 5, Kolkata, West Bengal 700091";
const MANAGERS = "/datascience/data-science-ai-for-managers";
const DS_INDIA_BLOG = "/blogs/best-data-science-course-in-india";
// the Kolkata AI page is a new URL: linked only once it is built and registered in links.ts
const AI_KOLKATA = COURSE_PAGES.ai.kolkata?.page;
export const DS_KOLKATA_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-kolkata",
    city: "Kolkata",
    key: "kolkata",
    locality: "Kolkata",
    region: "West Bengal",
    centre: {
        area: "Sector V, Salt Lake",
        address: ADDRESS,
        street: "Ambuja Neotia EcoCentre, 15th Floor, EM-4, EM-Block, Sector 5",
        postalCode: "700091",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=Ambuja+Neotia+EcoCentre%2C+EM-4%2C+EM-Block%2C+Sector+5%2C+Kolkata+700091",
        reach: "In Salt Lake Sector V, a short walk from Salt Lake Sector-V station, the end of the metro Green Line. Please book a slot before visiting.",
    },
    // 59 characters, head term first, no "Best"
    title: "Data Science Course in Kolkata with Sector V Lab | Learnbay",
    description: "Data science course in Kolkata by Learnbay: 9 months of live evening or weekend classes, real projects, Sector V labs. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Live data science training for Kolkata learners: Python, statistics, machine learning and LLM projects, optional classroom labs in Salt Lake Sector V, IBM and capstone certificates and career support.",
    keywords: [
        "data science course in Kolkata",
        "data science courses in Kolkata",
        "data science training in Kolkata",
        "data science institute in Kolkata",
        "data science course fees in Kolkata",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Kolkata",
    h1Span: "with Optional Sector V Classroom Labs",
    reviewShuffle: 38,
};
const C = DS_KOLKATA_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online + Sector V Labs",
        lede: [
            "Learnbay's ",
            k("data science course in Kolkata"),
            " covers Python, statistics, machine learning and LLM tools in live evening or weekend batches. You work on real business data, and a Salt Lake classroom is there for days you want a mentor beside you.",
        ],
    },
    answer: "Learnbay's data science course in Kolkata means its Data Science and GenAI Program: 9 months of live online teaching with optional classroom labs in Sector V, Salt Lake. The fee is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. Graduates also hold an IBM course completion certificate and a capstone certificate.",
    about: {
        h2: "Data Science Course in Kolkata: The Short Version",
        intro: [
            "Placement assistance is included too. Before that, ten modules carry you from Python and statistics to machine learning, LLM applications, dashboards and big data. On the way you also finish 8 to 15 live industry projects and 2 to 3 capstones. Three of them anchor your portfolio:",
        ],
        outcomes: [
            { icon: "layers", title: "A demand forecast", body: "Trained on real sales data, then its error is measured and explained." },
            { icon: "file", title: "A decision dashboard", body: "Power BI views built for a manager who needs one clear answer." },
            { icon: "brain", title: "A RAG report reader", body: "Pulls answers from a stack of internal PDFs and points to the page each one came from." },
        ],
        note: [
            k("Kolkata and GCCs:"),
            " EY counts more than 20 global capability centres in Eastern India, over half run by US and European firms. Kolkata's range from lean teams to centres of several hundred people (",
            src("EY, Jan 2026", EY),
            ").",
        ],
        careerH2: "Does Data Science Pay Off as a Career in Kolkata?",
        career: [
            [
                "Yes, for people who can show applied work. On 9 December 2026, Indeed listed 200 data scientist vacancies in Kolkata (",
                src("Indeed, Dec 2026", INDEED),
                "), a live count that moves daily.",
            ],
            [
                "Capability centres also keep pushing demand up. A foundit tracker found close to two in three new GCC roles in India this year wanted AI, automation or data science skills (",
                src("foundit report in Business Today, July 2026", FOUNDIT),
                ").",
            ],
            ["Curious where the field is heading? Our round-up of ", link("the latest data science trends", "/blogs/latest-data-science-trends"), " is a quick read."],
        ],
        stats: [
            { value: "200", label: "data scientist vacancies in Kolkata on Indeed, Dec 2026" },
            { value: "64%", label: "of new GCC roles in India need AI, data or automation skills (foundit)" },
            { value: "129%*", label: "average hike, as self-reported by our alumni" },
        ],
        statsNote: `${STAR_NOTE} Indeed, EY and foundit figures describe the job market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Kolkata Batches: Weekday Evenings, Weekend Mornings or Sector V",
        intro: "Your batch changes the timetable, but not the course. So mentors, modules and project briefs stay identical.",
        weekday: ["Four live evenings, close to 10 hours in all", "Recordings of every class, plus 1:1 doubt slots", "3-year Flexi subscription to rejoin a later batch"],
        weekend: ["Around 8 live hours on Saturday and Sunday", "Bring Your Own Project, with a mentor's review", "Startup projects on AI Co-Lab, if you want extra work"],
        third: ["Theory stays live online; project work can move to the classroom", "A short walk from Salt Lake Sector-V metro station"],
    },
    join: {
        h2: "How Kolkata Learners Enrol",
        steps: [
            [k("Watch a class first:"), " book a live demo, then put your fee, EMI and timing questions to a counsellor on a call or at the Sector V centre."],
            [k("Measure your starting point:"), " a short online skills check, about 10 minutes long, separates the data skills you already have from the ones to build."],
            [k("Plan with a counsellor:"), " your background shapes a study plan, and any scholarship is also settled here; it can reach 25% of the fee."],
            [k("Take your seat:"), " pick weekday or weekend, then pay ₹1,20,000 + GST in one go or as no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday classes run Monday to Thursday, 8:00 to 10:30 PM IST. Weekend classes instead run Saturday and Sunday, 8:00 AM to 12:00 PM IST. Project work then adds a few hours on top.",
    },
    why: {
        h2: "Why Choose Learnbay for Data Science Training in Kolkata?",
        intro: [
            [
                "Kolkata interviewers tend to open with the datasets you have handled. With that in mind, Learnbay's ",
                k("data science training in Kolkata"),
                " closes each module with a project, and a mentor checks it before the next module starts.",
            ],
            ["Your group of learners shares one project mentor. Not getting on with the way someone teaches? Then say so, and the team moves you to a different mentor."],
        ],
        cards: [
            { icon: "rocket", title: "8 to 15 industry projects", body: "Live business projects plus 2 to 3 capstones, each signed off by a mentor." },
            { icon: "layers", title: "Classic data stack, plus LLMs", body: "Python, SQL, Power BI and Spark, then RAG, LangChain and agents." },
            { icon: "users", title: "Taught live", body: "Mentor-led classes, 1:1 doubt time and also a project mentor for your group." },
            { icon: "infinity", title: "3-year Flexi subscription", body: "Found a module hard? Then take it again with a newer batch." },
            { icon: "briefcase", title: "Placement assistance", body: "CV and LinkedIn reviews, mock interviews and referrals." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus your capstone certificate." },
        ],
        whoH3: "Who Joins the Kolkata Data Science Batches?",
        who: [
            { icon: "cpu", title: "Sector V and New Town techies", body: "Coders, QA engineers and MIS analysts ready to work on models." },
            { icon: "briefcase", title: "Banking, retail and pharma people", body: "So your industry knowledge turns into an edge in data roles." },
            { icon: "brain", title: "Graduates, tech or non-tech", body: "Python starts from the basics, with extra coding classes if you need them." },
        ],
        whoMore: [
            "Leading people already? ",
            link("Data Science and AI for Managers", MANAGERS),
            " suits team leads better.",
            ...(AI_KOLKATA ? [" Prefer building AI products to analysing data? See the ", link("AI Course in Kolkata", AI_KOLKATA), "."] : []),
        ],
        fitH3: "Does This Data Science Program Suit You?",
        fit: {
            yes: ["You want a data role, from IT or any other field", "You can carve out 8-10 hours between office and home", "Basic maths and statistics do not scare you", "You would rather show finished projects than a certificate"],
            no: ["You expect a job promise within weeks", "You want recorded videos with no live classes", "A project due every few weeks sounds impossible right now"],
        },
        vsH3: "Learnbay Against a Typical Data Science Program",
    },
    domain: {
        h2: "Pick a Domain Elective for Your Data Projects",
        intro: [
            "Plenty of ",
            k("data science courses in Kolkata"),
            " teach with generic examples. Here, instead, a domain elective puts banking, healthcare, retail or manufacturing data into your projects, and a mentor helps you choose the one that fits your experience.",
        ],
    },
    cert: { h2: "Certificates: IBM and Your Capstone", lead: "Complete the program and two credentials go on your CV, so recruiters see both the course and the project:" },
    syllabus: {
        h2: "Data Science Syllabus for Kolkata Learners (2027)",
        intro: "Ten modules over 9 months: orientation, Python, the maths behind models, LLMs, agents, statistics and ML, advanced ML, BI dashboards, databases and big data. Click a module title, then its chapters appear.",
        bodies: [
            "Meet your mentors, set up your tools, then map the Kolkata data roles you can aim for.",
            "Write Python with confidence, from control statements and OOP to regex, then shape and chart data in Pandas and Seaborn.",
            "How machines learn from examples: first regression and classifiers, then neural networks, early NLP and BERT.",
            "Generative AI at work: prompt design, Hugging Face models and RAG, then fine-tuning, GANs, Stable Diffusion, Flux and Azure OpenAI.",
            "Agents that plan and use tools: AutoGen, CrewAI, LangGraph and MCP, then no-code agent basics, safety and AWS Bedrock.",
            "Probability, sampling, hypothesis tests and EDA, then supervised models, clustering, ensembles, SVMs and time series forecasts.",
            "Text in depth: preprocessing, embeddings and BERT, then sequence models, classification, topic models and their metrics.",
            "Build Power BI reports with DAX and Tableau views, so a bank or retailer sees its numbers at a glance.",
            "SQL from first queries to analytics, then MongoDB and NoSQL for data that will not fit neat tables.",
            "Hadoop and Spark for datasets too big for one laptop, for example telecom records or data centre logs.",
        ],
    },
    local: {
        h2: "Learning Data Science from Kolkata: Employers, Travel and Your Week",
        blocks: [
            { k: "p", r: ["Kolkata gives a data learner two things: a large IT workforce on the city's east side, and also a centre in Sector V for the days you want to build next to a mentor. Here is how the pieces fit."] },
            { k: "h3", t: "Kolkata's tech map: Sector V, New Town and Bengal Silicon Valley" },
            {
                k: "p",
                r: [
                    "West Bengal counts more than 2,800 IT and ITES companies employing over 2 lakh people, with 32 government IT parks and more than 60 private ones (",
                    src("YourStory, Jan 2026", YS_BSV),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Salt Lake Sector V is the established cluster. Wipro, TCS Gitobitan and PS Srijan Techpark all sit near the Sector-V metro station (",
                    src("Wikipedia", METRO),
                    "), which is also the stop for Learnbay's centre.",
                ],
            },
            {
                k: "p",
                r: [
                    "New Town, further east, then hosts the next wave. In the 250-acre Bengal Silicon Valley hub, 41 companies hold land; the state expects about ₹30,000 crore and 7,500+ jobs, centred on AI, data centres and GCCs (",
                    src("YourStory, Jan 2026", YS_BSV),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["TCS is the largest employer named in that report, with roughly 54,000-55,000 people in the state. Meanwhile, state software exports have grown from about ₹8,000 crore fifteen years ago to over ₹40,000 crore (", src("YourStory, Jan 2026", YS_BSV), ")."],
            },
            { k: "note", r: [k("Read these as market signals."), " Investment and job numbers for the hub are government expectations, so none of these figures are Learnbay outcomes."] },
            { k: "h3", t: "Capability centres in Kolkata and Eastern India" },
            {
                k: "p",
                r: [
                    "EY's January 2026 study of the region counts more than 20 global capability centres in Eastern India. Over half belong to companies headquartered in the US or Europe (",
                    src("EY, Jan 2026", EY),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Kolkata's centres vary widely in size, from lean specialist teams to operations of several hundred people. For a data learner, that range matters, because a small centre often wants one person who can clean data, model it and present it."],
            },
            { k: "p", r: ["That end-to-end profile is what the program aims to build. So SQL and Python come first, models follow, and every project ends with a dashboard or a short presentation to a mentor."] },
            { k: "h3", t: "Kolkata companies posting data jobs right now" },
            { k: "p", r: ["Two Indeed searches on 9 December 2026 give a snapshot of local demand. Counts move every day, so treat them as a rough guide, not a fixed total."] },
            {
                k: "table",
                caption: "Indeed job counts for Kolkata, checked 9 Dec 2026. Employer names are listings, never Learnbay hires.",
                head: ["Job title searched", "Openings", "Employers seen in results", "Where from"],
                rows: [
                    ["Data Scientist", "200", "UST, Accenture, PwC, Genpact, Nihilent, Ericsson", [src("Indeed, Dec 2026", INDEED)]],
                    ["Data Analyst", "100", "Genpact, Accenture, PwC, Mendine Pharmaceuticals", [src("Indeed, Dec 2026", INDEED_DA)]],
                ],
            },
            {
                k: "p",
                r: ["Look at the names and three groups appear: consulting and services firms such as Accenture, PwC and Genpact; engineering companies such as Ericsson and UST; and local businesses, including a pharma maker, hiring analysts directly."],
            },
            { k: "p", r: ["So the course is built to cover what those titles share: SQL and Python for cleaning data, statistics and machine learning for modelling it, and Power BI or Tableau for presenting it to people who decide."] },
            { k: "h3", t: "Matching Kolkata job titles to course modules" },
            { k: "p", r: ["Job ads in the city use a handful of recurring titles. This map shows which parts of the syllabus each one leans on, so you can tell which modules deserve extra hours."] },
            {
                k: "table",
                caption: "Learnbay's own mapping of common Kolkata job titles to modules of the Data Science and GenAI Program",
                head: ["Title in Kolkata ads", "Typical day", "Modules to lean on"],
                rows: [
                    ["Data Analyst / MIS Analyst", "Cleaning data, weekly reports, KPI tracking", "SQL and MongoDB; Power BI, DAX and Tableau; statistics"],
                    ["Data Scientist", "Building and testing predictive models", "Statistics and ML; Python; advanced ML for text"],
                    ["Data Engineer", "Pipelines that move and prepare large datasets", "Python; SQL and NoSQL; Hadoop and Spark"],
                    ["GenAI or LLM Engineer", "RAG search and assistants over company documents", "Generative AI; agentic AI; foundations of deep learning and NLP"],
                ],
            },
            { k: "p", r: ["Whichever line fits you, every module still counts: interviewers for analyst posts ask about models, and model-building roles still test SQL."] },
            { k: "h3", t: "A study week for a Sector V professional" },
            { k: "p", r: ["Most learners keep a full-time job, so the timetable sits outside office hours. Here is one way a weekday-batch learner might split the week:"] },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 8:00-10:30 PM IST:"), " live class from home, with questions answered in the session."],
                    [k("Friday:"), " first catch up on any recording, then finish the week's assignment."],
                    [k("Saturday or Sunday:"), " a few hours of project work, at home or at an optional, pre-booked lab slot in Sector V."],
                ],
            },
            { k: "p", r: ["Prefer weekends? That batch meets Saturday and Sunday, 8:00 AM-12:00 PM IST, so weekday evenings stay open for project work at your own pace."] },
            {
                k: "p",
                r: [
                    "If you live across the river, the metro Green Line runs from Howrah Maidan to Salt Lake Sector-V, passing under the Hooghly (",
                    src("Wikipedia", GREEN),
                    "). So a lab visit after work is practical without a long road trip.",
                ],
            },
            { k: "h3", t: "Project ideas drawn from Kolkata's industries" },
            { k: "p", r: ["You can take any of these as a Bring Your Own Project. But they are ideas matched to the sectors above, not descriptions of past learners' work."] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Pharma demand forecast", body: "Predict monthly demand for a product range by region with the course's time series methods." },
                    { icon: "chat", title: "IT service ticket triage", body: "Classify and route support tickets with NLP, then report precision and recall to the support lead." },
                    { icon: "zap", title: "Data centre power dashboard", body: "Process sensor logs in Spark and show energy and cooling trends in Power BI." },
                ],
            },
            { k: "h3", t: "Neighbourhoods our Kolkata learners log in from" },
            {
                k: "p",
                r: ["Anywhere in Greater Kolkata works, because every class is online. Salt Lake, New Town and Rajarhat are closest to the centre; Howrah, Behala, Garia, Dum Dum and Barasat are further out but still within reach for an occasional lab visit."],
            },
            { k: "p", r: ["To visit, head for Ambuja Neotia EcoCentre, 15th floor, EM-4, EM-Block, Sector 5. It is a short walk from Salt Lake Sector-V station. But first book your slot with a counsellor."] },
            { k: "h3", t: "Lab days or fully online: deciding what suits you" },
            {
                k: "ul",
                items: [
                    [k("Choose lab days"), " if you work in Sector V or New Town, learn best beside a mentor, or want a quiet place to finish a capstone."],
                    [k("Stay fully online"), " if you live in Howrah, Barasat or further out, travel for work, or prefer to code at your own desk."],
                    [k("Mix the two"), " by attending classes online and booking the Sector V lab only for project milestones and reviews."],
                ],
            },
            { k: "p", r: ["Whichever you pick, the certificates, mentors and project briefs do not change. You can also switch between the two as your schedule shifts."] },
            { k: "h3", t: "Reaching Sector V from different parts of Kolkata" },
            { k: "p", r: ["Travel only matters on the days you choose the lab. So this rough guide groups areas by how easily a Sector V visit fits into an evening or a Saturday."] },
            {
                k: "table",
                caption: "Learnbay's rough guide to lab visits from Kolkata neighbourhoods; plan exact routes and timings yourself",
                head: ["Where you live", "Getting to Sector V", "Suggested pattern"],
                rows: [
                    ["Salt Lake, New Town, Rajarhat", "Short road trip within the eastern township belt", "Lab days whenever a project needs one"],
                    ["Howrah, central Kolkata", [src("Green Line", GREEN), " metro towards Salt Lake Sector-V station"], "After-work lab visits are practical"],
                    ["Dum Dum, Barasat", "Road trip across the northern suburbs", "Occasional Saturday visits; classes online"],
                    ["Behala, Garia, Tollygunge", "Longest trips, across the city", "Mostly online; visit for capstone reviews"],
                ],
            },
            { k: "p", r: ["The centre's own location is fixed: the 15th floor of Ambuja Neotia EcoCentre, a short walk from the Sector-V station (", src("Wikipedia", METRO), ")."] },
            { k: "h3", t: "From your present job to a data role" },
            { k: "p", r: ["Most learners do not start from zero. So the table pairs common Kolkata backgrounds with a realistic first data target and the project that best proves the switch."] },
            {
                k: "table",
                caption: "Suggested transitions, drawn up by Learnbay for planning; not outcomes of past learners",
                head: ["You work as", "A realistic first data target", "Build this first"],
                rows: [
                    ["Software tester in Sector V", "Data analyst or QA analytics", "A defect-trend dashboard in Power BI"],
                    ["Java or .NET developer", "Data engineer or ML engineer", "A Spark pipeline feeding a simple model"],
                    ["Banking or insurance operations", "Risk or business analyst", "A credit default model with clear reasons"],
                    ["Pharma sales or supply staff", "Supply chain analyst", "A monthly demand forecast by region"],
                    ["MIS or reporting executive", "BI developer or data analyst", "An automated SQL report replacing a spreadsheet"],
                ],
            },
            { k: "p", r: ["Pick one row, then choose your domain elective and capstone to match it. A focused story beats a scattered portfolio in almost every interview."] },
            { k: "h3", t: "A nine-month route through the syllabus" },
            { k: "p", r: ["Treat the month bands below as estimates. Each batch keeps its own pace, but Flexi lets you repeat any stretch that felt rushed."] },
            {
                k: "table",
                caption: "Approximate pacing of the ten modules; your batch calendar is the final word",
                head: ["Roughly", "Modules", "What you should be able to show"],
                rows: [
                    ["Month 1", "Induction, then Python for GenAI", "Clean a messy CSV in Pandas and chart it in Seaborn"],
                    ["Months 2-3", "Foundation for GenAI, Generative AI", "A RAG question-answering demo on your own documents"],
                    ["Month 4", "Agentic AI", "A small agent that calls two tools and logs its steps"],
                    ["Months 5-6", "Statistics and ML, Advanced ML", "A tested model with a written error analysis"],
                    ["Month 7", "Data Analytics and Visualization", "A Power BI or Tableau story for a manager"],
                    ["Months 8-9", "DBMS, Big Data, capstones", "SQL and Spark work, plus 2 to 3 capstones defended"],
                ],
            },
            { k: "h3", t: "How to read a Kolkata data job post" },
            { k: "p", r: ["Listings on Indeed for the city mix true data science roles with reporting jobs under the same title. So four checks help you sort them quickly:"] },
            {
                k: "ul",
                items: [
                    [k("Look at the verbs:"), " 'build', 'train' and 'deploy' signal modelling work, whereas 'prepare', 'maintain' and 'track' usually mean reporting."],
                    [k("Count the tools:"), " a post listing Python, SQL and one BI tool is realistic; twenty tools usually means the role is not yet defined."],
                    [k("Find the domain:"), " pharma, banking and telecom posts reward the matching elective, so mention it in your first line."],
                    [k("Check the experience band:"), " a post asking for 2-4 years may still consider a strong project portfolio plus related work history."],
                ],
            },
            { k: "h3", t: "Preparing for interviews with Kolkata employers" },
            {
                k: "p",
                r: ["The employers named in the listings above fall into consulting and services firms, engineering companies and local businesses. Each group tends to probe different things, so prepare for all three."],
            },
            {
                k: "ul",
                items: [
                    [k("Consulting and services:"), " practise explaining a model to a non-technical client in five minutes. Also expect case-style questions about a business problem."],
                    [k("Engineering and telecom:"), " be ready for coding rounds in Python and SQL, plus questions on data at volume, which the Hadoop and Spark module covers."],
                    [k("Local businesses:"), " show you can own a whole problem, from raw data to a dashboard someone acts on."],
                ],
            },
            { k: "p", r: ["Use your 1:1 mock interviews with Learnbay to practise all three. First tell the career consultant which employer type you want; then the mock is set up around it."] },
            { k: "h3", t: "Your first lab session in Sector V" },
            {
                k: "ol",
                items: [
                    ["Book the slot through your counsellor and say which project you are bringing."],
                    ["Arrive with your laptop charged, your notebook in Colab or locally, and the dataset ready."],
                    ["First, spend a couple of minutes stating the problem to the mentor."],
                    ["Work through the blocker together, then write down the next two steps before you leave."],
                    ["Post a short update in your batch group, so classmates can learn from the fix."],
                ],
            },
            { k: "h3", t: "Stay in Kolkata or move for your first data job?" },
            {
                k: "p",
                r: ["You do not have to decide now. For example, on 9 December 2026, Indeed showed 200 data scientist openings in Kolkata (", src("Indeed, Dec 2026", INDEED), "), a real local market with names such as Genpact, PwC and Ericsson."],
            },
            {
                k: "p",
                r: ["Larger hubs list more roles, so some learners apply in both places. The New Town hub's planned 7,500+ jobs, if they arrive, would add local options (", src("YourStory, Jan 2026", YS_BSV), ")."],
            },
            { k: "p", r: ["A sensible plan: first build a portfolio that fits local employers, then apply in Kolkata during the capstone stage. Widen the search only if the right offer does not come."] },
            { k: "h3", t: "Before you enrol: a short checklist" },
            {
                k: "ul",
                items: [
                    ["Attend one live demo class and note whether the pace suits you."],
                    ["Decide between the weekday and weekend batch, then block those hours for nine months."],
                    ["Choose your likely domain elective, so the counsellor can plan projects around it."],
                    ["Confirm the EMI tenure, 6, 9 or 12 months, that fits your monthly budget."],
                    ["Ask whether you will want Sector V lab days, and how often."],
                ],
            },
            { k: "h3", t: "Questions worth asking at the Sector V counselling desk" },
            {
                k: "ul",
                items: [
                    ["Which mentor leads my batch, and how do I request a change if the style does not suit me?"],
                    ["How do I book lab slots, and how far ahead do Saturdays fill up?"],
                    ["Which domain elective best fits my pharma, banking or IT background?"],
                    ["How does the 3-year Flexi subscription work if a work trip clashes with a module?"],
                    ["What does placement assistance cover, and when does it start?"],
                ],
            },
            { k: "p", r: ["Note the replies in one place, so they turn into a handy reference when you plan nine months around work and family."] },
            { k: "h3", t: "A weekend-batch week for Kolkata professionals" },
            {
                k: "table",
                caption: "One possible weekend-batch rhythm; adjust it to your own job",
                head: ["Day", "What happens", "Time to budget"],
                rows: [
                    ["Saturday", "Live class, 8:00 AM-12:00 PM IST, then lunch", "4 hours"],
                    ["Sunday", "Live class, 8:00 AM-12:00 PM IST; optional Sector V lab in the afternoon", "4 hours plus lab"],
                    ["Tuesday evening", "Assignment work and doubts posted in the batch group", "About 1.5 hours"],
                    ["Thursday evening", "Project progress and a short revision of the weekend topic", "About 1.5 hours"],
                ],
            },
            { k: "h3", t: "Kolkata listing terms and where you learn them" },
            {
                k: "ul",
                items: [
                    [k("'Power BI developer':"), " a dashboard-first analyst role; the Data Analytics and Visualization module with DAX is your base."],
                    [k("'NLP engineer':"), " text-heavy work such as tickets or documents; the advanced ML module goes deep on it."],
                    [k("'Big data analyst':"), " Hadoop and Spark appear in the posting; the last module of the course covers both."],
                    [k("'GenAI analyst':"), " prompt design and RAG on company data, taught in the generative AI module."],
                ],
            },
            { k: "h3", t: "Planning around Durga Puja and year-end" },
            {
                k: "p",
                r: ["Puja week empties many Kolkata calendars and fills others. If a module overlaps it, decide early: watch recordings during the break, or use the 3-year Flexi subscription to retake that module with a later batch."],
            },
            { k: "p", r: ["Year-end appraisals and audits can also squeeze weekday evenings. So tell your mentor in advance, and project deadlines can be planned around them."] },
            { k: "h3", t: "Signs you are ready for the capstone months" },
            {
                k: "ul",
                items: [
                    ["You can clean, join and summarise a new dataset in Pandas or SQL without a tutorial open."],
                    ["You can pick a sensible metric for a model and explain why it suits the business problem."],
                    ["You have built at least one dashboard that a non-technical reader understands at first glance."],
                    ["You can describe a RAG pipeline end to end, from chunking documents to checking answers."],
                ],
            },
            { k: "p", r: ["If two or more feel shaky, book a 1:1 doubt session or a Sector V lab slot before the capstone brief arrives."] },
            { k: "h3", t: "One learner's year" },
            { k: "note", r: ["Read the story as an illustration."] },
            {
                k: "p",
                r: ["Imagine Ananya, a tester at a Sector V services firm. She joins the weekday batch, uses her defect logs for a Bring Your Own Project, then books three lab sessions during the capstone months."],
            },
            {
                k: "p",
                r: ["By the end she has a defect-prediction model, a Power BI dashboard her team already uses, and a RAG assistant over test documentation. So she has three concrete stories for analyst and junior data scientist interviews."],
            },
            { k: "h3", t: "Kolkata's non-IT employers are building data teams too" },
            {
                k: "p",
                r: ["Kolkata's banks and consumer firms are worth a look, not only Sector V. For example, UCO Bank's January 2026 recruitment notice from its Kolkata head office lists Data Analyst, Data Scientist and AI/ML Engineer posts (", src("UCO Bank, Jan 2026", UCO), ")."],
            },
            {
                k: "p",
                r: ["Consumer goods follow the same path. ITC credits its analytics centre of excellence, Lighthouse, for many marketing decisions (", src("Campaign India, Jun 2025", ITC_AN), "), and Emami is building an Analytics Hub for data and AI-led decisions (", src("BestMediaInfo, Aug 2026", EMAMI), ")."],
            },
            { k: "p", r: ["So a banking or FMCG background is not a detour here. Instead, it can be your way in, once your projects speak that industry's language."] },
        ],
    },
    genai: {
        h2: "LLMs, RAG and Agents Inside the Data Science Syllabus",
        body: [
            [
                "Two modules take you past classic analytics. First you prompt large language models, build RAG over your own documents with LangChain and LlamaIndex, fine-tune models and try image generation with Stable Diffusion.",
            ],
            [
                "Next come agents that plan and act, built with AutoGen, CrewAI and LangGraph, linked through MCP and run on AWS Bedrock. Our blog explains ",
                link("what agentic AI means for a data science career", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Use in the Kolkata Batches", lead: "tools, libraries and platforms in the Kolkata batches, with scikit-learn, Seaborn, MongoDB and Hadoop among them." },
    placement: {
        h2: "Placement Assistance for Kolkata Learners",
        lead: ["Career help runs alongside your classes from the first month. It includes:"],
        bullets: ["Resume and LinkedIn profile reviews", "1:1 mock interviews modelled on MNC rounds", "A project portfolio checked by mentors", "Your profile shared with 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Kolkata: Roles and Employers",
        jobsLead: ["After the program, learners apply for roles such as:"],
        market: [
            {
                k: "p",
                r: [
                    "Employers on Indeed's Kolkata data scientist listings on 9 December 2026 included UST, Accenture, PwC, Genpact, Nihilent and Ericsson (",
                    src("Indeed, Dec 2026", INDEED),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Much of the city's tech work sits in Salt Lake Sector V. Wipro, TCS Gitobitan and PS Srijan Techpark are all near the Sector-V metro station (",
                    src("Wikipedia", METRO),
                    "), a few minutes from Learnbay's centre.",
                ],
            },
            {
                k: "p",
                r: [
                    "Learnbay's alumni record counts more than 1,000 people who started work as soon as their course ended. Over 300 now hold data science lead or manager titles, having taken the Data Science and AI program for Managers and Leaders.",
                ],
            },
            { k: "p", r: ["Listings and employer names are market facts, so they are not Learnbay placements."] },
        ],
        salaryH3: "Data Science Pay in India by Role",
        salaryLead: ["We found no recent, well-sampled salary figure for Kolkata alone, so these are national bands (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["Entry-level offers sit below these bands. So treat every number here as a market reading, never a Learnbay result; your pay depends on skills, experience and employer."],
    },
    projects: {
        h2: "Industry Projects in the Data Science Program",
        intro: "Expect 8 to 15 live industry projects and 2 to 3 capstones. Each uses a real business dataset, then ends with a result you present to a mentor.",
        // Kolkata hires in Sector V IT services, FMCG and healthcare: review analysis (consumer goods), IBM HR analytics (IT
        // services) and the health monitor show in full; the BMW pricing brief stays listed by title
        pick: [2, 1, 0],
        demand: {
            h3: "Data Science Projects Kolkata Employers Hire For",
            lead: [
                "Kolkata's demand is wider than IT. Banks, FMCG makers, hospitals and the port all run on data, so each row pairs a named employer with the project, module or elective that builds the matching skill. We read every source on 10 December 2026.",
            ],
            caption: "Local industries in Kolkata, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Kolkata or West Bengal", "What you build in the program"],
            rows: [
                [
                    "IT services and GCCs (Sector V, New Town)",
                    [k("Infosys"), " (New Town campus), with ", k("Wipro, TCS and Tech Mahindra"), " named by the Chief Minister (", src("The Week, Dec 2024", WEEK), ")"],
                    "IBM HR Analytics project; Statistics and Machine Learning module",
                ],
                [
                    "Banking",
                    [k("UCO Bank"), ", Kolkata head office, advertising Data Scientist and AI/ML Engineer posts (", src("UCO Bank, Jan 2026", UCO), "); ", k("Bandhan Bank"), ", head office role covering data analytics (", src("Bandhan Bank, Mar 2026", BANDHAN), ")"],
                    "BFSI domain elective; classification models; SQL in Database Management Systems",
                ],
                [
                    "FMCG and consumer goods",
                    [k("ITC"), " (registered office in Kolkata, ", src("ITC", ITC), "; analytics centre Lighthouse, ", src("Campaign India, Jun 2025", ITC_AN), "); ", k("Emami"), "'s Analytics Hub (", src("BestMediaInfo, Aug 2026", EMAMI), ")"],
                    "Amazon Customer Review Analysis; Supply Chain, E-Commerce and Retail elective",
                ],
                [
                    "Healthcare",
                    [k("Charnock Hospital, Woodlands Hospital and Manipal Hospitals"), ", using AI tools in Kolkata (", src("Digital Health News, Jul 2025", DHN), ")"],
                    "Samsung Health Monitor App project; Healthcare domain elective",
                ],
                [
                    "Port and logistics",
                    [k("Syama Prasad Mookerjee Port Kolkata"), ", with ", k("Adani"), " and ", k("JSW Infrastructure"), " at its gate-system launch (", src("Maritime Gateway, Oct 2026", PORT), ")"],
                    "Supply Chain elective; Hadoop and Spark for large movement logs; time series forecasting",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work and, where stated, the roles they advertise; they are not Learnbay placements or hiring partners.",
            ],
        },
    },
    centre: {
        h2: "Data Science Institute in Kolkata: The Sector V Centre",
        body: [
            ["Learnbay's Kolkata centre is on the 15th floor of Ambuja Neotia EcoCentre in Salt Lake Sector V. Coursework stays live online, but the centre adds optional project sessions with mentors."],
            ["Counsellors at the centre walk you through the syllabus, the fee and the EMI options in person. So book a slot before you go."],
            ["Live in Howrah, Behala or Dum Dum? Travel stays optional, because lessons, reviews of your projects and interview practice happen online as well."],
        ],
    },
    guidesIntro: "Shortlisting Kolkata institutes or still deciding on data as a career? Start with these Learnbay reads on programs, roles and interview skills.",
    faq: [
        {
            q: "What will the data science course fees in Kolkata add up to?",
            a: "At Learnbay the 9-month program is ₹1,20,000 plus 18% GST. Spread it with no-cost EMI over 6, 9 or 12 months or a zero-interest loan; scholarships of up to 25% are decided after a profile review.",
        },
        {
            q: "Where is Learnbay's data science centre in Kolkata?",
            a: "On the 15th floor of Ambuja Neotia EcoCentre, EM-4, EM-Block, Sector 5, Kolkata 700091. It is a short walk from Salt Lake Sector-V metro station on the Green Line. Book a slot before visiting.",
        },
        {
            q: "Can I attend data science classes offline in Kolkata?",
            a: "Partly. Teaching is live online, but the Sector V centre hosts optional classroom labs for project work with a mentor. Your counsellor then books the lab slots.",
        },
        {
            q: "Which companies hire data scientists in Kolkata?",
            a: "Indeed's Kolkata listings on 9 December 2026 named UST, Accenture, PwC, Genpact, Nihilent and Ericsson among others, across 200 data scientist vacancies. Also, UCO Bank's January 2026 notice listed Data Scientist posts. These names come from job ads, so they do not represent Learnbay placements.",
        },
        {
            q: "Is data science training in Kolkata possible alongside a full-time job?",
            a: "Yes. Weekday batches meet four evenings from 8:00 PM IST and weekend batches meet on Saturday and Sunday mornings. Every session is also recorded, and if work gets heavy the 3-year Flexi subscription moves you into a newer batch.",
        },
        {
            q: "Are there global capability centres in Kolkata that hire for data roles?",
            a: "Yes. EY's January 2026 study counts 20+ GCCs in Eastern India, and Kolkata's range from small teams to several hundred staff. Across India, foundit says roughly two-thirds of 2026's new GCC roles sought AI, automation or data science skills.",
        },
        {
            q: "How do I choose a data science institute in Kolkata?",
            a: "Look for live classes led by mentors, projects built on genuine business data, a syllabus reaching LLMs and agents, and career help you can verify. Batch size also matters, so Learnbay caps each batch at 25 seats.",
        },
        {
            q: "Which certificates does Learnbay's Kolkata data science course give?",
            a: "Two: an IBM course completion certificate and a capstone project certificate for your industry capstone. They are the same whether you study fully online or also use the Sector V lab.",
        },
    ],
    faqLabel: "Kolkata Questions",
    faqSub: "Local answers on fees, the Sector V centre, offline labs, working-hours batches and Kolkata's data job market",
    courseDescription: "Kolkata's live data science program from Learnbay, with optional classroom labs in Salt Lake Sector V. Over 9 months it covers Python, statistics, ML, LLMs, RAG, agents, Power BI, SQL and big data through 8 to 15 industry projects and 2 to 3 capstones. You leave with an IBM course completion certificate and a capstone certificate; placement assistance is part of the fee.",
    closing: {
        title: "Ready to see your data skill gap? It takes 10 minutes.",
        body: "Measure yourself against the data roles Kolkata employers advertise. Want a person on the line instead? Our counsellors answer on WhatsApp and phone, or meet them at Sector V.",
        related: ["Weighing other programs? Read ", link("how data science courses across India compare", DS_INDIA_BLOG), "."],
    },
    areasLede: "Learners from across Kolkata and Howrah join the live classes online, with optional project labs in Salt Lake Sector V.",
    sources: [
        `in.indeed.com/Data-Scientist-jobs-in-Kolkata,-West-Bengal | 200 data scientist vacancies in Kolkata; UST, Accenture, PwC, Genpact, Nihilent, Ericsson among employers | read 9 Dec 2026`,
        `${EY} | over 20 GCCs in Eastern India, over half US/Europe HQ; Kolkata centres from lean teams to several hundred (16 Jan 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: 64% of new GCC roles in 2026 need AI, data science or automation skills (1 Jul 2026) | read 9 Dec 2026`,
        `${METRO} | Salt Lake Sector-V station: Green Line terminus; near Wipro, TCS Gitobitan, PS Srijan Techpark | read 9 Dec 2026`,
        "https://www.office-hub.com/in/properties/ambuja-neotia-ecocentre-em-4-em-block-sector-v-kolkata-west-bengal-a0vQg00000GPAEHIA5 | EcoCentre about 7 minutes' walk from Salt Lake Sector V station (search result text; page fetch rate-limited) | 9 Dec 2026",
        `${GREEN} | Green Line: Salt Lake Sector-V to Howrah Maidan, under the Hooghly | read 9 Dec 2026`,
        `${YS_BSV} | Bengal Silicon Valley: 250 acres, 41 companies, Rs 30,000 cr expected, 7,500+ jobs, AI/data centres/GCCs; WB 2,800+ IT/ITES firms, 2 lakh+ staff, 32 govt + 60+ private IT parks; TCS 54-55k staff; exports Rs 8,000 cr to Rs 40,000+ cr (16 Jan 2026) | read 9 Dec 2026`,
        `in.indeed.com/Data-Analyst-jobs-in-Kolkata,-West-Bengal | 100 data analyst vacancies in Kolkata; Genpact, Accenture, PwC, Mendine Pharmaceuticals | read 9 Dec 2026`,
        `${TAGGD} | national data science salary bands by role (course-ds.ts table, 25 Nov 2025) | read 9 Dec 2026 (course file)`,
        `${WEEK} | Infosys New Town campus; CM names Wipro, TCS, Tech Mahindra in Kolkata (18 Dec 2024) | read 10 Dec 2026`,
        `${UCO} | UCO Bank HO Kolkata; Data Analyst, Data Scientist, AI/ML Engineer posts (13 Jan 2026) | read 10 Dec 2026`,
        `${BANDHAN} | Bandhan Bank HO Kolkata; role covering data analytics (25 Mar 2026) | read 10 Dec 2026`,
        `${ITC} | ITC registered office, Kolkata | read 10 Dec 2026`,
        `${ITC_AN} | ITC analytics centre of excellence, Lighthouse (Jun 2025) | read 10 Dec 2026`,
        `${EMAMI} | Emami Analytics Hub for data and AI-led decisions (Aug 2026) | read 10 Dec 2026`,
        `${DHN} | Charnock, Woodlands, Manipal Hospitals use AI in Kolkata (Jul 2025) | read 10 Dec 2026`,
        `${PORT} | SMP Kolkata gate system; Adani, JSW Infrastructure present (Oct 2026) | read 10 Dec 2026`,
    ],
};
export const applyKolkataDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
