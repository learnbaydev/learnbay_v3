import { ASSET } from "@/v3/lib/asset";
import { a, ext, h2, h3, p, quick, note, readTime, slug, AUTHOR, REVIEWER } from "../fde-blog-kit";
/**
 * Data Scientist Salary in India (course-city plan, client go-ahead 9 Dec 2026). Owns "data scientist salary in india"
 * and "data science jobs in india" (Blogs sheet, row 9). No city in the target terms; never "data scientist salary"
 * on the fees blog, never "is data science a good career" (owned by the DS roadmap).
 *
 * Sources, all read 9 Dec 2026 (the date in each link label is the source's own publish or update date):
 * - Indeed India, data scientist salaries: ₹12,26,344 a year average base, 282 salaries, updated 29 Nov 2026; range
 *   ₹7,10,290-₹21,17,331; cities Gurgaon ₹14,38,775, Hyderabad ₹13,80,290, Mumbai ₹13,40,506, Bengaluru ₹12,38,786,
 *   Chennai ₹11,71,226; companies Meesho ₹23,66,667, Expedia ₹23,62,500, Visa ₹22,66,667, PayPal ₹21,38,889, Udaan and
 *   PepsiCo ₹21,33,333; titles: intern ₹25,394 a month, junior ₹5,49,710, senior ₹15,58,580, lead ₹21,09,437.
 *   Pune page: ₹11,58,637, 15 salaries, updated 23 Nov 2026. (Delhi page last updated Oct 2023: not used.)
 * - AmbitionBox, data scientist (63.6k salaries, updated 7 Dec 2026): typical ₹15.2-16.8 LPA (1-8 yrs); 1-3 yrs
 *   ₹11.3-12.5, 3-6 ₹15-16.5, 6-9 ₹20.4-22.5; industries and companies as in the tables; city pages (6-9 Dec 2026).
 *   Junior DS ₹6.1-6.8 (359; 0-1 yr ₹4.5-6.5), senior DS ₹28.4-31.4 (17.5k), lead DS ₹34.2-37.8 (4.9k),
 *   data science intern ₹3.4-3.7 (5.2k; 0-1 yr ₹2.7-3).
 *   Glassdoor India could not be read (blocked to automated reading), so it is not cited.
 * - Taggd, "Data Science Jobs in India 2026" (25 Nov 2025): the role bands in course-ds.ts, 84,000+ listings,
 *   75-80% of openings for 0-5 and 5-10 years, 60-73% demand-supply gap.
 * - Naukri: data scientist search, 10,704 listings (691 at 0 years), read 9 Dec 2026; JobSpeak 6 Oct 2026 (Sep data)
 *   and 5 Nov 2026 (Oct data).
 * - foundit Insights Tracker via Storyboard18 (13 Jan 2026); Naukri World AI Day Report via Telangana Today (17 Jul 2026);
 *   Analytics India Magazine 1 crore study (7 Dec 2021, dated as such).
 * Market figures only: never Learnbay outcomes.
 */
