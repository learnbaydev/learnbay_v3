import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * AI Course in Canada: the LIVE URL /datascience/canada/artificial-intelligence-ai-course-training-canada, moved onto
 * the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page
 * gives the batch times in Eastern and Pacific time and says plainly that the weekday batch lands in a Canadian
 * morning. No classroom or lab claim in Canada; the INR fee shows with a USD / CAD conversion tab (client rule,
 * 4 Dec 2026). Sells the GenAI and Agentic AI Master Program (course-ai.ts): IBM, Microsoft and IIT Patna certificates,
 * 400+ live hours. Keyword owner: "ai course in canada".
 *
 * Live claims (data/datascience__canada__artificial-intelligence-ai-course-training-canada.json, read 10 Dec 2026)
 * CARRIED
 * - Domain-specialised AI course, open to beginners and non-coders (programming classes for non-technical learners):
 *   who cards, fit, FAQ.
 * - Live interactive classes, doubt-clearing sessions, recordings and materials on the Learnbay LMS: modes, centre.
 * - IBM certificates and an IBM-backed project certificate: kit certificate list (IBM, Microsoft, IIT Patna, capstone).
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail): kept by
 *   the kit from the live list.
 * - Zero-cost EMI, fee ₹1,59,000 + 18% GST, scholarship on profile review: kit fee block, FAQ.
 * - Portfolio building, profile referrals, multiple mock interviews: placement bullets.
 * - GenAI, BYOP and live projects: projects intro (AI Co-Lab, BYOP) and 15 capstones.
 * LEFT OUT
 * - H1 "For Managers and Leaders", "manager within 11 to 13 months": another program; this page sells the 9-month
 *   GenAI and Agentic AI Master Program.
 * - "They ensure you get interviews in top Canadian firms": no Canada-specific hiring is verified; the page describes
 *   the program's placement support and says a counsellor confirms which partners hire for roles open from Canada. FLAG
 * - "Full refund if no relevant job within 13 months" and "100% placement assist" (meta): not terms of this program;
 *   no course can guarantee a job. FLAG
 * - "Robotics" and "computer vision" as course topics: not in this program's module list.
 * - "World-leading education provider", "world-class education", "best AI course in Canada": superlatives (brief).
 * - "15+ live projects" (meta): replaced by the program's 15 domain capstones.
 * - The live list of six programs: other programs, linked from the kit's program list.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// Job Bank (Government of Canada), Machine Learning Engineer wages, NOC 21211, updated 18 Nov 2026 (reference period
