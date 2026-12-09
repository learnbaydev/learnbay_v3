import { k, link, src } from "../fde-pack/types";

/**
 * Hyderabad FDE page: local market copy and questions (researched 7 Dec 2026). Appended to the placement section.
 * Every figure below was read at the linked source on 7 Dec 2026; listings are cited as a group by board and date.
 * Facts already on fde-hyderabad.ts (515 GCCs, 3 lakh+ staff, 20% share, FDE talent share, Naukri count, the
 * Johnson & Johnson roles, the IIT Hyderabad summit, city pay) are deliberately not repeated here.
 */

// Deccan Chronicle, 6 Aug 2026: JLL's Financial District GCC; minister: ~150 GCCs and ~1.5 lakh jobs in 20 months
const DC_JLL = "https://www.deccanchronicle.com/amp/southern-states/telangana/jll-opens-12-lakh-sq-ft-gcc-in-hyderabad-telangana-logs-150-gccs-15-lakh-jobs-in-20-months-1977194";
// Telangana Today, updated 10 Sep 2026: FICCI report, GCCs took 40-45% of 5.2 mn sq ft absorbed in H1 2026
const TT_FICCI = "https://telanganatoday.com/hyderabad-emerges-as-global-gcc-hub-ficci-report";
// People Matters (PTI), 14 Sep 2026: FICCI-Anarock forecast of 50-70 more GCCs within a year, sectors named
const PM_FORECAST = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Analytics India Magazine, 21 Oct 2025: Xpheno study, ~40% of new greenfield GCCs vs Bengaluru 33%; fastest sectors
const AIM_XPHENO = "https://analyticsindiamag.com/gcc/is-hyderabad-overtaking-bengaluru-in-the-greenfield-gcc-race";
// Deccan Chronicle, 28 Jul 2026: GCC policy extending growth toward Nizamabad, Karimnagar and Warangal
const DC_POLICY = "https://www.deccanchronicle.com/amp/southern-states/telangana/hyderabads-gcc-boom-gains-sharper-edge-with-sectoral-diversification-ai-push-1974733";
// JLL, 21 Nov 2025: 9 of top 18 pharma/biotech/medtech GCCs; ~30% of GCC leasing in 2024; HITEC City and Gachibowli; Genome Valley
const JLL_LS = "https://www.jll.com/en-in/insights/healthcare-and-life-sciences-drive-gcc-growth-in-hyderabad";
// Analytics India Magazine, 24 Sep 2026: Syneos Health, 137,000 sq ft, 700+ staff, AI teams
const AIM_SYNEOS = "https://analyticsindiamag.com/ai-news/us-biopharma-co-syneos-health-opens-137000-sq-ft-global-life-sciences-and-technology-centre-in-hyderabad";
// Indian Pharma Post, 29 Aug 2026: Syneos Health team in Gachibowli building GenAI apps, retrieval-augmented systems, AI agents
const IPP_SYNEOS = "https://www.indianpharmapost.com/healthcare/syneos-health-opens-hyderabad-gcc-to-accelerate-ai-led-healthcare-innovation-21618";
// Indian Pharma Post, 5 Aug 2025: Eli Lilly's Gachibowli GCC, AI/automation/cloud focus, plan to reach 1,500 staff
const IPP_LILLY = "https://www.indianpharmapost.com/digitisation/eli-lilly-inaugurates-global-capability-centre-in-hyderabad-to-advance-ai-initiatives-17540";
// Analytics India Magazine, 11 Feb 2026: UBS Gachibowli GCC, ~3,000 hires over two years, AI named
const AIM_UBS = "https://analyticsindiamag.com/ai-news/ubs-opens-new-gcc-in-hyderabad-plans-to-add-3000-jobs";
// YourStory, 9 Nov 2026: SplashBI GCC, 20,000 sq ft, 275 seats, $100 mn+ over 5-7 years, AI teams
const YS_SPLASHBI = "https://yourstory.com/2026/11/splashbi-opens-gcc-in-hyderabad-to-invest-over-100-million";

