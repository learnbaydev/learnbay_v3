import { LEADS } from "../comparison-blog-kit";
import { splitPara } from "./best-data-science-course-in-pune";
import { a, at, ext, h2, p, quick, retargeted, table } from "./kit";
/**
 * /blogs/ai-jobs-in-india: 2027 refresh (Blogs sheet #33 "Keep; refresh", client approval 9 Dec 2026; audit pass
 * 10 Dec 2026). Owns "ai jobs in india". Every published block and FAQ stays; the published figures are dated 2026
 * ("up to August 2026") and keep their year. The new opening adds what changed after August 2026.
 * House rule: "free" never appears, so RBI's FREE-AI framework is named "RBI's responsible AI framework".
 * Partner naming: AI program = IBM, Microsoft and IIT Patna (content/locations/course-city/course-ai.ts, read 10 Dec 2026).
 * Sources read 10 Dec 2026: Naukri JobSpeak October 2026 (Staffing Industry Analysts, 3 Nov 2026: white-collar hiring
 * +14%, AI/ML +32%, GCCs +18%, 0-3 years +15%, index 2,480 to 2,836; naukri.com refused automated reads); Naukri World
 * AI Day Report 2026 (PTI via Telangana Today, 17 Jul 2026: AI skills in 15.4% of tech job descriptions, 0.9% in 2020;
 * about 27,000 professionals and 300,000+ job descriptions; AI hiring fastest at 13-16+ years of experience);
 * Gartner top strategic technology trends for 2027 (CXOtoday, 21 Oct 2026).
 */
const AI_PROGRAM = "/genai-and-agentic-ai-master-program";
const FDE_COURSE = "/artificial-intelligence/forward-deployed-engineer-course";
const AI_HUB = "/datascience/india/artificial-intelligence-ai-course-training-india";
const B = (s) => `/blogs/${s}`;
const src = (href, label) => `(${ext(href, label)})`;
const NAUKRI_OCT = src("https://www.staffingindustry.com/news/global-daily-news/indias-white-collar-hiring-jumps-14-in-october-auto-sector-leads", "Naukri JobSpeak via SIA, Nov 2026");
const NAUKRI_AI = src("https://telanganatoday.com/ai-skills-feature-in-15-4-per-cent-of-tech-job-descriptions-naukri-report", "Naukri via PTI, Jul 2026");
const GARTNER27 = src("https://cxotoday.com/others/gartner-identifies-the-top-strategic-technology-trends-for-2027/", "Gartner via CXOtoday, Oct 2026");
// read 10 Dec 2026: Stanford HAI 2026 AI Index report page (13 Apr 2026), Takeaway 1: "Organizational adoption reached 88%"
const HAI = src("https://hai.stanford.edu/ai-index/2026-ai-index-report", "Stanford HAI, Apr 2026");
// read 10 Dec 2026: Business Today, 19 Jun 2026, on the Indeed and Nasscom report: cloud and infrastructure integration
// "with 38% of employers prioritising it"; "37% of employers citing GenAI capabilities as a top priority"; "32% of
// employers prioritise ... MLOps and deployment capabilities"
const INDEED_NASSCOM = src("https://www.businesstoday.in/jobs/story/these-6-skills-will-get-you-hired-in-ai-today-538211-2026-06-19", "Indeed and Nasscom via Business Today, Jun 2026");
const ALTS = {
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/AIRoles.webp": "Six AI career roles: MLOps engineer, data architect, AI product manager, cloud security, GenAI engineer, FDE",
};
const withAlts = (bs) => bs.map((b) => (b.type === "img" && ALTS[b.src] ? { ...b, alt: ALTS[b.src] } : b));
/** readability (audit target: transition words in 25%+ of sentences): a linking word added to published sentences,
 *  with the wording otherwise unchanged */