const SLUG = "data-scientist-salary-in-india";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/datascience/data-science-and-ai-master-certification-program";
const INDEED = "https://in.indeed.com/career/data-scientist/salaries";
const INDEED_PUNE = "https://in.indeed.com/career/data-scientist/salaries/Pune--Maharashtra";
const AB = "https://www.ambitionbox.com/profile/data-scientist-salary";
const AB_CITY = (c) => `${AB}/${c}-location`;
const AB_JUNIOR = "https://www.ambitionbox.com/profile/junior-data-scientist-salary";
const AB_SENIOR = "https://www.ambitionbox.com/profile/senior-data-scientist-salary";
const AB_LEAD = "https://www.ambitionbox.com/profile/lead-data-scientist-salary";
const AB_INTERN = "https://www.ambitionbox.com/profile/data-science-intern-salary";
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
const NAUKRI = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const NAUKRI_FRESH = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const JOBSPEAK_OCT = "https://www.naukri.com/blog/naukri-jobspeak-white-collar-hiring-grows-14-in-october-manufacturing-roles-lead/";
const JOBSPEAK_SEP = "https://www.naukri.com/blog/naukri-jobspeak-october-2026-white-collar-hiring-ai-ml-growth/";
const FOUNDIT = "https://www.storyboard18.com/how-it-works/ai-roles-cross-2-9-lakh-in-2025-hiring-seen-up-32-in-2026-87532.htm";
const AI_DAY = "https://telanganatoday.com/ai-skills-feature-in-15-4-per-cent-of-tech-job-descriptions-naukri-report";
const AIM_CRORE = "https://analyticsindiamag.com/how-common-are-1crore-salaries-in-data-science-in-india/";
const DS_PAGE = (place) => `/datascience/${place}/data-science-course-training-in-${place}`;
const DS_INDIA = "/datascience/data-science-course-training-in-india";
const H = {
    avg: "What Is the Average Data Scientist Salary in India?",
    exp: "Data Scientist Salary in India by Experience",
    city: "Data Scientist Salary by City",
    company: "Which Companies and Industries Pay Data Scientists the Most?",
    skills: "Which Skills Raise a Data Scientist's Salary?",
    jobs: "Data Science Jobs in India: How Many Openings Are There?",
    fresher: "Data Scientist Salary for Freshers",
    compare: "How Does Data Scientist Pay Compare with ML and AI Roles?",
    path: "How to Become a Data Scientist and Reach the Higher Bands",
};
const id = (t) => `#${slug(t)}`;
const body = [
    quick(`The average <strong>data scientist salary in India</strong> is about ₹12.3 LPA in base pay on Indeed. AmbitionBox, which counts 63,600 salaries, shows ₹15.2-16.8 LPA. Junior data scientists start near ₹4.5-6.5 LPA, while seniors average ₹28.4-31.4 LPA and leads ₹34.2-37.8 LPA.`),
    p(`Each current figure here carries its source and date. First we split pay by experience, city, employer and skill. Then we count the data science jobs open in India today and show how freshers land a first role.`),
    {
        type: "table",
        head: ["Quick fact", "Figure", "Source"],
        rows: [
            ["Average base pay, all levels", "₹12,26,344 a year (282 salaries)", ext(INDEED, "Indeed, Nov 2026")],
            ["Typical range, 1-8 years", "₹15.2-16.8 LPA (63,600 salaries)", ext(AB, "AmbitionBox, Dec 2026")],
            ["Junior data scientist, under 1 year", "₹4.5-6.5 LPA", ext(AB_JUNIOR, "AmbitionBox, Dec 2026")],
            ["Senior data scientist", "₹28.4-31.4 LPA (17,500 salaries)", ext(AB_SENIOR, "AmbitionBox, Dec 2026")],
            ["Lead data scientist", "₹34.2-37.8 LPA (4,900 salaries)", ext(AB_LEAD, "AmbitionBox, Dec 2026")],
            ["Data scientist listings on Naukri", "10,704, of which 691 accept 0 years", ext(NAUKRI, "Naukri, Dec 2026")],
            ["Top of the cities Indeed lists", "Gurgaon, ₹14,38,775 a year", ext(INDEED, "Indeed, Nov 2026")],
        ],
        caption: "Data scientist pay snapshot, sources read on 9 Dec 2026. Job-market data only, so no course outcome is implied.",
    },
    h2(H.avg, "Average salary"),
    p(`No single official figure exists. Indeed reports an average base salary of ₹12,26,344 a year, while AmbitionBox shows a typical range of ₹15.2-16.8 LPA. Taggd, in turn, puts the usual average at ₹10-15 LPA for entry to mid-level roles.`),
    {
        type: "table",
        head: ["Source", "What it counts", "Figure", "Updated"],
        rows: [
            [ext(INDEED, "Indeed India"), "282 salaries from employees and job postings", "Average ₹12,26,344 a year; typical ₹7,10,290-₹21,17,331", "29 Nov 2026"],
            [ext(AB, "AmbitionBox"), "63,600 employee-reported salaries, 1-8 years", "Typical range ₹15.2-16.8 LPA", "7 Dec 2026"],
            [ext(TAGGD, "Taggd"), "Recruitment firm's market view", "₹4-28.9 LPA range; ₹10-15 LPA average for entry to mid-level; ₹30+ LPA when experienced", "25 Nov 2025"],
        ],
        caption: "Data scientist pay in India by source. Indeed counts base pay; AmbitionBox shows its average as a band.",
    },
    p(`Read the three together. Indeed's average mixes fresh hires and job-posting figures, so it sits lowest. AmbitionBox, however, draws on a far larger pool of working data scientists with one to eight years behind them. That lifts its band.`),
    p(`Monthly pay follows from the yearly figure. Divided by 12, Indeed's yearly average is about ₹1.02 lakh a month before tax. Take-home pay is lower, though, once PF, tax and other deductions come out.`),
    h3("Why do data scientist salary figures differ so much?"),
    {
        type: "ul",
        items: [
            "<strong>Different samples.</strong> AmbitionBox has 63,600 data points. Indeed's national page, by contrast, has 282, and some of its city pages fewer than 20.",
            "<strong>Base versus total pay.</strong> Indeed reports base salary. AmbitionBox, however, logs annual salary as employees state it, so fixed bonuses can creep in.",
            "<strong>The title is broad.</strong> At some firms a data scientist builds production models. At others, though, the same title covers reporting and dashboards.",
            "<strong>Timing.</strong> Taggd's bands date from November 2025. The platform figures here, in contrast, changed between October and December 2026.",
        ],
    },
    h2(H.exp, "By experience"),
    p(`Experience moves a data scientist's pay more than anything else. On AmbitionBox, 1-3 years average ₹11.3-12.5 LPA and 3-6 years ₹15-16.5 LPA. At 6-9 years the band reaches ₹20.4-22.5 LPA. Then a senior or lead title adds another step.`),
    {
        type: "table",
        head: ["Stage", "Title and experience", "Pay band", "Source"],
        rows: [
            ["Internship", "Data science intern, under 1 year", "₹2.7-3 LPA", ext(AB_INTERN, "AmbitionBox, Dec 2026")],
            ["Entry", "Junior data scientist, under 1 year", "₹4.5-6.5 LPA", ext(AB_JUNIOR, "AmbitionBox, Dec 2026")],
            ["Early career", "Data scientist, 1-3 years", "₹11.3-12.5 LPA", ext(AB, "AmbitionBox, Dec 2026")],
            ["Mid-level", "Data scientist, 3-6 years", "₹15-16.5 LPA", ext(AB, "AmbitionBox, Dec 2026")],
            ["Mid-level", "Senior data scientist, 3-6 years", "₹23.8-26.4 LPA", ext(AB_SENIOR, "AmbitionBox, Dec 2026")],
            ["Senior", "Senior data scientist, 6-9 years", "₹30.4-33.6 LPA", ext(AB_SENIOR, "AmbitionBox, Dec 2026")],
            ["Senior", "Lead data scientist, 6-9 years", "₹32.9-36.4 LPA", ext(AB_LEAD, "AmbitionBox, Dec 2026")],
            ["Leadership track", "Lead data scientist, 9-12 years", "₹37.4-41.4 LPA", ext(AB_LEAD, "AmbitionBox, Dec 2026")],
            ["Leadership track", "Lead data scientist, 12+ years", "₹38.7-42.8 LPA", ext(AB_LEAD, "AmbitionBox, Dec 2026")],
        ],
        caption: "Average pay by title and years of experience, as AmbitionBox shows it (a band around the average). Read 9 Dec 2026.",
    },
    {
        type: "bars",
        items: [
            { label: "Junior, under 1 year", value: "₹4.5-6.5 LPA", pct: 15 },
            { label: "Data scientist, 1-3 years", value: "₹11.3-12.5 LPA", pct: 29 },
            { label: "Data scientist, 3-6 years", value: "₹15-16.5 LPA", pct: 39 },
            { label: "Senior, 6-9 years", value: "₹30.4-33.6 LPA", pct: 78, hl: true },
            { label: "Lead, 12+ years", value: "₹38.7-42.8 LPA", pct: 100 },
        ],
    },
    p(`Each bar runs to the upper end of its band. Source: ${ext(AB, "AmbitionBox, Dec 2026")}, covering the data scientist, senior and lead pages.`),
    h3("Why the job title matters as much as the years"),
    p(`Look at the 3-6 year row twice. A data scientist with that experience averages ₹15-16.5 LPA. A senior data scientist with the same years, however, averages ₹23.8-26.4 LPA. So the title, and the scope behind it, is worth several lakh.`),
    p(`Indeed also shows that ladder from job postings. A junior data scientist averages ₹5,49,710, a senior ₹15,58,580 and a lead ₹21,09,437. Its principal data scientist average (₹14,45,215), though, rests on fewer postings, so treat it with care.`),
    {
        type: "roiForm",
        eyebrow: "Data Science · Salary & ROI",
        title: "Where could a data scientist role take your pay?",
        stats: [
            { value: "₹15.2-16.8 LPA", label: "Typical data scientist pay, 1-8 years" },
            { value: "₹28.4-31.4 LPA", label: "Typical senior data scientist pay" },
        ],
        source: { text: "AmbitionBox (Dec 2026)", href: id(H.exp) },
    },
    h2(H.city, "By city"),
    p(`Gurugram, Bengaluru and Chennai sit at the top on AmbitionBox, and Gurgaon also tops the cities Indeed lists. Yet the gap between the six big cities is small. In fact, under ₹3 LPA separates the highest and lowest AmbitionBox bands.`),
    {
        type: "table",
        head: ["City", "AmbitionBox typical range", "Salaries counted", "Indeed average", "Learnbay page"],
        rows: [
            ["Bangalore", "₹16-17.6 LPA", "18,900", "₹12,38,786", a(DS_PAGE("bangalore"), "Data Science Course in Bangalore")],
            ["Hyderabad", "₹15.4-17 LPA", "7,300", "₹13,80,290", a(DS_PAGE("hyderabad"), "Data Science Course in Hyderabad")],
            ["Pune", "₹14.7-16.2 LPA", "8,300", "₹11,58,637 (15 salaries)", a(DS_PAGE("pune"), "Data Science Course in Pune")],
            ["Delhi NCR", "Gurugram ₹17.1-18.9; New Delhi ₹15.4-17; Noida ₹15.5-17.1 LPA", "3,900 / 3,000 / 1,900", "Gurgaon ₹14,38,775", a(DS_PAGE("delhi"), "Data Science Course in Delhi")],
            ["Mumbai", "₹15.4-17 LPA", "4,500", "₹13,40,506", a(DS_PAGE("mumbai"), "Data Science Course in Mumbai")],
            ["Chennai", "₹15.9-17.5 LPA", "2,900", "₹11,71,226", a(DS_PAGE("chennai"), "Data Science Course in Chennai")],
        ],
        caption: "AmbitionBox city pages updated 6-9 Dec 2026; Indeed averages updated Nov 2026. Read 9 Dec 2026.",
    },
    p(`Sources: ${ext(AB_CITY("bengaluru"), "AmbitionBox Bengaluru")}, ${ext(AB_CITY("hyderabad"), "Hyderabad")}, ${ext(AB_CITY("pune"), "Pune")}, ${ext(AB_CITY("gurgaon"), "Gurugram")}, ${ext(AB_CITY("new-delhi"), "New Delhi")}, ${ext(AB_CITY("noida"), "Noida")}, ${ext(AB_CITY("mumbai"), "Mumbai")} and ${ext(AB_CITY("chennai"), "Chennai")} (Dec 2026); ${ext(INDEED, "Indeed, Nov 2026")} and ${ext(INDEED_PUNE, "Indeed Pune, Nov 2026")}.`),
    h3("Bangalore"),
    p(`For data scientists, Bengaluru has the deepest data: 18,900 salaries on AmbitionBox, with a typical range of ₹16-17.6 LPA. It also has the most openings. In fact, its 3,441 Naukri listings are close to a third of the national count.`),
    h3("Hyderabad"),
    p(`Hyderabad's AmbitionBox band is ₹15.4-17 LPA, and it comes second in Indeed's city list at ₹13,80,290. Naukri's JobSpeak also named it the fastest-growing metro for white-collar hiring in October 2026 (15%). In September, it led GCC hiring.`),
    h3("Pune"),
    p(`Pune posts the lowest AmbitionBox band, ₹14.7-16.2 LPA. Still, that comes from a large sample of 8,300 salaries. Indeed's Pune average of ₹11,58,637, however, rests on only 15. Naukri lists 1,461 data scientist roles in the city.`),
    h3("Delhi NCR"),
    p(`On AmbitionBox, Gurugram is the best-paid part of the region and of the country, at ₹17.1-18.9 LPA. New Delhi and Noida, meanwhile, sit near ₹15.4-17.1 LPA. Indeed's Gurgaon average, ₹14,38,775, is also its top city figure for data scientists.`),
    h3("Mumbai"),
    p(`Mumbai's band is ₹15.4-17 LPA on AmbitionBox, from 4,500 salaries, and ₹13,40,506 on Indeed. Its white-collar hiring fell 6% in September 2026. It then grew 12% year on year in October, by ${ext(JOBSPEAK_OCT, "Naukri JobSpeak, Nov 2026")}.`),
    h3("Chennai"),
    p(`Chennai surprises: its AmbitionBox band, ₹15.9-17.5 LPA, is level with Bengaluru's, though from 2,900 salaries. Indeed's Chennai average, however, is lower, at ₹11,71,226. Naukri's September JobSpeak also put Chennai second for GCC hiring growth, at 13%.`),
    note("Reading city figures", "A higher city average does not always mean more money for you. Rent, the employer mix and remote roles all shift the picture. So compare offers for the same role and level."),
    h2(H.company, "By company and industry"),
    p(`For data scientists, internet companies pay the most and IT services the least. AmbitionBox's industry bands start at ₹12.6-13.9 LPA in IT services and consulting. They then climb to ₹22.7-25.1 LPA in internet companies, almost double.`),
    {
        type: "table",
        head: ["Industry", "Typical data scientist pay", "Salaries counted"],
        rows: [
            ["IT services and consulting", "₹12.6-13.9 LPA", "21,200"],
            ["Analytics and KPO", "₹14.9-16.5 LPA", "4,000"],
            ["Management consulting", "₹15.9-17.6 LPA", "5,100"],
            ["Software product", "₹16.8-18.6 LPA", "3,200"],
            ["Internet", "₹22.7-25.1 LPA", "3,200"],
        ],
        highlight: [4],
        caption: "Industry bands from AmbitionBox (updated 7 Dec 2026), read 9 Dec 2026.",
    },
    p(`Source: ${ext(AB, "AmbitionBox, Dec 2026")}. AmbitionBox also names retail as the top-paying industry for the title. However, it shows that band only to signed-in users, so we left it out.`),
    h3("Pay at named employers"),
    p(`Take the employers with the most data scientist salary reports on ${ext(AB, "AmbitionBox (Dec 2026)")}. IT services firms cluster at the bottom, while analytics and global firms sit at the top:`),
    {
        type: "table",
        head: ["Employer", "Average pay band", "Salaries counted"],
        rows: [
            ["Infosys", "₹10-11.1 LPA", "419"],
            ["TCS", "₹10.2-11.3 LPA", "1,500"],
            ["Cognizant", "₹12.1-13.4 LPA", "518"],
            ["LTM", "₹13.1-14.5 LPA", "538"],
            ["Accenture", "₹14.3-15.9 LPA", "815"],
            ["Capgemini", "₹15.5-17.1 LPA", "585"],
            ["Deloitte", "₹16.7-18.4 LPA", "667"],
            ["Tiger Analytics", "₹17.5-19.4 LPA", "652"],
            ["IBM", "₹18.5-20.5 LPA", "577"],
            ["Fractal Analytics", "₹20.3-22.5 LPA", "771"],
        ],
        caption: "Popular employers on AmbitionBox (Dec 2026), all experience levels together. Read 9 Dec 2026.",
    },
    p(`Indeed ranks top payers from 36 months of job postings. For data scientists, Meesho (₹23,66,667), Expedia Group (₹23,62,500) and Visa (₹22,66,667) lead. PayPal, Udaan and PepsiCo then follow at about ₹21.3 lakh. Source: ${ext(INDEED, "Indeed, Nov 2026")}.`),
    h3("Which employer types hire most"),
    p(`Naukri showed 10,704 data scientist listings on 9 December 2026. Foreign MNCs posted 2,866, corporates 2,031, Indian MNCs 783 and startups 502. Accenture alone had 429, Infosys 177, EY 105 and Fractal Analytics 103. Source: ${ext(NAUKRI, "Naukri, Dec 2026")}.`),
    p(`Captive centres stand out at the top. For example, an ${ext(AIM_CRORE, "Analytics India Magazine study, Dec 2021")} looked at data science professionals earning over ₹1 crore. Captive centres, the in-house units of global firms now called GCCs, employed 38.7% of them.`),
    p(`The study is from 2021, so read it as a pattern instead of a current figure. Still, GCC hiring keeps rising: it grew 18% year on year in October 2026, by ${ext(JOBSPEAK_OCT, "Naukri JobSpeak, Nov 2026")}.`),
    h2(H.skills, "Skills that raise pay"),
    p(`Production machine learning, cloud and GenAI skills raise a data scientist's pay the most. That is because they move the work from analysis into building systems. No source prices each skill in rupees, but the demand signals agree.`),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Python and SQL.", html: "These are the floor, not the premium. For instance, AmbitionBox's data scientist page links to 38,700 open jobs asking for Python and 31,300 for SQL.", cross: false },
            { title: "Machine learning and deep learning.", html: "That page also counts 9,900 jobs asking for machine learning and 2,900 for deep learning. Interviews then test models you can explain and defend.", cross: false },
            { title: "Deployment and MLOps.", html: "Shipping, monitoring and retraining a model in a product is where the higher-paid ML engineer role begins.", cross: false },
            { title: "GenAI and NLP.", html: "foundit found GenAI and LLM skill demand up nearly 60% in 2025. AmbitionBox also counts 1,900 jobs asking for NLP.", cross: false },
            { title: "Cloud.", html: "AWS is among the top skills AmbitionBox lists for data scientists. In practice, most production data science now runs on AWS, Azure or GCP.", cross: false },
            { title: "Domain knowledge.", html: "Banking, retail, healthcare or supply chain context helps you frame the right problem. So management consulting pays above IT services.", cross: false },
        ],
    },
    p(`Naukri's ${ext(AI_DAY, "World AI Day Report, Jul 2026")} found AI skills in 15.4% of tech job descriptions, up from 0.9% in 2020. It also reported higher median salaries for professionals with AI skills.`),
    p("In particular, recruiter demand rose most in the ₹40-49 lakh and ₹50 lakh-plus brackets, the top of the pay ladder."),
    {
        type: "skillGapCta",
        title: "Which skills stand between you and the next data science pay band?",
        text: "A 10-minute online test maps your skills against the data scientist role. You then see which gaps hold your pay back.",
        cta: "Check Your Skill Gap",
        formLocation: "blog_ds_salary_skillgap",
    },
    h2(H.jobs, "Data science jobs"),
    p(`Naukri alone carries more than 10,000 open data scientist roles in India: 10,704 on 9 December 2026. AI and ML hiring is also growing much faster than the wider job market. Most openings, however, ask for some experience.`),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "10,704", text: "data scientist listings on Naukri: 3,441 in Bengaluru, 1,742 in Delhi NCR, 1,706 in Hyderabad and 1,461 in Pune.", source: ext(NAUKRI, "Naukri, Dec 2026") },
            { value: "+32%", text: "rise in AI/ML hiring in October 2026 over a year earlier; all white-collar hiring rose 14%.", source: ext(JOBSPEAK_OCT, "Naukri JobSpeak, Nov 2026") },
            { value: "2.9 lakh", text: "AI-linked roles posted in India in 2025, with a further 32% rise projected for 2026; machine learning holds a 34% share.", source: ext(FOUNDIT, "foundit via Storyboard18, Jan 2026") },
            { value: "60-73%", text: "gap between demand and supply across data scientists, ML engineers, data architects and DevOps engineers.", source: ext(TAGGD, "Taggd, Nov 2025") },
        ],
    },
    h3("What the open roles pay and where they are"),
    p(`Naukri lets you filter listings by advertised pay. On 9 December 2026, 5,285 data scientist listings sat in the ₹6-10 lakh band and 4,023 in ₹10-15 lakh. Another 3,503 sat in ₹3-6 lakh, and 1,004 under ₹3 lakh.`),
    p(`Bands overlap, and many listings hide pay. So the counts do not add up to the total.`),
    p(`Data scientist roles lean office-based: 9,180 listings said work from office, 1,042 hybrid and 482 remote. Also, 7,111 listings welcome postgraduates and 8,956 any graduate. So a postgraduate degree helps, but it is rarely the gate.`),
    h3("Which jobs count as data science jobs"),
    p(`Data science jobs in India span several titles. Taggd's report gives these ranges for the main ones. The ${a("/blogs/data-science-vs-data-analytics", "data science vs data analytics guide")} then explains how the work differs:`),
    {
        type: "table",
        head: ["Role", "Salary range in India"],
        rows: [
            ["Data Analyst", "₹2-14 LPA"],
            ["Data Scientist", "₹4-28.9 LPA (average ₹10-15 LPA)"],
            ["Experienced Data Scientist", "₹30+ LPA"],
            ["Data Engineer", "₹4-22.5 LPA"],
            ["Machine Learning Engineer", "About ₹10 LPA base, plus about ₹2 LPA bonus"],
        ],
        caption: "Data science salaries in India by role (Taggd, Nov 2025; market figures, not Learnbay outcomes).",
    },
    p(`Source: ${ext(TAGGD, "Taggd, Nov 2025")}. Taggd adds that 75-80% of openings target 0-5 or 5-10 years of experience. Naukri's September report, meanwhile, found AI/ML hiring growing fastest at 13-16 years (up 54%) and 8-12 years (up 28%).`),
    h2(H.fresher, "Freshers"),
    p(`On AmbitionBox, freshers usually start at ₹4.5-6.5 LPA as junior data scientists, while interns earn ₹2.7-3 LPA. Yet roles open to 0 years of experience are a small share of the market. So the first job is the hardest step.`),
    {
        type: "table",
        head: ["Entry route", "Pay", "Source"],
        rows: [
            ["Data science intern, under 1 year", "₹2.7-3 LPA (3,400 salaries)", ext(AB_INTERN, "AmbitionBox, Dec 2026")],
            ["Data science intern, stipend", "₹25,394 a month on average", ext(INDEED, "Indeed, Nov 2026")],
            ["AI-focused internships", "₹2-6.4 LPA", ext(TAGGD, "Taggd, Nov 2025")],
            ["Junior data scientist, under 1 year", "₹4.5-6.5 LPA (63 salaries)", ext(AB_JUNIOR, "AmbitionBox, Dec 2026")],
            ["Junior data scientist, all levels", "₹5,49,710 a year", ext(INDEED, "Indeed, Nov 2026")],
            ["Data scientist, 1-3 years", "₹11.3-12.5 LPA", ext(AB, "AmbitionBox, Dec 2026")],
        ],
        caption: "Entry-level data science pay in India. Read 9 Dec 2026.",
    },
    p(`Only 691 of the 10,704 data scientist listings on Naukri accept candidates with 0 years of experience. Delhi NCR had the most (144), then Bengaluru (107), Mumbai (85) and Pune (70). Source: ${ext(NAUKRI_FRESH, "Naukri, Dec 2026")}.`),
    p(`Those entry listings also pay less: 401 advertise ₹3-6 lakh, 318 advertise ₹6-10 lakh and 137 reach ₹10-15 lakh. Still, fresher AI/ML hiring grew 19% year on year in September 2026, by ${ext(JOBSPEAK_SEP, "Naukri JobSpeak, Oct 2026")}.`),
    h3("Why many freshers start as analysts"),
    p(`Many data scientists start as analysts or data engineers. They then move across once they have production work to show. The jump is real: from about ₹6 LPA as a junior to ₹11.3-12.5 LPA after one to three years.`),
    h2(H.compare, "DS vs ML vs AI pay"),
    p(`At equal experience, data scientists earn close to AI and ML engineers, and slightly more than ML engineers early on. However, the bigger gaps come from employer type and seniority, not the title on its own.`),
    {
        type: "table",
        head: ["Role", "Typical range (AmbitionBox)", "Salaries counted", "Full guide"],
        rows: [
            ["Data scientist", "₹15.2-16.8 LPA (1-8 years)", "63,600", "This guide"],
            ["Machine learning engineer", "₹12.8-14.2 LPA (1-6 years)", "9,900", a("/blogs/machine-learning-engineer-salary-in-india", "ML engineer salary in India")],
            ["AI engineer", "₹14.7-16.2 LPA (1-6 years)", "5,800", a("/blogs/ai-engineer-salary-in-india", "AI engineer salary in India")],
            ["AI ML engineer", "₹15.9-17.5 LPA (0-6 years)", "11,500", a("/blogs/ai-engineer-salary-in-india", "AI ML engineer pay")],
            ["Forward deployed engineer", "See the FDE guide", "-", a("/blogs/forward-deployed-engineer-salary-in-india", "FDE salary in India")],
        ],
        highlight: [0],
        caption: "AmbitionBox national pages, updated 5-7 Dec 2026 and read 9 Dec 2026. The experience spans differ by title.",
    },
    p(`The overlap is wide because the work overlaps. For example, a data scientist who deploys models, monitors them and adds LLM features does much of an ML or AI engineer's job. Offers then start to reflect that.`),
    h2(H.path, "How to get there"),
    p(`First learn statistics, Python and SQL, then build machine learning projects on real data. After that, add deployment and GenAI. Each step lines up with a pay band in the tables above, and each needs proof an interviewer can see.`),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Foundations.", html: `Statistics, Python, SQL and data cleaning come first. The ${a("/blogs/data-science-roadmap-beginner-to-specialist", "data science roadmap")} sets out the order and the time each stage takes.`, cross: false },
            { title: "Projects with real data.", html: `Build two or three end-to-end projects, from a business question to a model and its result. Our ${a("/blogs/data-science-projects", "data science projects guide")} also lists datasets by level.`, cross: false },
            { title: "Interview readiness.", html: `Expect SQL, statistics, ML theory and a case round. So practise with these ${a("/blogs/data-science-interview-questions", "data science interview questions")}.`, cross: false },
            { title: "Production and GenAI.", html: "Deploy one model behind an API, track it, then add an LLM feature. That step separates the ₹12 LPA band from the ₹25 LPA band.", cross: false },
            { title: "The title step.", html: "Finally, ask for scope that earns the senior title: owning a model end to end, mentoring, and presenting results to business leaders.", cross: false },
        ],
    },
    p(`Want a structured route? Learnbay's ${a(PROGRAM, "Data Science and GenAI Program")} runs 9 months, live online. It includes 8 to 15 live industry projects and 2 to 3 capstones. You earn a course completion certificate and a capstone project certificate.`),
    p(`The fee is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. The ${a("/blogs/data-science-course-fees-in-india", "data science course fees guide")} compares it with others. Each batch also has 25 seats, plus a 3-year Flexi Pass and 350+ hiring partners.`),
    p(`Learnbay alumni report a 129%* average salary hike (*self-reported and indicative). By contrast, every other pay figure on this page is market data, not a course outcome. To weigh programs, see the ${a("/blogs/best-data-science-course-in-india", "best data science course in India comparison")}.`),
    {
        type: "demoCta",
        title: "Planning your move into a data scientist role?",
        text: "On one call, a counsellor maps your background to the Data Science and GenAI Program. You then get the syllabus, the projects, the fee and a no-cost EMI plan.",
        points: ["Profile-based learning plan", "Projects for your domain", "Fee and EMI options"],
        cta: "Book a Live Demo",
        formLocation: "blog_ds_salary_demo",
    },
    {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            {
                title: "Salary guides",
                items: [
                    { label: "AI engineer salary in India", href: "/blogs/ai-engineer-salary-in-india" },
                    { label: "ML engineer salary in India", href: "/blogs/machine-learning-engineer-salary-in-india" },
                    { label: "FDE salary in India", href: "/blogs/forward-deployed-engineer-salary-in-india" },
                ],
            },
            {
                title: "Fees and careers",
                items: [
                    { label: "Data science course fees", href: "/blogs/data-science-course-fees-in-india" },
                    { label: "AI course fees", href: "/blogs/ai-course-fees-in-india" },
                    { label: "Data science roadmap", href: "/blogs/data-science-roadmap-beginner-to-specialist" },
                    { label: "Will AI replace data scientists?", href: "/blogs/will-ai-replace-data-scientists" },
                ],
            },
            {
                title: "Courses",
                items: [
                    { label: "Data Science and GenAI Program", href: PROGRAM },
                    { label: "Data Science Course in India", href: DS_INDIA },
                    { label: "Best data science courses in India", href: "/blogs/best-data-science-course-in-india" },
                ],
            },
        ],
    },
];
const faq = [
    {
        q: "What is the salary of a data scientist in India per month?",
        a: "Divided by 12, Indeed's ₹12,26,344 yearly base is about ₹1.02 lakh a month before tax. AmbitionBox's typical ₹15.2-16.8 LPA, meanwhile, comes to roughly ₹1.27-1.4 lakh gross. Your take-home is lower once PF and tax come out.",
    },
    {
        q: "What is the starting salary of a data scientist in India?",
        a: "On AmbitionBox, junior data scientists with under a year of experience average ₹4.5-6.5 LPA. Indeed's junior average is also close, at ₹5,49,710. Interns earn ₹2.7-3 LPA. Then, after one to three years, pay roughly doubles.",
    },
    {
        q: "Which city pays data scientists the most in India?",
        a: "Gurugram leads on AmbitionBox (₹17.1-18.9 LPA) and also tops the cities Indeed lists (₹14,38,775 for Gurgaon). Bengaluru and Chennai then follow on AmbitionBox. Still, the six big cities sit within about ₹3 LPA of each other.",
    },
    {
        q: "How many data science jobs are there in India?",
        a: "Naukri showed 10,704 data scientist listings on 9 December 2026, led by Bengaluru, Delhi NCR, Hyderabad and Pune. Taggd also reported 84,000+ listings in November 2025. Meanwhile, AI/ML hiring rose 32% year on year in October 2026.",
    },
    {
        q: "Which companies pay data scientists the highest salary in India?",
        a: "On Indeed's job-posting data, Meesho, Expedia Group and Visa lead at ₹22.7-23.7 lakh a year. On AmbitionBox, however, Fractal Analytics, IBM and Tiger Analytics top the most-reported employers. Internet firms also pay ₹22.7-25.1 LPA.",
    },
    {
        q: "How much does a senior data scientist earn in India?",
        a: "AmbitionBox puts senior data scientists at ₹28.4-31.4 LPA from 17,500 salaries. That splits into ₹23.8-26.4 LPA at 3-6 years, ₹30.4-33.6 LPA at 6-9 years and ₹34.8-38.5 LPA at 9-12 years. Leads, in turn, average ₹34.2-37.8 LPA.",
    },
    {
        q: "Can a data scientist earn ₹1 crore in India?",
        a: "Yes, but rarely and late in a career. For example, a 2021 Analytics India Magazine study counted about 1,400 data science professionals above ₹1 crore. Their median experience was 19.3 years, and most worked in Bengaluru, Delhi NCR and Mumbai.",
    },
    {
        q: "Do data scientists earn more than machine learning engineers in India?",
        a: "Slightly, on AmbitionBox: ₹15.2-16.8 LPA for data scientists against ₹12.8-14.2 LPA for ML engineers, though over different experience spans. Senior ML engineers, however, catch up at ₹27.7-30.6 LPA. Our ML and AI engineer salary guides compare them in full.",
    },
];
export const article = {
    slug: SLUG,
    layout: "v2",
    title: "Data Scientist Salary in India 2027: By Level and City",
    description: "Data scientist salary in India from Indeed, AmbitionBox, Taggd and Naukri: pay by experience, city, company and skill, plus data science jobs for freshers.",
    canonical: URL,
    ogImage: `${ASSET}/images/blog/data-scientist-salary-in-india-cover-1200.webp`,
    keywords: "data scientist salary in india, data science jobs in india, data scientist salary, data scientist salary per month, data scientist salary for freshers, senior data scientist salary india, data scientist salary bangalore",
    h1: "Data Scientist Salary in India 2027: By Experience, City, Company and Skill",
    h1Highlight: "Data Scientist Salary in India",
    eyebrow: null,
    category: "Careers & hiring",
    standfirst: "Every current data scientist pay figure for India, each with its source and date. We go from intern to lead, across six cities and the top-paying employers. Then we count the data science jobs open today.",
    caption: null,
    facts: [
        { value: "₹15.2-16.8 LPA", label: "typical pay, 1-8 years (AmbitionBox)", href: id(H.avg) },
        { value: "₹28.4-31.4 LPA", label: "senior data scientists (AmbitionBox)", href: id(H.exp) },
        { value: "10,704", label: "data scientist listings on Naukri", href: id(H.jobs) },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-24T00:00:00+05:30",
    modified: "2026-12-24T00:00:00+05:30",
    readTime: readTime(body),
    cover: {
        src: `${ASSET}/images/blog/data-scientist-salary-in-india-cover-1200.webp`,
        alt: "Data scientist salary in India for 2027, rising from fresher to lead, by experience, city, company and skill",
        width: 1200,
        height: 400,
    },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Data Science and GenAI Program",
        meta: "9 months · Live online · Completion and capstone certificates · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 2 }],
    finalCta: {
        title: "Want to know which data scientist pay band fits you?",
        text: "Tell us your current role, years in data and city. We then show where you sit against these data scientist bands, and which skills lift you to the next one.",
        primaryCta: "Talk to a counsellor",
    },
    breadcrumbName: "Data Scientist Salary in India",
    itemList: null,
    liveLdTypes: [],
    related: ["data-science-interview-questions", "data-science-roadmap-beginner-to-specialist", "will-ai-replace-data-scientists"],
    next: null,
    blocks: body,
    leads: {
        program: "Data Science and GenAI Program",
        compared: 1,
        heroTitle: "Want to know which data scientist pay band fits you?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My Data Science Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_salary_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data scientist salary band for your experience and the course ROI.",
            title: "Get your data scientist salary band & course ROI",
        },
    },
    faq: { heading: "FAQs", live: null, id: "faqs", items: faq, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
