import { k, link, src } from "../fde-pack/types";
/**
 * Chennai local market copy for the FDE city page (researched 7 Dec 2026).
 * Every figure below was read at its source on 7 Dec 2026; see `sources`.
 * Kept clear of the facts fde-chennai.ts already cites (AIM 400+ GCCs and 2.1 lakh staff, Naukri 72 listings,
 * LTM BlueVerse lab, FedEx GCC, Indeed 19x).
 */
const DTNEXT_CORRIDOR = "https://www.dtnext.in/news/business/tns-3-corridor-formula-to-make-chennai-gcc-hub";
const DC_STARBUCKS = "https://www.deccanchronicle.com/southern-states/tamil-nadu/starbucks-to-open-global-capability-centre-in-chennai-1989247";
const AIM_AICC = "https://analyticsindiamag.com/gcc/2026-the-year-indias-gccs-evolved-into-aiccs-and-shed-the-back-office-label-forever";
const SAVILLS_2025 = "https://www.savills.co.uk/research_articles/265150/226871-1";
const DTNEXT_EXPORTS = "https://www.dtnext.in/news/tamilnadu/tn-records-highest-export-growth-in-the-country-in-fy26-kancheepuram-ranked-second-among-districts";
const DTE_EV = "https://www.downtoearth.org.in/air/india-on-e-wheels-tamil-nadu-is-indias-ev-michigan-courtesy-proactive-state-policies";
const EY_CBE = "https://www.ey.com/en_in/newsroom/2026/09/coimbatore-could-host-nearly-200-gccs-by-2032-up-from-over-75-today";
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
const CAM_SCHEME = "https://corporate.cyrilamarchandblogs.com/2025/11/tamil-nadu-2030-the-gcc-revolution-powering-the-usd-1-trillion-economy-dream/";
// Chennai job listings read on 7 Dec 2026 (cited as a group; no listing text copied)
const JOB_ROCKETLANE = "https://careers.kula.ai/rocketlane/33698-forward-deployed-engineer";
const JOB_HCLTECH = "https://freehire.me/jobs/forward-deployed-engineer-hcltech-eb63f7mt";
const JOB_TCS = "https://freehire.me/jobs/forward-deployed-engineer-tata-consultancy-services-s6xmso7h";
const JOB_SENIOR = "https://www.dreamworkhq.com/job/1cb8a086-a67e-4819-be35-5649269cc81f";
const JOB_SENIOR_2 = "https://www.dreamworkhq.com/job/4a7c5ca7-88f3-4b7e-bf5d-7e228c5eb296";
const JOB_BLACKSTRAW = "https://vibehackers.io/jobs/forward-deployed-engineers-blackstrawai-blackstraw-technologies";
const JOB_APPLIED = "https://niyukjobs.ai/jobs/detail/432897";
const FDE_PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
export const LOCAL = {
    city: "Chennai",
    market: [
        { k: "h2", t: "Where FDE Hiring Is Growing Around Chennai: GCC Corridors, Factories and SaaS" },
        {
            k: "p",
            r: [
                "Three things are pulling Chennai's demand for engineers who carry AI into live client systems (",
                link("what the FDE role involves day to day", "/blogs/what-is-a-forward-deployed-engineer"),
                "): a wave of new global capability centres, a manufacturing belt on the city's western edge, and a home-grown SaaS scene. GCCs took 55% of Chennai's office leasing in Q1 2026, their highest quarterly share on record according to Cushman & Wakefield, while Colliers puts the city's 2025 GCC leasing at more than four times its 2021 level (both reported by ",
                src("DT Next, Sep 2026", DTNEXT_CORRIDOR),
                "). The state has answered with a Tamil Nadu GCC Corridor and Development Programme along Rajiv Gandhi Salai (OMR), the Pallavaram-Thoraipakkam Radial Road and Mount-Poonamallee High Road, offering a higher floor space index to eligible campuses.",
            ],
        },
        {
            k: "p",
            r: [
                "New names keep signing. In September 2026 Walgreens agreed with the state to open its first India GCC at DLF Downtown in Taramani, planning over 250 jobs in its first year, and Starbucks committed to a Chennai technology centre of about 800 roles (",
                src("Deccan Chronicle, Sep 2026", DC_STARBUCKS),
                "). KLA has bought more than 12 acres on the Pallavaram-Thoraipakkam corridor for a GCC and R&D site (",
                src("DT Next, Sep 2026", DTNEXT_CORRIDOR),
                "). Deep engineering is already here too: Qualcomm's 2nm chip was designed across its Bengaluru, Chennai and Hyderabad centres (",
                src("Analytics India Magazine, Dec 2026", AIM_AICC),
                ").",
            ],
        },
        {
            k: "table",
            caption: "Chennai-area clusters and the AI work an FDE could own in each",
            head: ["Cluster", "Who hires", "Where an FDE fits", "Data point"],
            rowHeads: 1,
            rows: [
                [
                    "OMR: Perungudi, Taramani, Sholinganallur, Siruseri",
                    "GCCs, SaaS product companies, IT services delivery centres",
                    "Agents wired into CRMs, ERPs and HR systems; retrieval over company documents",
                    ["OMR Zone 1 took 36% of Chennai's 2025 office leasing (", src("Savills, 2025 year-end", SAVILLS_2025), ")"],
                ],
                [
                    "Guindy, Mount-Poonamallee Road, Pallavaram-Thoraipakkam Road",
                    "GCC and R&D campuses, engineering services firms",
                    "Copilots for engineering teams; document AI for compliance-heavy processes",
                    ["PT Road drew 21% and MPR 17% of 2025 leasing (", src("Savills, 2025 year-end", SAVILLS_2025), ")"],
                ],
                [
                    "Sriperumbudur and Oragadam (Kancheepuram district)",
                    "Electronics, smartphone and component plants",
                    "Vision-based quality checks, maintenance assistants, supply chain forecasting",
                    ["Kancheepuram exported $26.4 billion of goods in FY26, second among Indian districts (", src("DT Next, Jul 2026", DTNEXT_EXPORTS), ")"],
                ],
                [
                    "Automotive and EV belt, out to Mahindra World City",
                    "Vehicle makers, component suppliers and their engineering centres",
                    "AI on plant and vehicle data; service and dealer assistants",
                    ["Tamil Nadu makes close to 40% of India's EVs (", src("Down To Earth, Aug 2026", DTE_EV), ")"],
                ],
                [
                    "Coimbatore",
                    "Engineering-led GCCs and IT parks",
                    "Industrial AI for engineering and product teams",
                    ["Over 75 GCCs today; EY sees close to 200 by 2032 (", src("EY, Sep 2026", EY_CBE), ")"],
                ],
            ],
        },
        {
            k: "p",
            r: [
                "The national hiring mix points the same way. In July-September 2026, manufacturing and industrial companies held the largest slice of GCC tech hiring demand at 23.7%, ahead of BFSI at 19.9%, and AI, data and cybersecurity rose to 30.3% of all GCC tech demand. Quess still estimates a 38-42% gap between demand and qualified supply in AI, data and analytics (",
                src("Quess Corp via CXOToday, Nov 2026", QUESS),
                "). With a factory belt next door and healthcare and retail GCCs signing up in 2026, Chennai rewards engineers who can deploy AI, not only prototype it.",
            ],
        },
        { k: "h3", t: "What Chennai Employers Expect From FDE and Applied AI Hires" },
        {
            k: "p",
            r: [
                "Between September and December 2026 we read six Chennai listings for forward deployed and applied AI roles: a Chennai SaaS company's own careers page (",
                src("Rocketlane careers, read Dec 2026", JOB_ROCKETLANE),
                "), two large IT services firms (",
                src("HCLTech and TCS listings, Nov-Dec 2026", JOB_HCLTECH),
                "), a senior FDE opening posted on two boards (",
                src("Dreamwork, Dec 2026", JOB_SENIOR),
                "), an AI services company (",
                src("Vibehackers, Sep 2026", JOB_BLACKSTRAW),
                ") and an applied AI startup (",
                src("Niyuk Jobs, Sep 2026", JOB_APPLIED),
                "). Titles differ; the asks overlap:",
            ],
        },
        {
            k: "ul",
            items: [
                [k("Code first:"), " Python is named in every listing, with TypeScript, Java, Spring Boot or Node.js as alternatives, plus REST APIs and microservices."],
                [k("LLM systems:"), " RAG with vector search and reranking, agent workflows (one listing names LangGraph), prompt and context engineering, and evaluation sets that score answer quality."],
                [k("One cloud, in depth:"), " AWS, Azure or GCP with Docker, CI/CD and infrastructure as code; the TCS role wants Vertex AI and Gemini APIs specifically."],
                [k("Enterprise plumbing:"), " integrations with CRMs, ERPs and HRMS, webhooks, OAuth and data pipelines, the work that ties an agent to a client's real systems."],
                [k("Safe in production:"), " secure SDLC and DevSecOps, tracing and observability, awareness of prompt injection, and retries for unreliable model calls."],
                [k("Client range:"), " running discovery workshops, explaining AI to non-technical leaders, building proofs of concept and owning delivery to go-live. Three listings expect AI coding assistants such as Copilot or Cursor."],
                [k("Experience:"), " from entry level at the applied AI startup to 3-5 years at the SaaS firm and 6 years or more in the TCS and AI services listings."],
            ],
        },
        {
            k: "p",
            r: [
                "Learnbay's ",
                link("forward deployed engineer course", FDE_PROGRAM),
                " maps closely to that list. Whether you log in from Siruseri or Sriperumbudur, Chennai batches meet live online for 12 months, with optional classroom labs and counselling visits at Nungambakkam. Each project is set up as a client engagement, discovery through handover, and Learnbay refers you across a network of 350+ hiring partners, with help rather than any job guarantee. Plan the skills in order with ",
                link("our step-by-step FDE roadmap", "/blogs/forward-deployed-engineer-roadmap"),
                ", see ",
                link("how FDE pay compares across India", "/blogs/forward-deployed-engineer-salary-in-india"),
                " or ",
                link("work on live briefs with AI startups at AI Co-Lab", "/ai-co-lab"),
                ".",
            ],
        },
    ],
    faq: [
        {
            q: "Which parts of Chennai have the most FDE and AI jobs?",
            a: "Most enterprise tech hiring clusters along three roads. Savills counted OMR Zone 1 at 36% of Chennai's 2025 office leasing, with Pallavaram-Thoraipakkam Road at 21% and Mount-Poonamallee Road at 17%. In 2026 the state named the same three stretches in its GCC Corridor and Development Programme (DT Next, September 2026). Learnbay's FDE classes are live online, so you can study from any of these areas without a commute.",
        },
        {
            q: "Are GCCs in Chennai hiring for AI deployment roles?",
            a: "GCCs now drive most new office demand in the city: they took 55% of Chennai's office leasing in Q1 2026, a record share per Cushman & Wakefield (DT Next). Nationally, AI, data and cybersecurity made up 30.3% of GCC tech hiring demand in July-September 2026, and Quess estimates a 38-42% supply gap in AI and data skills (CXOToday, November 2026). Engineers who can deploy AI in production are the ones that gap favours.",
        },
        {
            q: "Which new GCCs were announced in Chennai in 2026?",
            a: "In September 2026 Walgreens signed with the Tamil Nadu government for its first India GCC, at DLF Downtown in Taramani, with over 250 jobs planned in year one, and Starbucks signed for a technology centre of about 800 roles (Deccan Chronicle). KLA has also bought more than 12 acres on the Pallavaram-Thoraipakkam corridor for a GCC and R&D facility (DT Next, September 2026). Keep an eye on these for applied AI openings.",
        },
        {
            q: "What skills do Chennai FDE job postings ask for?",
            a: "Across six Chennai listings we read between September and December 2026, the shared core was production Python, REST APIs, RAG and agent workflows, one major cloud with containers and CI/CD, and integration with enterprise systems. Every listing except the entry-level one asked for stakeholder or customer-facing skills. Experience asks ran from fresher to 6 years or more. Learnbay's FDE course covers this stack across 12 months, with client-style projects.",
        },
        {
            q: "Do FDE roles in Chennai involve working with clients directly?",
            a: "Yes, that is the core of most of them. A Chennai SaaS firm's on-site FDE role covers customer discovery, solution design and go-live, an IT services listing calls itself client-embedded and asks the engineer to lead a 3-4 person pod, and a senior opening mentions discovery workshops with business stakeholders (listings read December 2026). Learnbay's FDE projects rehearse that side through discovery, demo and handover.",
        },
        {
            q: "Which job titles should I search for FDE roles in Chennai?",
            a: "Start with forward deployed engineer and FDE, then add forward deployed software engineer: it is the title Palantir uses for the role, and Indian employers such as EY and HCLTech also used it in 2026 listings. Applied AI engineer and AI solutions engineer cover similar client-facing work. Read the duties rather than the title: discovery with the client, building on their systems, deployment and handover.",
        },
        {
            q: "Is there AI deployment work in Chennai's manufacturing and EV belt?",
            a: "There is a large base to serve. Kancheepuram district, home to Sriperumbudur and Oragadam, exported $26.4 billion of goods in FY26, second among Indian districts (DT Next, July 2026), and Tamil Nadu makes close to 40% of India's EVs (Down To Earth, August 2026). Nationally, manufacturing and industrial firms held the biggest share of GCC tech hiring demand, 23.7%, in July-September 2026 (Quess via CXOToday).",
        },
        {
            q: "Is Coimbatore a good base for an FDE career?",
            a: "It is growing fast. EY and CII counted more than 75 GCCs in Coimbatore in 2026 and mapped a path to nearly 200 by 2032 (EY, September 2026). Quess reported that Coimbatore had the strongest city-level growth in GCC tech hiring demand, about 30% quarter on quarter, in July-September 2026. Because Learnbay's FDE classes are live online, learners in Coimbatore join the same batches as those in Chennai.",
        },
        {
            q: "Does Tamil Nadu's GCC incentive scheme help local candidates?",
            a: "It can. Under the state's Special Scheme to Promote GCCs (2024), eligible centres receive payroll subsidies of 30%, 20% and 10% across three years, but only for employees domiciled in Tamil Nadu whose monthly payroll cost is ₹1 lakh or more, according to Cyril Amarchand Mangaldas (November 2025). The scheme runs until 31 March 2027, so it rewards well-paid senior roles held by Tamil Nadu residents.",
        },
    ],
    sources: [
        `${DTNEXT_CORRIDOR} | TN GCC Corridor and Development Programme (OMR, PT Road, MPH Road, higher FSI); GCCs 55% of Chennai office leasing Q1 2026 (Cushman & Wakefield); 4x+ GCC leasing 2025 vs 2021 (Colliers); KLA 12+ acres on PT Road corridor for GCC and R&D | DT Next, updated 7 Sep 2026; read 7 Dec 2026`,
        `${DC_STARBUCKS} | Starbucks first India GCC in Chennai, about 800 tech jobs; Walgreens first India GCC at DLF Downtown, Taramani, 250+ jobs in year one; both MoUs Sep 2026 | Deccan Chronicle, 21 Sep 2026; read 7 Dec 2026`,
        `${AIM_AICC} | Qualcomm 2nm chip designed across Bengaluru, Chennai and Hyderabad centres; Starbucks and Walgreens GCC agreements with TN | Analytics India Magazine, 3 Dec 2026; read 7 Dec 2026`,
        `${SAVILLS_2025} | Chennai 2025 office absorption 9.1 mn sq ft, GCCs 38%; OMR Zone 1 36%, PTR 21%, MPR 17% of leasing | Savills India Chennai Office Year-End 2025; read 7 Dec 2026`,
        `${DTNEXT_EXPORTS} | TN merchandise exports $59.3 bn FY26 (+13.7%); Kancheepuram district $26.4 bn, second among districts | DT Next, 8 Jul 2026; read 7 Dec 2026`,
        `${DTE_EV} | TN makes nearly 40% of India's EVs (Union Ministry of Transport) and over 50% of electric two-wheelers | Down To Earth, 25 Aug 2026; read 7 Dec 2026`,
        `${EY_CBE} | Coimbatore 75+ GCCs in 2026, nearly 200 by 2032 (EY-CII); 300,000+ tech workforce | EY press release, 30 Sep 2026; read 7 Dec 2026`,
        `${QUESS} | Quess India GCC Tech Talent Landscape Q2 FY27: AI, data and cybersecurity 30.3% of GCC tech demand; manufacturing and industrial 23.7%, BFSI 19.9%; 38-42% AI/data supply gap; Coimbatore ~30% QoQ growth | CXOToday, 5 Nov 2026; read 7 Dec 2026`,
        `${CAM_SCHEME} | TN Special Scheme to Promote GCCs 2024: payroll subsidy 30/20/10% over three years, roles at INR 1 lakh+/month payroll, TN-domiciled employees only, runs 1 Apr 2024 to 31 Mar 2027 | Cyril Amarchand Mangaldas blog, 26 Nov 2025; read 7 Dec 2026`,
        `${JOB_ROCKETLANE} | Rocketlane FDE listing, Chennai on-site: AI agent deployment, discovery to go-live, CRM/ERP/HRMS integrations, Python/TypeScript, AWS/GCP, 3-5 yrs + 1 yr customer-facing | Rocketlane careers page (no post date shown); read 7 Dec 2026`,
        `${JOB_HCLTECH} | HCLTech FDE listing (Noida, Chennai, Bengaluru, Hyderabad): client-embedded, LLM/RAG, AI coding assistants, cloud, DevSecOps, leads 3-4 engineer pod | job aggregator, posted 3 Dec 2026; read 7 Dec 2026`,
        `${JOB_TCS} | TCS FDE listing, Chennai: GCP, Vertex AI, Gemini APIs, agentic workflows, Python, 6-8 yrs (header 4+) | job aggregator, posted 18 Nov 2026; read 7 Dec 2026`,
        `${JOB_SENIOR} | Senior Software Engineer (FDE), Chennai: discovery workshops, APIs and integrations, AI-assisted coding (Copilot, Cursor), AWS/Azure, CI/CD, MCP/A2A preferred | Dreamwork aggregator, posted ~2 Dec 2026; read 7 Dec 2026`,
        `${JOB_SENIOR_2} | Duplicate repost of the senior FDE listing above (counted once) | Dreamwork aggregator, posted ~2 Dec 2026; read 7 Dec 2026`,
        `${JOB_BLACKSTRAW} | Blackstraw Technologies FDE, Chennai: customer discovery, POC to production, LLM/RAG/agentic AI, Python, FastAPI, AWS/Azure/GCP, 8-15 yrs | Vibehackers aggregator, posted ~Sep 2026; read 7 Dec 2026`,
        `${JOB_APPLIED} | 9th Direction Technology Solutions Applied AI Engineer, Greater Chennai, fresher, WFO: LangGraph agents, RAG, evaluation, Langfuse tracing, prompt injection awareness (now closed) | Niyuk Jobs, published 23 Sep 2026; read 7 Dec 2026`,
    ],
};
