import { k, link, src } from "../fde-pack/types";

/**
 * Pune FDE page: local market copy, PAA-style questions and sources (researched and read on 7 Dec 2026).
 * Facts here are new to the page: fde-pune.ts already cites KPMG/AMCHAM (500+ GCCs, 130+ since 2024), CXOToday (12%),
 * Naukri (110) and Glassdoor (89), so none of those are repeated.
 */

const FDE_PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
const AI_PUNE = "/datascience/pune/artificial-intelligence-ai-course-training-pune";

// sources, each read on 7 Dec 2026
const AIM_AUTO = "https://analyticsindiamag.com/gcc/why-indias-automotive-talent-capital-still-lives-in-bengalurus-shadow";
const KPMG = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
const PN_CM = "https://www.punekarnews.in/?p=242032";
const PN_MSME = "https://www.punekarnews.in/?p=243302";
const PM_ACN = "https://www.peoplematters.in/news/business/accenture-signs-indian-rupee325-crore-pune-office-deal-to-set-up-global-capability-centre-49508";
const AP_TK = "https://www.autocarpro.in/news/thyssenkrupp-automotive-technology-inaugurates-engineering-center-in-pune-135132";
const AP_SKODA = "https://www.autocarpro.in/NEWS/new-pune-rd-facility-will-help-skoda-vw-develop-products-for-india-the-world-piyush-arora-132331";
const AP_JSW = "https://www.autocarpro.in/news/jsw-motors-and-tata-elxsi-establish-pune-technology-center-132237";
const AP_HYUNDAI = "https://www.autocarpro.in/news/hyundai-motor-india-opens-pune-plant-marking-expansion-beyond-chennai-base-135235";
// job listings (Pune or Pune-eligible), read 7 Dec 2026
const JOB_IFS = "https://careers.ta.com/companies/ifs/jobs/74872272-forward-deployment-engineer";
const JOB_GL = "https://www.globallogic.com/careers/forward-deployed-engineer-irc300053/";
const JOB_COMPRINNO = "https://comprinno.keka.com/careers/jobdetails/141562";
const JOB_RESILINC = "https://www.builtinsf.com/job/software-engineer-forward-deployed-engineer-enterprise-ai-solutions-india-remote/9280210";
const JOB_BLITZY = "https://standout.work/jobs/forward-deployed-engineer-at-blitzy-2";
const JOB_MP = "https://www.michaelpage.co.in/job-detail/forward-deployed-ai-engineer-pune/ref/jn-112026-7138352";
const JOB_BITMAPLE = "https://getmereferred.com/in/job-listing/forward-deployed-engineer-generative-ai-bitmaple-inmhpunecity-4-to-6-years-experience-21c4bc49-6f33-4d92-bd4e-97457401b7c2";