const FLOW = [
    ["Many even have full product engineering mandates.", "In fact, many even have full product engineering mandates."],
    ["This gap will necessitate approximately", "As a result, this gap will necessitate approximately"],
    ["Poorly organized data leads to unstable models", "So poorly organized data leads to unstable models"],
    ["They define model boundaries by creating", "Also, they define model boundaries by creating"],
    ["Regulatory compliance is the primary driver of hiring.", "In practice, regulatory compliance is the primary driver of hiring."],
    ["To justify a salary increase, engineers must", "So, to justify a salary increase, engineers must"],
    ["This is the gap that the Forward Deployed Engineer", "So this is the gap that the Forward Deployed Engineer"],
    ["More advanced positions in GCCs and MNCs", "Meanwhile, more advanced positions in GCCs and MNCs"],
    ["The data supports this.", "In fact, the data supports this."],
    ["They fill in the gaps in AI/ML through", "They then fill in the gaps in AI/ML through"],
];
/** readability, 10 Dec 2026 pass: long sentences split and plainer words, same facts (runs after FLOW) */
const READ = [
    ["the landscape of AI jobs in India has changed drastically.", "the landscape of AI jobs in India has changed a lot."],
    ["If you've been tracking job boards, LinkedIn updates, or recruiter messages, you've likely noticed a shift.", "Have you been tracking job boards, LinkedIn updates, or recruiter messages? Then you've likely seen a shift."],
    ["roles that once dominated Indian hiring", "roles that once led Indian hiring"],
    ["role has entered the Indian job market, offering endless opportunities and setting new standards for AI hiring trends.", "role has entered the Indian job market. It offers endless openings and sets new standards for AI hiring trends."],
    ["This isn't just a perception; it's a fact, supported by the data.", "This isn't just a feeling; it's a fact, and the data backs it."],
    ["up to August 2026 reveal why Corporate India's recruitment looks different this year, which six roles are fueling the demand, and their actual salaries.", "up to August 2026 show why Corporate India's hiring looks different this year. They also show which six roles fuel the demand and what they really pay."],
    ["white-collar hiring increased by 8%, marking the strongest three-year period on record. While this appears promising, it only tells part of the story. AI hiring trends in 2026 in the same industry tell an entirely different story, indicating 45% market growth, with consistent increases.", "white-collar hiring rose by 8%. That marked the strongest three-year period on record. This looks promising, but it only tells part of the story. AI hiring trends in 2026 in the same industry tell a very different story. They show 45% market growth, with steady increases."],
    ["Today’s AI specialization has become essential for many working professionals across diverse domains. Professionals with generic technical expertise may limit their overall career growth compared to those who stay regularly updated.", "Today, AI specialization has become a must for many working professionals across many fields. Professionals with only generic tech skills may grow more slowly than those who keep their skills up to date."],
    ["fell 3% year-on-year even as AI hiring within IT rose 16%; by July,", "fell 3% year-on-year, even as AI hiring within IT rose 16%. By July,"],
    ["The shift highlights the growing importance of specialized AI and technology skills in the Indian job market.", "The shift shows how much specialized AI and tech skills now matter in the Indian job market."],
    ["“Refer to Learnbay’s exclusively designed", "“See Learnbay’s specially designed"],
    ["for career-specific insights into emerging AI roles, hiring trends, salary benchmarks, and the skills employers are seeking in 2026.”", "for career insights on new AI roles, hiring trends, salary benchmarks, and the skills employers want in 2026.”"],
    ["were once offshore support functions, but many now have built their own", "were once offshore support units. But many have now built their own"],
    ["GCCs out-hired traditional IT services firms by roughly 200,000 net employees, compared with IT services' ~110,000, up from a 1.1x hiring multiple in FY2025 to", "GCCs out-hired traditional IT services firms, with roughly 200,000 net employees against IT services' ~110,000. Also, the hiring multiple rose from 1.1x in FY2025 to"],
    ["There are now 2,117 GCCs in India operating across 3,728 business units, employing 2.36 million individuals. Of these centres, over 1,200 have integrated AI/ML, and about 250,000 AI professionals work within them.", "There are now 2,117 GCCs in India across 3,728 business units, and they employ 2.36 million people. Of these centres, over 1,200 have built in AI/ML. Also, about 250,000 AI professionals work in them."],
    ["In addition, around 64% of new AI positions were announced at GCC’s in 2026.", "In addition, GCCs announced around 64% of new AI roles in 2026."],
    ["The demand for such premium positions requires specialized skills. However, there is also the factor of scarcity.", "These premium roles need specialized skills. But there is also the factor of scarcity."],
    ["India currently has 257,600 core AI practitioners, while there are approximately 350,000 AI job openings during the same period. By 2027, the number of AI job vacancies could exceed 2.3 million, whereas the professional workforce is expected to be around 1.2 million.", "India now has 257,600 core AI practitioners. Yet there are about 350,000 AI job openings in the same period. By 2027, AI job vacancies could exceed 2.3 million. Meanwhile, the skilled workforce may be only around 1.2 million."],
    ["As a result, this gap will necessitate approximately 1.1 million additional AI experts to meet employment demand.", "As a result, this gap will call for about 1.1 million more AI experts to meet hiring demand."],
    ["Even NASSCOM, with its conservative approach, estimated a deficit of 600,000 AI job vacancies.", "Even NASSCOM, with its careful approach, estimated a shortfall of 600,000 AI job vacancies."],
    ["India has a talent shortage of AI specialists with experience in shipping AI into production.", "India is short of AI specialists who have shipped AI into production."],
    ["Only around two of the five companies perform large-scale AI deployment.", "Only around two in five companies deploy AI at large scale."],
    ["In 2026, we notice a widening talent supply gap and hybrid skill scarcity. The abrupt rise in demand for FDE roles triggers demand for AI-specialized IT engineers with unique client-facing and business consulting skills.", "In 2026, we see a widening talent gap and a shortage of hybrid skills. The sudden rise in FDE roles drives demand for AI-skilled IT engineers. They also need rare client-facing and business consulting skills."],
    ["As AI adoption accelerates, technology roles are evolving rapidly across engineering, data, product, cloud, and security. Tech professionals are now advised to develop specialized AI skills", "As AI use speeds up, tech roles are changing fast across engineering, data, product, cloud, and security. So tech professionals should now learn specialized AI skills"],
    ["However, the rise of FDE roles revamps the skill requirements in 2026, where professionals should also master business consulting and client-facing skills to attract lucrative AI jobs in India.", "However, the rise of FDE roles changes the skill needs in 2026. Professionals should also master business consulting and client-facing skills to win well-paid AI jobs in India."],
    ["MLOps engineers combine machine learning, cloud, and DevOps to integrate model deployment, monitoring, retraining, and rollback processes, while supporting other business operations.", "MLOps engineers combine machine learning, cloud, and DevOps. They join up model deployment, monitoring, retraining, and rollback processes, while they support other business tasks."],
    ["Reported median pay is ₹20,00,000, while senior specialists earn around ₹58,00,000. Entry-level MLOps roles are 17%-25% higher than DevOps roles, and the premium increases from there, whereas at the senior level it's more like 5%-13% higher.", "Reported median pay is ₹20,00,000. Meanwhile, senior specialists earn around ₹58,00,000. Entry-level MLOps roles pay 17%-25% more than DevOps roles, and the premium grows from there. Yet at the senior level, it's more like 5%-13% higher."],
    ["engineers transition into this role, which suits their career aspirations.", "engineers move into this role, which suits their career goals."],
    ["that let AI systems use data effectively.", "that let AI systems use data well."],
    ["At ₹19 LPA, the median salary, and the salary of senior architects (7-9 years) at ₹36 LPA also indicate that this career path has great growth potential.", "The median salary is ₹19 LPA, and senior architects (7-9 years) earn ₹36 LPA. Both show that this career path has great room to grow."],
    ["Also, they define model boundaries by creating an evaluation framework before shipping. They also determine whether the feature is a showcase feature or one that provides true value.", "Also, they set model limits by building an evaluation framework before shipping. They also decide whether a feature is just for show or gives true value."],
    ["It should be noted that the measured premium over a traditional PM role is around 5%, rather than the quoted 20-50%. The larger value is for companies that approach you and at what level you are targeted.", "Note that the measured premium over a traditional PM role is around 5%, not the quoted 20-50%. The larger value depends on which companies approach you and at what level."],
    ["threat auto-response pipelines for support in the Azure cloud, now expanded to include services for data pipelines and AI models.", "threat auto-response pipelines for support in the Azure cloud. This work now also covers services for data pipelines and AI models."],
    ["In practice, regulatory compliance is the primary driver of hiring.", "In practice, regulatory compliance is the main driver of hiring."],
    ["have increased hiring for compliance. The median salary is around ₹20 LPA, and those with 10-14 years", "have raised hiring for compliance. The median salary is around ₹20 LPA. Also, those with 10-14 years"],
    ["accelerates the careers of network engineers, systems administrators, and security analysts.", "speeds up the careers of network engineers, systems admins, and security analysts."],
    ["Engineers are building multiple applications with large language models", "Engineers are building many apps with large language models"],
    ["Engineers estimate that professionals developing these Generative AI/LLM applications earn approximately ₹9.9 lakh per year (LPA) on average. However, Senior GCC and Product company engineers earn in the range of ₹35 to 65 LPA if they build", "Engineers estimate that people who build these Generative AI/LLM apps earn about ₹9.9 lakh per year (LPA) on average. However, senior GCC and product company engineers earn ₹35 to 65 LPA. That is when they build"],
    [", so there is almost no salary difference with the title.", ". So the title alone makes almost no salary difference."],
    ["Building these systems also requires some programming, but not to the extent of full-scale programming. Working knowledge of RAG and context engineering, as well as fine-tuning, is required. As such, Data Scientists, Software Engineers, and ML Engineers are well positioned to enter this domain.", "Building these systems also needs some coding, but not full-scale programming. Also, you need working knowledge of RAG, context engineering and fine-tuning. So Data Scientists, Software Engineers, and ML Engineers are well placed to enter this field."],
    ["This is the fastest-growing and latest title included in the list.", "This is the fastest-growing and newest title on the list."],
    ["Creating AI models and deploying them to production requires specific skills in both AI and CS. However, end-to-end hands-on AI work, meeting customer needs, and budgeting, along with working with data pipelines, requires business acumen and consulting skills.", "Building AI models and deploying them to production needs specific skills in both AI and CS. However, end-to-end hands-on AI work also involves customer needs, budgets and data pipelines. That calls for business sense and consulting skills."],
    ["role addresses. Unlike work done in product sandboxes", "role fills. Unlike work done in product sandboxes"],
    ["have grown by 729% YoY, and by mid-2026, it has become one of", "have grown by 729% YoY. By mid-2026, it had become one of"],
    ["The launch of OpenAI’s $4 billion Deployment Company subsidiary and its acquisition of Tomoro, along with FDE postings from McKinsey QuantumBlack and BCG X, demonstrate that AI frontier labs and the top consulting firms consider this hiring track one of their core focal areas, rather than a niche hiring track.", "Look at OpenAI’s launch of its $4 billion Deployment Company subsidiary and its purchase of Tomoro. Add the FDE postings from McKinsey QuantumBlack and BCG X. Together, they show that AI frontier labs and the top consulting firms see this hiring track as a core focus, not a niche one."],
    ["Meanwhile, more advanced positions in GCCs and MNCs can be as high as ₹70 LPA.", "Meanwhile, more senior roles in GCCs and MNCs can pay as high as ₹70 LPA."],
    ["The most skilled production experts who work in back-end, front-end, and client-facing full-stack solutions engineering are highly sought after.", "Employers most want the top production experts who work in back-end, front-end, and client-facing full-stack solutions engineering."],
    ["But share and growth are different questions: AI engineering", "But share and growth are different questions. AI engineering"],
    ["Tier-2 cities are smaller in absolute volume but growing faster than the established hubs.", "Tier-2 cities are smaller in total volume, but they are growing faster than the big hubs."],
    ["with two to fifteen years of work experience, especially those in the four- to ten-year experience bands.", "with two to fifteen years of work experience. That is especially true of those in the four- to ten-year experience bands."],
    ["Only 40% of large companies in India conduct large-scale AI training, and of India's estimated", "Only 40% of large companies in India run large-scale AI training. Also, of India's estimated"],
    ["This is the exact problem that weekend, cohort-based, project-focused learning was built to address.", "Weekend, cohort-based, project-focused learning was built to solve this exact problem."],
    ["The weekend courses help participants develop the framework and tools required to work in RAG pipelines for deployment, monitoring, and evaluation, while ensuring responsible and ethical data design and structured interviews.", "The weekend courses help learners build the framework and tools needed to work in RAG pipelines for deployment, monitoring, and evaluation. They also cover responsible and ethical data design and structured interviews."],
    ["Professionals whose background points toward the newest role on this list can also look at", "Is your background close to the newest role on this list? Then you can also look at"],
    ["While no training program can guarantee a specific job or salary, the decision to hire rests with the employer, and outcomes are influenced by effort and age, as well as market dynamics.", "No training program can guarantee a specific job or salary. The decision to hire rests with the employer, and outcomes depend on effort and age, as well as market conditions."],
    ["A flexibly designed course can help develop AI-powered skills in real time. According to what employers are expecting to see in 2026, this looks to be more important than training.", "A flexible course can help you build AI-powered skills in real time. Based on what employers expect to see in 2026, this looks more important than training."],
    ["They then fill in the gaps in AI/ML through project-based learning rather than generic AI education.", "They then fill in the gaps in AI/ML through project-based learning, not generic AI courses."],
    ["It depends on your time horizon, but right now,", "It depends on your time frame. Right now,"],
    ["least known of the six, but it has the highest growth rate", "least known of the six. But it has the highest growth rate"],
    ["Yes, FDE is a rapidly growing and actively hiring role in India as of 2026 job reports.", "Yes. As per 2026 job reports, FDE is a fast-growing role in India with active hiring."],
    ["are constantly hiring for FDE roles. Owing to such industry-aligned changes, Learnbay introduces an FDE course to accelerate your career in the AI age.", "keep hiring for FDE roles. Because of these industry changes, Learnbay offers an FDE course to speed up your career in the AI age."],
];
const LEAD = [
    quick("AI jobs in India are growing fastest in six roles: MLOps engineer, data architect, AI product manager, cloud security architect, GenAI (LLM) engineer and forward deployed engineer. Naukri recorded AI and ML postings up 32% year on year in October 2026, against 14% for all white-collar jobs. Also, most hires move in from IT, data and cloud roles."),
    table(["Question", "Short answer"], [
        ["AI and ML hiring growth", `Up 32% year on year in October 2026, against 14% for all white-collar jobs ${NAUKRI_OCT}`],
        ["GCC hiring", `Up 18% year on year in October 2026 ${NAUKRI_OCT}`],
        ["AI skills in tech job ads", `15.4% of tech job descriptions in 2026, up from 0.9% in 2020 ${NAUKRI_AI}`],
        ["Highest pay in this guide", "Forward deployed engineer: ₹90+ LPA at the senior end in frontier AI labs"],
        ["Biggest AI hiring hubs", "Bengaluru, Delhi NCR and Mumbai hold nearly 70% of active AI postings"],
        ["Who moves in", "DevOps, cloud, data, software and security engineers, plus consultants"],
    ], "AI jobs in India at a glance (December 2026)"),
    h2("AI Jobs in India 2027 at a Glance: Roles, Pay and Who Moves In", "Roles at a glance"),
    p("The six roles below cover most high-value AI jobs in India. So the table puts pay next to the background most people move in from. That shows you the shortest route."),
    table(["Role", "Median pay", "Senior pay", "Usual background", "Core skills"], [
        ["MLOps engineer", "₹20 LPA", "₹58 LPA", "DevOps, cloud or backend engineer", "CI/CD for models, monitoring, retraining"],
        ["Data architect", "₹19 LPA", "₹36 LPA", "Data engineer, DBA or BI lead", "Data models, pipelines, governance"],
        ["AI or enterprise product manager", "₹27 LPA", "₹46 LPA", "Product manager", "AI use cases, evaluation, launch decisions"],
        ["Cloud security architect", "₹20 LPA", "₹48 LPA", "Network engineer, sysadmin or security analyst", "Zero trust, identity, compliance"],
        ["GenAI (LLM) engineer", "₹9.9 LPA", "₹35-65 LPA", "Data scientist, software or ML engineer", "RAG, fine-tuning, agents, safe deployment"],
        ["Forward deployed engineer", "₹18 LPA (entry)", "₹90+ LPA", "Software engineer or consultant", "Production AI, client delivery, consulting"],
    ], "Six high-value AI jobs in India: pay as published in this guide (data up to August 2026)"),
    p(`Also, for deeper pay data by city and experience, see our ${a(B("ai-engineer-salary-in-india"), "AI engineer salary in India")} and ${a(B("machine-learning-engineer-salary-in-india"), "machine learning engineer salary")} guides.`),
    h2("What Changed in AI Hiring After Mid-2026?", "What changed"),
    p("AI hiring kept speeding up while overall hiring grew more slowly. Also, AI skills spread from AI titles into ordinary tech jobs."),
    p(`First, Naukri's JobSpeak index rose from 2,480 to 2,836 between October 2025 and October 2026. That is a 14% gain. Within that, AI and ML postings grew 32%. GCC hiring grew 18%, and roles for 0 to 3 years of experience grew 15% ${NAUKRI_OCT}.`),
    p(`Second, Naukri's World AI Day Report 2026 found AI skills in 15.4% of tech job descriptions, about 17 times the 2020 share ${NAUKRI_AI}. In fact, it studied around 27,000 professionals and over 300,000 job descriptions.`),
    p("Also, the same report found AI hiring growing fastest among people with 13 to 16+ years of experience. In other words, senior engineers who add AI skills are in strong demand, not only new graduates."),
    p(`Meanwhile, Gartner's 2027 technology trends include AI agent identity and agent coding harnesses ${GARTNER27}. So jobs that ship, secure and run agents, such as MLOps, cloud security and FDE, should stay in demand.`),
    p(`The global picture points the same way. Stanford's 2026 AI Index found that organizational AI adoption reached 88% ${HAI}. So more firms now need people who can build and run AI systems.`),
    h2("Skills Employers Test for AI Jobs in India", "Skills employers test"),
    p("In short, employers test whether you can ship AI into production, not just train a model. So job posts now ask for a mix of coding, AI and delivery skills."),
    table(["Skill", "What interviews check", "Most needed for"], [
        ["Python and SQL", "Clean code, data handling, queries", "Every role"],
        ["Machine learning basics", "Validation, metrics, overfitting", "MLOps, GenAI engineer, FDE"],
        ["LLMs and RAG", "Grounded answers, evaluation, cost", "GenAI engineer, FDE, AI product manager"],
        ["AI agents", "Tool calling, MCP, guardrails", "GenAI engineer, FDE"],
        ["MLOps and LLMOps", "Pipelines, monitoring, rollback", "MLOps engineer, FDE"],
        ["Cloud and security", "Identity, access, compliance such as the DPDP Act", "Cloud security architect, data architect"],
        ["Client and business skills", "Scoping, trade-offs, explaining results", "FDE, AI product manager"],
    ], "Skills employers test for AI jobs in India"),
    p(`An Indeed and Nasscom report shows the same mix. Cloud and infrastructure integration was the most in-demand AI skill, with 38% of employers prioritising it. Next came GenAI at 37%, and MLOps and deployment at 32% ${INDEED_NASSCOM}.`),
    p(`Next, for a step-by-step plan, read ${a(B("how-to-become-an-ai-engineer"), "how to become an AI engineer")}. Also see the ${a(B("step-by-step-generative-ai-learning-path"), "generative AI learning path")} for the agent skills.`),
    h2("How to Move Into an AI Job From Your Current Role", "How to move in"),
    p("Pick the AI role closest to your current work and close the gaps with projects. Then apply where AI hiring is strongest. Because you reuse what you already know, that route is usually faster than starting over."),
    {
        type: "ol",
        items: [
            "<strong>Pick your role:</strong> first, match your background to one of the six roles in the table above.",
            "<strong>Close the gaps:</strong> next, learn the two or three skills that role needs and you lack.",
            "<strong>Build proof:</strong> then, ship two or three production-style projects with a demo, logs and an evaluation.",
            "<strong>Add credentials:</strong> also, add certificates that employers recognise, but never instead of projects.",
            "<strong>Target the right employers:</strong> finally, focus on GCCs, product firms and AI-first startups, because they lead AI hiring.",
        ],
    },
    p(`If you want a structured route, the ${a(AI_PROGRAM, "GenAI and Agentic AI Master Program")} runs for 9 months with 400+ live hours and 25 seats per batch. You also earn IBM, Microsoft and IIT Patna certificates, and a 3-year Flexi Pass lets you repeat live classes.`),
    {
        type: "skillGapCta",
        title: "Which AI role is closest to your current skills?",
        text: "A short online test checks your Python, ML and GenAI skills and shows the gap to the role you want.",
        cta: "Check My Skill Gap",
        formLocation: "blog_ai_jobs_skillgap",
    },
];
const TAIL = [
    {
        type: "demoCta",
        title: "Want a plan to move into one of these AI roles?",
        text: "Book a live demo. A counsellor maps your current role to the closest AI job and walks through the GenAI and Agentic AI Master Program.",
        points: ["The AI role closest to your background", "Skills and projects you need", "Fee and no-cost EMI from ₹7,999 a month"],
        cta: "Book a Live Demo",
        formLocation: "blog_ai_jobs_demo",
    },
    {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            {
                title: "AI career guides",
                items: [
                    { label: "How to become an AI engineer", href: B("how-to-become-an-ai-engineer") },
                    { label: "AI engineer salary in India", href: B("ai-engineer-salary-in-india") },
                    { label: "Machine learning engineer salary", href: B("machine-learning-engineer-salary-in-india") },
                    { label: "Impact of AI on India's job market", href: B("impact-of-ai-on-indias-job-market") },
                    { label: "AI projects", href: B("ai-projects") },
                ],
            },
            {
                title: "Courses",
                items: [
                    { label: "GenAI and Agentic AI Master Program", href: AI_PROGRAM },
                    { label: "Forward Deployed Engineer course", href: FDE_COURSE },
                    { label: "AI course in India", href: AI_HUB },
                ],
            },
        ],
    },
];
const FAQ_ADD = [
    {
        q: "Which AI jobs are in demand in India in 2027?",
        a: "The six covered here: MLOps engineer, data architect, AI or enterprise product manager, cloud security architect, GenAI (LLM) engineer and forward deployed engineer. Jobs that ship, secure and run AI systems are growing fastest.",
    },
    {
        q: "Are AI jobs in India still growing?",
        a: "Yes. Naukri's JobSpeak index showed AI and ML postings up 32% year on year in October 2026, while all white-collar hiring rose 14%. GCC hiring rose 18% in the same month.",
    },
    {
        q: "What is the salary for AI jobs in India?",
        a: "Among the six roles in this guide, median pay runs from about ₹9.9 LPA for GenAI engineers to ₹27 LPA for AI product managers. Senior pay reaches ₹58-65 LPA for MLOps and GenAI roles. At frontier AI labs, forward deployed engineers can earn ₹90+ LPA.",
    },
    {
        q: "Which city has the most AI jobs in India?",
        a: "Bengaluru, with 25.4% of active AI job postings, followed by Delhi NCR (24.8%) and Mumbai (19.2%). Hyderabad and some tier-2 cities are growing faster from a smaller base.",
    },
    {
        q: "Can freshers get AI jobs in India?",
        a: "Yes, but most high-value AI roles hire people who already work in IT, data or cloud. Naukri reported 15% growth in roles for 0 to 3 years of experience in October 2026. Freshers improve their chances with strong Python, ML basics and two or three deployed projects.",
    },
    {
        q: "Which skills do I need for AI jobs in India?",
        a: "Start with Python, SQL and the basics of machine learning. Then add LLMs, RAG and AI agents, plus MLOps and one cloud. Client-facing roles such as FDE also test how well you talk to clients and explain trade-offs.",
    },
];
export function retarget(art) {
    const body = withAlts(art.blocks);
    at(body, "a-mlops-engineer");
    const out = retargeted(art, {
        title: "AI Jobs in India 2027: 6 High-Value Roles and Salaries",
        h1: "AI Jobs in India 2027: 6 High-Value Roles, Salaries and Where Hiring Grows",
        description: "AI jobs in India for 2027: 6 high-value roles with median and senior pay, where hiring grows, the skills employers test and how to move in from IT.",
        keywords: "ai jobs in india, ai jobs, artificial intelligence jobs in india, ai hiring trends, ai careers in india, high-paying ai jobs in india, ai job opportunities, ai roles in india, ai skills in demand",
        standfirst: "The six high-value AI jobs in India for 2027 and what they pay. Plus what changed in AI hiring after mid-2026, the skills employers test and how to move in from your current role.",
        lead: LEAD,
        body: [...body, ...TAIL],
        faqAdd: FAQ_ADD,
        fix: [["RBI's FREE-AI framework", "RBI's responsible AI framework"], ...FLOW, ...READ],
    });
    // four published paragraphs ran over 60 words: each split at a sentence break (same words, same order)
    let blocks = splitPara(out.blocks, "The generic “software developer”");
    blocks = splitPara(blocks, "Lately, the Forward Deployed Engineer role");
    blocks = splitPara(blocks, "Look at OpenAI’s launch");
    blocks = splitPara(blocks, "But share and growth are different questions.");
    blocks = splitPara(blocks, "The weekend courses help learners build");
    return {
        ...out,
        blocks,
        modified: "2026-12-10T00:00:00+05:30",
        cover: { ...out.cover, alt: "AI Hiring Trends 2026 banner: six high-value tech roles driving corporate India's growth" },
        leads: { ...LEADS.ai(1), heroTitle: "Want to know which AI role fits your background?" },
    };
}