// Hyderabad FDE listings read on 7 Dec 2026 (summarised as a group; no listing text copied)
const L_ACCENTURE = "https://www.dreamworkhq.com/job/9c375b9e-50b2-485b-aa28-dc464cb045b7";
const L_GENZEON = "https://freehire.me/jobs/ai-forward-deployed-engineer-ai-ml-agent-engineering-hyderabad-genzeon-india-private-zozm2g3t";
const L_ARTECH = "https://freehire.me/jobs/forward-deployed-engineer-python-ai-artech-sq6c2ebv";
const L_AUTOMUS = "https://freehire.me/jobs/forward-deployed-engineer-ai-ml-automus-consulting-quohyje3";
const L_DARWINBOX = "https://jobfound.org/job/darwinbox-is-hiring-for-forward-deployed-engineer-hyderabad-telangana-hybrid-india-12-september-2026";
const L_EY = "https://vibehackers.io/jobs/forward-deployed-software-engineer-ey";
const L_WORKATO = "https://builtin.com/job/forward-deployed-engineer/9443223";
const L_NUSTUDIO = "https://nustudio.ai/careers/";

const AI_HYD = "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad";

export const LOCAL = {
    city: "Hyderabad",
    market: [
        { k: "h2", t: "Where FDE Hiring Is Growing in Hyderabad: Sectors, GCCs and Hubs" },
        {
            k: "p",
            r: [
                "Opening JLL's new centre in the Financial District, Telangana's IT minister said the state had welcomed nearly 150 GCCs over 20 months, adding close to 1.5 lakh technology jobs (",
                src("Deccan Chronicle, Aug 2026", DC_JLL),
                "). A FICCI study with Anarock found GCCs took 40-45% of the 5.2 million sq ft of office space absorbed in the city during the first half of 2026 (",
                src("Telangana Today, Sep 2026", TT_FICCI),
                "), and it expects 50-70 more centres within a year across technology, engineering, BFSI, life sciences and analytics (",
                src("People Matters, Sep 2026", PM_FORECAST),
                ").",
            ],
        },
        {
            k: "p",
            r: [
                "Xpheno's workforce research found Hyderabad drew about 40% of India's new greenfield GCCs over three years, against 33% for Bengaluru, with BFSI, healthcare and manufacturing growing fastest (",
                src("Analytics India Magazine, Oct 2025", AIM_XPHENO),
                "). Newer arrivals often write AI into their mandate from day one, which is where ",
                k("forward deployed, applied AI and AI solutions roles"),
                " appear.",
            ],
        },
        {
            k: "table",
            caption: "Hyderabad sectors building AI teams, and the deployment problems behind them",
            head: ["Sector", "Recent signal", "Typical FDE problem"],
            rows: [
                [
                    "Pharma and life sciences",
                    [
                        "GCCs for 9 of the world's top 18 pharma, biotech and medical device firms; pharma took about 30% of GCC leasing in 2024 (",
                        src("JLL, Nov 2025", JLL_LS),
                        "). Syneos Health opened a 137,000 sq ft centre with 700+ staff, AI teams among them (",
                        src("Analytics India Magazine, Sep 2026", AIM_SYNEOS),
                        ").",
                    ],
                    "Grounding clinical and safety review in approved documents, under strict data rules",
                ],
                [
                    "Banking and financial services",
                    [
                        "UBS opened a Gachibowli GCC in February 2026, planning about 3,000 hires over two years and naming AI among the capabilities it will grow (",
                        src("Analytics India Magazine, Feb 2026", AIM_UBS),
                        ").",
                    ],
                    "Fitting AI into regulated workflows with audit trails, access control and sign-offs",
                ],
                [
                    "Real estate and business services",
                    [
                        "JLL's 1.2 lakh sq ft Financial District centre plans about 1,600 staff within two years, run on AI-enabled workflows (",
                        src("Deccan Chronicle, Aug 2026", DC_JLL),
                        ").",
                    ],
                    "Automating finance, lease and HR operations around existing systems",
                ],
                [
                    "Enterprise software and SaaS",
                    [
                        "SplashBI's new centre has room for 275 people and over $100 million planned across five to seven years, with AI teams placed beside customer delivery (",
                        src("YourStory, Nov 2026", YS_SPLASHBI),
                        ").",
                    ],
                    "Configuring a product's AI features inside each customer's own data and stack",
                ],
                [
                    "Healthcare technology",
                    [
                        "Hyderabad FDE listings from healthcare AI and staffing firms ask for provider and payer data skills such as FHIR, HL7 and X12 claims (",
                        src("job aggregator listings, Oct-Dec 2026", L_ARTECH),
                        ").",
                    ],
                    "Agents and retrieval over claims and clinical records, within privacy rules",
                ],
            ],
        },
        {
            k: "p",
            r: [
                "Life sciences shows the FDE brief in miniature. Syneos Health's Gachibowli team is building generative AI applications, including retrieval-augmented systems and domain-specific agents, for clinical and commercial work (",
                src("Indian Pharma Post, Aug 2026", IPP_SYNEOS),
                "), and Eli Lilly's Gachibowli centre names AI, automation and cloud as its focus, with plans to reach 1,500 staff (",
                src("Indian Pharma Post, Aug 2025", IPP_LILLY),
                "). Geography follows the same pattern: pharma GCCs concentrate in HITEC City and Gachibowli, while Genome Valley, India's first organised life sciences cluster, spans 300 acres and 200+ firms (",
                src("JLL, Nov 2025", JLL_LS),
                "). Telangana's GCC policy also aims to carry this growth past the capital toward Warangal, Karimnagar and Nizamabad (",
                src("Deccan Chronicle, Jul 2026", DC_POLICY),
                ").",
            ],
        },
        { k: "h3", t: "What Hyderabad Employers Expect from FDE Candidates" },
        {
            k: "p",
            r: [
                "We read eight Hyderabad FDE listings posted between September and early December 2026 by IT services and consulting firms, software makers and healthcare AI companies. The same requirements kept returning:",
            ],
        },
        {
            k: "ul",
            items: [
                [
                    k("Experience:"),
                    " most want 2 to 5+ years of production engineering. One HR-tech listing accepted 1-4 years, as long as some of it was customer-facing, and quoted ₹14-24 LPA (",
                    src("JobFound, Sep 2026", L_DARWINBOX),
                    ").",
                ],
                [k("Production Python:"), " named in almost every listing, usually beside Java or TypeScript; one consulting role builds on Java full-stack work."],
                [k("Retrieval that holds up:"), " ingestion, chunking, embeddings, reranking and vector stores such as pgvector or Pinecone."],
                [k("Agents with tools:"), " orchestration of several agents, tool calling and memory, through LangChain, LangGraph or LlamaIndex; two listings mention MCP servers."],
                [k("Evals and guardrails:"), " test harnesses, regression suites, red-team checks and monitoring."],
                [k("Enterprise plumbing:"), " REST APIs and webhooks, SSO, OAuth and role-based access, CI/CD and containers on AWS, Azure or GCP."],
                [
                    k("Time with clients:"),
                    " discovery with senior stakeholders and plain-language trade-offs for non-technical teams. Travel varies: one role expects 25-40% on the road, another keeps engineers embedded with each customer for the first 90 days of production (",
                    src("job aggregator, Oct 2026", L_GENZEON),
                    ").",
                ],
            ],
        },
        {
            k: "p",
            r: [
                "Listings read on 7 December 2026 at ",
                src("Dreamwork, Nov 2026", L_ACCENTURE),
                ", ",
                src("Hirist via aggregator, Sep 2026", L_AUTOMUS),
                ", ",
                src("Vibehackers, Sep 2026", L_EY),
                ", ",
                src("Built In, Sep 2026", L_WORKATO),
                " and ",
                src("an employer careers page", L_NUSTUDIO),
                ", plus those above; some may have closed.",
            ],
        },
        {
            k: "p",
            r: [
                "Learnbay's ",
                k("FDE course for Hyderabad professionals"),
                " is shaped around that checklist: 12 months of live online classes, client-facing projects from discovery to handover, and placement assistance across 350+ hiring partners, though no course can promise a job. Sessions stream live wherever you are, with optional classroom labs at HITEC City and counselling visits at our KPHB office. Read ",
                link("what a forward deployed engineer actually does", "/blogs/what-is-a-forward-deployed-engineer"),
                ", check ",
                link("FDE pay benchmarks across India", "/blogs/forward-deployed-engineer-salary-in-india"),
                ", follow ",
                link("a step-by-step FDE roadmap", "/blogs/forward-deployed-engineer-roadmap"),
                ", weigh ",
                link("the FDE programs open to Hyderabad learners", "/blogs/best-forward-deployed-engineer-courses-in-hyderabad"),
                " or open ",
                link("the complete Forward Deployed Engineer syllabus", "/artificial-intelligence/forward-deployed-engineer-course"),
                ". Not coding yet? Try ",
                link("Learnbay's Hyderabad AI programme", AI_HYD),
                " first.",
            ],
        },
    ],
    faq: [
        {
            q: "Which parts of Hyderabad have the most FDE and applied AI jobs?",
            a: "The western IT corridor. JLL found pharma and life sciences GCCs concentrated in HITEC City and Gachibowli (November 2025), UBS and Syneos Health both placed their 2026 centres in Gachibowli, and JLL's own centre opened in the Financial District in August 2026. Since Learnbay's FDE course runs live online, a long cross-city commute does not cut into your class time.",
        },
        {
            q: "Do pharma companies in Hyderabad hire for forward deployed AI work?",
            a: "They are building exactly the systems FDEs deploy. Hyderabad hosts GCCs for 9 of the world's top 18 pharma, biotech and medical device firms (JLL, November 2025), and Syneos Health's Gachibowli team is developing retrieval-augmented systems and domain AI agents for clinical and commercial workflows (Indian Pharma Post, August 2026). Healthcare FDE listings in the city also ask for FHIR and HL7 data skills.",
        },
        {
            q: "Are new GCCs in Hyderabad building AI teams?",
            a: "Several 2026 openings name AI directly. UBS opened a Gachibowli centre in February 2026, planning about 3,000 hires and more AI capability (Analytics India Magazine). SplashBI's November 2026 centre seats 275 people, with AI teams working beside customer delivery (YourStory). Eli Lilly's Gachibowli centre, opened in 2025, lists AI, automation and cloud as its focus (Indian Pharma Post).",
        },
        {
            q: "How much travel does a forward deployed engineer job in Hyderabad involve?",
            a: "It depends on the employer. Among the Hyderabad listings we read in December 2026, an HR software maker expected 25-40% travel to customer sites across India, Southeast Asia and the Middle East, a healthcare AI firm kept engineers embedded with each customer for the first 90 days, and others were hybrid or fully in-office. Ask early if you need to stay based in the city.",
        },
        {
            q: "How many years of experience do Hyderabad FDE jobs ask for?",
            a: "Most listings we read in late 2026 wanted 2 to 5+ years of production engineering, and senior roles added 2+ years of shipping LLM systems. Entry points do exist: one Hyderabad HR-tech role accepted 1-4 years if part of it was customer-facing. Learnbay's FDE course needs at least 1 year in IT, so it fits people working towards these openings.",
        },
        {
            q: "Which AI skills come up most in Hyderabad FDE job listings?",
            a: "Across eight Hyderabad listings read between September and December 2026, the repeat items were production Python, RAG pipelines with vector databases, agent orchestration through LangChain or LangGraph, evaluation and guardrails, and enterprise integration using APIs, SSO and the major clouds. Two listings named MCP servers. Learnbay's FDE syllabus teaches RAG, agents with MCP, deployment and security in dedicated modules.",
        },
        {
            q: "Do Hyderabad employers post FDE roles under other job titles?",
            a: "Some do. EY advertised a senior Forward Deployed Software Engineer role open in Hyderabad, Pune and Bengaluru (Vibehackers, posted around September 2026), the title Palantir has long used for the job. When you search, add forward deployed software engineer to forward deployed engineer and FDE, then judge each listing by its duties: client discovery, building on the client's own data and systems, deployment and handover.",
        },
        {
            q: "Will Hyderabad add more GCCs in 2027?",
            a: "Forecasts point that way. A FICCI-Anarock report expects 50-70 more GCCs in Hyderabad within a year, across technology, engineering, BFSI, life sciences and analytics (People Matters, September 2026). In August 2026, Telangana's IT minister said the state had welcomed nearly 150 GCCs in 20 months. More centres tend to mean more teams that need AI moved from pilot into daily use.",
        },
        {
            q: "Can I join FDE training from Warangal or elsewhere in Telangana?",
            a: "Yes. Learnbay's FDE course is taught live online, so learners in Warangal, Karimnagar or Nizamabad sit in the same classes as those in Gachibowli, and the HITEC City lab and KPHB centre matter only if you want optional face-to-face lab sessions or a counselling visit. Telangana's GCC policy aims to extend growth toward these cities (Deccan Chronicle, July 2026), though every FDE listing we read was based in Hyderabad.",
        },
    ],
    sources: [
        `${DC_JLL} | JLL 1.2 lakh sq ft Financial District GCC, ~1,600 staff in two years, AI-enabled workflows; minister: nearly 150 GCCs and nearly 1.5 lakh jobs in 20 months (Deccan Chronicle, 6 Aug 2026) | read 7 Dec 2026`,
        `${TT_FICCI} | FICCI report with Anarock: GCCs took 40-45% of 5.2 mn sq ft absorbed in H1 2026 (Telangana Today, updated 10 Sep 2026) | read 7 Dec 2026`,
        `${PM_FORECAST} | FICCI-Anarock forecast of 50-70 more GCCs within a year; sectors: technology, engineering, BFSI, life sciences, analytics, consulting, digital operations (People Matters, 14 Sep 2026) | read 7 Dec 2026`,
        `${AIM_XPHENO} | Xpheno study: ~40% of new greenfield GCCs in India over three years vs Bengaluru 33%; BFSI, healthcare, manufacturing fastest growing (Analytics India Magazine, 21 Oct 2025) | read 7 Dec 2026`,
        `${DC_POLICY} | GCC policy extending growth toward Nizamabad, Karimnagar and Warangal; sectors pursued (Deccan Chronicle, 28 Jul 2026) | read 7 Dec 2026`,
        `${JLL_LS} | GCCs of 9 of top 18 pharma, biotech and medtech firms; pharma ~30% of GCC leasing in 2024; pharma GCCs concentrated in HITEC City and Gachibowli; Genome Valley 300 acres, 200+ firms (JLL, 21 Nov 2025) | read 7 Dec 2026`,
        `${AIM_SYNEOS} | Syneos Health centre: 137,000 sq ft, 700+ staff, AI teams (Analytics India Magazine, 24 Sep 2026) | read 7 Dec 2026`,
        `${IPP_SYNEOS} | Syneos Health Gachibowli team building GenAI apps, retrieval-augmented systems, domain AI agents (Indian Pharma Post, 29 Aug 2026) | read 7 Dec 2026`,
        `${IPP_LILLY} | Eli Lilly Gachibowli GCC: AI, automation, cloud, software engineering focus; plan for 1,500 staff (Indian Pharma Post, 5 Aug 2025) | read 7 Dec 2026`,
        `${AIM_UBS} | UBS Gachibowli GCC: ~3,000 hires over two years, AI named (Analytics India Magazine, 11 Feb 2026) | read 7 Dec 2026`,
        `${YS_SPLASHBI} | SplashBI GCC: 20,000 sq ft, 275 seats, $100 mn+ over 5-7 years, AI teams beside customer delivery (YourStory, 9 Nov 2026) | read 7 Dec 2026`,
        `${L_ACCENTURE} | Listing: Accenture FDE, Hyderabad; 3+ yrs (5+ Java full-stack), Python/TypeScript/Java, RAG, vector DBs, agents, evals, guardrails, CI/CD (Dreamwork, posted ~late Nov 2026) | read 7 Dec 2026`,
        `${L_GENZEON} | Listing: Genzeon AI FDE, Hyderabad hybrid; 5+ yrs, Python, RAG, LangGraph/LangChain, evals, MCP nice to have, healthcare codes, embedded 90 days (job aggregator, posted 29 Oct 2026) | read 7 Dec 2026`,
        `${L_ARTECH} | Listing: Artech FDE (Python AI), Hyderabad; 5-8 yrs, Python/SQL, agents, RAG, AWS, FHIR/HL7/X12, client-facing (job aggregator, posted 4 Dec 2026) | read 7 Dec 2026`,
        `${L_AUTOMUS} | Listing: Automus Consulting FDE, Hyderabad hybrid; 2+ yrs, Python, LLM APIs, RAG with reranking, evals, client-facing (job aggregator re-posting Hirist, posted 22 Sep 2026) | read 7 Dec 2026`,
        `${L_DARWINBOX} | Listing: Darwinbox FDE, Hyderabad; 1-4 yrs incl. customer-facing, ₹14-24 LPA, Python, RAG, agents, MCP preferred, 25-40% travel (JobFound, posted 12 Sep 2026) | read 7 Dec 2026`,
        `${L_EY} | Listing: EY Forward Deployed Software Engineer, Hyderabad/Pune/Bengaluru; senior; LLM apps, RAG, agentic workflows, cloud-native, client advisory (Vibehackers, posted ~Sep 2026) | read 7 Dec 2026`,
        `${L_WORKATO} | Listing: Workato FDE, Hyderabad in-office; 4+ yrs, Java/Python/Ruby, APIs, RAG, multi-agent systems, client-facing (Built In, removed 16 Sep 2026) | read 7 Dec 2026`,
        `${L_NUSTUDIO} | Listing: NuStudio FDE, Hyderabad/Bangalore hybrid with customer travel; RAG, agents, evals, guardrails, SSO/OAuth/RBAC, AWS/Azure/GCP (employer careers page, undated) | read 7 Dec 2026`,
    ],
};
