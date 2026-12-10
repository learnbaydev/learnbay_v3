import { k, link, src } from "../fde-pack/types";
/**
 * Delhi NCR local market copy for the FDE page (researched 7 Dec 2026). Every figure was read at its source on that
 * date; see `sources`. Job listings are cited as a group and described, never copied.
 */
const FDE_PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
const AI_DELHI = "/datascience/delhi/artificial-intelligence-ai-course-training-delhi";
// JLL, Delhi NCR Grade A office, Q2 2026 (published 14 Aug 2026): Gurgaon 56% and Noida 30% of net absorption; consulting 18% of leasing
const JLL_Q2 = "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/";
// JLL newsroom, 17 Feb 2026: Delhi NCR described as a corporate services GCC hub (IT, BFSI, e-commerce and retail, healthcare, consulting, education)
const JLL_GCC = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
// Analytics India Magazine, 8 Jul 2026: Noida about 200-250 GCC companies; UP target of 500 GCCs by 2031
const AIM_NOIDA = "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/";
// Analytics India Magazine, 26 Jun 2026: Haryana GCC Policy 2026, 100+ new GCCs and 30,000+ jobs in five years; Faridabad; AI sandbox
const AIM_HARYANA = "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution";
// Business Today, 1 Jul 2026, citing the foundit Insights Tracker: 64% of new GCC roles in 2026 need AI, data science or automation skills
const FOUNDIT_GCC = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// All India Radio News, 30 Jan 2026: India AI Impact Summit at Bharat Mandapam, New Delhi, 16-20 Feb 2026
const AIR_SUMMIT = "https://www.newsonair.gov.in/india-ai-impact-summit-2026-to-be-held-at-bharat-mandapam";
// Indeed India, AI jobs in Gurugram: "400" vacancies on 7 Dec 2026 (a live count that changes daily)
const INDEED_GGN = "https://in.indeed.com/Artificial-Intelligence-jobs-in-Gurgaon,-Haryana";
// NCR FDE and applied AI deployment listings read on 7 Dec 2026 (requirements summarised, never copied)
const L_SPYNE = "https://jobs.accel.com/companies/spyne-2/jobs/83263560-manager-forward-deployed-engineer";
const L_CREDGENICS = "https://jobs.accel.com/companies/credgenics-2/jobs/87044470-forward-deployed-engineer";
const L_LEENA = "https://jobs.b.capital/companies/leena-ai/jobs/86436750-forward-deployed-engineer";
const L_GOOGLE = "https://jobs.anitab.org/companies/google-2-6e248a84-5b9b-4601-aff7-7c2e9e285b9c/jobs/97694921-staff-forward-deployed-engineer-developer-ai-google-cloud";
const L_GLOBALLOGIC = "https://www.globallogic.com/careers/forward-deployed-engineer-irc300053/";
const L_SQUADSTACK = "https://squadrun.keka.com/careers/jobdetails/33348";
const L_DEVREV = "https://www.workingnomads.com/jobs/member-of-applied-ai-architect-noida-devrev";
const L_CODEVYASA = "https://getmereferred.com/job-listing/forward-deployed-engineer-codevyasa-noida-2-to-4-years-experience-d5a7f84a-4842-4b64-861b-15f4cad3f1f4";
const L_SPYNE_FDE = "https://jobs.accel.com/companies/spyne-2/jobs/81578082-forward-deployed-engineer";
export const LOCAL = {
    city: "Delhi",
    market: [
        { k: "h2", t: "Delhi NCR's FDE Market: Which Industries and GCCs Are Hiring" },
        {
            k: "p",
            r: [
                "NCR demand for deployment talent is spread over several office belts, each with its own kind of client. Between April and June 2026, Gurugram took 56% of the region's Grade A office net absorption and Noida 30%, while consulting firms signed 18% of all leasing that quarter (",
                src("JLL, Aug 2026", JLL_Q2),
                "). JLL describes the region as a corporate services hub for capability centres, strongest in IT, BFSI, e-commerce and retail, healthcare, consulting and education (",
                src("JLL, Feb 2026", JLL_GCC),
                "). For anyone weighing ",
                link("the day-to-day of an FDE", "/blogs/what-is-a-forward-deployed-engineer"),
                ", that mix matters: these are clients with legacy platforms, audit trails and regulators, which is exactly where an AI pilot tends to stall without an engineer on site.",
            ],
        },
        {
            k: "p",
            r: [
                "Capability centres are the second engine. Analytics India Magazine puts Noida at roughly 200-250 GCC companies across technology, finance and enterprise services, and notes Uttar Pradesh's goal of 500 GCCs by 2031 (",
                src("Analytics India Magazine, Jul 2026", AIM_NOIDA),
                "). On the Haryana side, the GCC Policy 2026 aims for more than 100 new centres and over 30,000 jobs within five years, with larger incentives for sites outside Gurugram, Faridabad among them (",
                src("Analytics India Magazine, Jun 2026", AIM_HARYANA),
                "). What these centres want has changed too: 64% of new GCC roles created in 2026 asked for skills in AI, data science or intelligent automation (",
                src("foundit, via Business Today, Jul 2026", FOUNDIT_GCC),
                ").",
            ],
        },
        {
            k: "p",
            r: [
                "New Delhi brings a policy and public-sector layer. The India AI Impact Summit was scheduled at Bharat Mandapam for 16 to 20 February 2026 (",
                src("All India Radio News, Jan 2026", AIR_SUMMIT),
                "), and Haryana's policy proposes an AI sandbox where government, startups and enterprises co-build tools for public-sector problems (",
                src("Analytics India Magazine, Jun 2026", AIM_HARYANA),
                "). Wider AI hiring is broad as well: on 7 December 2026, Indeed showed about 400 AI vacancies for Gurugram alone (",
                src("Indeed, Dec 2026", INDEED_GGN),
                ").",
            ],
        },
        {
            k: "table",
            caption: "Where FDE-style work showed up in NCR job listings during 2026",
            rowHeads: 1,
            head: ["Employer type", "NCR location", "What the role involved"],
            rows: [
                ["Voice and conversational AI startups", "Gurugram, Noida", "Onboarding enterprise accounts, tuning prompts and call flows, wiring CRM and telephony, watching live agents after go-live"],
                ["Fintech and collections platforms", "Noida", "Acting as the technical lead for new clients, running discovery and demos, debugging agents in production"],
                ["Enterprise SaaS for HR and IT service desks", "Gurugram", "Connecting HR, ITSM and CRM suites, single sign-on, user acceptance testing and post-launch hypercare"],
                ["Applied AI platform companies", "Noida", "Building agents on the vendor's platform, linking them to customer CRMs and databases, running live demos and proofs of concept"],
                ["Cloud providers and IT services firms", "Gurugram, Noida (hybrid)", "Agentic builds with evaluation and tracing, linking AI to legacy banking and enterprise systems, briefing CXOs"],
            ],
        },
        { k: "h3", t: "Skills NCR Employers Ask For in FDE Listings" },
        {
            k: "p",
            r: [
                "Our reading covered nine forward deployed and applied AI deployment listings for Gurugram and Noida that were posted or live during 2026, on company career pages and job boards (",
                src("Accel board, Jun 2026", L_SPYNE),
                ", ",
                src("Accel board, Jul 2026", L_CREDGENICS),
                ", ",
                src("B Capital board, Jul 2026", L_LEENA),
                ", ",
                src("GlobalLogic careers, Aug 2026", L_GLOBALLOGIC),
                ", ",
                src("AnitaB.org board, Oct 2026", L_GOOGLE),
                ", ",
                src("Keka careers page, Dec 2026", L_SQUADSTACK),
                ", ",
                src("Working Nomads, Dec 2026", L_DEVREV),
                ", ",
                src("GetMeReferred, Dec 2026", L_CODEVYASA),
                ", ",
                src("Accel board, Dec 2026", L_SPYNE_FDE),
                "). The requests repeat across them. Pay bands differ just as widely; Learnbay's ",
                link("what FDEs in India are paid", "/blogs/forward-deployed-engineer-salary-in-india"),
                " sets out the published figures.",
            ],
        },
        {
            k: "ul",
            items: [
                [k("Experience:"), " from 0-3 years at a Noida collections platform up to 10-15 years at an IT services firm; six of the nine asked for 4 years or more."],
                [k("Code:"), " Python first, often with TypeScript or JavaScript, and comfort reading logs, APIs and webhooks to fix problems without waiting on the product team."],
                [k("LLM application skills:"), " prompt and context engineering, RAG, vector search, agents and evaluation; senior roles named MCP, Agent-to-Agent and frameworks such as LangGraph."],
                [k("Enterprise plumbing:"), " CRM, ERP, ticketing and telephony integrations, plus identity standards like OAuth 2.0, SAML and SCIM."],
                [k("Client ownership:"), " requirement workshops, demos and proofs of concept, UAT, go-live, escalations, runbooks and training for the customer's own staff."],
                [k("Working pattern:"), " several startups selling abroad asked for evening shifts overlapping US hours, and some roles expected time at customer offices or overseas during launches."],
            ],
        },
        {
            k: "p",
            r: [
                "That list maps closely onto the ",
                link("12-month FDE course from Learnbay", FDE_PROGRAM),
                ", taught in live online classes, so a learner in Dwarka, Noida Extension or Faridabad never has to cross the city, with optional classroom labs and counselling visits at the Noida centre. Its client-facing projects and ",
                link("AI Co-Lab startup builds", "/ai-co-lab"),
                " give you discovery, integration and handover work to talk through in interviews. Placement assistance spans 350+ hiring partners; an offer still depends on you, and no program can promise one. If you are still at the foundations stage, map the gaps with the ",
                link("FDE roadmap", "/blogs/forward-deployed-engineer-roadmap"),
                " or start with the ",
                link("broader AI course for Delhi learners", AI_DELHI),
                ".",
            ],
        },
    ],
    faq: [
        {
            q: "Gurugram or Noida: where is more forward deployed engineer work in NCR?",
            a: "Both have it. JLL's Q2 2026 office data shows Gurugram took 56% of NCR's Grade A net absorption and Noida 30%, so Gurugram has more large corporate and GCC space. The FDE listings we read in 2026 were split across both, with voice AI and fintech roles in Noida and enterprise SaaS and cloud roles in Gurugram. Since Learnbay's FDE classes are live online, where you live does not limit which side you apply to.",
        },
        {
            q: "Do consulting firms in Delhi NCR hire forward deployed engineers?",
            a: "Consulting is a big part of the NCR market: consulting firms signed 18% of the region's Grade A office leasing in April to June 2026, per JLL. The FDE title itself showed up mostly at startups, cloud providers and IT services firms in the 2026 NCR listings we read, so search adjacent titles such as AI engineer or AI solutions consultant at consultancies too. Both paths reward discovery, proofs of concept and handover, which Learnbay's FDE course practises.",
        },
        {
            q: "Do FDE jobs in Gurugram and Noida involve US shifts or travel?",
            a: "Some do. Among the NCR listings we read in 2026, startups selling to American clients asked for evening shifts overlapping US hours and regular US travel around go-lives, while an enterprise SaaS role expected time at customer sites during workshops and testing. Others were hybrid or office-based with no travel stated. Check each listing, and ask about shift pattern early in the interview.",
        },
        {
            q: "How much experience do NCR employers ask for in FDE roles?",
            a: "It varies a lot. NCR listings we read in 2026 ranged from 0-3 years at a Noida collections platform and 1-4 years at a Noida conversational AI company to 8+ years for a Google Cloud staff role and 10-15 years at an IT services firm. Most wanted 4 years or more. Learnbay's FDE course itself asks for at least a year of IT work before admission.",
        },
        {
            q: "Do NCR employers post FDE jobs as forward deployed software engineer?",
            a: "Some do. HCLTech advertised a Forward Deployed Software Engineer role with Noida among its locations, alongside Pune and Bengaluru, asking for 8-12 years of experience at ₹25-35 LPA (Naukri, 2026). It is the title Palantir has long used for the job. Search for forward deployed software engineer as well as forward deployed engineer and FDE, then judge each listing by its duties: client discovery, building on the client's systems, deployment and handover.",
        },
        {
            q: "Are GCCs in Noida and Gurugram hiring for AI deployment skills?",
            a: "Yes. The foundit Insights Tracker, reported by Business Today in July 2026, found that 64% of new GCC roles created in 2026 required AI, data science or intelligent automation skills. Analytics India Magazine estimates Noida alone has around 200-250 GCC companies. GCC teams that move pilots into production need engineers who can deploy, secure and hand over AI, which is the focus of Learnbay's FDE course.",
        },
        {
            q: "Is there FDE-style work on government and public-sector AI projects in Delhi?",
            a: "There is growing activity. New Delhi hosted the India AI Impact Summit at Bharat Mandapam in February 2026, and Haryana's GCC Policy 2026 proposes an AI sandbox where government, startups and enterprises build tools for public-sector problems. Such work needs secure deployment and careful stakeholder handling. Learnbay's FDE capstone list includes a public-sector brief among its five industry options.",
        },
        {
            q: "Will capability centres come to Faridabad, Greater Noida or Ghaziabad?",
            a: "Both state governments are pushing beyond the main hubs. Haryana's GCC Policy 2026 offers larger incentives outside Gurugram and names Faridabad as an emerging location, and Uttar Pradesh is targeting 500 GCCs by 2031, with Noida and Greater Noida as its core. Wherever you live in NCR, Learnbay's FDE classes run live online, so you can train without a long commute.",
        },
        {
            q: "Which skills do NCR FDE job listings ask for most often?",
            a: "Across the nine Gurugram and Noida listings we read in 2026: Python, often with TypeScript or JavaScript; RAG, agents, prompt engineering and evaluation; integrations with CRM, ERP and telephony; identity standards such as OAuth and SAML; and client work from workshops to go-live. Learnbay's FDE course covers each through 12 months of live classes and client-facing projects, with placement assistance and no job guarantee.",
        },
    ],
    sources: [
        "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/ | JLL Delhi NCR Grade A office, Q2 2026 (published 14 Aug 2026): Gurgaon 56% and Noida 30% of net absorption; consulting 18% of leasing | 7 Dec 2026",
        "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million | JLL release, 17 Feb 2026: Delhi NCR a corporate services GCC hub, strengths in IT, BFSI, e-commerce and retail, healthcare, consulting, education | 7 Dec 2026",
        "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/ | Analytics India Magazine, 8 Jul 2026: Noida about 200-250 GCC companies (technology, finance, enterprise services); UP target 500 GCCs by 2031 | 7 Dec 2026",
        "https://analyticsindiamag.com/ai-features/can-haryana-build-gccs-outside-gurugram-it-all-comes-down-to-execution | Analytics India Magazine, 26 Jun 2026: Haryana GCC Policy 2026, 100+ new GCCs and 30,000+ jobs in five years, higher incentives outside Gurugram, Faridabad named, AI sandbox for public-sector problems | 7 Dec 2026",
        "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01 | Business Today, 1 Jul 2026, foundit Insights Tracker: 64% of new GCC roles in 2026 need AI, data science or intelligent automation skills | 7 Dec 2026",
        "https://www.newsonair.gov.in/india-ai-impact-summit-2026-to-be-held-at-bharat-mandapam | All India Radio News, 30 Jan 2026: India AI Impact Summit at Bharat Mandapam, New Delhi, 16-20 Feb 2026 | 7 Dec 2026",
        "https://in.indeed.com/Artificial-Intelligence-jobs-in-Gurgaon,-Haryana | Indeed India: about 400 AI job vacancies in Gurugram (live count) | 7 Dec 2026",
        "https://jobs.accel.com/companies/spyne-2/jobs/83263560-manager-forward-deployed-engineer | Spyne, Manager FDE, Gurugram, posted 18 Jun 2026: 6+ years, voice AI, US-overlap shift, US travel | 7 Dec 2026",
        "https://jobs.accel.com/companies/spyne-2/jobs/81578082-forward-deployed-engineer | Spyne, FDE (voice and conversational AI), Gurugram: 4+ years, CRM/DMS/telephony onboarding, US-hours overlap, US travel (closed) | 7 Dec 2026",
        "https://jobs.accel.com/companies/credgenics-2/jobs/87044470-forward-deployed-engineer | Credgenics, FDE, Noida, posted 21 Jul 2026: 0-3 years, voice agents, client discovery and demos (closed) | 7 Dec 2026",
        "https://jobs.b.capital/companies/leena-ai/jobs/86436750-forward-deployed-engineer | Leena AI, FDE, Gurugram preferred, posted 15 Jul 2026: 5+ years, Python/TypeScript, RAG and agents, OAuth/SAML/SCIM, Workday/ServiceNow integrations, customer-site travel (closed) | 7 Dec 2026",
        "https://www.globallogic.com/careers/forward-deployed-engineer-irc300053/ | GlobalLogic, FDE, Gurgaon/Noida among 7 cities, hybrid, published 10 Aug 2026: 10-15 years, agentic frameworks, MCP, legacy core banking integration, CXO presentations | 7 Dec 2026",
        "https://jobs.anitab.org/companies/google-2-6e248a84-5b9b-4601-aff7-7c2e9e285b9c/jobs/97694921-staff-forward-deployed-engineer-developer-ai-google-cloud | Google Cloud, Staff FDE Developer AI, Gurugram among 4 locations, posted 21 Oct 2026: 8+ years, ADK, MCP, A2A, LangGraph, evaluation and tracing (closed) | 7 Dec 2026",
        "https://squadrun.keka.com/careers/jobdetails/33348 | SquadStack, FDE, Noida (undated): 1-4 years, Python or JavaScript, LLMs, RAG, prompt engineering | 7 Dec 2026",
        "https://www.workingnomads.com/jobs/member-of-applied-ai-architect-noida-devrev | DevRev, Applied AI architect, Noida: 7+ years, TypeScript/Python, RAG, function calling, evals, mostly customer-facing (expired) | 7 Dec 2026",
        "https://getmereferred.com/job-listing/forward-deployed-engineer-codevyasa-noida-2-to-4-years-experience-d5a7f84a-4842-4b64-861b-15f4cad3f1f4 | CodeVyasa, FDE, Noida, dated 08/01/2026: 2-4 years, voice AI agents, CRM/ERP integrations, work from customer offices | 7 Dec 2026",
    ],
};
