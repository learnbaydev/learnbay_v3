import { AI_COURSE, AI_INDIA } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * AI Course in Hyderabad (existing live URL, kept indexed; client approved the AI city plan 9 Dec 2026). Built on the
 * page's own live data (stories, support, fee block, lab id "hyderabad", domain electives). Sells the GenAI and
 * Agentic AI Master Program, as every AI city page does (course-ai.ts).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 2,380/month): ai course in hyderabad, ai courses in
 * hyderabad, artificial intelligence course in hyderabad, ai training in hyderabad, ai institute in hyderabad, ai
 * classes in hyderabad, ai ml course in hyderabad, ai course fees in hyderabad, ai and ml course in hyderabad.
 * "best AI courses in Hyderabad" stays with the Hyderabad AI blog (not built yet, so no link to it).
 * H1 ending "for IT and Non-IT Professionals": differs from the FDE Hyderabad H1 ("with Live Classes and Placement
 * Support") and, unlike the plan's draft "for Software Engineers", does not shut out non-IT learners, whom this
 * program accepts (Python from zero, extra mentor support).
 *
 * Centre: the HITEC City Project Innovation Lab (FDE_LABS.hyderabad, contact.ts labsSection), where classroom labs
 * run. Its address is a plus code (C9WH+W92), so geo stays null; decoded, the code points to about 17.4473 N,
 * 78.3784 E, roughly half a kilometre from HITEC City metro station (Wikipedia: 17.4489 N, 78.3831 E, Blue Line,
 * "near Cyber Towers"), read 9 Dec 2026. Counselling visits: the KPHB centre (FDE_CENTRES.hyderabad, NSL Centrum Mall).
 *
 * Live page claims (datascience__hyderabad__artificial-intelligence-ai-course-training-hyderabad.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - IBM certification and GenAI content (kit certificates: IBM, Microsoft, IIT Patna, capstone)
 *  - Microsoft Azure AI Fundamentals certificate (kit's Microsoft certificate)
 *  - job assistance / placement: CV and portfolio help, referrals, mock interviews modelled on real rounds (placement
 *    bullets; assured AI job interviews; 350+ hiring partners)
 *  - real industry projects and capstones (projects section, AI Co-Lab)
 *  - 1:1 doubt sessions and live doubt clearing (modes, why cards)
 *  - "designed for professionals" (who cards, H1 ending)
 *  - domain electives (live list kept by the kit's domain block: BFSI, Manufacturing, Energy, Healthcare, Supply Chain)
 *  - 0% interest EMI (no-cost EMI) and the zero-interest loan on Aadhaar, PAN and 3 months' salary slips (local fee FAQ;
 *    the approved Bangalore AI page carries the same line)
 *  - classroom and online modes, hybrid (online classes, classroom for project work) (modes, centre, local FAQ)
 *  - 400 hours of live modules (400+ live hours), Flexi membership (3-year Flexi Pass)
 *  - extra programming support for non-technical learners (Python from zero, extra mentor support)
 *  - group projects with an assigned project mentor (why intro)
 *  - a mentor change on request if the teaching style does not suit you (why intro)
 *  - ₹1,59,000 + 18% GST (fee block); up to 25% scholarship; group discount, job assistance eligibility and 1-year term
 *    (answered on the AI course in India FAQ hub, linked from this page's FAQ)
 *  - alumni stories and reviews (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "100% job assist" (meta): an absolute promise; the page says no course can guarantee a job and keeps placement
 *    assistance with assured AI job interviews instead
 *  - full fee refund if not hired within six months: not a term of the GenAI and Agentic AI Master Program; refunds
 *    follow Learnbay's published refund policy (hub FAQ)
 *  - 11-13 / 13-month duration and the "data science manager/leader" lede: describe the old program lineup and a
 *    different (managers) program; this program is 9 months
 *  - the list of six older programs and their counts (1-8 certificates, 1-3 capstones, 8-15 projects, 200+ hour
 *    foundation courses, Flexi 1 year on foundation): they belong to programs this page does not sell
 *  - "over 10,000 students have finished our AI course": cannot be verified for this program; Learnbay's own
 *    35,000+ learners since 2015 is shown instead
 *  - "6-8 hours of basic programming sessions": the hour figure is not published for this program; kept as Python
 *    from zero with extra mentor support
 *  - 15-20% early-bird scholarship and EMI "up to 9 months": superseded by up to 25% scholarship and 6/9/12-month EMI
 *  - "Robotics Engineer" role: robotics is not in the syllabus
 *  - Samsung, IBM, Amazon and BMW project cards: the kit shows the program's own domain projects, without company logos
 *  - eyebrow "Become an AI Expert in Product-based MNC" and "placement assurance ... MNCs all over Bangalore": outcome
 *    promises (and the wrong city)
 *  - "job assistance until placed": conflicts with the published 1-year term
 *  - "three Microsoft certificates, two AI Co-Lab project certificates": counts not published for this program
 */
// Sources, each read on 9 Dec 2026
// CBRE Research (64,500+ AI-tagged Naukri listings) via Business Today, 18 Feb 2026: Hyderabad 12.5% of India's AI job
// openings, fourth after Bengaluru 25.4%, Delhi NCR 24.8%, Mumbai 19.2%
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// FICCI-Anarock via People Matters (PTI), 14 Sep 2026: ~515 GCCs (March 2026), 3 lakh+ employed, ~20% of India's GCCs,
// 50-70 more expected within a year
const GCC = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Analytics India Magazine, 11 Feb 2026: UBS Gachibowli GCC, ~3,000 hires over two years, capacity for AI
const UBS = "https://analyticsindiamag.com/ai-news/ubs-opens-new-gcc-in-hyderabad-plans-to-add-3000-jobs";
// Indian Pharma Post, 5 Aug 2025: Eli Lilly Gachibowli GCC, focus on AI, automation, cloud; 100 staff, plan for 1,500
const LILLY = "https://www.indianpharmapost.com/digitisation/eli-lilly-inaugurates-global-capability-centre-in-hyderabad-to-advance-ai-initiatives-17540";
// Taggd, 21 Apr 2026: city table, Hyderabad mid-level AI engineers ₹12-28 LPA ("second-highest"); prose says ₹12-30 LPA
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// Uniqueness pass, each read on 9 Dec 2026 (market facts, never Learnbay outcomes):
// Telangana Today, 25 Apr 2026: LinkedIn AI Labor Market Report 2026, India AI hiring +59.5%, Hyderabad AI engineering
// hiring +51%+, Vijayawada +45.5%+; skills in demand (SMB: AI agents, AI productivity, Azure AI Studio, automated
// feature engineering; manufacturing: AI agents, prompting)
const LINKEDIN = "https://telanganatoday.com/hyderabad-sees-over-51-pc-growth-as-demand-spreads-beyond-bengaluru";
// Anarock, 10 Aug 2026: Hyderabad H1 2026 GCC leasing +68% to 3.1 mn sq ft, 16% of India's GCC leasing (from 9%)
const ANAROCK = "https://anarock.com/blogs/gcc-india-how-global-capability-centres-are-reshaping-commercial-real-estate-demand";
// Deccan Chronicle, 5 Dec 2026: Global AI City with GPU hardware, Telangana AI Innovation Hub, HyperVault (TCS) AI data
// centre campus up to 1 GW, IT exports ₹3.97 lakh crore 2025-26, Industrial 2.0 policy due 7 Dec 2026
const DC_AI = "https://www.deccanchronicle.com/amp/southern-states/telangana/hyderabads-ai-push-goes-beyond-software-2011219";
// Analytics India Magazine, 24 Sep 2026: Syneos Health centre, 137,000 sq ft, 700+ staff, AI teams
const SYNEOS = "https://analyticsindiamag.com/ai-news/us-biopharma-co-syneos-health-opens-137000-sq-ft-global-life-sciences-and-technology-centre-in-hyderabad";
// YourStory, 9 Nov 2026: SplashBI centre, 275 seats, $100 mn+ over 5-7 years, AI teams
const SPLASHBI = "https://yourstory.com/2026/11/splashbi-opens-gcc-in-hyderabad-to-invest-over-100-million";
// Deccan Chronicle, 6 Aug 2026: JLL 1.2 lakh sq ft Financial District centre, ~1,600 staff in two years, AI-enabled workflows
const JLL = "https://www.deccanchronicle.com/amp/southern-states/telangana/jll-opens-12-lakh-sq-ft-gcc-in-hyderabad-telangana-logs-150-gccs-15-lakh-jobs-in-20-months-1977194";
// JLL, 21 Nov 2025: GCCs of 9 of the top 18 pharma, biotech and medtech firms; Genome Valley 300 acres, 200+ firms
const JLL_LS = "https://www.jll.com/en-in/insights/healthcare-and-life-sciences-drive-gcc-growth-in-hyderabad";
// Wikipedia, Hyderabad Metro: Red Line Miyapur-LB Nagar (KPHB Colony, Kukatpally), Blue Line Nagole-Raidurg (HITEC City), lines meet at Ameerpet
const METRO = "https://en.wikipedia.org/wiki/Hyderabad_Metro";
// Analytics India Magazine, 21 Oct 2025: Xpheno study, ~40% of India's new greenfield GCCs in three years vs Bengaluru 33%
const XPHENO = "https://analyticsindiamag.com/gcc/is-hyderabad-overtaking-bengaluru-in-the-greenfield-gcc-race";
// Deccan Chronicle, 28 Jul 2026: Telangana GCC policy extending growth toward Warangal, Karimnagar and Nizamabad
const DC_POLICY = "https://www.deccanchronicle.com/amp/southern-states/telangana/hyderabads-gcc-boom-gains-sharper-edge-with-sectoral-diversification-ai-push-1974733";
// Audit pass (client, 10 Dec 2026), each read on 10 Dec 2026 (market facts and company announcements, never Learnbay
// outcomes or placements):
// Indian Pharma Post, 17 Feb 2026: Sanofi Hyderabad hub capacity from ~2,600 to nearly 4,500; work across AI, digital
// health, intelligent automation, R&D, medical affairs; multi-hundred-million-dollar investment
const SANOFI = "https://www.indianpharmapost.com/news/sanofi-healthcare-expands-hyderabad-global-hub-boosts-capacity-to-4500-staff-19127";
// People Matters, 17 Feb 2026: Sanofi hiring spans R&D, "artificial intelligence and data innovation", data analytics,
// medical affairs; €400 mn committed to the India GCC (2024) by the end of the decade
const SANOFI_PM = "https://www.peoplematters.in/news/strategic-hr/sanofi-strengthens-india-footprint-adds-nearly-2000-jobs-in-hyderabad-48444";
// PR Newswire, 28 Apr 2026: Zurich launches a GCC in Hyderabad; recruits cloud and platform engineering, data and AI,
// application development, cybersecurity, quality engineering; AI-enabled ways of working from day one
const ZURICH = "https://www.prnewswire.com/in/news-releases/zurich-launches-global-capability-center-in-hyderabad-to-power-next-gen-tech-and-ai-302755480.html";
// BizzBuzz, 24 Feb 2026: The Hartford, 160,000 sq ft Global Technology Centre in the Financial District, first India
// presence, digital, engineering and AI capabilities, up to nearly 1,200 employees over the next few years
const HARTFORD = "https://www.bizzbuzz.news/State/Telangana/hyderabad-adds-another-global-gcc-as-the-hartford-makes-india-foray-1386159";
// Analytics India Magazine, 2 Apr 2026: InvoiceCloud chose Hyderabad over Bengaluru (2024); India team 200+ in 14
// months, ~70% engineering; more than a dozen AI agents; fraud and failed-payment detection, AI-driven reconciliation
const INVOICECLOUD = "https://analyticsindiamag.com/gcc/beyond-cost-centre-hyderabad-is-becoming-a-fintech-gcc-engineering-hub";
// Experian careers, Gen AI Engineer, Hyderabad (hybrid; listing expired, no date shown): LLMs (Claude, GPT, Llama,
// Mistral), RAG with OpenSearch / pgvector / Pinecone / FAISS, prompt engineering, structured outputs, tool calling,
// agentic patterns, MLOps / LLMOps pipelines with CI/CD, AWS Bedrock and SageMaker, LLM evaluation with golden datasets
const EXPERIAN = "/images/job-posts/jobs-job-gen-ai-engineer-in-hyderabad-india-jid-5070.webp";
// Analytics India Magazine, 12 Nov 2025: Zinnov (Namita Adavi): Hyderabad leads in digital engineering, cybersecurity,
// data platforms, cloud operations and life sciences; a GCC aiming for 600-700 roles stuck near 300; niche candidates
// asked 2-3x pay; niche talent relocated from Bengaluru; technology changes every 12-18 months
const SKILLWALL = "https://analyticsindiamag.com/gcc/hyderabads-gcc-momentum-meets-a-skill-wall";
const LAB_ADDRESS = "C9WH+W92, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081";
const FDE_HYD = "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad";
const FDE_BLOG_HYD = "/blogs/best-forward-deployed-engineer-courses-in-hyderabad";
const ML_HYD = "/datascience/hyderabad/machine-learning-course-training-in-hyderabad";
const DS_HYD = "/datascience/hyderabad/data-science-course-training-in-hyderabad";
export const AI_HYDERABAD_CITY = {
    course: "ai",
    place: "hyderabad",
    slug: "artificial-intelligence-ai-course-training-hyderabad",
    city: "Hyderabad",
    key: "hyderabad",
    locality: "Hyderabad",
    region: "Telangana",
    centre: {
        area: "HITEC City",
        address: LAB_ADDRESS,
        street: "C9WH+W92, HUDA Techno Enclave, HITEC City",
        postalCode: "500081",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=C9WH%2BW92%2C+HUDA+Techno+Enclave%2C+HITEC+City%2C+Hyderabad%2C+Telangana+500081",
        reach: "In HUDA Techno Enclave, HITEC City, close to Cyber Towers; HITEC City metro station on the Blue Line is nearby. Lab visits are by appointment only.",
        counselling: { area: "KPHB", address: "Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally, Hyderabad 500085" },
    },
    // audit pass, 10 Dec 2026: 53 characters, about 500px; description 149 characters, under 920px at 13px
    title: "AI Course in Hyderabad with HITEC City Lab - Learnbay",
    description: "Learnbay's AI course in Hyderabad: 9 months, 400+ live hours of GenAI, RAG and AI agents, optional HITEC City lab, placement help. From ₹7,999/month.",
    ogDescription: "Live AI and ML classes for Hyderabad learners from IT and non-IT backgrounds: GenAI apps, RAG and AI agents, optional HITEC City lab sessions and placement assistance.",
    keywords: [
        "AI course in Hyderabad",
        "AI courses in Hyderabad",
        "artificial intelligence course in Hyderabad",
        "AI training in Hyderabad",
        "AI institute in Hyderabad",
        "AI classes in Hyderabad",
        "AI ML course in Hyderabad",
        "AI course fees in Hyderabad",
        "AI and ML course in Hyderabad",
    ],
    updated: "2026-12-10",
    h1: "AI Course in Hyderabad",
    h1Span: "for IT and Non-IT Professionals",
    // a subset of the FDE Hyderabad page's localities, each PIN checked against India Post data (4 Dec 2026)
    areas: [
        "Madhapur [500081]", "Cyberabad [500081]", "Gachibowli [500032]", "Kondapur [500084]", "Nanakramguda [500008]", "Kokapet [500075]",
        "Manikonda [500089]", "Lingampally [500019]", "Miyapur [500049]", "Chandanagar [500050]", "Kukatpally [500072]", "KPHB Colony [500085]",
        "Nizampet [500090]", "Bachupally [500090]", "Moosapet [500018]", "Balanagar [500037]", "Kompally [500100]", "Begumpet [500016]",
        "S R Nagar [500038]", "Yousufguda [500045]", "Jubilee Hills [500033]", "Banjara Hills [500034]", "Somajiguda [500082]", "Himayatnagar [500029]",
        "Tolichowki [500008]", "Attapur [500048]", "Secunderabad [500003]", "Malkajgiri [500047]", "ECIL [500062]", "Tarnaka [500007]",
        "Uppal [500039]", "Dilsukhnagar [500060]", "L B Nagar [500074]", "Shamshabad [501218]",
    ],
    reviewShuffle: 89,
};
const C = AI_HYDERABAD_CITY;
const COPY = {
    hero: {
        eyebrow: "GenAI & Agentic AI · Live Classes · HITEC City Lab",
        lede: [
            "Learnbay's ",
            k("AI course in Hyderabad"),
            " fits around a working week, with live classes on weekday nights or weekend mornings. So developers, analysts, pharma specialists and fresh graduates can all start here. Then they build GenAI apps and AI agents with mentors at their side.",
        ],
    },
    answer: "Learnbay's AI course in Hyderabad is a 9-month program, run under the name GenAI and Agentic AI Master Program, with 400+ live hours of Python, ML, GenAI and agentic AI. Classes stream live, with optional classroom labs at HITEC City. Fees: ₹1,59,000 + GST, or from ₹7,999 monthly. IBM, Microsoft and IIT Patna each certify you, with placement assistance included.",
    about: {
        h2: "AI Course in Hyderabad at a Glance: What You Learn and Build",
        intro: [
            "The program takes you from Python basics to agents that run real business tasks. Coding background or not, everyone still follows one syllabus. By the final month, three working builds sit in your portfolio:",
        ],
        outcomes: [
            { icon: "rocket", title: "A GenAI product, live", body: "Hosted on the cloud and ready to demo in an interview." },
            { icon: "brain", title: "A document Q&A assistant", body: "RAG over company files, checked so it cites and does not invent." },
            { icon: "zap", title: "A team of agents", body: "Several AI agents sharing one workflow, with a person approving key steps." },
        ],
        note: [
            k("Hyderabad today:"),
            " about 515 global capability centres operate here, roughly a fifth of India's total, employing over 3 lakh people, and 50-70 more are expected within a year (",
            src("People Matters on the FICCI-Anarock report, Sep 2026", GCC),
            ").",
        ],
        careerH2: "Is AI a Good Career in Hyderabad in 2027?",
        career: [
            [
                "Yes, and the hiring data backs it. Hyderabad holds 12.5% of India's AI job openings, fourth among Indian cities, in an analysis of 64,500+ AI-tagged Naukri listings (",
                src("CBRE Research via Business Today, Feb 2026", CBRE),
                ").",
            ],
            [
                "Pay follows demand. Mid-level AI engineers in Hyderabad earn about ₹12-28 LPA, the second-highest city band after Bengaluru (",
                src("Taggd, Apr 2026", TAGGD),
                "). Still, these figures describe the market, not Learnbay outcomes.",
            ],
            ["New to the field? Begin with ", link("what generative AI is", "/blogs/generative-ai-complete-guide"), " and follow ", link("a step-by-step GenAI learning path", "/blogs/step-by-step-generative-ai-learning-path"), "."],
        ],
        stats: [
            { value: "12.5%", label: "of India's AI job openings are in Hyderabad (CBRE)" },
            { value: "515", label: "global capability centres in the city (FICCI-Anarock)" },
            { value: "129%*", label: "average hike reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} CBRE and FICCI-Anarock figures are market data, not Learnbay outcomes.`,
    },
    local: {
        h2: "Learning AI from Hyderabad: Employers, Metro Routes and Your Study Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Hyderabad is a practical city for learning AI while you work. First, the employers who want these skills cluster in the western IT corridor. Classes also stream to wherever you live, and both Learnbay sites sit on metro lines.",
                ],
            },
            { k: "h3", t: "Who Is Hiring for AI Skills in Hyderabad" },
            {
                k: "p",
                r: [
                    "Demand is rising quickly. In fact, LinkedIn's AI Labor Market Report 2026 found AI engineering hiring in Hyderabad up by more than 51% in a year (",
                    src("Telangana Today, Apr 2026", LINKEDIN),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Across India, hiring of AI talent grew 59.5%, the same report says. Vijayawada also grew by over 45.5%, so the demand now reaches well beyond Bengaluru and into both Telugu-speaking states.",
                ],
            },
            {
                k: "p",
                r: [
                    "Office space also points the same way. Capability centres leased 3.1 million sq ft in Hyderabad in the first half of 2026, 68% more than a year before and 16% of India's GCC leasing (",
                    src("Anarock, Aug 2026", ANAROCK),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Hyderabad employers with AI plans, by sector (company announcements, not Learnbay placements)",
                head: ["Sector", "Employer and signal", "Skills the work calls for"],
                rows: [
                    [
                        "Banking and wealth",
                        ["UBS, Gachibowli (opened Feb 2026): headcount set to rise by about 3,000 in two years, with AI one of its growth areas (", src("Analytics India Magazine, Feb 2026", UBS), ")"],
                        "Python, retrieval over policy files, agents that leave an audit trail",
                    ],
                    [
                        "Clinical research",
                        ["Syneos Health: 700+ people in a 137,000 sq ft centre, AI teams among them (", src("Analytics India Magazine, Sep 2026", SYNEOS), ")"],
                        "RAG over regulated documents, NLP, guardrails",
                    ],
                    [
                        "Pharma GCCs",
                        ["Eli Lilly, Gachibowli: a centre focused on AI, automation and cloud, with a 1,500-person target (", src("Indian Pharma Post, Aug 2025", LILLY), ")"],
                        "ML pipelines, cloud deployment, responsible AI",
                    ],
                    [
                        "Business software",
                        ["SplashBI: a 275-seat centre, backed by a plan to invest more than $100 million over five to seven years, with AI teams (", src("YourStory, Nov 2026", SPLASHBI), ")"],
                        "LLM features inside analytics products, evaluation",
                    ],
                    [
                        "Property services",
                        ["JLL, Financial District: a 1.2 lakh sq ft site sized for roughly 1,600 people by its second year, with AI built into its workflows (", src("Deccan Chronicle, Aug 2026", JLL), ")"],
                        "Document extraction, workflow agents",
                    ],
                    [
                        "AI infrastructure",
                        ["HyperVault, a TCS subsidiary: an AI data centre campus of up to 1 GW in the city (", src("Deccan Chronicle, Dec 2026", DC_AI), ")"],
                        "Inference serving, LLMOps, cost monitoring",
                    ],
                ],
            },
            {
                k: "p",
                r: ["Read the table as a map of demand. In other words, each line is a company or market announcement, and none of it says where Learnbay learners have been placed."],
            },
            { k: "h3", t: "Insurers and Payment Firms: Hyderabad's Newer AI Employers" },
            {
                k: "p",
                r: [
                    "Pharma and banks are not the whole story. In 2026, two large insurers also picked Hyderabad for technology centres, and both put AI in the brief from the start.",
                ],
            },
            {
                k: "p",
                r: [
                    "First came The Hartford. In February it opened a 160,000 sq ft Global Technology Centre in the Financial District, its first site in India, for digital, engineering and AI work (",
                    src("BizzBuzz, Feb 2026", HARTFORD),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["That centre is expected to grow to nearly 1,200 employees over the next few years, the report adds. So the Financial District now has a second insurance employer for AI talent to watch."],
            },
            {
                k: "p",
                r: [
                    "Then Zurich followed in April. Its Hyderabad centre will recruit in cloud and platform engineering, data and AI, application development and cybersecurity (",
                    src("PR Newswire, Apr 2026", ZURICH),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Zurich also says AI-enabled ways of working are built in from day one. For a learner, that means claims, underwriting and policy documents become everyday AI material."],
            },
            {
                k: "p",
                r: [
                    "Payments software is growing too. InvoiceCloud chose Hyderabad over Bengaluru in 2024, and its India team passed 200 people within 14 months, about 70% of them engineers (",
                    src("Analytics India Magazine, Apr 2026", INVOICECLOUD),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The same report says the firm has launched more than a dozen AI agents. In particular, it uses AI for fraud and failed-payment detection and for reconciliation, work that maps closely to Module 4."],
            },
            {
                k: "p",
                r: ["Still, none of these companies is a Learnbay hiring partner by virtue of this page. They show where Hyderabad's AI demand is heading, nothing more."],
            },
            { k: "h3", t: "How to Read a Hyderabad GenAI Job Post" },
            {
                k: "p",
                r: [
                    "Job posts tell you more than reports do. For example, a Gen AI Engineer listing from Experian in Hyderabad, now closed, asked for a very specific stack (",
                    src("Experian careers, read Dec 2026", EXPERIAN),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "One Hyderabad GenAI job post, line by line, against the syllabus (an example, not a Learnbay placement)",
                head: ["What the post asked for", "Where you learn it", "What to show in your portfolio"],
                rows: [
                    ["LLMs such as Claude, GPT, Llama and Mistral", "Module 3, Advanced Generative AI", "One app that swaps models and compares the answers"],
                    ["RAG with vector stores like pgvector, Pinecone or FAISS", "Module 3, with Pinecone and FAISS among the class tools", "A cited Q&A tool over real documents"],
                    ["Structured outputs, tool calling and agentic patterns", "Module 4, Agentic AI and Automation", "An agent that calls two or more tools and logs each step"],
                    ["MLOps or LLMOps pipelines", "Module 5, LLMOps and Deployment, with Docker and Kubernetes", "A containerised app with versioned prompts and a quick rollback"],
                    ["AWS Bedrock and SageMaker", "Bedrock is taught in Module 4; SageMaker is not on the class tool list", "Your agent running on Bedrock, with notes on how you would move it"],
                    ["LLM evaluation with golden datasets", "Module 5 monitoring, with LangSmith, Langfuse or Arize Phoenix", "A small test set and a score you track over time"],
                ],
            },
            {
                k: "p",
                r: ["Notice the last row. Many candidates can build a chatbot, but fewer can prove it still works after a change. So bring evaluation numbers to every Hyderabad interview."],
            },
            {
                k: "p",
                r: ["Also read the location line closely. Hybrid roles in Gachibowli or the Financial District expect some office days, so plan your study week around them."],
            },
            { k: "h3", t: "The AI Skills Hyderabad Employers Ask For" },
            {
                k: "p",
                r: [
                    "LinkedIn's report also lists the AI skills Indian employers seek. Small and mid-size firms want AI agents, Azure AI Studio and automated feature engineering; manufacturers want AI agents and prompting (",
                    src("Telangana Today, Apr 2026", LINKEDIN),
                    ").",
                ],
            },
            { k: "p", r: ["None of those skills is tied to one industry, so career switchers gain from them too. Here is where each sits in the syllabus:"] },
            {
                k: "ul",
                items: [
                    [k("AI agents:"), " built in Module 4 with LangGraph, CrewAI and AutoGen, then shipped through a deployment pipeline in Module 5."],
                    [k("Azure AI tools:"), " Module 3 works with Azure OpenAI, and the Microsoft Azure AI Fundamentals certificate is also part of your final set."],
                    [k("Prompting:"), " taught early in Module 3, then compared with retrieval and fine-tuning, so you can tell when a better prompt is not enough."],
                    [k("Feature engineering and classic ML:"), " Module 2's regression and classification labs, the base that automated feature tools build on."],
                ],
            },
            { k: "h3", t: "Telangana's Plan for an AI-Led Hyderabad" },
            {
                k: "p",
                r: [
                    "The state wants Hyderabad known for AI infrastructure as well as software. For example, IT minister D. Sridhar Babu announced a Global AI City with high-end GPUs and a Telangana AI Innovation Hub for AI-led growth (",
                    src("Deccan Chronicle, Dec 2026", DC_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The base is already large. Telangana's IT exports, for instance, reached ₹3.97 lakh crore in 2025-26, and an Industrial 2.0 policy with 10 to 15 sector policies was due for launch on 7 December 2026 (",
                    src("Deccan Chronicle, Dec 2026", DC_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Life sciences matters most to AI learners from outside IT. That is because Hyderabad hosts capability centres for 9 of the world's 18 biggest pharma, biotech and medtech firms, and Genome Valley alone holds 200+ firms on 300 acres (",
                    src("JLL, Nov 2025", JLL_LS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "New centres still keep coming. By the state's count, close to 150 capability centres set up in Telangana in the 20 months to August 2026, bringing nearly 1.5 lakh tech jobs (",
                    src("Deccan Chronicle, Aug 2026", JLL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Over a three-year window, about two in five new greenfield GCCs opened in India chose Hyderabad, compared with a third for Bengaluru, according to Xpheno (",
                    src("Analytics India Magazine, Oct 2025", XPHENO),
                    "). Fresh centres often write AI into their charter from the start.",
                ],
            },
            {
                k: "p",
                r: [
                    "Growth is also meant to spread. Telangana's GCC policy aims to take it beyond the capital, toward Warangal, Karimnagar and Nizamabad (",
                    src("Deccan Chronicle, Jul 2026", DC_POLICY),
                    "). Learners in those cities already study in the same live batches.",
                ],
            },
            { k: "h3", t: "Hyderabad's Strengths, and the Skill Gap Behind the Headlines" },
            {
                k: "p",
                r: [
                    "The city has clear strong suits. Zinnov's Namita Adavi says Hyderabad leads in digital engineering, cybersecurity, data platforms, cloud operations and life sciences (",
                    src("Analytics India Magazine, Nov 2025", SKILLWALL),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["However, the same report describes a gap. One capability centre planned 600 to 700 roles in the city but stayed near 300, because senior and niche profiles were hard to find."],
            },
            {
                k: "p",
                r: ["Candidates for those niche roles asked for two to three times the usual pay, the report says. As a result, that centre moved some specialists in from Bengaluru instead."],
            },
            {
                k: "p",
                r: ["For a working learner, this is the opening. Hyderabad already has many people on data platforms and cloud operations, yet fewer who can add GenAI, agents and LLMOps on top."],
            },
            {
                k: "p",
                r: ["The report also notes that technology shifts every 12 to 18 months, faster than college syllabi change. So a course that teaches today's agent stack, live, closes a gap that degrees leave open."],
            },
            { k: "h3", t: "Stay in Hyderabad or Move to Bengaluru?" },
            {
                k: "p",
                r: [
                    "Many Hyderabad engineers ask this before they upskill. Taggd's 2026 city table places Hyderabad's mid-level AI pay second, just behind Bengaluru (",
                    src("Taggd, Apr 2026", TAGGD),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Meanwhile, new insurers, banks and pharma centres keep opening in Gachibowli and the Financial District. So for most learners, the better plan is to build AI skills first and stay put."],
            },
            {
                k: "p",
                r: ["That said, a move can still make sense for deep AI engineering or chip design work, where the same Zinnov comment rates Bengaluru ahead. Your mentor can help you weigh offers once your capstone is done."],
            },
            { k: "h3", t: "Your 9 Months, Mapped to a Hyderabad Career Move" },
            {
                k: "p",
                r: ["Each stage leaves you with something to show. So here is how the modules line up with the kind of work Hyderabad employers are announcing:"],
            },
            {
                k: "table",
                caption: "Stages of the program and what each one gives a Hyderabad job seeker",
                head: ["Stage", "Length", "What you finish with", "Why it matters here"],
                rows: [
                    ["Induction", "3 days", "Tools installed and a target role agreed with a mentor", "Lets you choose early between GCC, product and domain roles"],
                    ["Python for GenAI", "1.5 months", "Data cleaning and charts in Pandas and Seaborn", "Analysts in banking or pharma can automate their own reports first"],
                    ["Foundation for GenAI", "1 month", "Regression, classification and a working BERT model", "Enough ML to talk on equal terms with a GCC data science team"],
                    ["Advanced Generative AI", "2 months", "A RAG assistant and a fine-tuned model", "Suits the document-heavy work of pharma, clinical research and banking"],
                    ["Agentic AI and Automation", "1.5 months", "A multi-agent workflow that calls real tools", "Matches the agent skills LinkedIn's 2026 report found in demand"],
                    ["LLMOps and Deployment", "1 month", "A containerised app with monitoring and cost tracking", "Relevant to the city's growing AI data centre and cloud base"],
                    ["Responsible AI", "2 weeks", "Guardrails, human sign-off steps and an audit checklist", "Useful for regulated employers such as banks and drug makers"],
                ],
            },
            {
                k: "p",
                r: ["The module lengths add up to about seven and a half months. After that, capstone projects and interview preparation fill the rest of the 9-month program."],
            },
            { k: "h3", t: "From Your Current Hyderabad Job to an AI Role" },
            {
                k: "p",
                r: ["Your starting point shapes the route. This table pairs common Hyderabad jobs with a realistic next role, the modules to lean on and a capstone to choose from the program's own list:"],
            },
            {
                k: "table",
                caption: "Common starting jobs in Hyderabad and a matching path through the program (a planning guide, not a promise of any role)",
                head: ["Your job today", "A realistic next role", "Modules to lean on", "Capstone to pick"],
                rows: [
                    ["Java or .NET developer at a GCC", "Generative AI Engineer", "Modules 3 and 4", "Production LLMOps Platform"],
                    ["QA or test engineer", "AI Automation Engineer", "Modules 4 and 5, plus evaluation", "Sale-Day Customer Service Agents"],
                    ["Cloud or platform operations", "MLOps / LLMOps Engineer", "Module 5", "Production LLMOps Platform"],
                    ["Data or MIS analyst", "Machine Learning Engineer", "Modules 1 and 2, then 3", "Real-Time Fraud Explainer"],
                    ["Pharmacovigilance or clinical data staff", "AI Engineer in life sciences", "Modules 3 and 6", "Clinical Discharge Assistant"],
                    ["Claims or underwriting operations", "AI Automation Engineer", "Modules 3 and 4", "Claims Triage & Fraud Agent"],
                ],
            },
            {
                k: "p",
                r: ["Treat each row as a starting plan. In practice, your mentor adjusts it after the skill-gap test and the first module, once your real pace is clear."],
            },
            { k: "h3", t: "Moving into AI from Pharma, Banking or Operations" },
            {
                k: "p",
                r: ["Hyderabad has a large workforce outside IT, in drug development, clinical research, banking operations and shared services. Much of that work means reading, checking and summarising documents."],
            },
            {
                k: "p",
                r: ["That is exactly the work companies like Syneos Health are building GenAI systems for. So if it describes your job, domain judgement is your advantage."],
            },
            {
                k: "p",
                r: ["For example, a drug-safety associate already knows what a serious case looks like. The course then adds Python, retrieval and agents on top of that knowledge."],
            },
            {
                k: "p",
                r: ["First, lean on the extra Python support in Module 1. Next, pick a capstone from your own field. Finally, add a domain elective so recruiters can see where your two skill sets meet."],
            },
            { k: "h3", t: "Why Responsible AI Matters to Hyderabad's Drug Makers" },
            {
                k: "p",
                r: [
                    "Pharma is where Hyderabad's AI work meets the strictest rules. Sanofi, for instance, is scaling its Hyderabad hub to nearly 4,500 people, with work across AI, digital health and intelligent automation (",
                    src("Indian Pharma Post, Feb 2026", SANOFI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["In that setting, a model that leaks a patient detail or invents a dosage is not a small bug. Instead, it is a compliance failure that a reviewer must catch."],
            },
            {
                k: "p",
                r: ["That is why Module 6 matters here. It covers guardrails, human sign-off and audit trails, especially for outputs that a doctor or safety reviewer will act on."],
            },
            {
                k: "p",
                r: ["The program's Clinical Discharge Assistant brief follows the same logic. You mask personal details, then wait for a doctor's approval before anything is saved."],
            },
            { k: "h3", t: "Questions to Ask Any AI Institute in Hyderabad" },
            {
                k: "ul",
                items: [
                    ["Are classes taught live by a mentor, or are they recordings with a discussion forum?"],
                    ["How many people share one batch? Learnbay caps every batch at 25 seats."],
                    ["Does the syllabus reach RAG, AI agents and deployment, or stop at classic machine learning?"],
                    ["Can you see, before paying, a project you will build from start to finish?"],
                    ["Is there a real address in the city where you can meet someone face to face?"],
                    ["What does placement support include, and what does it openly not promise?"],
                ],
            },
            { k: "h3", t: "A Study Week for a Working Professional in Hyderabad" },
            {
                k: "p",
                r: ["Most learners keep their jobs through all 9 months. For instance, a week on the weekday batch might run like this for someone on day shifts in Gachibowli or Madhapur:"],
            },
            {
                k: "table",
                caption: "A sample week on the weekday batch (you set your own plan with a mentor)",
                head: ["Day", "What you do", "Time"],
                rows: [
                    ["Monday to Thursday", "Live class with mentors; questions answered in the session", "8:00 to 10:30 PM IST"],
                    ["Friday", "A night off, or half an hour revising the week's notebook", "Optional"],
                    ["Saturday", "Build the module assignment", "2 to 3 hours, any time"],
                    ["Sunday", "Short reading, plus a mentor's 1:1 help on anything unclear", "1 to 2 hours"],
                    ["When a capstone needs it", "Hands-on session with a mentor at the HITEC City lab", "Booked through a counsellor"],
                ],
            },
            {
                k: "p",
                r: ["Working night shifts, or supporting US clients? Pick the weekend batch instead. Its classes start at 8:00 AM IST on Saturdays and Sundays, run four hours, and leave your weeknights for work."],
            },
            {
                k: "p",
                r: ["A release crunch or a family wedding can cost you a week. The 3-year Flexi Pass lets you rejoin the module with a later batch, so one busy quarter does not end your course."],
            },
            { k: "h3", t: "Your First Month on the Hyderabad Batch" },
            {
                k: "p",
                r: ["The first three days are induction: accounts, tools and a conversation with a mentor about the role you are aiming for. Python for GenAI then starts straight after, from the very first line of code."],
            },
            {
                k: "p",
                r: ["By week four you should be loading a spreadsheet into Pandas, cleaning it and charting it, work that is often still done by hand. If a topic does not stick, book a 1:1 session before the next class."],
            },
            {
                k: "p",
                r: ["Developers, however, can move through Module 1 faster and spend the spare hours on the AI Co-Lab startup briefs. Those from pharma, banking or HR get extra mentor time on code until it feels routine."],
            },
            { k: "h3", t: "Getting Around: Metro Lines, the Lab and the KPHB Centre" },
            {
                k: "p",
                r: [
                    "Two metro lines matter. The Blue Line, Nagole to Raidurg, stops at HITEC City, near the lab. The Red Line, Miyapur to LB Nagar, serves KPHB Colony and Kukatpally, near the counselling centre (",
                    src("Wikipedia, read Dec 2026", METRO),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The two lines meet at Ameerpet. So someone in Dilsukhnagar can ride the Red Line there and switch to the Blue Line for HITEC City, while a learner in Miyapur is only a short ride from KPHB."],
            },
            {
                k: "p",
                r: ["Book lab and counselling visits a day or two ahead. Driving in from Kokapet, Tellapur or Shamshabad? Then also allow for Outer Ring Road traffic at office hours."],
            },
            {
                k: "p",
                r: ["The KPHB centre stays open until 9:00 PM, so a weekday visit after work is possible. A lab session at HITEC City, in contrast, is easiest to fit around a weekend morning class or a capstone deadline."],
            },
            {
                k: "table",
                caption: "Which Learnbay site suits your part of Hyderabad (metro lines from Wikipedia; times vary with traffic, so none are given)",
                head: ["You live or work in", "Closer site", "Metro idea", "Main reason to visit"],
                rows: [
                    ["Madhapur, Kondapur, Gachibowli", "HITEC City lab", "Blue Line to HITEC City", "A capstone session with a mentor"],
                    ["Kukatpally, KPHB, Miyapur, Nizampet", "KPHB centre", "Red Line to KPHB Colony", "A first talk on fees and EMI"],
                    ["Ameerpet, Begumpet, Somajiguda", "Either site", "Red or Blue Line; they meet at Ameerpet", "Whichever fits your day"],
                    ["Secunderabad, Uppal, Tarnaka", "HITEC City lab", "Blue Line west toward Raidurg", "Interview practice before a big round"],
                    ["Dilsukhnagar, LB Nagar", "KPHB centre", "Red Line north toward Miyapur", "A counselling visit on a weekday evening"],
                ],
            },
            { k: "h3", t: "Your First Lab Day at HITEC City" },
            {
                k: "p",
                r: ["A lab day is optional, so most learners save it for a point where face-to-face help pays off. Usually that is a capstone week, especially when an agent or a deployment refuses to behave."],
            },
            {
                k: "ul",
                items: [
                    ["First, ask a counsellor to book the slot, because visits are by appointment only."],
                    ["Next, bring your own laptop with the course tools already installed and your code pushed to a repository."],
                    ["Then write down the one problem you want solved, so the mentor's time goes to it instead of to set-up."],
                    ["Finally, note what changed after the session and add it to your project log for interviews."],
                ],
            },
            {
                k: "p",
                r: ["Live classes carry on online that week as usual. In short, the lab adds a room and a mentor, never a second syllabus."],
            },
            { k: "h3", t: "Project Ideas Rooted in Hyderabad's Industries" },
            {
                k: "p",
                r: ["Treat these as briefs for your own capstone or bring-your-own project. You would be building them fresh; none is a past learner's project."],
            },
            {
                k: "cards",
                items: [
                    { icon: "file", title: "Drug-label Q&A assistant", body: "RAG over public drug labels and safety notices, answering with citations a pharma reviewer can verify." },
                    { icon: "brain", title: "Adverse-event triage", body: "An NLP classifier that sorts safety reports by seriousness, built on Module 2's BERT chapter." },
                    { icon: "briefcase", title: "Wealth-client meeting brief", body: "An agent that gathers a client's holdings and recent market notes into one page for an adviser." },
                    { icon: "chat", title: "Telugu and English help desk", body: "A bilingual assistant for a customer or citizen service, tested on mixed-language questions." },
                    { icon: "layers", title: "Lease abstraction tool", body: "Pulls rent, dates and key clauses from office lease PDFs into a table a property team can audit." },
                    { icon: "cpu", title: "Inference cost monitor", body: "Tracks tokens, latency and spend for a deployed chatbot, using Module 5's monitoring chapter." },
                ],
            },
            { k: "h3", t: "Preparing for AI Interviews at Hyderabad Capability Centres" },
            {
                k: "p",
                r: ["Interview panels at the city's GCCs tend to test three things: fundamentals, a design you can defend and the domain you will serve. So prepare all three, not just the newest framework."],
            },
            {
                k: "ul",
                items: [
                    [k("Fundamentals:"), " expect questions on classification metrics, overfitting and embeddings, because Module 2 groundwork still decides early rounds."],
                    [k("System design:"), " be ready to sketch a RAG pipeline on a whiteboard, then explain chunking, retrieval quality and token cost."],
                    [k("Evaluation:"), " bring numbers from your own test set, since job posts like Experian's ask for LLM evaluation by name."],
                    [k("Domain:"), " for a pharma role, explain how you keep patient data out of outputs; for an insurer, how a person reviews flagged claims."],
                    [k("Ownership:"), " newer centres, such as Zurich's, describe end-to-end ownership, so show a project you took from idea to deployment."],
                ],
            },
            {
                k: "p",
                r: ["Mock interviews in the program follow the same pattern. In addition, mentors review your portfolio before referrals go out, so weak spots surface early."],
            },
            { k: "h3", t: "Three Hyderabad Learner Paths" },
            {
                k: "note",
                r: ["Read these stories as illustrations."],
            },
            {
                k: "ul",
                items: [
                    [k("A QA engineer in Kondapur:"), " joins the weekday batch, then builds an evaluation suite for a support chatbot. Her target becomes an AI automation role at a product firm."],
                    [k("A pharmacovigilance associate in Kukatpally:"), " picks the weekend batch because of shift work. Later, his capstone follows the Clinical Discharge Assistant brief, with strict masking."],
                    [k("A cloud operations engineer from Uppal:"), " moves fast through Module 1, so he starts an AI Co-Lab brief early. Finally, he aims for an LLMOps role on deployment and cost."],
                ],
            },
            { k: "h3", t: "A Pre-Enrolment Checklist for Hyderabad Learners" },
            {
                k: "ul",
                items: [
                    ["Check your shift pattern first, because US-facing night shifts usually point to the weekend batch."],
                    ["Block 8-10 hours a week for nine months, and tell your manager about release weeks in advance."],
                    ["Take the 10-minute skill-gap test, then compare the result with two or three real Hyderabad job posts."],
                    ["Ask about the scholarship (up to 25%) and the EMI plans before you pick a start date."],
                    ["Decide whether you want lab time at HITEC City, or whether online alone suits you better."],
                    ["Finally, choose a capstone domain early, especially if you come from pharma, insurance or banking."],
                ],
            },
            { k: "h3", t: "Where Hyderabad Learners Join From" },
            {
                k: "ul",
                items: [
                    [k("West IT corridor:"), " Gachibowli, Madhapur, Kondapur, Nanakramguda and the Financial District. The HITEC City lab is your nearest site."],
                    [k("North-west:"), " Kukatpally, KPHB, Miyapur, Nizampet and Bachupally. The KPHB centre is the easy place to meet a counsellor."],
                    [k("Central and Secunderabad:"), " Ameerpet, Begumpet, Banjara Hills and Secunderabad, a metro ride from either site with a change at Ameerpet."],
                    [k("East and south:"), " Uppal, LB Nagar, Dilsukhnagar and Shamshabad. Most people here study fully online and visit only for capstone work."],
                ],
            },
            {
                k: "p",
                r: ["Outside the city, learners from Warangal, Karimnagar or Vijayawada also join the same live batches. So a trip to Hyderabad is never required."],
            },
            {
                k: "note",
                r: ["Numbers in this Hyderabad section come from LinkedIn, Anarock, JLL, Zinnov, company releases and news reports read in December 2026. They describe local hiring, never what Learnbay learners achieved."],
            },
        ],
    },
    modes: {
        h3: "AI Classes in Hyderabad: Evenings, Weekends or the Lab",
        intro: "Both batches teach the same modules with the same mentor pool. Choose by your shift pattern; the content does not change.",
        weekday: ["Roughly 10 live hours across four evenings", "1:1 doubt clearing with a mentor", "Missed a week? The 3-year Flexi Pass puts you in a later batch"],
        weekend: ["Two four-hour mornings, Saturday and Sunday", "Startup briefs through AI Co-Lab", "Bring your own project idea, guided by a mentor"],
        third: ["Optional, on top of the live online classes", "Counselling visits at our KPHB centre in Kukatpally"],
    },
    join: {
        h2: "Four Steps to Enrol from Hyderabad",
        steps: [
            [k("Book a demo:"), " watch a class as it happens, then talk through fees, EMI options and batch hours with a counsellor, over the phone or in person at KPHB."],
            [k("Try the 10-minute skill-gap test:"), " it scores your current skills against the AI role you have in mind."],
            [k("Share your profile:"), " a counsellor turns your experience into a study plan and confirms any scholarship, up to 25% of the fee."],
            [k("Reserve your seat:"), " choose weekday nights or weekend mornings, then pay ₹1,59,000 + GST upfront, or split it into no-cost EMIs from ₹7,999 a month."],
        ],
        hours: "Weekday learners meet four evenings, Monday through Thursday, from 8:00 PM until 10:30 PM IST. Weekend learners meet Saturday and Sunday from 8:00 AM until noon IST. Projects need extra hours each week.",
    },
    why: {
        h2: "What Learnbay's AI Training in Hyderabad Adds",
        intro: [
            [
                "Hiring managers in the city's GCCs ask to see working systems. So Learnbay's ",
                k("AI training in Hyderabad"),
                " closes every module with a project, and a mentor signs it off before you move on.",
            ],
            [
                "You build projects in small groups, and each group has its own project mentor. Not getting on with a mentor's approach? Ask the team, and they can assign someone else.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Built, not watched", body: "Capstones set in real businesses, plus AI Co-Lab projects with 30+ AI startups." },
            { icon: "layers", title: "Today's AI stack", body: "Prompting, RAG, agents with MCP, and LLMOps on the Azure and AWS clouds." },
            { icon: "users", title: "Mentors in the room", body: "Every class is taught live, with 1:1 doubt sessions when you are stuck." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Switch batches or repeat a module any time over three years." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "Plus portfolio reviews, mock rounds and referrals." },
            { icon: "award", title: "IBM, Microsoft and IIT Patna", body: "Three recognised certificates and one for your capstone." },
        ],
        whoH3: "Who Joins the Hyderabad AI Batches?",
        who: [
            { icon: "cpu", title: "IT and GCC staff", body: "Developers, QA, support and data engineers adding AI to their role." },
            { icon: "briefcase", title: "Non-IT professionals", body: "Pharma, banking, operations or HR: your domain knowledge is the advantage." },
            { icon: "brain", title: "Fresh graduates", body: "No coding yet? Python starts at lesson one, and beginners get extra mentor hours." },
        ],
        whoMore: [
            "Already ship code and want to put AI into client systems? Look at the ",
            link("Forward Deployed Engineer course in Hyderabad", FDE_HYD),
            ". Want a deeper focus on models and statistics? Try the ",
            link("Machine Learning Course in Hyderabad", ML_HYD),
            ".",
        ],
        fitH3: "Is This Hyderabad AI Program Right for You?",
        fit: {
            yes: ["You want to move into AI, whatever your degree", "You can set aside 8-10 hours weekly", "You would rather build than memorise", "You want proof of skill beyond a certificate"],
            no: ["You are hoping for a job within 90 days", "You only want pre-recorded lessons", "Regular project deadlines would not fit your schedule"],
        },
        vsH3: "Learnbay, Recorded Courses or a Two-Year Degree?",
    },
    domain: {
        h2: "Add a Domain to Your AI and ML Course in Hyderabad",
        intro: [
            "Hyderabad's GCCs span banking, pharma and manufacturing, so domain depth matters here. If you have 4+ years in one industry, a matching elective in this ",
            k("AI and ML course in Hyderabad"),
            " helps recruiters place you. Your mentor helps you pick.",
        ],
    },
    cert: { h2: "Artificial Intelligence Certification: IBM, Microsoft, IIT Patna", lead: "On completion you hold certificates from three names hiring teams already know:" },
    syllabus: {
        h2: "AI ML Course in Hyderabad: The 2027 Syllabus",
        intro: "Seven modules span 400+ live hours: Python first, then machine learning, deep learning, generative AI, agents, deployment and responsible AI. Tap any module for its chapters.",
        bodies: [
            "Three days to set up your tools and name the AI role, in a GCC or a product team, you are aiming for.",
            "Python from first loops to OOP and regex, then Pandas and Seaborn on the tables Hyderabad analysts already handle.",
            "Regression, classification, deep learning and NLP basics up to BERT: the groundwork GCC interviewers probe before any GenAI question.",
            "Prompting, Hugging Face, RAG, fine-tuning, diffusion models and Azure OpenAI, aimed at the document-heavy work of pharma and banking.",
            "Agents in AutoGen, CrewAI and LangGraph, linked through MCP, with no-code builders, AWS Bedrock and agent safety covered.",
            "Versioning, containers, inference serving and monitoring, so an assistant keeps running, and stays affordable, after the demo.",
            "Guardrails, human sign-off and audit-ready governance: the checks that banks and drug makers expect before launch.",
        ],
    },
    genai: {
        h2: "Where Generative AI and AI Agents Fit In",
        body: [
            [
                "This module is about working with large language models like GPT, LLaMA and Claude: prompt design, retrieval-augmented generation over your own documents with a vector database, LoRA and QLoRA fine-tuning, and app building in LangChain, LlamaIndex and Azure OpenAI.",
            ],
            [
                "Next, the agentic AI module goes beyond one-off prompts: you build agents that plan, call tools and pass work between themselves, using LangGraph, CrewAI, AutoGen and MCP. New to the idea? Start with ",
                link("our guide to agentic AI", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
            [
                "In Hyderabad terms, picture a clinical research team. One agent pulls the relevant study documents, a second drafts a summary, and a reviewer signs off before anything leaves the building. You build workflows of that shape in class.",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use in the Hyderabad Batches", lead: "tools and libraries you will touch, starting with NumPy and Pandas and ending with agent stacks hosted on AWS and Azure." },
    placement: {
        h2: "Placement Support for Hyderabad AI Learners",
        lead: ["Career help starts while you are still in class. Every learner in the ", k("artificial intelligence course in Hyderabad"), " gets:"],
        bullets: ["Assured AI job interviews", "CV and project portfolio reviewed by mentors", "Mock interviews modelled on real MNC and GCC rounds", "Referrals across 350+ hiring partners"],
        jobsH2: "AI Jobs You Can Apply For in Hyderabad",
        jobsLead: ["Graduates of the program target roles such as:"],
        market: [
            {
                k: "p",
                r: [
                    "Many of these openings sit in the western IT corridor. In February 2026 UBS launched a new centre in Gachibowli; it expects to add about 3,000 people within two years, with AI among the areas it will expand (",
                    src("Analytics India Magazine, Feb 2026", UBS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Pharma is also hiring for AI. Eli Lilly's Gachibowli centre focuses on AI, automation and cloud, and plans to grow to 1,500 people (",
                    src("Indian Pharma Post, Aug 2025", LILLY),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "These are company announcements, not Learnbay placements. For the roles growing fastest nationally, see ",
                    link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
                    ".",
                ],
            },
        ],
        salaryH3: "AI Engineer Salary in Hyderabad and India",
        salaryLead: [
            "Taggd's 2026 city table puts mid-level AI engineers in Hyderabad at ₹12-28 LPA. Its national bands by role (",
            src("Taggd, Apr 2026", TAGGD),
            ") are below:",
        ],
        salaryNote: ["Freshers usually start below these bands. Treat every figure here as a market benchmark rather than a Learnbay result; your offer depends on skills, experience and employer."],
    },
    projects: {
        h2: "Hands-On AI Projects in the Program",
        intro: "Capstones start from a business problem, pull in skills from several modules and finish with a measurable result you can defend in an interview.",
        // audit pass, 10 Dec 2026: the briefs that match Hyderabad's hiring, shown in full. 2 Clinical Discharge Assistant
        // (pharma and life sciences: Sanofi, Eli Lilly, Syneos Health), 1 Claims Triage & Fraud Agent (insurance GCCs: Zurich,
        // The Hartford; chosen over Contract Review Agent because no Hyderabad consulting source could be confirmed today),
        // 6 Production LLMOps Platform (GCC and product engineering: the Experian GenAI post, HyperVault AI data centre)
        pick: [2, 1, 6],
        demand: {
            h3: "AI Projects Hyderabad Employers Hire For",
            lead: [
                "Hyderabad's AI hiring leans on pharma, insurance, banking and payments capability centres. So this page opens the three project briefs above in full, and the table links each local industry to work you do in the program.",
            ],
            caption: "Hyderabad industries, employers with AI plans, and the matching program work (company announcements and job posts, not Learnbay placements)",
            head: ["Local industry", "Who hires in Hyderabad", "What you build in the program"],
            rows: [
                [
                    "Pharma and life sciences",
                    ["Sanofi: hub scaling to nearly 4,500 people, with work across AI, digital health and intelligent automation (", src("Indian Pharma Post, Feb 2026", SANOFI), ")"],
                    "Clinical Discharge Assistant, plus Module 6 on guardrails and human sign-off",
                ],
                [
                    "Insurance capability centres",
                    [
                        "Zurich: new centre recruiting in data and AI (",
                        src("PR Newswire, Apr 2026", ZURICH),
                        "); The Hartford: 160,000 sq ft Financial District centre for digital, engineering and AI work (",
                        src("BizzBuzz, Feb 2026", HARTFORD),
                        ")",
                    ],
                    "Claims Triage & Fraud Agent",
                ],
                [
                    "Banking and wealth",
                    ["UBS, Gachibowli: close to 3,000 staff within two years, with AI named as an area to expand (", src("Analytics India Magazine, Feb 2026", UBS), ")"],
                    "Loan Underwriting Copilot, with the BFSI domain elective",
                ],
                [
                    "Payments software",
                    ["InvoiceCloud: India team past 200 in 14 months, more than a dozen AI agents, AI for fraud and failed-payment detection (", src("Analytics India Magazine, Apr 2026", INVOICECLOUD), ")"],
                    "Real-Time Fraud Explainer",
                ],
                [
                    "Product and data platforms",
                    ["Experian: a Hyderabad Gen AI Engineer post asked for RAG, tool calling, LLMOps pipelines, AWS Bedrock and LLM evaluation (", src("Experian careers, listing now closed", EXPERIAN), ")"],
                    "Production LLMOps Platform, built in Module 5",
                ],
                [
                    "AI infrastructure",
                    ["HyperVault, a TCS subsidiary: an AI data centre campus of up to 1 GW in the city (", src("Deccan Chronicle, Dec 2026", DC_AI), ")"],
                    "Module 5 work on model serving, monitoring and token cost",
                ],
            ],
            source: [
                "Read 10 Dec 2026: Sanofi (",
                src("17 Feb 2026", SANOFI),
                ", ",
                src("roles", SANOFI_PM),
                "), Zurich (",
                src("28 Apr 2026", ZURICH),
                "), The Hartford (",
                src("24 Feb 2026", HARTFORD),
                "), UBS (",
                src("11 Feb 2026", UBS),
                "), InvoiceCloud (",
                src("2 Apr 2026", INVOICECLOUD),
                "), Experian (",
                src("closed listing", EXPERIAN),
                "), HyperVault (",
                src("5 Dec 2026", DC_AI),
                "). These are employer plans, not Learnbay placements.",
            ],
        },
    },
    centre: {
        h2: "AI Institute in Hyderabad: HITEC City Lab and KPHB Centre",
        body: [
            ["Learnbay has two addresses in the city. Face-to-face project sessions run at the ", k("HITEC City lab"), ", near Cyber Towers."],
            [
                "Prefer to discuss fees or batches in person first? Visit our ",
                k("KPHB counselling centre"),
                ": Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally, Hyderabad 500085. It is open until 9:00 PM; book a slot before you go.",
            ],
            ["Lab sessions are optional. Classes, reviews and mock interviews all run live online, so a learner in Secunderabad or Shamshabad gets the same course."],
            ["The lab is most useful when a capstone needs a whiteboard and a mentor beside you; online classes carry on as usual that week. The KPHB centre, in contrast, suits a first conversation about fees, EMI or a scholarship."],
        ],
    },
    guidesIntro: "Choosing between Hyderabad institutes, or planning a move from a GCC support desk into AI? Start with these reads on course choice, AI jobs and what interview panels look for.",
    faq: [
        {
            q: "What is the cost of an AI course in Hyderabad?",
            a: "Mentor-led AI programs with projects and placement help usually cost ₹1-3 lakh. Learnbay's is ₹1,59,000 + 18% GST, payable as no-cost EMI from ₹7,999 a month, or as a zero-interest loan backed by Aadhaar, PAN and three recent payslips. Scholarships reach 25%.",
        },
        {
            q: "Where is Learnbay's AI centre in Hyderabad?",
            a: "Lab sessions run at our HITEC City lab in HUDA Techno Enclave (C9WH+W92, 500081), near Cyber Towers. Counselling happens at our KPHB centre, Level 3, NSL Centrum Mall, opposite Forum Mall, Kukatpally. Book a slot first.",
        },
        {
            q: "Can I attend AI classes offline in Hyderabad?",
            a: "Partly. Teaching happens live online, so theory sessions are joined from home or office. For project work, however, you can add optional face-to-face sessions with mentors at the HITEC City lab.",
        },
        {
            q: "Are there weekend AI classes in Hyderabad?",
            a: "Yes. A weekend batch meets live online each Saturday and Sunday morning, from 8:00 AM until noon IST. So it suits people whose weekday shifts in Hyderabad's GCCs run late.",
        },
        {
            q: "Which companies hire AI engineers in Hyderabad?",
            a: "Global capability centres lead. UBS expects about 3,000 hires in Gachibowli, AI included (Analytics India Magazine, February 2026). Eli Lilly's Gachibowli centre works on AI, automation and cloud (Indian Pharma Post, August 2025). Overall, the city holds 12.5% of India's AI openings (CBRE).",
        },
        {
            q: "What is the AI engineer salary in Hyderabad?",
            a: "Taggd's April 2026 city table places mid-level AI engineers in Hyderabad at roughly ₹12-28 LPA, behind only Bengaluru. Freshers usually start lower, so read these as market figures, not Learnbay outcomes.",
        },
        {
            q: "Which metro station is nearest to Learnbay in Hyderabad?",
            a: "For the HITEC City lab, use HITEC City station on the Blue Line. For the KPHB counselling centre in NSL Centrum Mall, KPHB Colony on the Red Line is the closest stop. The two lines meet at Ameerpet if you need to change.",
        },
        {
            q: "Is AI hiring in Hyderabad limited to IT companies?",
            a: "No. Banks, drug makers and clinical research firms are building AI teams too, among them UBS and Eli Lilly in Gachibowli and Syneos Health, whose centre has 700+ staff. Insurers such as Zurich and The Hartford also opened Hyderabad technology centres in 2026 with AI in their remit.",
        },
        {
            q: "Is the AI course useful for pharma professionals in Hyderabad?",
            a: "Yes. Hyderabad's drug makers are building AI teams, and Sanofi, for instance, is scaling its hub here to nearly 4,500 people (Indian Pharma Post, February 2026). The course adds Python, RAG and agents to your domain knowledge, and Module 6 covers the guardrails pharma reviewers expect.",
        },
        {
            q: "Do Hyderabad GenAI job posts ask for skills this course teaches?",
            a: "Mostly, yes. For example, an Experian Gen AI Engineer post in Hyderabad asked for RAG, tool calling, LLMOps pipelines, AWS Bedrock and LLM evaluation, all taught in Modules 3 to 5. However, it also named SageMaker, which is not on the class tool list.",
        },
    ],
    faqLabel: "AI Course in Hyderabad",
    faqSub: "Hyderabad answers: the HITEC City lab, KPHB counselling, fees, weekend batches and the local AI job market",
    courseDescription: "Live AI course for Hyderabad learners from IT and non-IT backgrounds: 9 months and 400+ hours of Python, machine learning, generative AI, RAG, AI agents and LLMOps through mentor-reviewed projects, optional classroom labs at HITEC City, certificates from IBM, Microsoft and IIT Patna, and job placement assistance.",
    closing: {
        title: "Not sure where you stand? Take the 10-minute AI skill-gap test.",
        body: "See how your current skills compare with AI roles hiring in Hyderabad. Rather talk it through? WhatsApp or call us, or visit the KPHB centre.",
        related: [
            "Comparing programs? See ",
            link("how AI courses across India compare", "/blogs/best-ai-courses-in-india-compared"),
            ", read the ",
            link("AI course in India FAQ", `${AI_INDIA}#FAQ`),
            ", or for client-facing AI roles, the ",
            link("best FDE courses in Hyderabad", FDE_BLOG_HYD),
            ". Prefer analytics? There is also a ",
            link("Data Science Course in Hyderabad", DS_HYD),
            ".",
        ],
    },
    areasLede: "Learners across Hyderabad, Secunderabad and Cyberabad join the AI classes live online, with optional lab sessions at HITEC City.",
    sources: [
        `${CBRE} | CBRE Research: Hyderabad 12.5% of India's AI job openings, fourth after Bengaluru, Delhi NCR, Mumbai (published by Business Today on 18 Feb 2026) | checked 9 Dec 2026`,
        `${GCC} | FICCI-Anarock: ~515 GCCs (Mar 2026), 3 lakh+ employed, ~20% of India's GCCs, 50-70 more within a year (People Matters, 14 Sep 2026) | read 9 Dec 2026`,
        `${UBS} | UBS centre in Gachibowli: about 3,000 people to be added in two years, AI among growth areas (Analytics India Magazine, 11 Feb 2026) | read 9 Dec 2026`,
        `${LILLY} | Eli Lilly centre in Gachibowli: focus on AI, automation and cloud; headcount to reach 1,500 (Indian Pharma Post, published 5 Aug 2025) | read 9 Dec 2026`,
        `${TAGGD} | Hyderabad mid-level AI engineers ₹12-28 LPA in the city table, second-highest; national bands by role (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
        "https://en.wikipedia.org/wiki/HITEC_City_metro_station | HITEC City metro station: Blue Line, near Cyber Towers, 17.4489 N 78.3831 E | read 9 Dec 2026",
        `${LINKEDIN} | LinkedIn AI Labor Market Report 2026: India AI hiring +59.5%, Hyderabad AI engineering hiring +51%+, Vijayawada +45.5%+; skills in demand (Telangana Today, 25 Apr 2026) | read 9 Dec 2026`,
        `${ANAROCK} | Hyderabad H1 2026 GCC leasing 3.1 mn sq ft (+68% YoY), 16% of India's GCC leasing (Anarock, 10 Aug 2026) | read 9 Dec 2026`,
        `${DC_AI} | Global AI City with GPU hardware, Telangana AI Innovation Hub, HyperVault (TCS) AI data centre up to 1 GW, IT exports ₹3.97 lakh crore 2025-26, Industrial 2.0 policy due 7 Dec (Deccan Chronicle, 5 Dec 2026) | read 9 Dec 2026`,
        `${SYNEOS} | Syneos Health centre: 137,000 sq ft, 700+ staff, AI teams (Analytics India Magazine, 24 Sep 2026) | facts first read 7 Dec 2026 for the FDE page, reused 9 Dec 2026`,
        `${SPLASHBI} | SplashBI centre: 275 seats, $100 mn+ over 5-7 years, AI teams (YourStory, 9 Nov 2026) | facts first read 7 Dec 2026 for the FDE page, reused 9 Dec 2026`,
        `${JLL} | JLL Financial District centre: 1.2 lakh sq ft, ~1,600 staff in two years, AI-enabled workflows (Deccan Chronicle, 6 Aug 2026) | facts first read 7 Dec 2026 for the FDE page, reused 9 Dec 2026`,
        `${JLL_LS} | GCCs of 9 of the top 18 pharma, biotech and medtech firms; Genome Valley 300 acres, 200+ firms (JLL, 21 Nov 2025) | facts first read 7 Dec 2026 for the FDE page, reused 9 Dec 2026`,
        `${METRO} | Red Line Miyapur-LB Nagar (KPHB Colony, Kukatpally on its map), Blue Line Nagole-Raidurg (HITEC City), lines meet at Ameerpet (Wikipedia) | read 9 Dec 2026`,
        `${SANOFI} | Sanofi Hyderabad hub: capacity from ~2,600 to nearly 4,500; AI, digital health, intelligent automation, R&D, medical affairs; multi-hundred-million-dollar investment (Indian Pharma Post, 17 Feb 2026) | read 10 Dec 2026`,
        `${SANOFI_PM} | Sanofi hiring: R&D, artificial intelligence and data innovation, data analytics, medical affairs; €400 mn India GCC commitment (2024) (People Matters, 17 Feb 2026) | read 10 Dec 2026`,
        `${ZURICH} | Zurich GCC in Hyderabad: recruits cloud and platform engineering, data and AI, app development, cybersecurity; AI-enabled ways of working from day one (PR Newswire, 28 Apr 2026) | read 10 Dec 2026`,
        `${HARTFORD} | The Hartford: 160,000 sq ft Global Technology Centre, Financial District, first India presence, digital, engineering and AI; up to nearly 1,200 employees (BizzBuzz, 24 Feb 2026) | read 10 Dec 2026`,
        `${INVOICECLOUD} | InvoiceCloud: Hyderabad over Bengaluru (2024); India team 200+ in 14 months, ~70% engineering; 12+ AI agents; fraud and failed-payment detection, AI reconciliation (Analytics India Magazine, 2 Apr 2026) | read 10 Dec 2026`,
        `${EXPERIAN} | Experian Gen AI Engineer, Hyderabad (hybrid; listing expired, no date shown): LLMs, RAG with vector stores, tool calling and agentic patterns, MLOps/LLMOps pipelines, AWS Bedrock and SageMaker, LLM evaluation | read 10 Dec 2026`,
        `${SKILLWALL} | Zinnov: Hyderabad leads in digital engineering, cybersecurity, data platforms, cloud ops, life sciences; GCC stuck near 300 of 600-700 planned roles; niche candidates asked 2-3x pay; talent moved from Bengaluru; tech shifts every 12-18 months (Analytics India Magazine, 12 Nov 2025) | read 10 Dec 2026`,
        `${UBS} | re-read for the projects-in-demand table: close to 3,000 staff within two years, AI named (Analytics India Magazine, 11 Feb 2026) | read 10 Dec 2026`,
        `${DC_AI} | re-read for the projects-in-demand table: HyperVault AI data centre campus up to 1 GW (Deccan Chronicle, 5 Dec 2026) | read 10 Dec 2026`,
    ],
};
export const applyHyderabadAi = (d) => buildCourseCity(d, AI_COURSE, C, COPY);