export const LOCAL = {
    city: "Pune",
    market: [
        { k: "h2", t: "Pune's FDE Market: Engineering R&D, Factories and Global Centres" },
        {
            k: "p",
            r: [
                "Forward deployed work in Pune does not come from software firms alone. The city mixes product engineering, vehicle R&D and heavy manufacturing, so an engineer who can ",
                link("take an AI system from pilot to daily use", "/blogs/what-is-a-forward-deployed-engineer"),
                " is useful in a Baner R&D office, a Chakan supplier or a Talegaon assembly line. The job title varies by employer: forward deployed engineer, applied AI engineer or AI solutions engineer.",
            ],
        },
        {
            k: "p",
            r: [
                "Zinnov counts nearly 3,06,800 professionals in Pune's GCCs, about 13% of India's installed GCC talent, and more than 20,000 automotive professionals, a pool no other Indian city matches at that size. Software and internet, BFSI and automotive together account for 65% of that GCC workforce (",
                src("Analytics India Magazine, Jun 2026, citing Zinnov", AIM_AUTO),
                "). The same report names Mercedes-Benz R&D India, BMW TechWorks India, Bosch, Cummins, John Deere and Harman among the engineering employers, with BNY Mellon and American Express on the financial side, and, drawing on KPMG and AMCHAM, notes that nearly half of Pune's recent GCC mandates are AI-first.",
            ],
        },
        {
            k: "p",
            r: [
                "Ownership and supply matter too. U.S.-headquartered firms anchor about 55% of Pune's GCC base, and the city turns out roughly 90,000 STEM graduates a year; Maharashtra's GCC Policy 2025 targets 400 new GCCs and 4 lakh high-skilled jobs across the state (",
                src("KPMG in India, Jun 2026", KPMG),
                "). In August 2026 the Chief Minister said Pune had become India's second-largest GCC office market in 2025 (",
                src("Punekar News, Aug 2026", PN_CM),
                ").",
            ],
        },
        {
            k: "table",
            caption: "Pune investments in 2026 that add AI and software deployment work",
            head: ["Where", "What was announced", "Why it matters to an FDE", "Source"],
            rows: [
                ["Baner", "Accenture leased 6 lakh+ sq ft for a GCC over 15+ years (about ₹325 crore); hiring areas include AI and data science, software and cloud", "Enterprise AI delivery for global clients", [src("People Matters, May 2026", PM_ACN)]],
                ["Baner-Balewadi", "thyssenkrupp Automotive Technology opened an engineering centre with 120+ engineers, planned to pass 300", "Embedded, safety and cybersecurity software that AI tools must respect", [src("Autocar Professional, Oct 2026", AP_TK)]],
                ["Baner (with Chakan)", "Skoda Auto Volkswagen India added a technology centre for 250+ engineers, growing engineering staff from 400 to 700", "Software and connected-vehicle work next to a plant", [src("Autocar Professional, Apr 2026", AP_SKODA)]],
                ["Pune", "JSW Motors and Tata Elxsi set up a technology centre for connected-vehicle software, with ML for diagnostics and predictive maintenance", "Vehicle data turned into live services", [src("Autocar Professional, Apr 2026", AP_JSW)]],
                ["Talegaon", "Hyundai Motor India opened a plant (up to ₹11,000 crore in phases) using AI-based quality inspection and predictive maintenance", "Shop-floor AI that has to run inside production lines", [src("Autocar Professional, Oct 2026", AP_HYUNDAI)]],
                ["Chakan-Bhosari", "49 MSMEs proposed ₹2,320.97 crore of new investment", "Suppliers that will need AI integrated into existing systems", [src("Punekar News, Aug 2026", PN_MSME)]],
            ],
        },
        {
            k: "p",
            r: [
                "Read together, these point to two kinds of FDE work around Pune: rolling out AI products for enterprise clients from GCC and IT offices, and wiring models into plant, vehicle and supplier data in Pimpri-Chinchwad and beyond. Both need someone who can sit with the client, connect to systems already in place and keep the result running.",
            ],
        },
        { k: "h3", t: "What Pune Employers Expect from FDE Candidates" },
        {
            k: "p",
            r: [
                "We read seven forward deployed listings based in Pune or open to Pune candidates on 7 December 2026, some already closed: company career pages (",
                src("IFS", JOB_IFS),
                ", ",
                src("GlobalLogic", JOB_GL),
                ", ",
                src("Comprinno", JOB_COMPRINNO),
                "), ",
                src("Built In", JOB_RESILINC),
                ", ",
                src("Michael Page", JOB_MP),
                ", ",
                src("standout.work", JOB_BLITZY),
                " and ",
                src("getmereferred", JOB_BITMAPLE),
                ". The common ground:",
            ],
        },
        {
            k: "ul",
            items: [
                [k("Experience bands:"), " 2-5 years at IFS and Resilinc, 4-10 at Blitzy, 5-8 at Comprinno and 10-15 or more at GlobalLogic, so mid-career engineers have the widest choice."],
                [k("Languages:"), " Python where a language is named (IFS, Resilinc, BitMaple), Java 17 with Spring Boot at Blitzy, and JavaScript or TypeScript as a second language."],
                [k("GenAI building blocks:"), " LLMs, RAG, embeddings, vector databases and agent frameworks such as LangChain or LangGraph, with MCP named in two posts."],
                [k("Integration:"), " REST APIs into ERP, CRM, helpdesk or core-banking systems, and data pipelines on platforms like Databricks or Snowflake."],
                [k("Cloud and delivery:"), " AWS services such as Bedrock and Lambda, Docker, CI/CD, monitoring and tests before handover."],
                [k("Client skills:"), " discovery workshops, demos, documentation and explaining results to non-technical users; some roles add client-site stints or US time-zone overlap."],
                [k("Stated pay:"), " ₹30-55 LPA for a manufacturing-client role (Michael Page) and ₹40-75 LPA for Blitzy's Pune office. Compare these with our ", link("FDE salary guide for India", "/blogs/forward-deployed-engineer-salary-in-india"), "."],
            ],
        },
        {
            k: "p",
            r: [
                "If you are mapping these skills to a study plan, the ",
                link("step-by-step FDE roadmap", "/blogs/forward-deployed-engineer-roadmap"),
                " sets out the order to learn them in.",
            ],
        },
        {
            k: "p",
            r: [
                "This mix is what Learnbay's ",
                link("AI forward deployed engineer course", FDE_PROGRAM),
                " covers over 12 months, taught live online for Pune learners, with optional classroom labs and counselling visits at the Viman Nagar centre. Projects are built around client briefs, with extra startup work on ",
                link("AI Co-Lab", "/ai-co-lab"),
                ", and placement assistance includes referrals across 350+ hiring partners; Learnbay does not promise a job. Newer to AI? Start with the ",
                link("Pune AI course", AI_PUNE),
                ".",
            ],
        },
    ],
    faq: [
        {
            q: "Is Pune a good city to build a forward deployed engineer career compared with Bengaluru?",
            a: "Pune is one of India's larger options. Zinnov puts nearly 3,06,800 professionals in Pune's GCCs, about 13% of India's GCC talent, plus 20,000+ automotive specialists, though Analytics India Magazine (June 2026) notes Bengaluru still attracts many automotive GCC expansions. For engineers who want AI work in vehicle, industrial or BFSI settings without relocating, Pune has depth. Learnbay's live online FDE course lets you train for those roles from anywhere in the city.",
        },
        {
            q: "Do automotive and manufacturing companies in Pune hire for AI deployment roles?",
            a: "Yes, though titles vary. Hyundai's Talegaon plant, opened in October 2026, uses AI-based quality inspection and predictive maintenance, and a Michael Page listing read in December 2026 seeks a Forward Deployed AI Engineer in Pune for a chemical manufacturer at ₹30-55 LPA. Engineering centres from thyssenkrupp and Skoda Auto Volkswagen India in Baner are also adding software engineers. Expect titles like applied AI engineer or AI solutions engineer as well as FDE.",
        },
        {
            q: "How many years of experience do FDE jobs in Pune ask for?",
            a: "Most want proven delivery, not freshers. Of seven Pune-linked listings read on 7 December 2026, IFS and Resilinc asked for 2-5 years, Blitzy 4-10, Comprinno 5-8 and GlobalLogic 10-15 or more. Learnbay's FDE course accepts IT professionals from 1 year of experience upward, so it suits engineers who want to be ready when they reach those bands.",
        },
        {
            q: "Which skills do Pune FDE job listings mention most often?",
            a: "LLMs, RAG, vector databases and agent frameworks such as LangChain appear across most listings, together with REST API integration into ERP, CRM or banking systems. Python is the usual language where one is named, and cloud skills (AWS, Docker, CI/CD) come next. Nearly every post also asks for client-facing ability: running discovery, giving demos, writing documentation and handing over. Learnbay's FDE syllabus covers each of these areas with graded projects.",
        },
        {
            q: "Can a Java developer in Pune switch to forward deployed engineering?",
            a: "Yes. Some Pune roles are Java-first: Blitzy's Pune office listing asks for Java 17 and Spring Boot alongside customer deployments, at ₹40-75 LPA. Several other listings name Python for the AI work, though. Learnbay's FDE course offers an optional 4-week Python bridge if your main language is Java or another non-Python stack, so you keep your backend strengths and add production Python.",
        },
        {
            q: "Are there remote or hybrid FDE jobs for people living in Pune?",
            a: "Some. Resilinc advertised an India-remote FDE role open to Pune candidates (closed in June 2026), BitMaple listed a remote role for Pune City, and GlobalLogic's FDE post is hybrid. Others are on site: Blitzy's Pune role is in person and needs US time-zone overlap, and Comprinno warns of short or long client-site deployments in India and abroad. Check each listing's work model before applying.",
        },
        {
            q: "Which Pune GCCs and R&D centres are adding AI and software engineers in 2026?",
            a: "Recent announcements include Accenture's Baner GCC, which lists AI and data science among its hiring areas (People Matters, May 2026), thyssenkrupp Automotive Technology's Baner-Balewadi centre with 120+ engineers planned to exceed 300, and Skoda Auto Volkswagen India's Baner technology centre for 250+ engineers (Autocar Professional, 2026). These are market facts, not Learnbay hiring partners; Learnbay's placement assistance works through its own network of 350+ partners.",
        },
        {
            q: "Do I need an AWS or Azure certificate to get an FDE job in Pune?",
            a: "Usually not as a hard requirement. Comprinno, an AWS partner with Pune offices, lists the AWS Solutions Architect certificate as desirable while requiring hands-on work with services such as Bedrock and Lambda. In these listings, hands-on deployment work weighs more than certificates. Learnbay's FDE course includes cloud deployment with LLMOps and comes with a Microsoft Azure AI Fundamentals certificate alongside IIT Patna and IBM certificates.",
        },
    ],
    sources: [
        `${AIM_AUTO} | Zinnov via AIM: ~3,06,800 Pune GCC professionals (~13% of India), 20,000+ automotive professionals, 65% in software/internet, BFSI and automotive, named employers, nearly half of recent GCC mandates AI-first, Bengaluru still draws automotive GCCs (published 19 Jun 2026) | read 7 Dec 2026`,
        `${KPMG} | U.S.-headquartered firms ~55% of Pune GCC base, ~90,000 STEM graduates a year, Maharashtra GCC Policy 2025 targets 400 new GCCs and 4 lakh jobs (Jun 2026) | read 7 Dec 2026`,
        `${PN_CM} | CM Fadnavis: Pune India's second-largest GCC office market in 2025 (11 Aug 2026) | read 7 Dec 2026`,
        `${PN_MSME} | 49 MSMEs propose Rs 2,320.97 crore in Chakan-Bhosari belt (27 Aug 2026) | read 7 Dec 2026`,
        `${PM_ACN} | Accenture Baner GCC: 6 lakh+ sq ft, 15+ years, ~Rs 325 crore, hiring in AI and data science, software, cloud (1 May 2026) | read 7 Dec 2026`,
        `${AP_TK} | thyssenkrupp Automotive Technology Baner-Balewadi centre: 120+ engineers, 300+ planned, embedded/safety/cybersecurity (9 Oct 2026) | read 7 Dec 2026`,
        `${AP_SKODA} | Skoda Auto VW India Technology Centre Pune in Baner: 250+ engineers, engineering staff 400 to 700, Chakan base (30 Apr 2026) | read 7 Dec 2026`,
        `${AP_JSW} | JSW Motors and Tata Elxsi Pune technology centre: connected vehicle platform, ML diagnostics and predictive maintenance (24 Apr 2026) | read 7 Dec 2026`,
        `${AP_HYUNDAI} | Hyundai Talegaon plant: up to Rs 11,000 crore, AI-based quality inspection and predictive maintenance (14 Oct 2026) | read 7 Dec 2026`,
        `${JOB_IFS} | IFS Forward Deployment Engineer, Pune: 2-5 yrs, Python/JS, LLMs, RAG, vector DBs, ERP/CRM integration, handover (closed) | read 7 Dec 2026`,
        `${JOB_GL} | GlobalLogic FDE, Pune among locations, hybrid: 10-15+ yrs, agents, RAG, MCP, core-banking integration, client-embedded (posted 10 Aug 2026) | read 7 Dec 2026`,
        `${JOB_COMPRINNO} | Comprinno Forward Deployment Engineer, Pune: 5-8 yrs, AWS Bedrock/Lambda, LangChain/LangGraph, discovery workshops, client-site deployment, AWS SA cert desirable | read 7 Dec 2026`,
        `${JOB_RESILINC} | Resilinc FDE, India remote incl. Pune: 2-5 yrs, Python, Databricks, Snowflake, ERP pipelines (removed 30 Jun 2026) | read 7 Dec 2026`,
        `${JOB_BLITZY} | Blitzy FDE, Pune HQ2, in person: 4-10 yrs, Java 17, Spring Boot, US time-zone overlap, Rs 40-75 LPA | read 7 Dec 2026`,
        `${JOB_MP} | Michael Page Forward Deployed AI Engineer, Pune: chemical manufacturer, Rs 30-55 LPA, build/deploy/monitor AI with business users | read 7 Dec 2026`,
        `${JOB_BITMAPLE} | BitMaple FDE Generative AI, Pune City remote: Python/JS/Java, LLMs, RAG, APIs, client discussions (posted 2 Jun 2026) | read 7 Dec 2026`,
    ],
};
