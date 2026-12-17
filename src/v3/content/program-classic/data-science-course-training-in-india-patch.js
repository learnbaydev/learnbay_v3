import { dataScienceCourseTrainingInIndia as base } from "@/v3/content/program-classic/data-science-course-training-in-india";
import { ratings } from "@/v3/content/company/reviews";
/* sources, read 10 Dec 2026 */
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
const JLL = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
const FICCI = "https://www.businesstoday.in/amp/real-estate/story/india-to-host-more-than-2400-gccs-employ-2-8-million-professionals-by-2030-ficci-anarock-514378-2026-02-03";
const HYD = "https://yourstory.com/2026/09/hyderabad-houses-515-gccs-to-add-50-70-in-next-1-year-report";
const ZINNOV = "https://zinnov.com/centers-of-excellence/zinnov-nasscom-india-gcc-landscape-2026-report/";
const NAUKRI = "https://www.peoplematters.in/news/recruiting-and-onboarding/ai-hiring-jumps-25percent-as-jaipur-and-coimbatore-emerge-as-fresher-hiring-hubs-naukri-51223";
/** an external citation: nofollow, new tab */
const src = (label, href) => `<a href="${href}" target="_blank" rel="nofollow noopener">${label}</a>`;
/** an internal link (dofollow) */
const ln = (href, label) => `<a href="${href}">${label}</a>`;
const DS = (place, slug) => `/datascience/${place}/${slug}`;
const p = (html) => ({ tag: "p", html });
const h2 = (html) => ({ tag: "h2", html });
const h3 = (html) => ({ tag: "h3", html });
const ul = (...items) => ({ tag: "ul", items });
const table = (...rows) => ({ tag: "table", rows: [rows[0].map((c) => `<strong>${c}</strong>`), ...rows.slice(1)] });
/* ------------------------------------------------------------------ the live prose, fixed in place */
/** heading levels: the live h4s sat straight under h2s */
const RETAG = {
    "About Data Science Course in India In Collaboration with IBM": "h2",
    "What are the potential career benefits of Learnbay’s data scientist institute in India?": "h3",
    "Career Service Pro": "h3",
    "Does Learnbay tend to provide the best data scientist course in India? Is it worth it?": "h3",
    "What job roles can you get into with Learnbay’s online data science course in India?": "h3",
};
/** same facts, fresh words (module notes, project cards) and house-rule fixes (long dashes) */
const REWORD = {
    "So, if you are enthusiastic about pursuing a career in the data science field, enroll in Learnbay’s data science courses. Before that, ensure the requisites –": "So, if you are keen on a data science career, enroll in Learnbay’s data science courses. Before that, check the requisites:",
    "<strong>Excellent career gains are –</strong>": "<strong>Excellent career gains are:</strong>",
    "Here are the few domains that experts can choose as per their interests –": "Here are a few domains that experts can choose as per their interests:",
    "Module Details:": "Module details, in the order you study them:",
    "INDUCTION + ORIENTATION": "<strong>Induction + Orientation</strong> (3 days)",
    "Understand the GenAI &amp; Agentic AI landscape, tools, expectations, and how this program aligns with your career goals.": "Get to know the GenAI and Agentic AI landscape, the tools and what to expect. Then see how the program fits your career goals.",
    "PYTHON FOR GENAI": "<strong>Python for GenAI</strong> (1 month)",
    "Build a strong Python foundation tailored for developing, integrating, and controlling GenAI workflows.": "Learn Python well enough to build, connect and steer GenAI workflows on your own.",
    "FOUNDATION FOR GENAI": "<strong>Foundation for GenAI</strong> (1 month)",
    "Learn core ML, deep learning, and NLP concepts that power modern large language models.": "Cover the machine learning, deep learning and NLP ideas that sit underneath today's large language models.",
    "ADVANCED GENERATIVE AI": "<strong>Advanced Generative AI</strong> (1.5 months)",
    "Design, build, and optimize LLM-based applications using prompts, embeddings, RAG, and fine-tuning.": "Plan, build and tune LLM apps with prompts, embeddings, retrieval (RAG) and fine-tuning.",
    "Samsung Health Monitor App": "<strong>Samsung Health Monitor App</strong>",
    "Samsung will launch a new healthcare app soon. The key goal of this app is accurate human activity tracking and providing relevant health-related recommendations. Continuous analysis of a massive amount of mobile data is required for such an app.": "Samsung plans to release a new healthcare app. Its main aim is to track human activity accurately and then suggest relevant health steps. To do that, the app has to analyse a very large flow of mobile data without a break.",
    "IBM HR Analytics": "<strong>IBM HR Analytics</strong>",
    "IBM intends to boost its HR department by identifying employees' masked inconsistency. They need models to identify the graphical variations in their 14000+ employees' performances. Help them build models with your regressions and other Data science abilities.": "IBM wants its HR team to find hidden inconsistencies among staff. So it needs models that spot the patterns of variation across the performance of its 14000+ employees. In this project, you build those models with regression and other data science skills.",
    "Amazon Customer Review Analysis": "<strong>Amazon Customer Review Analysis</strong>",
    "Amazon has made a goal to identify the most successful consumer electronic products. For these, they require live customer review analysis. You can participate in the assisting project of customer insight regeneration from the ongoing and existing reviews via a suitable data visualization approach.": "Amazon wants to find its most successful consumer electronics products. For that, it needs live analysis of customer reviews. Here, you help rebuild customer insights from current and past reviews, using a suitable data visualization approach.",
    "BMW Used Car Price Optimization": "<strong>BMW Used Car Price Optimization</strong>",
    "BMW allows existing customers to sell used cars but many competitors are now offering better resale values. A data science-powered statistical app from BMW will provide the best market value for used cars based on parameters like Km driven, daily pricing up and down, manufacturing dates, etc. Develop your analytical skills through such projects.": "BMW lets existing customers sell their used cars, but many rivals now offer better resale value. So a statistical app powered by data science would quote the best market value for a used car. It would weigh km driven, daily price movement, manufacturing date and similar inputs. Projects like this one build your analytical skills.",
    // readability pass (10 Dec 2026, second audit): same facts, shorter sentences, clearer links between them
    "Data science is an economically growing sector for working pros at various career levels. A data scientist in India, on average, earns INR 7 lacs - 25 lacs per year. It can vary depending on the work experience, domain, and skill set.": "Data science is a growing sector for working pros at every career level. For example, a data scientist in India earns INR 7 lacs - 25 lacs per year on average. However, pay varies with work experience, domain and skill set.",
    "Getting involved in a generic course can limit growth and career success chances. Thus, enrolling in an industry-driven program with job support can help you.": "But a generic course can limit your growth and career success. So an industry-driven program with job support can help you more.",
    "Learnbay has made an impact on industry-specific training programs in India. Data science careers in India are getting more appealing, alluring many experts to rethink their career paths.": "Learnbay has made an impact on industry-specific training in India. Also, data science careers here keep getting more appealing, so many experts now rethink their career paths.",
    "The existing digital markets demand insightful strategies to conquer success amidst triggering industry rivalries. The digital landscape in India welcomes enormous data-driven changes with exclusive government support. Thus, the demand for skilled data experts advances every year.": "Today's digital markets demand smart strategies, because rivalry is tough in every industry. Also, India's digital landscape is changing fast with data, and the government supports that change. So the demand for skilled data experts grows every year.",
    "Domain-specific upskilling is effective in facing career competition and attaining success. The country's diverse economy creates a space for specific domain knowledge and skills. Thus, we at Learnbay focus on an extensive data science training program in your domain of expertise.": "Domain-specific upskilling helps you face career competition and succeed. Also, the country's diverse economy needs specific domain knowledge and skills. So at Learnbay, we focus on a thorough data science training program in your domain of expertise.",
    "The data science program entails GenAI-rich training courses with global career paths. Experts have the privilege of working on capstone projects in chosen domains. This helps experts understand real-world business issues and solve them efficiently.": "The data science program includes GenAI-rich training with global career paths. Also, experts work on capstone projects in their chosen domains. As a result, they understand real-world business issues and solve them well.",
    // final audit (10 Dec 2026): two live paragraphs over 60 words, split in two (a blank line starts a new paragraph); every claim kept
    "MS certificate accreditation helps you earn skill sets according to the latest trends, increasing your resume's visibility across various job portals. Top MNCs mostly prefer valuable certificates that can give you global exposure and make you stand out. This certification states unique skill sets to help you stand out in the career race. Increased career credibility enhances your career power with prime job calls.": "The MS certificate helps you build skills that match the latest trends. It also makes your resume more visible on job portals. Top MNCs mostly prefer valuable certificates that give you global exposure and help you stand out.\n\nThis certification shows your unique skill set, so you stand out in the career race. In turn, more career credibility brings you better job calls.",
    "We have emplaced numerous candidates in top global companies and startups. More than 1000+ Learnbay alumni have already started working as soon as they completed the course. Rest got recruited in a few months. Even 300+ candidates have directly joined data science project leadership or manager designation after completing the Data Science and AI program for Managers and leaders. Here are some of our alumni sharing their hard work and success:": "We have placed many candidates in top global companies and startups. In fact, 1000+ Learnbay alumni started working as soon as they completed the course, and the rest got recruited within a few months.\n\nAlso, 300+ candidates moved straight into data science project leadership or manager roles after completing the Data Science and AI program for Managers and Leaders. Here are some of our alumni sharing their hard work and success:",
};
/** "MS Excel – Beginners and Advanced" and any other list item with a long dash */
const undash = (s) => s.replace(/\s*[–—]\s*/g, " - ");
function fixProse(blocks) {
    return blocks.flatMap((b) => {
        if (b.items)
            return [{ ...b, items: b.items.map(undash) }];
        const html = b.html ?? "";
        const tag = b.tag === "h4" && RETAG[html] ? RETAG[html] : b.tag;
        // a reworded paragraph may be split in two: a blank line in REWORD starts a new block with the same tag
        return undash(REWORD[html] ?? html)
            .split("\n\n")
            .map((part) => ({ ...b, tag, html: part }));
    });
}
/* ------------------------------------------------------------------ new India-wide sections */
const DEMAND = [
    h2("Where India Hires for Data and AI Roles: Demand by State"),
    p(`Data and AI hiring in India is spread over more states than most learners expect. Karnataka and Delhi NCR lead, but Maharashtra, Telangana and Tamil Nadu also post a large share of AI jobs. So you can build skills from home first and still aim at the hub that suits you.`),
    p(`The table below brings three kinds of signal together: the share of AI job listings by city, the share of 2025 office space taken by global capability centres (GCCs), and recent hiring growth. Each figure links to the report it comes from.`),
    table(["State or region", "Main hubs", "What the data shows", "Source"], [
        "Karnataka",
        "Bengaluru",
        "25.4% of AI job listings; 34-39% of GCC office leasing in 2025",
        `${src("CBRE via Business Today, Feb 2026", CBRE)}; ${src("JLL, Feb 2026", JLL)}`,
    ], [
        "Delhi NCR (Delhi, Haryana, Uttar Pradesh)",
        "Gurugram, Noida, Delhi",
        "24.8% of AI job listings; 14% of GCC leasing in 2025",
        `${src("CBRE via Business Today, Feb 2026", CBRE)}; ${src("FICCI-Anarock via Business Today, Feb 2026", FICCI)}`,
    ], [
        "Maharashtra",
        "Mumbai, Pune",
        "Mumbai 19.2% and Pune 9.6% of AI job listings; Pune 15-20% of GCC leasing in 2025",
        `${src("CBRE via Business Today, Feb 2026", CBRE)}; ${src("JLL, Feb 2026", JLL)}`,
    ], [
        "Telangana",
        "Hyderabad",
        "12.5% of AI job listings; about 515 GCCs with 3 lakh+ staff, around 20% of India's GCCs",
        `${src("CBRE via Business Today, Feb 2026", CBRE)}; ${src("FICCI-Anarock via YourStory, Sep 2026", HYD)}`,
    ], [
        "Tamil Nadu",
        "Chennai, Coimbatore",
        "Chennai 6.4% of AI job listings and 19% growth in GCC hiring; Coimbatore 16% growth in fresher hiring",
        `${src("CBRE via Business Today, Feb 2026", CBRE)}; ${src("Naukri JobSpeak via People Matters, Aug 2026", NAUKRI)}`,
    ], ["West Bengal", "Kolkata", "2.1% of AI job listings", src("CBRE via Business Today, Feb 2026", CBRE)], ["Rajasthan", "Jaipur", "17% growth in fresher hiring", src("Naukri JobSpeak via People Matters, Aug 2026", NAUKRI)]),
    p(`The listing shares come from CBRE Research's study of over 64,500 AI-tagged job posts on Naukri.com, across seven cities. Growth figures are year on year. All of these are market numbers, not Learnbay placement results.`),
    h3("The National Picture in Four Numbers"),
    p("First, a quick look at the whole country, because state shares only make sense against the total:"),
    ul(`<strong>2,117 GCCs</strong> run 3,728 centres in India with 2.36 million people, as of March 2026 (${src("Zinnov-Nasscom GCC Landscape, FY2026", ZINNOV)}).`, `<strong>2,400+ GCCs</strong> and 2.8 million professionals are expected by 2030 (${src("FICCI-Anarock via Business Today, Feb 2026", FICCI)}).`, `<strong>31 million sq ft</strong> of office space went to GCCs in 2025, a record year (${src("JLL, Feb 2026", JLL)}).`, `<strong>25% year-on-year growth</strong> in hiring for AI and machine learning roles (${src("Naukri JobSpeak via People Matters, Aug 2026", NAUKRI)}).`),
    p("In short, the demand is national. However, it still clusters in a handful of metros, so where you live shapes how you job hunt more than what you learn."),
    h3("What This Means If You Live Outside the Big Hubs"),
    p("You do not need to move before you learn. Classes are live online in IST, so a learner in Nagpur or Patna sits in the same session as one in Bengaluru. Instead, the move question comes later, once interviews start."),
    p("Even then, many GCC roles are hybrid. So it helps to list the two or three hubs you would accept early. Then shape your portfolio around the industries those hubs hire for."),
    p("Also, smaller cities are not standing still. For instance, Jaipur and Coimbatore both posted double-digit growth in fresher hiring in mid-2026. That makes a first data role closer to home more realistic than it was a few years ago."),
    h3("Matching a Domain Elective to the Hub You Want"),
    p("Domain electives are part of the program, at no extra charge. Here is our own guidance on pairing them with the industries each region is known for. It is a starting point for a talk with your mentor, not a hiring promise."),
    table(["If you are aiming at", "Industries common there (our summary)", "Electives worth a look"], ["Bengaluru", "Product companies, GCCs, e-commerce", "Retail, E-Commerce and Supply Chain; Cloud and DevOps"], ["Mumbai", "Banking, insurance, media", "BFSI; Media, Hospitality and Transportation"], ["Pune", "Automotive, manufacturing, GCCs", "Automotive, IoT and Embedded; Manufacturing, Mechanical and Telecom"], ["Hyderabad", "GCCs, pharma, life sciences", "Healthcare, Pharma and Clinical Research"], ["Delhi NCR", "Consulting, telecom, consumer internet", "Sales, Marketing and HR; Manufacturing, Mechanical and Telecom"], ["Chennai", "Automotive, SaaS, banking operations", "Automotive, IoT and Embedded; BFSI"]),
    p("Above all, pick the elective that builds on work you have already done. A domain you know lets you explain your projects in the language a hiring manager uses every day."),
];
const CHOOSE = [
    h2("Which Learnbay Data Science Page Fits Where You Live?"),
    p("This page covers data science training for all of India. Learnbay also runs city pages that add local detail: hiring data for that city, commute tips and, where there is one, the address of the centre or lab. Read the one closest to you, then come back here to compare programs."),
    table(["If you live in or near", "Read this page", "What it adds"], ["Bengaluru", `${ln(DS("bangalore", "data-science-course-training-in-bangalore"), "Data Science Course in Bangalore")}`, "Bangalore course details and local context"], ["Marathahalli and the Outer Ring Road", `${ln(DS("bangalore", "data-science-course-training-in-marathahalli"), "Data Science Course in Marathahalli")}`, "Course details for Outer Ring Road professionals"], ["Hyderabad", `${ln(DS("hyderabad", "data-science-course-training-in-hyderabad"), "Data Science Course in Hyderabad")}`, "GCC hiring around the city"], ["Pune", `${ln(DS("pune", "data-science-course-training-in-pune"), "Data Science Course in Pune")}`, "Domain electives for Pune industries"], ["Delhi, Gurugram", `${ln(DS("delhi", "data-science-course-training-in-delhi"), "Data Science Course in Delhi")}`, "NCR employers and metro routes"], ["Noida", `${ln(DS("india", "data-science-course-training-in-noida"), "Data Science Course in Noida")}`, "The Sector 3 classroom lab"], ["Mumbai", `${ln(DS("mumbai", "data-science-course-training-in-mumbai"), "Data Science Course in Mumbai")}`, "Hybrid project labs"], ["Chennai", `${ln(DS("chennai", "data-science-course-training-in-chennai"), "Data Science Course in Chennai")}`, "GCC and automotive hiring"], ["Kolkata", `${ln(DS("india", "data-science-course-training-in-kolkata"), "Data Science Course in Kolkata")}`, "Optional classroom labs"], [
        "Smaller cities",
        `${ln(DS("india", "data-science-course-training-in-jaipur"), "Jaipur")}, ${ln(DS("india", "data-science-course-training-in-kochi"), "Kochi")}, ${ln(DS("india", "data-science-course-training-in-coimbatore"), "Coimbatore")}, ${ln(DS("india", "data-science-course-training-in-indore"), "Indore")}, ${ln(DS("india", "data-science-course-training-in-nagpur"), "Nagpur")}, ${ln(DS("india", "data-science-course-training-in-bhubaneswar"), "Bhubaneswar")}, ${ln(DS("india", "data-science-course-training-in-patna"), "Patna")}`,
        "Live online study from that city",
    ], ["Anywhere else in India", "This page", "All four programs side by side"]),
    h3("Same Live Classes, Different Local Detail"),
    p("The teaching does not change from city to city. You join the same live classes, mentors and projects for the program you pick. What changes is the local layer: who hires near you, how long the commute to a lab is, and which electives match nearby employers."),
    p(`Still want a ranked view of the wider market first? Our ${ln("/blogs/best-data-science-course-in-india", "comparison of data science courses in India")} weighs other institutes on syllabus, fees and placement terms.`),
    // third-party ratings (E-E-A-T, final audit 10 Dec 2026): the same platform scores the city pages and blogs show
    p(`Learners rate Learnbay ${ratings.platforms.filter((x) => x.rating).map((x) => `${x.rating} on ${x.name}`).join(", ").replace(/, ([^,]*)$/, " and $1")}.`),
    h3("When a Classroom Matters, and When It Does Not"),
    p("Most learners never need a classroom. Live online classes cover the full syllabus, and backup classes in other batches help when work runs late. However, a room helps in two cases: capstone sprints with your group, and mock interviews you want to rehearse face to face."),
    p("That is what the hybrid mode is for. You take theory online, then use a classroom for capstone projects and interview preparation. If your city page lists a centre, book a slot before you visit."),
    h3("A Study Week From Anywhere in India"),
    p("All batches run on IST. Weekday batches meet Monday to Friday for 2 hours a day. Weekend batches meet Saturday and Sunday for 3.5 hours a day. So the choice is mostly about your job, not your city."),
    ul("<strong>Weekday batch:</strong> suits steady day shifts. Plan one extra hour on two evenings for assignments.", "<strong>Weekend batch:</strong> suits rotating shifts and long commutes. Keep one weekday evening for project work.", "<strong>Shift workers:</strong> the Flexi Pass lets you attend any ongoing batch, so a missed week is not a lost week."),
    h3("Picking Between the Four Programs on This Page"),
    p("Next, compare the four programs on the facts this page already states. Fees include GST."),
    table(["Program", "Live hours", "Weekday / weekend length", "Capstones / projects", "Flexi Pass", "Fee"], ["Foundational Data Science and AI Training", "220+", "6 / 8 months", "1 / 8", "1 year", "₹93,220"], ["Advance Data Science and AI Certification", "270+", "7 / 9 months", "2 / 12", "3 years", "₹1,05,000"], ["Data Science and AI Certification for Managers and Leaders", "340+", "11 / 13 months", "2 / 15", "3 years", "₹1,15,000"], ["Data Science and AI Training with Placement Assistance", "380+", "13 / 15 months", "3 / 15", "3 years", "₹1,47,500"]),
    p("In practice, the choice comes down to two questions. First, do you need placement help, or only skills? Second, will you lead a team soon? If you need placement support, the 380+ hour track adds the most capstones. If you manage people, the leaders track covers all domain electives."),
    p("Meanwhile, the foundational course is the shortest route to core skills, but it has no domain electives. So if you want an industry focus, start one level up."),
];
/* ------------------------------------------------------------------ FAQ: same claims, reworded; plus an India-wide group */
const FAQ = [
    {
        id: "course-related",
        label: "Course Related",
        items: [
            {
                q: "Which data science courses does Learnbay offer learners in India?",
                a: "There are four: the Foundational Data Science Training Course, the Advance Data Science Certification Course, the Data Science Certification Course for Managers and Leaders, and Data Science Training with Placement Assistance. So you pick by your goal and the time you have.",
                level: 3,
            },
            {
                q: "Do I need a background in data or coding before I join?",
                a: "The Data Science Foundation course has no prerequisites. Every module suits beginners and starts from scratch. Also, non-IT learners and non-programmers get special classes and extra help. Still, basic applied mathematics or statistics is a must.",
                level: 3,
            },
            {
                q: "What happens if an emergency makes me miss classes?",
                a: "First, you get backup classes in another batch. If you have to miss more than a few classes, you can also move to the next batch and continue from there.",
                level: 3,
            },
            {
                q: "What is the Flexi Pass, and how long does it last?",
                a: "Learners in the Data Science live classroom training get a Flexi Pass. It shares every ongoing batch with you for 1 to 3 years, so you can attend live sessions in any batch and learn at your own pace. That makes it a good fit for shift and weekend workers. Access by course:",
                list: [
                    "Foundational Data Science and AI Training course: 1 year",
                    "Advance Data Science and AI Certification course: 3 years",
                    "Data Science and AI Certification Course for Managers and Leaders: 3 years",
                    "Data Science and AI Training with Placement Assistance: 3 years",
                ],
                level: 3,
            },
            {
                q: "How long do the programs take, and when are classes held?",
                a: "Each one runs 6 to 15 months, with live lectures, hands-on work on live projects and interview preparation. Weekday batches meet Monday to Friday for 2 hours a day. Weekend batches meet Saturday and Sunday for 3.5 hours a day. By course:",
                list: [
                    "Foundational Data Science and AI Training (220+ hours): 6 months on weekdays, 8 months on weekends",
                    "Advance Data Science and AI Certification (270+ hours): 7 months on weekdays, 9 months on weekends",
                    "Data Science and AI Certification Course for Managers and Leaders (340+ hours): 11 months on weekdays, 13 months on weekends",
                    "Data Science and AI Training with Placement Assistance (380+ hours): 13 months on weekdays, 15 months on weekends",
                ],
                level: 3,
            },
            {
                q: "Can I study online, in a classroom, or both?",
                a: "Learnbay runs data science training both online and in classrooms. So you choose the mode that fits your week.",
                level: 3,
            },
            {
                q: "How does the hybrid mode work in the IBM data science courses?",
                a: "You attend the theory classes online. Then you use a classroom for all the capstone projects and the interview preparation sessions.",
                level: 3,
            },
        ],
    },
    {
        id: "domain-electives",
        label: "Domain Electives",
        items: [
            {
                q: "What does domain specialization add to these courses?",
                a: "It adds industry-specific, full-stack data science modules, so you learn the best practices of one industry. Three of the four courses include it; the foundational data science course does not.",
                level: 3,
            },
            {
                q: "Which domain electives can I choose from?",
                a: "The electives on offer are:",
                list: [
                    "Advanced Data Structure and Algorithms",
                    "Automotive, IoT and Embedded",
                    "Cloud and DevOps",
                    "Sales, Marketing and HR",
                    "Retail, E-Commerce and Supply Chain",
                    "Healthcare, Pharma and Clinical Research",
                    "BFSI",
                    "Manufacturing, Mechanical and Telecom",
                    "Media, Hospitality and Transportation",
                    "Oil, Gas and Energy",
                ],
                level: 3,
            },
            {
                q: "How do I pick the right elective for me?",
                a: "Base it on your past work, your degree and where you want your career to go. You can also book a slot with an industry expert for a no-cost profile review and career guidance.",
                level: 3,
            },
            {
                q: "Why does domain knowledge matter in data science?",
                a: "Advanced course learners choose a domain elective because business knowledge shapes feature engineering and modelling. Knowing the industry helps you build more precise predictive models from a dataset's attributes. As a result, the model is also easier to read in a real-world setting.",
                level: 3,
            },
            {
                q: "Can I take more than one elective, and does it cost extra?",
                a: "Yes, up to a set maximum per course, across tech and non-tech domains. The Advance Data Science and AI Certification course allows up to 2 domains. The Managers and Leaders course and the Placement Assistance course allow all domains. There is no extra charge, because domain electives and capstone projects are part of the curriculum.",
                level: 3,
            },
            {
                q: "What if I have no experience in any domain?",
                a: "That is fine. You can pick any elective, build domain expertise from the start and still work on real-time industry projects.",
                level: 3,
            },
            {
                q: "Can I switch my elective later?",
                a: "Yes. You can change electives or repeat the training at any time within your course access period.",
                level: 3,
            },
        ],
    },
    {
        id: "payments-and-scholarships",
        label: "Payments and Scholarships",
        items: [
            {
                q: "What do Learnbay's data science courses cost in India?",
                a: "All fees include GST:",
                list: [
                    "Foundational Data Science and AI Training course: ₹93,220",
                    "Advance Data Science and AI Certification course: ₹1,05,000",
                    "Data Science and AI Certification Course for Managers and Leaders: ₹1,15,000",
                    "Data Science and AI Training with Placement Assistance: ₹1,47,500",
                ],
                level: 3,
            },
            {
                q: "Can I pay the fee in instalments?",
                a: "Yes. You can pay by credit card with a no-cost EMI for up to 11 months. Or you can take a zero-interest loan by submitting your Aadhaar card, PAN card and 3 months' salary slips.",
                level: 3,
            },
            {
                q: "Are scholarships or group discounts available?",
                a: "Learnbay occasionally offers a 15-20% scholarship to early birds, so check the website or ask the sales team about current discounts. A group discount also applies when you join with friends: 5% extra for a group of 2, 8% extra for a group of 3, and up to 10% for a group of 4 or more.",
                level: 3,
            },
            {
                q: "Where can I read the refund policy?",
                a: "Candidates are advised to read Learnbay's Refund and Cancellation Policy page before they enroll.",
                level: 3,
            },
        ],
    },
    {
        id: "capstone-and-real-time-projects",
        label: "Capstone and Real-Time Projects",
        items: [
            {
                q: "How many capstones and real-time projects will I do?",
                a: "It depends on the course you choose, and a counsellor can share the full list of projects. Capstones and live projects (or case studies) by course:",
                list: [
                    "Foundational Data Science and AI Training: 1 capstone, 8 projects",
                    "Advance Data Science and AI Certification: 2 capstones, 12 projects",
                    "Data Science and AI Certification Course for Managers and Leaders: 2 capstones, 15 projects",
                    "Data Science and AI Training with Placement Assistance: 3 capstones, 15 projects",
                ],
                level: 3,
            },
            {
                q: "How are projects run for learners across India?",
                a: "You work in a group, and each project group gets its own project mentor for complete guidance from start to finish.",
                level: 3,
            },
        ],
    },
    {
        id: "certification",
        label: "Certification",
        items: [
            {
                q: "Will I get an accredited certificate when I finish?",
                a: "Yes, 3 to 4 of them: the Course Completion Certification from IBM, the Gen AI Certification from IBM, and the Capstone Project Certification. A few advanced and Master Programs also add one more IBM certification.",
                level: 3,
            },
        ],
    },
    {
        id: "job-assistance",
        label: "Job Assistance",
        items: [
            {
                q: "Who is eligible for the job assistance program?",
                a: "You qualify once you finish the course with at least 70% in assessments, complete the assignments and case studies, and successfully complete the minimum recommended number of real-time projects.",
                level: 3,
            },
            {
                q: "How long does job assistance last?",
                a: "Job assistance starts after you complete the course and runs for 1 year.",
                level: 3,
            },
            {
                q: "What is the job-readiness program?",
                a: "It gets you ready for interviews. It covers resume preparation sessions, building a strong project portfolio, interview guidance and prep sessions, and 1:1 mock interviews based on your target companies and roles.",
                level: 3,
            },
            {
                q: "Does Learnbay give job referrals?",
                a: "Yes. Dedicated placement assistance refers your profile through partner consultancies and companies.",
                level: 3,
            },
        ],
    },
    {
        id: "mentorship",
        label: "Mentorship",
        items: [
            {
                q: "How long do mentors stay with me?",
                a: "Mentors teach and guide you until you complete the course.",
                level: 3,
            },
            {
                q: "Can I choose my own mentor?",
                a: "Each batch has its own mentor. However, if a mentor's teaching style does not work for you, raise it with management. They can resolve it by assigning another mentor.",
                level: 3,
            },
        ],
    },
    {
        id: "support",
        label: "Support",
        items: [
            {
                q: "When does job assistance begin, and when does it stop?",
                a: "It begins once you complete the course. It includes build-up sessions, mock interviews and referrals to top MNCs and startups, and it continues until you are placed in a company.",
                level: 3,
            },
            {
                q: "For how long will I get job referrals?",
                a: "Referrals come with job assistance, for 1 year after you complete the course.",
                level: 3,
            },
        ],
    },
    {
        id: "across-india",
        label: "Learning from Anywhere in India",
        items: [
            {
                q: "Can I join from a city where Learnbay has no centre?",
                a: "Yes. Classes run live online on IST, so a learner in Patna, Kochi or Indore attends the same sessions as one in Bengaluru. Where a city does have a Learnbay centre or lab, its city page gives the address, and classroom time stays optional.",
                level: 3,
            },
            {
                q: "Which Indian cities post the most AI and data jobs?",
                a: "In CBRE Research's study of over 64,500 AI-tagged Naukri.com listings (reported by Business Today, Feb 2026), Bengaluru held 25.4%, Delhi NCR 24.8%, Mumbai 19.2%, Hyderabad 12.5%, Pune 9.6%, Chennai 6.4% and Kolkata 2.1%. These are market figures, not Learnbay results.",
                level: 3,
            },
            {
                q: "Do I need to move to Bengaluru or Hyderabad to get a data science job?",
                a: "Not always. Bengaluru and Delhi NCR hold about half of AI job listings, but Mumbai, Hyderabad, Pune, Chennai and Kolkata hire too. So many learners study from home first and decide on a move once interviews start.",
                level: 3,
            },
            {
                q: "Are class timings the same in every state?",
                a: "Yes. Every batch runs on IST. Weekday batches meet Monday to Friday for 2 hours a day, and weekend batches meet Saturday and Sunday for 3.5 hours a day.",
                level: 3,
            },
            {
                q: "Should I read this page or my city's page?",
                a: "Use this page to compare the four programs, fees and certificates. Then read your city's page for local hiring data, commute tips and any centre address. The classes, mentors and projects are the same either way.",
                level: 3,
            },
        ],
    },
];
/* ------------------------------------------------------------------ the patched page */
function patch(d) {
    const sections = [];
    for (const s of d.sections) {
        if (s.kind === "prose") {
            sections.push({ ...s, blocks: fixProse(s.blocks) });
            // the India-wide sections sit after the live copy, before the FAQ
            sections.push({ kind: "prose", blocks: DEMAND, source: "india-patch" });
            sections.push({ kind: "prose", blocks: CHOOSE, source: "india-patch" });
        }
        else if (s.kind === "faq") {
            sections.push({ ...s, heading: { text: "FAQs: Data Science Course in India", level: 2 }, groups: FAQ });
        }
        else
            sections.push(s);
    }
    // final audit (10 Dec 2026): the description leads with the page's keyword, "data science course in India"; same facts
    // SEO check, 17 Dec 2026: the live share image is empty or broken, so the site's 1200x630 share card is used
    const meta = { ...d.meta, ogImage: "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/og-twitter-Learnbay_logo.webp", description: "Data science course in India by Learnbay: Python, statistics, machine learning and GenAI in live classes, with IBM certification and job support." };
    // SEO check: the second breadcrumb level opens the course listing, not a homepage anchor; Course schema from the
    // facts shown in the hero (name, fee)
    const breadcrumb = d.breadcrumb.map((b) => (b.href === "/#programs" ? { ...b, href: "/data-science-courses" } : b));
    const jsonLd = { ...d.jsonLd, name: d.hero.h1, description: meta.description, types: ["Course"] };
    const out = { ...d, meta, breadcrumb, jsonLd, hero: { ...d.hero, counselLabel: "Career Counselling at No Cost" }, sections };
    // house rules: fail the build, not the page, if a long dash or "free" slips back in
    const text = JSON.stringify(out.sections) + JSON.stringify(out.hero) + JSON.stringify(out.meta);
    if (/[–—]/.test(text))
        throw new Error("data-science-course-training-in-india-patch: a long dash is left");
    if (/\bfree\b/i.test(text))
        throw new Error("data-science-course-training-in-india-patch: the word 'free' is left");
    return out;
}
export const dataScienceCourseTrainingInIndiaPage = patch(base);