// 2024-2025), hourly CAD low / median / high: Canada 31.30 / 49.66 / 76.92; Ontario 32.69 / 51.37 / 81.03; BC 32.00 /
// 51.92 / 86.54; Quebec 32.69 / 46.15 / 60.44; Alberta 26.44 / 43.27 / 71.79
const JB_WAGES = "https://www.jobbank.gc.ca/marketreport/wages-occupation/296364/ca";
// Job Bank outlook, NOC 21211, 2025-2027 (updated 10 Dec 2025): Moderate in NS, NB, SK, AB, BC; Limited in QC and ON;
// AI has automated routine junior tasks such as code writing and data cleaning (NB); Python, SQL and R best prospects
const JB_OUTLOOK = "https://www.jobbank.gc.ca/outlookreport/occupation/24510";
// Statistics Canada TechStat (modified 4 Aug 2026): 19.2% of Canadian firms used AI to produce goods or deliver services
// in 2026, up seven percentage points from the year before
const STATCAN = "https://www.statcan.gc.ca/en/trust/ai/techstat-ai-impact-canada";
// ISED, Canadian Sovereign AI Compute Strategy (modified 26 Nov 2026): $2 billion over five years from Budget 2024; up
// to $700 million AI Compute Challenge; up to $1 billion public supercomputing; AI Compute Access Fund up to $1 billion
// for SMEs
const ISED = "https://ised-isde.canada.ca/site/ised/en/node/271";
// Department of Finance Canada, 6 Dec 2024: up to $240 million for Toronto-based Cohere to scale up AI compute
const COHERE_FIN = "https://www.canada.ca/en/department-finance/news/2024/12/deputy-prime-minister-announces-240-million-for-cohere-to-scale-up-ai-compute-capacity.html";
// Cohere careers: offices in Toronto and Montreal (plus London, Paris, New York, San Francisco, Seoul)
const COHERE = "https://cohere.com/careers";
// RBC Borealis careers: RBC's AI research and solutions group; offices in Montreal, Toronto, Waterloo, Vancouver, Calgary
const BOREALIS = "https://rbcborealis.com/careers/";
// Levels.fyi, software engineer, Canada, updated 10 Dec 2026: median total pay CA$141,678 (4,999 reports); 25th
// CA$106,331, 75th CA$192,618; Vancouver CA$197,986, Kitchener CA$153,280, Toronto CA$152,637
const LEVELS = "https://www.levels.fyi/t/software-engineer/locations/canada";
const AI_HUB = "/datascience/india/artificial-intelligence-ai-course-training-india";
export const AI_CANADA_COUNTRY = {
    course: "ai",
    place: "canada",
    slug: "artificial-intelligence-ai-course-training-canada",
    city: "Canada",
    key: "canada",
    locality: "Canada",
    region: "Canada",
    centre: null,
    title: "AI Course in Canada - Live Online GenAI Program - Learnbay",
    description: "AI course in Canada, taught live online: 9 months and 400+ live hours of GenAI, RAG and AI agents, with IBM, Microsoft and IIT Patna certificates.",
    ogDescription: "Live online generative and agentic AI training for learners in Toronto, Vancouver, Montreal and Calgary: 15 capstones, 25 seats per batch, and certificates from IBM, Microsoft and IIT Patna.",
    keywords: ["AI course in Canada", "artificial intelligence course in Canada", "AI training in Canada", "online AI course Canada", "AI course fees in Canada"],
    updated: "2026-12-10",
    h1: "AI Course in Canada",
    h1Span: "Live Online GenAI and Agentic AI Training",
    reviewShuffle: 67,
    country: {
        name: "Canada",
        currencies: ["USD", "CAD"],
        zone: {
            label: "Eastern and Pacific time",
            weekday: "9:30 AM - 12:00 PM ET, 6:30 - 9:00 AM PT",
            weekend: "Friday and Saturday, 9:30 PM - 1:30 AM ET, 6:30 - 10:30 PM PT",
            note: "Times shown are standard time. During daylight saving time (March to November), each class starts one hour later in Canada.",
        },
    },
};
const C = AI_CANADA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "GenAI & Agentic AI · Live Online for Canada",
        lede: [
            "Our ",
            k("AI course in Canada"),
            " is taught live from India, so check the time zone first. In Vancouver the weekday class fits before work; in Toronto the weekend batch runs late on Friday and Saturday nights.",
        ],
    },
    answer: "Learnbay's AI course in Canada is the GenAI and Agentic AI Master Program, taught live online: 9 months and 400+ live hours of Python, machine learning, LLMs, RAG and AI agents. The fee is ₹1,59,000 + GST, charged in INR. You earn IBM, Microsoft and IIT Patna certificates.",
    about: {
        h2: "AI Course in Canada: What You Get",
        intro: [
            "Learnbay has no campus in Canada, so the course comes to you online. Still, nothing is cut: you get the same mentors, capstones and certificates as learners in India. By the end you can show three things:",
        ],
        outcomes: [
            { icon: "rocket", title: "A deployed GenAI app", body: "Running on the cloud, with a link you can put on your resume." },
            { icon: "brain", title: "A retrieval assistant", body: "It answers questions from real documents, with sources shown." },
            { icon: "zap", title: "An agent workflow", body: "Several agents split a task, call tools and report back." },
        ],
        note: [
            k("Why Canada, why now:"),
            " 19.2% of Canadian firms used AI to produce goods or deliver services in 2026, up seven points in a year (",
            src("Statistics Canada, Aug 2026", STATCAN),
            ").",
        ],
        careerH2: "Is AI a Good Career Choice in Canada?",
        career: [
            [
                "It can be, but the entry level is tight. Job Bank rates the outlook for this occupation as limited in Ontario and Quebec, and notes that AI now does some routine junior tasks (",
                src("Job Bank, Dec 2025", JB_OUTLOOK),
                ").",
            ],
            [
                "So the people who get hired show working systems, not just certificates. That is why this program puts so much weight on capstones you can demo and explain.",
            ],
        ],
        stats: [
            { value: "19.2%", label: "Canadian firms using AI in 2026" },
            { value: "$49.66", label: "median hourly wage, NOC 21211 (CAD)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The adoption rate and hourly wage come from Statistics Canada and Job Bank; they describe Canada, not Learnbay graduates. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Times Across Canada's Time Zones",
        intro: "Classes follow India Standard Time, which is 10.5 hours ahead of Toronto and 13.5 hours ahead of Vancouver in winter. Pick the slot that fits your zone, then test it for two weeks.",
        weekday: ["Four mornings a week on Canadian clocks, roughly ten hours live", "Works best on the West Coast, before the workday", "Recordings of every class for weeks you cannot join"],
        weekend: ["Two long sessions on Friday and Saturday night, close to eight hours live", "Early evening in Vancouver, late night in Toronto", "Project work with your mentor group"],
        third: ["Join from any province or territory with a laptop and stable broadband", "Message classmates and mentors on the Learnbay app between sessions"],
    },
    join: {
        h2: "Joining the AI Program from Canada",
        steps: [
            [k("Speak with an adviser:"), " by phone or WhatsApp, cover the modules, the rupee pricing and the slot that matches your province."],
            [k("Take the skill-gap test:"), " ten minutes online, to see your starting point."],
            [k("Share your background:"), " a profile review shapes your study plan and may lower the price by as much as 25%."],
            [k("Lock in your place:"), " pick morning or late-night classes and pay ₹1,59,000 + GST. First, check today's CAD estimate in the fee section."],
        ],
        hours: "Over the winter, the morning batch meets from half past nine to noon in Toronto, which is half past six to nine in Vancouver. The weekend batch meets late on Friday and Saturday. From March to November, shift everything one hour later.",
    },
    why: {
        h2: "Why Choose Learnbay's AI Training from Canada?",
        intro: [
            [
                "Because you practise for months on real briefs, with a mentor reviewing each one. This ",
                k("AI training in Canada"),
                " gives you 400+ live hours, which is far more build time than a short certificate.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Fifteen capstone briefs", body: "Banking, telecom, retail, health and more, each with a target." },
            { icon: "layers", title: "Build to deploy", body: "From Python to agents, then serving, monitoring and guardrails." },
            { icon: "users", title: "25 seats per batch", body: "Mentors can review your code, not just answer the chat." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Switch batches if your shifts or time zone change." },
            { icon: "briefcase", title: "Assured AI interviews", body: "Alongside resume edits, portfolio checks and behavioural practice." },
            { icon: "award", title: "IBM, Microsoft, IIT Patna", body: "Three certificates, plus one for your capstone." },
        ],
        whoH3: "Who Joins from Canada?",
        who: [
            { icon: "cpu", title: "Software developers", body: "Engineers adding LLM apps, retrieval and agents to their stack." },
            { icon: "briefcase", title: "Analysts and BI staff", body: "People in banks, insurers and retail who want to build, not only report." },
            { icon: "brain", title: "Newcomers retraining", body: "Professionals who want project work to show Canadian employers." },
        ],
        whoMore: [
            "Want a different AI track, including a no-code option for managers? The ",
            link("AI course in India hub", AI_HUB),
            " lists every Learnbay AI program.",
        ],
        fitH3: "Will This Course Suit You?",
        fit: {
            yes: ["One of the two batch slots fits your time zone", "You can set aside four mornings or two late nights weekly until you finish", "You want a portfolio, not only a certificate", "You like live classes with feedback"],
            no: ["Neither slot fits your week", "You need a Canadian college credential", "You expect a job guarantee"],
        },
        vsH3: "Learnbay Compared with Videos and a Full Degree",
    },
    domain: {
        h2: "Which Domain Should You Pair with AI?",
        intro: ["Choose the sector you already know. Then your capstone uses the terms and data of that field, and interviews go better. For instance, a bank analyst picks BFSI, while a plant engineer picks manufacturing."],
    },
    cert: { h2: "Certificates You Earn from Canada", lead: "Every Learnbay AI learner earns the same four certificates. They are issued online, so they are as easy to share from Calgary as from Bengaluru:" },
    syllabus: {
        h2: "AI Syllabus for 2027",
        intro: "Seven modules run from Python basics to agents in production. Open any module to see its chapters; each one ends with something you build.",
        bodies: [
            "Orientation, Colab set-up and a map of AI roles, including how Canadian job titles differ.",
            "Core Python, files, regex and classes, then NumPy, Pandas and Seaborn on messy real data.",
            "How models learn: regression, classification, perceptrons, attention, text features and the BERT transformer.",
            "Generative models in depth: prompts, open models, retrieval with LangChain or LlamaIndex, tuning, diffusion and running LLMs in operations.",
            "Autonomous agents with AutoGen, CrewAI and LangGraph, tool calls over MCP, and Bedrock deployment.",
            "Version, package and serve models, deploy RAG and agent pipelines, then watch cost and reliability.",
            "Risk, safety guardrails, human checks and compliance, so your AI can pass an audit.",
        ],
    },
    local: {
        h2: "Learning AI from Canada: Market, Time Zones and Your Plan",
        blocks: [
            { k: "p", r: ["Canada is investing heavily in AI, yet junior roles are competitive. This section covers who builds AI there, how the class times fall in each province, and how to turn nine months into a portfolio that stands out."] },
            { k: "h3", t: "How Fast Canadian Firms Are Adopting AI" },
            { k: "p", r: ["Adoption is rising quickly. Statistics Canada found that 19.2% of firms used AI to produce goods or deliver services in 2026, seven points more than a year earlier (", src("Statistics Canada, Aug 2026", STATCAN), ")."] },
            { k: "p", r: ["That still leaves most firms at the start. As a result, many teams need people who can take a GenAI idea from a demo to a tool staff actually use."] },
            { k: "h3", t: "Where Public Money Is Going" },
            {
                k: "ul",
                items: [
                    [k("Compute:"), " Budget 2024 set aside $2 billion over five years for a sovereign AI compute strategy (", src("ISED, Nov 2026", ISED), ")."],
                    [k("Small firms:"), " an AI Compute Access Fund of up to $1 billion helps SMEs pay for AI compute (", src("ISED, Nov 2026", ISED), ")."],
                    [k("Model builders:"), " Ottawa offered up to $240 million to Toronto-based Cohere to scale up AI compute (", src("Finance Canada, Dec 2024", COHERE_FIN), ")."],
                ],
            },
            { k: "p", r: ["The lesson for job seekers is simple. Money for compute creates work in deployment, cost control and reliability, so module 5 deserves as much effort as the GenAI modules."] },
            { k: "h3", t: "Named Employers Building AI in Canada" },
            {
                k: "table",
                caption: "AI teams with Canadian offices (company pages read 10 Dec 2026; not Learnbay hiring partners)",
                head: ["Employer", "What it does", "Canadian offices", "Source"],
                rows: [
                    ["RBC Borealis", "RBC's AI research and solutions group", "Toronto, Montreal, Waterloo, Vancouver, Calgary", [src("RBC Borealis, Dec 2026", BOREALIS)]],
                    ["Cohere", "Enterprise language models", "Toronto, Montreal", [src("Cohere, Dec 2026", COHERE)]],
                ],
            },
            { k: "p", r: ["Research groups like these often ask for advanced degrees. However, the banks, insurers and retailers that use their tools also need engineers who can build and run AI applications."] },
            { k: "h3", t: "An Honest Look at the Entry-Level Market" },
            { k: "p", r: ["Job Bank's 2025-2027 outlook for data scientists and machine learning engineers is moderate in British Columbia, Alberta, Saskatchewan, Nova Scotia and New Brunswick, but limited in Ontario and Quebec (", src("Job Bank, Dec 2025", JB_OUTLOOK), ")."] },
            { k: "p", r: ["The same outlook notes that AI already handles some junior work, such as basic code and data cleaning. So a portfolio that shows deployment and judgment matters more than ever."] },
            { k: "h3", t: "What the Class Times Mean Where You Live" },
            { k: "p", r: ["Classes run on India time, so the slot shifts by province. These are standard-time conversions; add one hour from March to November."] },
            {
                k: "table",
                caption: "Learnbay's IST batches in Canadian standard time (add one hour during daylight saving)",
                head: ["Region", "Weekday batch (Mon-Thu)", "Weekend batch (Fri-Sat night)"],
                rows: [
                    ["Vancouver (PT)", "6:30 - 9:00 AM", "6:30 - 10:30 PM"],
                    ["Calgary and Edmonton (MT)", "7:30 - 10:00 AM", "7:30 - 11:30 PM"],
                    ["Winnipeg (CT)", "8:30 - 11:00 AM", "8:30 PM - 12:30 AM"],
                    ["Toronto, Ottawa, Montreal (ET)", "9:30 AM - 12:00 PM", "9:30 PM - 1:30 AM"],
                    ["Halifax (AT)", "10:30 AM - 1:00 PM", "10:30 PM - 2:30 AM"],
                ],
            },
            { k: "p", r: ["The weekend batch is the Saturday and Sunday morning class in India. Therefore it falls on Friday and Saturday evenings in Canada."] },
            { k: "h3", t: "Planning a Week on the West Coast" },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 6:30 AM PT:"), " join before work with coffee, then log off by 9:00."],
                    [k("Evenings:"), " an hour of assignments after dinner, plus a quick question to your mentor if one is stuck."],
                    [k("Saturday:"), " a longer block for the capstone, ideally before lunch."],
                    [k("Sunday:"), " revise the week's notes and rest."],
                ],
            },
            { k: "h3", t: "Planning a Week in Ontario or Quebec" },
            { k: "p", r: ["The weekday slot falls in office hours in the East, so most learners there choose the weekend batch. It runs from 9:30 PM to 1:30 AM on Friday and Saturday."] },
            { k: "p", r: ["That is late, so be honest with yourself. If it will not work for nine months, talk to a counsellor before you pay. Recordings help with gaps, but live classes are where mentors catch mistakes."] },
            { k: "h3", t: "Mapping Canadian Jobs onto AI Titles" },
            {
                k: "table",
                caption: "How Canadian job histories often map onto AI titles (planning examples, never a promise)",
                head: ["Current job", "AI title within reach", "Where to spend extra effort"],
                rows: [
                    ["Software developer", "AI or GenAI engineer", "RAG, agents, serving, evaluation"],
                    ["Bank or insurance analyst", "AI analyst or automation specialist", "Python, classification, underwriting capstone"],
                    ["DevOps or cloud engineer", "MLOps or LLMOps engineer", "Containers, inference serving, monitoring"],
                    ["QA or test engineer", "AI evaluation engineer", "Test sets for LLMs, guardrails, red-team checks"],
                    ["Retail or e-commerce operations", "AI product specialist", "Customer service agents, workflow automation"],
                    ["Newcomer with overseas IT experience", "Junior AI developer", "Three deployed projects and local-style resume"],
                ],
            },
            { k: "h3", t: "Nine Months at a Glance" },
            { k: "p", r: ["The bands follow the module order and are approximate. Each batch sets its own calendar."] },
            {
                k: "table",
                caption: "Rough month bands for a Canadian learner (your batch calendar sets the real dates)",
                head: ["Roughly", "Modules", "Proof of work"],
                rows: [
                    ["Weeks 1-6", "Induction, Python for GenAI", "A cleaned dataset and a short analysis notebook"],
                    ["Months 2-3", "Foundation for GenAI", "A classifier with honest metrics"],
                    ["Months 4-5", "Advanced Generative AI", "A retrieval assistant on your own documents"],
                    ["Months 6-7", "Agentic AI and automation", "A multi-agent workflow with tool calls"],
                    ["Months 8-9", "LLMOps, responsible AI, capstones", "A deployed, monitored app with guardrails"],
                ],
            },
            { k: "h3", t: "Reading a Canadian AI Job Posting" },
            { k: "p", r: ["Titles vary a lot between firms. So look at the duties and the stack instead:"] },
            {
                k: "ul",
                items: [
                    [k("Research versus applied:"), " \"publications\" or \"PhD\" signal research roles; \"ship\", \"deploy\" or \"own in production\" signal applied roles that fit this course."],
                    [k("Stack:"), " LangChain, vector stores and evaluation point to GenAI engineering; Kubernetes and monitoring point to MLOps."],
                    [k("Language:"), " many Quebec roles ask for French; read that line before you apply."],
                    [k("Work model:"), " check whether hybrid means two days or four days in the office."],
                ],
            },
            { k: "h3", t: "Interview Practice for Canadian Panels" },
            { k: "p", r: ["Canadian interviews often include a behavioural round as well as a technical one. Prepare for both:"] },
            {
                k: "ol",
                items: [
                    ["Tell one project story in the situation, task, action, result format."],
                    ["Demo your deployed app, then explain one design trade-off you made."],
                    ["Explain how you measure an LLM's answers, not just how you built it."],
                    ["Describe how your system protects personal data in prompts and logs."],
                ],
            },
            { k: "p", r: ["You can rehearse all four in a 1:1 mock round, with a mentor scoring each answer."] },
            { k: "h3", t: "What AI Work Pays in Canada" },
            { k: "p", r: ["Job Bank lists machine learning engineers under NOC 21211. Its national median is $49.66 an hour, with British Columbia and Ontario above that (", src("Job Bank, Nov 2026", JB_WAGES), ")."] },
            { k: "p", r: ["Large tech firms pay more. Levels.fyi shows a median total pay of CA$141,678 for software engineers in Canada, and CA$197,986 in Vancouver (", src("Levels.fyi, Dec 2026", LEVELS), "). Its sample leans toward big employers."] },
            { k: "h3", t: "Project Ideas with a Canadian Angle" },
            { k: "p", r: ["Want a Canadian flavour in your portfolio? Try one of these ideas with open or synthetic data; none of them is a past learner project:"] },
            {
                k: "cards",
                items: [
                    { icon: "file", title: "Bilingual policy assistant", body: "Answer English and French questions from one set of documents." },
                    { icon: "zap", title: "Winter delivery agent", body: "Reroute orders and message customers after a storm closes roads." },
                    { icon: "layers", title: "Mortgage file checker", body: "Extract fields from applications and flag missing documents." },
                    { icon: "brain", title: "Clinic intake summariser", body: "Turn intake notes into short summaries a nurse reviews." },
                    { icon: "cpu", title: "Telecom outage triage", body: "Group outage tickets and suggest a likely root cause." },
                    { icon: "rocket", title: "Small-business helpdesk bot", body: "A RAG bot for a shop's returns and shipping rules." },
                ],
            },
            { k: "h3", t: "Where Learners Join From" },
            { k: "p", r: ["Any province works, because every class is online. Learners can join from Toronto, Mississauga, Ottawa, Montreal, Calgary, Edmonton, Winnipeg, Vancouver or Halifax, or from smaller towns with steady internet."] },
            { k: "h3", t: "An Example Learner" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Ana, 29, is a data analyst at a credit union in Surrey, BC. She takes the weekday batch at 6:30 AM, before her 9:00 start."] },
            { k: "p", r: ["By month five she has a retrieval assistant on lending policies. By month eight her capstone checks loan files and flags gaps for a human. Then she rehearses her demo in mock interviews."] },
            { k: "h3", t: "Paying a Fee Set in Rupees" },
            { k: "p", r: ["The fee is fixed in INR. So the fee section shows a USD and CAD estimate at today's rate, plus a 7% conversion fee, and the final amount is set when you pay."] },
            { k: "p", r: ["Before paying, confirm with your counsellor that your Canadian card and any EMI plan will go through."] },
            { k: "h3", t: "Before You Enroll: Four Checks" },
            {
                k: "ul",
                items: [
                    [k("Your slot:"), " book the class times as meetings for a fortnight, then judge honestly whether they survived."],
                    [k("Your sector:"), " pick the domain you know; it decides your elective and capstone."],
                    [k("Your target titles:"), " read five live postings and list the skills they share."],
                    [k("Your expectations:"), " this is a certificate program, not a Canadian college diploma."],
                ],
            },
            { k: "p", r: ["Then book a demo class to see the pace and the mentors before you decide."] },
            { k: "h3", t: "If You Work in a Bank or Credit Union" },
            { k: "p", r: ["Lending is a natural first brief, because the documents and rules are already familiar. So start with the underwriting copilot, then add the checks your own team does by hand."] },
            { k: "p", r: ["However, lenders must explain every decision. Therefore your copilot should cite the policy clause behind each flag, and a person should make the final call."] },
            { k: "h3", t: "If You Work in Telecom" },
            { k: "p", r: ["Outage tickets arrive in bursts and often describe the same fault in different words. As a result, grouping them is a strong first use of embeddings."] },
            { k: "p", r: ["After that, an agent can suggest a likely root cause from the grouped tickets. Even so, an engineer confirms it before anyone tells customers."] },
            { k: "h3", t: "If You Work in Health or Public Services" },
            { k: "p", r: ["Privacy comes first in these sectors. So build with synthetic records only, and design the review step before you design the model."] },
            { k: "p", r: ["In other words, the assistant drafts and a professional decides. That pattern also makes a clear interview story, because it shows judgment as well as code."] },
            { k: "h3", t: "If You Are New to Canada" },
            { k: "p", r: ["Many newcomers bring strong IT experience from abroad. Still, Canadian employers often want to see recent work they can check, so a deployed portfolio helps close that gap."] },
            { k: "p", r: ["In addition, practise the behavioural round, since it is common in Canadian hiring. For example, prepare two short stories about a problem you solved with a team."] },
            { k: "h3", t: "Building for English and French Users" },
            { k: "p", r: ["Federal services and many Quebec firms work in both official languages. So pose one question in English, pose it again in French, and check that both replies agree."] },
            { k: "p", r: ["Also keep one approved set of source documents. Otherwise, two language versions can drift apart and give different answers to the same question."] },
            { k: "h3", t: "How to Test an LLM Before It Ships" },
            {
                k: "ol",
                items: [
                    ["First, collect 30 to 50 real user questions with their correct answers."],
                    ["Next, mark every reply your assistant gives as correct, incomplete or incorrect."],
                    ["Then fix the worst errors, which usually come from retrieval, not the prompt."],
                    ["Finally, rerun the whole set after every change, so one fix does not break another answer."],
                ],
            },
            { k: "p", r: ["This habit turns a demo into a product. Moreover, the rising score gives you a concrete result to talk about in interviews."] },
            { k: "h3", t: "Mistakes to Avoid Early On" },
            {
                k: "ul",
                items: [
                    [k("Choosing the wrong slot:"), " a late batch you keep missing is worse than an early one you can attend."],
                    [k("Relying only on recordings:"), " mentors catch mistakes in live classes, so join as often as you can."],
                    [k("Leaving the capstone late:"), " pick your sector in the first month and collect ideas as you go."],
                    [k("Staying quiet:"), " book a doubt session as soon as you get stuck."],
                ],
            },
            { k: "h3", t: "Questions to Ask Your Counsellor" },
            {
                k: "ul",
                items: [
                    ["Which batch fits my province's time zone, including during daylight saving?"],
                    ["Can I pay with a Canadian credit card, and is EMI open to me?"],
                    ["Which elective and capstones suit my current sector?"],
                    ["Do any recruiters in your network fill Canadian or remote AI jobs right now?"],
                ],
            },
            { k: "p", r: ["Note the answers, then compare them with your plan before you pay."] },
            { k: "h3", t: "Province by Province: What the Wage Data Shows" },
            { k: "p", r: ["Job Bank splits its NOC 21211 wages by province, so you can compare markets before you target one (", src("Job Bank, Nov 2026", JB_WAGES), ")."] },
            {
                k: "ul",
                items: [
                    [k("British Columbia:"), " the highest median in the table, at $51.92 an hour, and a moderate outlook."],
                    [k("Ontario:"), " a median of $51.37 an hour; however, the outlook is limited, so competition is stiff."],
                    [k("Quebec:"), " a median of $46.15 an hour, also with a limited outlook, and French often matters."],
                    [k("Alberta:"), " a median of $43.27 an hour, yet the outlook is moderate, so openings may be easier to reach."],
                ],
            },
            { k: "p", r: ["In short, the highest pay and the easiest entry are not always in the same province. Therefore weigh both before you decide where to apply."] },
            { k: "h3", t: "Your First Month, Week by Week" },
            {
                k: "ol",
                items: [
                    ["Week 1: first, attend orientation, set up Colab and fix your weekly study slot in your calendar."],
                    ["Week 2: next, work through Python basics, and post at least one doubt, even a small one."],
                    ["Week 3: then start using Pandas on a dataset from your own sector, such as public loan or transit data."],
                    ["Week 4: finally, review the month with your mentor and confirm the batch still fits your time zone."],
                ],
            },
            { k: "p", r: ["If the slot is not working by week four, say so early. After all, it is much easier to switch batch then than in month five."] },
            { k: "h3", t: "Studying Around Canadian Winters and Holidays" },
            { k: "p", r: ["December holidays, school breaks and long weekends can break a study rhythm. So mark them in your calendar at the start, and plan to catch up from recordings in the same week."] },
            { k: "p", r: ["Likewise, the clocks change twice a year in most provinces. As a result, your class moves by an hour in March and November, so check the time again on those weeks."] },
            { k: "h3", t: "Turning a Capstone into a Resume Line" },
            { k: "p", r: ["Recruiters skim, so lead with the result rather than the tools. For example, write \"cut loan file review time in a test set by flagging missing documents\", then list the stack after it."] },
            { k: "p", r: ["Also keep claims honest. If you tested on synthetic data, say so, because interviewers will ask, and a clear answer builds trust."] },
            { k: "h3", t: "Working with a Mentor Across Time Zones" },
            { k: "p", r: ["Your mentors work on India time, so plan your questions ahead. For instance, post a doubt before you sleep, and you will often find a reply waiting in the morning."] },
            { k: "p", r: ["Meanwhile, use the live class for the hard problems. That way, you get feedback in real time on the questions that matter most."] },
            { k: "h3", t: "Why Compute Funding Matters to Job Seekers" },
            { k: "p", r: ["Ottawa's compute strategy pays for chips and data centres, not salaries. Nevertheless, every model trained on that hardware still needs people to deploy it, watch it and keep its costs down."] },
            { k: "p", r: ["That is where module 5 comes in. Accordingly, learners aiming at Canadian platform teams should treat serving, monitoring and cost control as core skills, not extras."] },
            { k: "h3", t: "Small Firms Are a Real Option" },
            { k: "p", r: ["Big banks and labs attract most applicants. By contrast, smaller firms adopting AI for the first time often need one person who can do a bit of everything."] },
            { k: "p", r: ["The federal access fund targets exactly those SMEs (", src("ISED, Nov 2026", ISED), "). So a broad portfolio, with one GenAI app, one retrieval system and one agent, suits them well."] },
            { k: "h3", t: "A Saturday Capstone Session in Calgary" },
            { k: "p", r: ["Imagine a learner in Mountain time on the weekday batch. Class ends at 10:00 AM on weekdays, so Saturday becomes project day."] },
            { k: "p", r: ["First, they pull the week's feedback from the app. Next, they fix one failing test question in their retrieval assistant. Finally, they record a two-minute demo for their portfolio."] },
            { k: "h3", t: "What Rising Adoption Means for Analysts" },
            { k: "p", r: ["Statistics Canada's adoption figure counts firms that use AI in production, not firms that merely tested it (", src("Statistics Canada, Aug 2026", STATCAN), "). Consequently, demand is growing for staff who keep those tools accurate after launch."] },
            { k: "p", r: ["Analysts are well placed here, since they already know the data and the business rules. Thus a retrieval assistant built on your team's own reports can be a persuasive internal pitch, long before you apply elsewhere."] },
            { k: "h3", t: "Hybrid Offices and Commutes" },
            { k: "p", r: ["Does your employer want you in the office some days? If so, test your study slot on your longest commute day, not only on days you work from home. Otherwise, the plan may collapse in the first busy week."] },
            { k: "h3", t: "Remote Roles from Canada" },
            { k: "p", r: ["Some AI teams hire remotely across North America. Because the course runs on India time, though, plan your study slot around any new job's core hours. Also confirm the employer's rules on where you may work from."] },
            { k: "h3", t: "Prairie and Atlantic Markets Compared" },
            { k: "p", r: ["The large cities are not the only option. In fact, Job Bank lists median hourly wages for NOC 21211 of $48.56 in Saskatchewan, $47.90 in Nova Scotia and $45.87 in Newfoundland and Labrador (", src("Job Bank, Nov 2026", JB_WAGES), ")."] },
            { k: "p", r: ["Meanwhile, Manitoba sits at $44.95 and New Brunswick at $44.99. Combined with a moderate outlook in Nova Scotia, New Brunswick and Saskatchewan, these smaller markets deserve a place on your list (", src("Job Bank, Dec 2025", JB_OUTLOOK), ")."] },
            { k: "h3", t: "Why Toronto Is the Hardest Door" },
            { k: "p", r: ["Job Bank rates the Toronto region's outlook for this occupation as very limited, which is its weakest rating in Ontario (", src("Job Bank, Dec 2025", JB_OUTLOOK), ")."] },
            { k: "p", r: ["Yet pay there stays high. Levels.fyi shows a median of CA$152,637 in Toronto and CA$153,280 in Kitchener (", src("Levels.fyi, Dec 2026", LEVELS), "). In other words, the rewards are real, but so is the queue."] },
            { k: "h3", t: "Competing with Graduate Degrees" },
            { k: "p", r: ["Many people in this occupation hold more than a bachelor's degree: 56% in Ontario and 63% in Quebec, according to Job Bank (", src("Job Bank, Dec 2025", JB_OUTLOOK), ")."] },
            { k: "p", r: ["A certificate program cannot erase that gap. However, a working, deployed system can show applied skill that a thesis alone does not, so aim your portfolio at applied roles rather than research posts."] },
            { k: "h3", t: "Languages Job Bank Singles Out" },
            { k: "p", r: ["The New Brunswick outlook names Python, SQL and R as the skills with the best prospects (", src("Job Bank, Dec 2025", JB_OUTLOOK), "). Python runs through every module of this course from month one."] },
            { k: "p", r: ["SQL and R are not separate modules here, though. So if your target posts ask for them, practise SQL queries on your capstone data alongside the course, and mention it plainly on your resume."] },
            { k: "h3", t: "How the Compute Budget Splits" },
            {
                k: "table",
                caption: "Parts of Canada's sovereign AI compute strategy (ISED, page modified 26 Nov 2026)",
                head: ["Component", "Up to", "What it pays for"],
                rows: [
                    ["AI Compute Challenge", "$700 million", "Compute capacity built with Canadian companies"],
                    ["Public supercomputing", "$1 billion", "Public research computing infrastructure"],
                    ["AI Compute Access Fund", "$1 billion", "Compute costs for small and mid-size firms"],
                ],
            },
            { k: "p", r: ["ISED also says it consulted more than 1,000 stakeholders while shaping the strategy (", src("ISED, Nov 2026", ISED), "). As a result, the plan reaches universities, start-ups and established firms alike."] },
            { k: "h3", t: "Research Internships Versus Applied Jobs" },
            { k: "p", r: ["RBC Borealis lists a machine learning research internship on its careers page (", src("RBC Borealis, Dec 2026", BOREALIS), "). Roles like that usually suit graduate students."] },
            { k: "p", r: ["By comparison, this course prepares you for applied work: building, deploying and maintaining AI inside a business. Thus read each posting's first lines carefully before you spend an evening on a cover letter."] },
            { k: "h3", t: "The Top of the Pay Range" },
            { k: "p", r: ["Levels.fyi puts the 90th percentile for Canadian software engineers at CA$246,006 a year, against a 25th percentile of CA$106,331 (", src("Levels.fyi, Dec 2026", LEVELS), ")."] },
            { k: "p", r: ["That spread mostly reflects seniority and employer size. Hence a first AI role will usually sit nearer the lower figure, and growth comes from shipping systems over several years."] },
            { k: "h3", t: "Kitchener-Waterloo and Mid-Size Tech Hubs" },
            { k: "p", r: ["Kitchener's median package of CA$153,280 on Levels.fyi sits just above Toronto's (", src("Levels.fyi, Dec 2026", LEVELS), "). Likewise, RBC Borealis keeps an office in Waterloo (", src("RBC Borealis, Dec 2026", BOREALIS), ")."] },
            { k: "p", r: ["So mid-size hubs can pay like the big city. However, their teams are smaller, which means each opening draws close attention to your portfolio, and a single strong demo carries real weight."] },
            { k: "h3", t: "Questions Canadian Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is prior programming required?"), " No. Learners with zero code experience start with Python basics in module 1."],
                    [k("Can I keep my job?"), " Yes, if one of the two slots fits your time zone."],
                    [k("Do Canadian employers hire on certificates?"), " Rarely by themselves. A live demo and a clear interview answer usually carry more weight."],
                    [k("Will Learnbay guarantee me a job in Canada?"), " No, because no honest program can. Instead, you get placement support with assured AI interviews."],
                ],
            },
            { k: "note", r: ["Each Canadian number in this section links to its public source. Those numbers describe the job market in Canada; they are not Learnbay results, and none of them promises a job."] },
        ],
    },
    genai: {
        h2: "How GenAI and Agents Fit In",
        body: [
            ["Generative AI starts in module 3: prompts, embeddings, retrieval with LangChain and LlamaIndex, then fine-tuning. Next, module 4 turns those skills into agents that plan, call tools and hand work to each other."],
            [
                "Finally, modules 5 and 6 cover deployment and guardrails, which most short courses skip. For background, read ",
                link("agentic AI vs generative AI", "/blogs/agentic-ai-vs-generative-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools, from Python, PyTorch and Hugging Face to LangChain, CrewAI, LangGraph and cloud deployment on Azure and AWS." },
    placement: {
        h2: "Placement Support for Learners in Canada",
        lead: [
            "Career help is identical for every AI learner, wherever they live. We publish no Canadian placement figures; instead, your counsellor checks which recruiters in our network hire for jobs you could hold in Canada or remotely. You get:",
        ],
        bullets: ["Assured AI job interviews, as the program states", "Resume rebuilt around your projects", "Portfolio and LinkedIn reviews", "1:1 mock interviews, including behavioural rounds"],
        jobsH2: "AI Jobs You Can Target from Canada",
        jobsLead: ["Job titles that line up with the systems you will have built:"],
        market: [
            { k: "p", r: ["In Canada, AI work clusters in finance, enterprise software and research labs, with growing demand from smaller firms adopting AI."] },
            {
                k: "ul",
                items: [
                    [k("Banking:"), " RBC Borealis runs AI teams in five Canadian cities (", src("RBC Borealis, Dec 2026", BOREALIS), ")."],
                    [k("Language models:"), " Cohere has offices in Toronto and Montreal (", src("Cohere, Dec 2026", COHERE), ")."],
                    [k("Adoption:"), " 19.2% of firms used AI in 2026 (", src("Statistics Canada, Aug 2026", STATCAN), ")."],
                ],
            },
        ],
        salaryH3: "Machine Learning and AI Salary in Canada",
        salaryLead: [
            "The table pairs Job Bank's official wage data with a large self-reported sample (",
            src("Job Bank, Nov 2026", JB_WAGES),
            "; ",
            src("Levels.fyi, Dec 2026", LEVELS),
            "):",
        ],
        salaryNote: ["Treat these rows as the wider market, never as Learnbay results. Job Bank reports hourly base wages, while Levels.fyi reports annual packages that may bundle equity and bonuses."],
    },
    salary: {
        caption: "Canadian dollar pay for ML and software work (Job Bank, Nov 2026; Levels.fyi, Dec 2026; market figures, not Learnbay outcomes)",
        head: ["Occupation and province", "Wage or package", "Published by"],
        rows: [
            ["ML engineer (NOC 21211), Canada", "$31.30 - $76.92 an hour; median $49.66", "Job Bank"],
            ["ML engineer (NOC 21211), Ontario", "$32.69 - $81.03 an hour; median $51.37", "Job Bank"],
            ["ML engineer (NOC 21211), British Columbia", "$32.00 - $86.54 an hour; median $51.92", "Job Bank"],
            ["ML engineer (NOC 21211), Quebec", "$32.69 - $60.44 an hour; median $46.15", "Job Bank"],
            ["ML engineer (NOC 21211), Alberta", "$26.44 - $71.79 an hour; median $43.27", "Job Bank"],
            ["Software engineer, Canada, median total pay", "CA$141,678 a year", "Levels.fyi, 4,999 reports"],
        ],
    },
    projects: {
        h2: "AI Capstones Matched to Canadian Industries",
        intro: "Each capstone gives you a brief, a dataset and a result to prove. The three shown in full fit Canada's banks, enterprise AI firms and retailers best.",
        pick: [0, 6, 3],
        demand: {
            h3: "Projects in Demand in Canada",
            lead: ["Federal reports and company pages point to these Canadian sectors. Beside each, we suggest the brief to build; the pairing is ours and does not imply that Learnbay recruits for them."],
            caption: "Where Canadian AI activity meets this program's capstones",
            head: ["Canadian sector", "What the source shows", "Brief or module to build"],
            rows: [
                ["Banking and lending", [src("RBC Borealis AI teams in 5 cities (RBC Borealis, Dec 2026)", BOREALIS)], "Loan Underwriting Copilot; Real-Time Fraud Explainer; BFSI elective"],
                ["Enterprise language models", [src("$240M federal support for Cohere (Finance Canada, Dec 2024)", COHERE_FIN)], "Production LLMOps Platform; module 5 deployment"],
                ["Small and mid-size firms", [src("AI Compute Access Fund up to $1B for SMEs (ISED, Nov 2026)", ISED)], "Sale-Day Customer Service Agents; module 4 agents"],
                ["Firms adopting AI", [src("19.2% of firms used AI in 2026 (Statistics Canada, Aug 2026)", STATCAN)], "Module 3 RAG; module 6 guardrails"],
            ],
            source: ["Sources read 10 Dec 2026: ", src("RBC Borealis", BOREALIS), ", ", src("Finance Canada", COHERE_FIN), ", ", src("ISED", ISED), " and ", src("Statistics Canada", STATCAN), ". Each row names an industry, not a company that partners with Learnbay."],
        },
    },
    centre: {
        h2: "Learning Live Online from Canada",
        body: [
            ["Learnbay runs no Canadian campus, and nothing in the program needs one. Lectures, reviews of your code and practice panels all reach you over live video."],
            ["Recordings land on the Learnbay app after each session, next to your notes and assignments. If your schedule shifts, request another batch, slot or mentor."],
            ["Our physical classrooms are all in India, and nothing in this course depends on visiting one."],
        ],
    },
    guidesIntro: "Planning an AI career from Canada? These guides compare programs, explain the skills employers test and track where generative and agentic AI are going.",
    faq: [
        {
            q: "What is the AI course fee in Canada?",
            a: "Learnbay bills ₹1,59,000 + 18% GST in rupees. For a Canadian view, the fee section converts that into USD and CAD at the current day's rate and adds 7% for conversion; your card statement shows the exact figure. Scholarships of up to 25% follow a profile review.",
        },
        {
            q: "What time are the live classes in Canada?",
            a: "In winter, the Monday to Thursday batch meets from 9:30 AM to noon Eastern, or 6:30 to 9:00 AM Pacific. The weekend batch meets on Friday and Saturday nights, 9:30 PM to 1:30 AM Eastern. Once clocks spring forward, add an hour.",
        },
        {
            q: "Does Learnbay have a classroom in Canada?",
            a: "No. Every class reaches Canadian learners over a live video link, and the mentors, capstones and certificates match the Indian batches exactly. Our labs are in India, and you can finish the whole course without one.",
        },
        {
            q: "Is this AI course a Canadian college credential?",
            a: "No. You earn certificates from IBM, Microsoft and IIT Patna, plus a capstone project certificate. It is a professional certificate program, not a Canadian college diploma or university degree.",
        },
        {
            q: "What does a machine learning engineer earn in Canada?",
            a: "Job Bank lists a national median of $49.66 an hour for NOC 21211, which includes machine learning engineers (November 2026). Levels.fyi shows CA$141,678 median total pay for software engineers. Read both as a picture of the Canadian market, never as Learnbay results.",
        },
        {
            q: "Does Learnbay help with AI jobs in Canada?",
            a: "Yes, through the same support every AI learner gets: assured AI job interviews, resume and portfolio work, and behavioural plus technical mock rounds. We make no claim about placements inside Canada, so ask your counsellor which recruiters hire for roles open to you there. No program can guarantee employment.",
        },
        {
            q: "Can I learn AI in Canada with no coding background?",
            a: "Yes. The program has no prerequisites: module 1 starts with Python basics, and learners from non-IT roles get extra mentor support. Budget eight to ten hours each week, counting live sessions.",
        },
        {
            q: "Which companies build AI in Canada?",
            a: "RBC Borealis, RBC's AI research and solutions group, has offices in Toronto, Montreal, Waterloo, Vancouver and Calgary. Cohere, which builds enterprise language models, works from Toronto and Montreal. However, such teams often ask for advanced degrees, so the banks, insurers and retailers that use their tools are a likelier first step. Neither is a Learnbay hiring partner.",
        },
    ],
    faqLabel: "AI Course in Canada",
    faqSub: "Questions from learners in Canada: fees in INR and CAD, class times by province, certificates and jobs",
    courseDescription: "Live online AI training for learners across Canada: 9 months and 400+ live hours of Python, machine learning, generative AI, RAG, agentic AI, LLMOps and responsible AI, with 15 industry capstones, IBM, Microsoft and IIT Patna certificates, and placement assistance.",
    closing: {
        title: "Not sure the timing works? Check your AI skill gap first.",
        body: "A short online test shows what Canadian AI postings ask for that you cannot yet do. After that, a counsellor can help you pick the slot that suits your province.",
        related: ["Comparing options? Read ", link("how to choose an AI course with placement", "/blogs/how-to-choose-best-ai-course-in-india-with-placement"), "."],
    },
    areasLede: "Learners join the live online classes from every province, from Vancouver to Halifax.",
    sources: [
        `${STATCAN} | Statistics Canada TechStat (modified 4 Aug 2026): 19.2% of firms used AI in 2026, up 7 points | 10 Dec 2026`,
        `${JB_WAGES} | Job Bank, Machine Learning Engineer, NOC 21211, wages updated 18 Nov 2026: Canada $31.30/$49.66/$76.92 an hour; ON, BC, QC, AB rows | 10 Dec 2026`,
        `${JB_OUTLOOK} | Job Bank outlook NOC 21211, 2025-2027 (updated 10 Dec 2025): moderate in NS, NB, SK, AB, BC; limited in QC, ON; AI automating routine junior tasks | 10 Dec 2026`,
        `${ISED} | Canadian Sovereign AI Compute Strategy (modified 26 Nov 2026): $2B over five years; AI Compute Access Fund up to $1B for SMEs | 10 Dec 2026`,
        `${COHERE_FIN} | Finance Canada, 6 Dec 2024: up to $240M for Toronto-based Cohere | 10 Dec 2026`,
        `${COHERE} | Cohere offices incl. Toronto and Montreal | 10 Dec 2026`,
        `${BOREALIS} | RBC Borealis: RBC's AI group; offices in Montreal, Toronto, Waterloo, Vancouver, Calgary | 10 Dec 2026`,
        `${LEVELS} | Levels.fyi software engineer Canada: median CA$141,678 (4,999 reports), Vancouver CA$197,986, Toronto CA$152,637; updated 10 Dec 2026 | 10 Dec 2026`,
        "Not verifiable today: Indeed Canada and Statistics Canada's full analysis page refused automated reads (403); open RBC and Cohere job titles could not be listed.",
    ],
};
export const applyCountry = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
