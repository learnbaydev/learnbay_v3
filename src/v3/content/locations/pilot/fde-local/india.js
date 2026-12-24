import { k, link, src } from "../fde-pack/types";

/**
 * India page, local market copy (researched 7 Dec 2026). Sits at the end of the placement section.
 * GCC scale and AI capability (Nasscom-Zinnov 2026), GCC hiring by industry and city tier (foundit via Business Today),
 * tier 2 GCC corridors (ANSR, EY-CII, JLL) and what seven FDE / AI deployment listings for India ask for.
 * No figure here repeats or contradicts fde-india.ts (Naukri counts, FDE Academy talent shares, Indeed, Xpheno, TeamLease).
 */

const PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
const CAREER_TRANSITION = "/artificial-intelligence/forward-deployed-engineer-course-fde-career-transition";
const ROADMAP = "/blogs/forward-deployed-engineer-roadmap";
const SALARY = "/blogs/forward-deployed-engineer-salary-in-india";
const CO_LAB = "/ai-co-lab";
const HYD = "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad";
const CHN = "/artificial-intelligence/forward-deployed-engineer-course-in-chennai";

// market sources
const TRIBUNE_GCC = "https://www.tribuneindia.com/news/business/india-s-gccs-are-increasingly-leading-the-ai-mandate-for-global-enterprises-driving-global-value-creation-nasscom-zinnov-report/";
const ZINNOV = "https://zinnov.com/centers-of-excellence/zinnov-nasscom-india-gcc-landscape-2026-report/";
const BT_HIRING = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
const ANSR = "https://pr.timesofsandiego.com/article/Private-Equity-Backed-Enterprises-Drive-64percent-of-New-GCCs-in-Indias-Emerging-Tier-II-Cities-ANSR-Report-Reveals/6a19b0b72c0fec000268d745";
const EY_CBE = "https://www.ey.com/en_in/newsroom/2026/09/coimbatore-could-host-nearly-200-gccs-by-2032-up-from-over-75-today";
const JLL = "https://www.jll.com/en-in/insights/beyond-metros-the-tier-two-emergence";

// job listings (read 7 Dec 2026)
const L_GLOBALLOGIC = "/images/job-posts/globallogic-careers-forward-deployed-engineer-irc300053.webp";
const L_GOOGLE_GECX = "/images/job-posts/jobs-companies-google-24698-jobs-forward-deployed-engineer-generative-ai-ge.webp";
const L_GOOGLE_GENAI = "/images/job-posts/jobs-companies-google-24698-jobs-forward-deployed-engineer-generative-ai-go.webp";
const L_DATABRICKS = "/images/job-posts/jobs-companies-databricks-jobs-senior-forward-deployed-engineer.webp";
const L_SARVAM = "/images/job-posts/jobs-companies-sarvam-ai-2-jobs-strategic-deployment-engineer-chanakya.webp";
const L_HACKERRANK = "/images/job-posts/jobs-companies-hackerrank-jobs-forward-deployed-engineer.webp";
const L_QDRANT = "/images/job-posts/builtin-job-forward-deployed-engineer-india.webp";
// no job-post links (client, 17 Dec 2026): openai.com refuses screenshots, so the source is named without a link
const L_OPENAI = "";

export const LOCAL = {
    city: "India",
    market: [
        { k: "h2", t: "Industries and GCCs Hiring Forward Deployed Engineers Across India" },
        {
            k: "p",
            r: [
                "A large share of the demand for client-side AI engineers now comes from global capability centres. India had 2,117 GCCs employing about 2.36 million people in FY26 (",
                src("Nasscom-Zinnov, Mar 2026", ZINNOV),
                "). More than 1,200 of them have built AI and machine learning capabilities, over 250 run a dedicated AI centre of excellence, and nearly half of the centres opened since FY2021 started with AI as a core focus (",
                src("The Tribune, Jul 2026", TRIBUNE_GCC),
                "). Those teams need engineers who can carry a model into the parent company's live workflows, which is the work an FDE does, whatever the job title says.",
            ],
        },
        {
            k: "p",
            r: [
                "Hiring points the same way. The foundit Insights Tracker projects 510,452 GCC hires in 2026 and finds that 64% of new GCC roles this year call for AI, data science or intelligent automation skills; AI, data science and analytics is the fastest-growing function, up 38% year on year (",
                src("Business Today, Jul 2026", BT_HIRING),
                "). Banks, insurers and fintechs hire hardest relative to their footprint:",
            ],
        },
        {
            k: "table",
            caption: "Share of projected 2026 GCC hiring in India by industry, and hiring intensity (hiring share divided by GCC share). foundit Insights Tracker, reported by Business Today, July 2026.",
            head: ["Industry", "Share of GCC hiring", "Hiring intensity"],
            rows: [
                ["Technology & software, and BFSI", "56% combined", "1.13x (technology), 1.17x (BFSI & fintech)"],
                ["Healthcare & life sciences", "11%", "0.92x"],
                ["Manufacturing & industrial", "9%", "0.90x"],
                ["Retail & consumer", "7%", "0.88x"],
                ["Automotive & mobility", "6%", "0.86x"],
                ["Telecom & media", "5%", "0.83x"],
            ],
            highlight: 0,
        },
        { k: "h3", t: "Beyond the Metros: Tier 2 Cities and Remote Roles" },
        {
            k: "p",
            r: [
                "Tier 2 cities took 15% of GCC hiring in the same tracker and grew 23% year on year, close to twice the metro pace, with attrition of 8-12% against 18-22% in tier 1 cities (",
                src("Business Today, Jul 2026", BT_HIRING),
                "). ANSR names Coimbatore, Indore, Jaipur, Bhubaneswar, Kochi, Lucknow and Visakhapatnam as the corridors new centres are moving to (",
                src("ANSR, May 2026", ANSR),
                "), and EY with CII counts more than 75 GCCs in Coimbatore alone, with nearly 200 projected by 2032 (",
                src("EY, Sep 2026", EY_CBE),
                "). Keep the scale in view: tier 1 cities still account for over 90% of GCC activity, though living costs in Kolkata and Kochi run 10-35% below the metros (",
                src("JLL, Jun 2026", JLL),
                "). If you live in Coimbatore or Vizag, the ",
                link("Chennai FDE market", CHN),
                " and the ",
                link("Hyderabad FDE market", HYD),
                " are the nearest large pools of openings.",
            ],
        },
        {
            k: "cards",
            items: [
                {
                    icon: "users",
                    title: "On site with the customer",
                    body: "Some roles place you inside the client's team. HackerRank's Bengaluru FDE leads discovery, pilots and demos in person, and Databricks expects customer travel for about a fifth of the time.",
                },
                {
                    icon: "layers",
                    title: "Hybrid, across several cities",
                    body: "GlobalLogic advertised one FDE opening across seven cities, Nagpur and Noida among them, and Google Cloud let applicants pick Mumbai, Bengaluru or Gurugram for a GenAI FDE post.",
                },
                {
                    icon: "rocket",
                    title: "Remote from India",
                    body: "Fully remote posts exist but are few. Qdrant hired a remote FDE in India for APAC customers, and OpenAI listed a manager role for its India applied AI architects as Bangalore, remote.",
                },
            ],
        },
        { k: "h3", t: "What Employers Expect From FDE Candidates in India" },
        { k: "p", r: ["We read seven forward deployed and AI deployment listings for India, all posted or open during 2026. The common asks:"] },
        {
            k: "ul",
            items: [
                [k("Experience:"), " 2+ years of customer-facing delivery at the junior end, 3-6 years for deployment roles at an Indian AI lab, 5-6+ years at the large cloud and data platforms, and 10+ for senior posts in financial services."],
                [k("Code:"), " Python in most listings, with Scala, TypeScript or Ruby as extras, plus REST APIs, Docker and CI/CD pipelines."],
                [k("Cloud and infrastructure:"), " Google Cloud with Vertex AI and Terraform, working knowledge of two of AWS, Azure and GCP, or on-premise and air-gapped servers running inference stacks such as vLLM."],
                [k("LLM work:"), " RAG over vector databases, agent frameworks such as LangGraph, CrewAI, LangChain or Google's ADK, MCP servers, and evaluation and observability for agents in production."],
                [k("Client skills:"), " running discovery, pilots, demos, training and handover, acting as the single technical contact for an account, and presenting outcomes to CTOs and risk heads."],
                [k("Domain:"), " financial services and insurance, enterprise data, conversational customer experience, vector search and HR tech."],
            ],
        },
        {
            k: "p",
            r: [
                "Listings read on 7 December 2026: ",
                src("GlobalLogic, Aug 2026", L_GLOBALLOGIC),
                ", ",
                src("Google Cloud GECX, Jun 2026", L_GOOGLE_GECX),
                ", ",
                src("Google Cloud GenAI, early 2026", L_GOOGLE_GENAI),
                ", ",
                src("Databricks, Aug 2026", L_DATABRICKS),
                ", ",
                src("Sarvam AI, Apr 2026", L_SARVAM),
                ", ",
                src("HackerRank, early 2026", L_HACKERRANK),
                " and ",
                src("Qdrant, Aug 2026", L_QDRANT),
                "; OpenAI's India roles from ",
                src("OpenAI careers, Dec 2026", L_OPENAI),
                ". Several had closed by the time we read them.",
            ],
        },
        {
            k: "p",
            r: [
                "Learnbay's ",
                link("Forward Deployed AI Engineer Program", PROGRAM),
                " is built around that list. You study live online for 12 months from any city, work through client-style briefs that run from discovery to a deployed system and a handover, and can add startup work through ",
                link("AI Co-Lab", CO_LAB),
                ". Placement assistance covers referrals across 350+ hiring partners, though Learnbay does not promise a job; the ",
                link("FDE career roadmap", ROADMAP),
                " shows how to close the experience gap these listings set, and the ",
                link("FDE pay guide for India", SALARY),
                " shows what each level earns.",
            ],
        },
        {
            k: "p",
            r: [
                "New to coding? This course asks for IT experience, so look at Learnbay's 10-month ",
                link("FDE Career Transition Program", CAREER_TRANSITION),
                " instead. It starts with Python from zero and then moves into the FDE track.",
            ],
        },
    ],
    faq: [
        {
            q: "Can I get a remote forward deployed engineer job while living in India?",
            a: "Yes, but fully remote posts are the exception. Qdrant hired a remote FDE in India to serve APAC customers (the listing closed in August 2026), and on 7 December 2026 OpenAI listed a manager role for its India applied AI architects as Bangalore, remote. Most listings we read were hybrid or onsite, because the job sits close to the client. Learnbay's FDE course is live online, so you can train from any town and build the delivery record remote employers screen for.",
        },
        {
            q: "Do I need to move to Bengaluru to work as an FDE?",
            a: "Not always. GlobalLogic advertised one FDE opening across Bangalore, Chennai, Gurgaon, Hyderabad, Nagpur, Noida and Pune in August 2026, and Google Cloud let applicants choose Mumbai, Bengaluru or Gurugram for a GenAI FDE role. Bengaluru still has the largest pool, so moving can widen your options. Because Learnbay's classes and project reviews are online, you can finish the course before deciding whether to relocate.",
        },
        {
            q: "Will an FDE job in India keep me travelling to client sites?",
            a: "It depends on the employer. Databricks' senior FDE role in Bengaluru (August 2026) stated customer travel about 20% of the time, Google Cloud described its conversational AI FDE role as high-travel, and HackerRank's FDE works onsite with customers during engagements. Qdrant's remote APAC post did not mention travel. Ask about it at the interview stage, and use the course's discovery and demo projects to practise the client meetings these trips are for.",
        },
        {
            q: "How many years of experience do FDE jobs in India ask for?",
            a: "The 2026 listings we read ranged widely: 2+ years of customer-facing delivery at Qdrant, 3-6 years at Sarvam AI, 5+ years on Google Cloud's GECX team, 6+ years at Databricks and 10 years or more for GlobalLogic's financial services FDE. Learnbay's course admits IT professionals with 1+ year of experience, so early-career learners use its deployed projects as evidence while they build the years many employers want.",
        },
        {
            q: "Are GCCs in India hiring for AI deployment work?",
            a: "Yes. The Nasscom-Zinnov 2026 report counts more than 1,200 GCCs with AI and machine learning capabilities and over 250 AI centres of excellence (The Tribune, July 2026). The foundit tracker found that 64% of new GCC roles in 2026 need AI, data science or intelligent automation skills (Business Today, July 2026). The title may read AI engineer or solutions engineer rather than FDE, so search by skills as well as by job title.",
        },
        {
            q: "Which industries hire forward deployed engineers in India?",
            a: "In the 2026 listings we read, financial services and insurance stood out: GlobalLogic's FDE role focused on fintech and enterprise SaaS, and Sarvam AI named lenders and insurers among its clients. Others covered enterprise data (Databricks), customer experience AI (Google Cloud), vector search (Qdrant) and HR tech (HackerRank). Across all GCC hiring, technology and BFSI together took 56% in 2026 (foundit via Business Today). Learnbay's three specialisations let you lean towards software, data or cloud clients.",
        },
        {
            q: "Can I build an FDE career from a tier 2 city like Coimbatore, Kochi or Indore?",
            a: "Increasingly, yes. Tier 2 cities took 15% of projected 2026 GCC hiring and grew 23% year on year (foundit via Business Today, July 2026). ANSR lists Coimbatore, Indore, Jaipur, Kochi and others as GCC expansion corridors, and EY-CII count more than 75 GCCs in Coimbatore. Tier 1 cities still hold over 90% of GCC activity (JLL, June 2026), so be ready to work with, or travel to, a metro team. Learnbay's live online course needs no move.",
        },
        {
            q: "Which programming language and cloud skills do FDE employers in India ask for?",
            a: "Python appeared in most FDE listings we read in 2026, sometimes alongside Scala, TypeScript or Ruby. Cloud needs vary: Google Cloud roles ask for Vertex AI and Terraform, Databricks wants working knowledge of two of AWS, Azure and GCP, and Sarvam AI's deployments run on-premise with Docker and Linux. Developers who come from Java, JavaScript, C# or Go can take Learnbay's optional four-week Python bridge first, and the course itself teaches cloud deployment with LLMOps and AIOps.",
        },
    ],
    sources: [
        `${ZINNOV} | Nasscom-Zinnov India GCC Landscape 2026: 2,117 GCCs, 3,728 units, 2.36 million GCC talent, $98.4bn revenue, FY26 data as of March 2026 | 7 Dec 2026`,
        `${TRIBUNE_GCC} | Same report (3 Jul 2026): 1,200+ GCCs with AI/ML capabilities, 250+ AI CoEs, 250,000 AI professionals, nearly half of GCCs since FY2021 AI-focused from inception | 7 Dec 2026`,
        "https://www.businesstoday.in/technology/news/story/the-big-boom-how-indias-gcc-story-hits-2030-target-4-years-early-530265-2026-05-07 | Cross-check of 2,117 GCCs and 2.36 million professionals (7 May 2026); 28% of global GCC AI talent pool (not used) | 7 Dec 2026",
        `${BT_HIRING} | foundit Insights Tracker (1 Jul 2026): 510,452 projected GCC hires in 2026, 64% of new roles need AI/data/automation skills, AI and data function +38%, industry shares and hiring intensity, tier 2 share 15% growing 23%, attrition 8-12% vs 18-22% | 7 Dec 2026`,
        `${ANSR} | ANSR Emerging Cities report press release (29 May 2026): tier 2 GCC corridors Coimbatore, Indore, Jaipur, Bhubaneswar, Kochi, Lucknow, Visakhapatnam; 64% of new GCCs in emerging cities PE-backed (not used) | 7 Dec 2026`,
        `${EY_CBE} | EY-CII Leapfrog 2032 (30 Sep 2026): Coimbatore has 75+ GCCs, nearly 200 projected by 2032 | 7 Dec 2026`,
        `${JLL} | JLL (10 Jun 2026): tier 1 cities hold over 90% of GCC activity; Kolkata and Kochi living costs 10-35% lower than tier 1 | 7 Dec 2026`,
        `${L_GLOBALLOGIC} | GlobalLogic FDE listing (10 Aug 2026): 7 Indian cities incl. Nagpur, hybrid; 10-15 / 15+ years; agentic AI, RAG, MCP, evals; fintech and enterprise SaaS; presents to CTOs and risk heads | 7 Dec 2026`,
        `${L_GOOGLE_GECX} | Google Cloud FDE, GenAI, GECX (23 Jun 2026, closed): Bengaluru; 5+ years; Python, GCP, Vertex AI, Terraform; agents, RAG tuning, evals; high-travel | 7 Dec 2026`,
        `${L_GOOGLE_GENAI} | Google Cloud FDE, GenAI (posted 6+ months earlier, closed): Mumbai, Bengaluru or Gurugram; 6 years shipping AI; multi-agent, MCP, LangGraph, CrewAI, ADK; embeds with strategic accounts | 7 Dec 2026`,
        `${L_DATABRICKS} | Databricks Senior FDE (21 Aug 2026, closed): Bengaluru; 6+ years; Python/Scala/JS-TS; two of AWS, Azure, GCP; customer travel 20% | 7 Dec 2026`,
        `${L_SARVAM} | Sarvam AI Strategic Deployment Engineer (search snippet date 23 Apr 2026; page says 6+ months ago): Delhi; 3-6 years; Python, Docker, Linux, CI/CD; vLLM/TGI/Ollama, RAG; on-prem and air-gapped; technical SPOC; clients incl. lenders and insurers | 7 Dec 2026`,
        `${L_HACKERRANK} | HackerRank FDE (posted 6+ months earlier, closed): Bengaluru; Ruby or Python; leads discovery, pilots and demos onsite with customers; HR tech | 7 Dec 2026`,
        `${L_QDRANT} | Qdrant FDE, India (removed 10 Aug 2026): remote, APAC; 2+ years customer-facing delivery; Python; RAG, agentic AI, semantic search | 7 Dec 2026`,
        `OpenAI careers list: Manager, Applied AI Architect (India), Technical Success, Bangalore - Remote; other India roles in Delhi | 7 Dec 2026`,
        "https://fde.academy/blog/forward-deployed-engineer-jobs-in-india | FAQ question titles only (remote roles, freshers, which cities); its figures are unsourced and not used | 7 Dec 2026",
        "https://www.simpliaxis.com/resources/companies-hiring-fdes-india | Company types hiring FDEs (6 Oct 2026); its 70% city figure is unsourced and not used | 7 Dec 2026",
    ],
};
