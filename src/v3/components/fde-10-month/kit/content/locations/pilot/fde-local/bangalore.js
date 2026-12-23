import { ASSET } from "@/v3/lib/asset";
// Private copy for the FDE Career Transition page (22 Dec 2026), from src/content/locations/pilot/fde-local/bangalore.ts: this branch's own copy serves its other pages unchanged.
import { k, link, src } from "@/v3/content/locations/pilot/fde-pack/types";
/**
 * Bangalore FDE page: local market copy, PAA-style questions and sources (researched and read on 7 Dec 2026).
 * Facts here are new to the page: bangalore-fde.ts already cites Indeed via AIM (19x postings), AIM Jul 2026 (TCS,
 * Infosys, LTIMindtree, Cognizant; TeamLease pay bands), Glassdoor (about ₹12 LPA) and Anthropic's Bengaluru office,
 * so none of those are repeated. Left out (not verifiable at a readable source): a Bengaluru-only Glassdoor FDE
 * salary, Hosur headcounts, and micro-market figures for Whitefield, Electronic City, Manyata or Hebbal.
 */
const FDE_PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
const AI_BANGALORE = "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore";
// market sources, each read on 7 Dec 2026
const ZINNOV = "https://zinnov.com/centers-of-excellence/5-reasons-why-bengaluru-is-top-choice-for-your-next-gcc-setup-blog/";
const YS_KDEM = "https://yourstory.com/2026/11/karnataka-accounts-for-51-of-indias-gccs-says-new-report";
const AIM_KDEM = "https://analyticsindiamag.com/ai-news/karnataka-hosts-nearly-half-of-indias-ai-centres-of-excellence-zinnov-kdem-report-says";
const JLL = "https://www.jll.com/en-in/newsroom/indias-office-gross-leasing-hits-a-record";
const COLLIERS = "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html";
const YS_SEMI = "https://yourstory.com/2026/11/karnataka-global-hub-frontier-technologies-dk-shivakumar";
const AIM_POLICY = "https://analyticsindiamag.com/ai-news-updates/karnataka-brings-gcc-policy-aims-to-create-3-5-lakh-jobs-by-2029";
const AIM_SARVAM = "https://analyticsindiamag.com/ai-news/sarvam-ai-opens-hiring-for-forward-deployed-engineers";
// job listings located in Bengaluru, read 7 Dec 2026 (several already closed)
const JOB_WEEKDAY = `${ASSET}/images/job-posts/apply-weekday-1-jobs-view-md.webp`;
const JOB_SARVAM = `${ASSET}/images/job-posts/jobs-companies-sarvam-ai-2-jobs-forward-deployed-engineer.webp`;
const JOB_HANDSHAKE = `${ASSET}/images/job-posts/jobs-companies-joinhandshake-com-jobs-forward-deployed-engineer-i.webp`;
const JOB_GOOGLE_GENAI = `${ASSET}/images/job-posts/jobs-companies-google-24698-jobs-forward-deployed-engineer-genai-google-clo.webp`;
const JOB_GOOGLE_CAAI = `${ASSET}/images/job-posts/jobs-companies-google-24698-jobs-forward-deployed-engineer-cloud-applied-ai.webp`;
const JOB_NEURON7 = `${ASSET}/images/job-posts/jobs-neuron7.webp`;
const JOB_GUSHWORK = `${ASSET}/images/job-posts/jobs-gushwork.webp`;
const JOB_SPRINTO = `${ASSET}/images/job-posts/jobs-companies-sprinto-2-jobs-forward-deployment-engineer.webp`;
export const LOCAL = {
    city: "Bangalore",
    market: [
        { k: "h2", t: "Who Hires FDEs in and Around Bengaluru: GCCs, AI Startups and Chip Design" },
        {
            k: "p",
            r: [
                "Demand for forward deployed engineers in Bengaluru comes from several kinds of employer at once. Global capability centres, AI product startups, SaaS firms, banks and chip-design houses all need someone who can ",
                link("carry an AI system into a client's live environment", "/blogs/what-is-a-forward-deployed-engineer"),
                " and keep it there, whatever the job title says.",
            ],
        },
        {
            k: "p",
            r: [
                "The GCC base is the deepest in the country. Bengaluru holds 1,080 of India's 3,728 GCC units and employs 34% of the 2.36 million people who work in them, with 320+ units run by Global 2000 companies and 280+ by mid-market firms (",
                src("Zinnov, Jul 2026, on Nasscom-Zinnov FY26 data", ZINNOV),
                "). Counted by state, a Zinnov and KDEM study released at the Bengaluru Tech Summit puts 1,088 GCCs in Karnataka, 51% of the national total, with 111,000 AI and ML professionals on their rolls (",
                src("YourStory, Nov 2026", YS_KDEM),
                ").",
            ],
        },
        {
            k: "p",
            r: [
                "These centres now build AI, not just run support. In 2026, AI skills showed up in 13.6% of GCC job postings in Bengaluru, against 9.8% at the same companies' offices elsewhere in India, and the city carried 44% of India's senior AI leadership postings inside GCCs (",
                src("YourStory, Nov 2026", YS_KDEM),
                "). Karnataka also runs more than 120 AI and ML centres of excellence, roughly one in three working on generative or agentic AI, and between 2024 and 2026 the share of AI postings naming LangChain grew 7.8 times (",
                src("Analytics India Magazine, Nov 2026", AIM_KDEM),
                ").",
            ],
        },
        {
            k: "p",
            r: [
                "Office demand shows where this work sits. Bengaluru leased 17.11 million sq ft of office space from January to September 2026, a 28% share of India's total, while GCCs took 42.9% of all leasing nationally (",
                src("JLL, Oct 2026", JLL),
                "). Colliers names the Outer Ring Road, Whitefield and North Bengaluru as the city's key GCC hubs (",
                src("Colliers via NBM&CW, Jul 2026", COLLIERS),
                ").",
            ],
        },
        {
            k: "table",
            caption: "Where FDE-style roles come from in and around Bengaluru (market data, not Learnbay hiring partners)",
            head: ["Employer group", "What the data shows", "Likely FDE work", "Source"],
            rows: [
                ["Global capability centres", "1,080 GCC units in Bengaluru; AI skills in 13.6% of their local postings", "Rolling shared AI platforms out to business units of the parent company", [src("Zinnov, Jul 2026", ZINNOV), ", ", src("YourStory, Nov 2026", YS_KDEM)]],
                ["AI centres of excellence", "120+ in Karnataka, about a third on generative or agentic AI; fields include finance, retail, telecom and healthcare", "Moving agent and RAG pilots into production services", [src("Analytics India Magazine, Nov 2026", AIM_KDEM)]],
                ["Semiconductors", "3 of every 5 engineers in India's semiconductor capability centres work in Bengaluru; Karnataka has 100+ fabless chip firms", "Internal AI tools and data pipelines for design and engineering teams", [src("YourStory, Nov 2026", YS_SEMI)]],
                ["AI product startups", "Karnataka hosts over 29% of India's AI startups; Sarvam AI, for one, is hiring FDEs for clients such as Tata Capital, SBI Life, CRED, IDFC and LIC", "Configuring, integrating and evaluating the product inside an enterprise client", [src("YourStory, Nov 2026", YS_KDEM), ", ", src("Analytics India Magazine, Jul 2026", AIM_SARVAM)]],
                ["Banking and fintech", "BFSI took 25.3% of India's office leasing in Q3 2026, close behind technology at 25.6%", "Assistants and voice agents built under strict data and audit rules", [src("JLL, Oct 2026", JLL)]],
                ["Beyond Bengaluru", "Karnataka's GCC policy targets 500 new GCCs and 3.5 lakh jobs by 2029, naming Mysuru, Mangaluru and Tumakuru for new centres", "Future GCC roles in Karnataka cities outside the capital", [src("Analytics India Magazine, Nov 2024", AIM_POLICY)]],
            ],
        },
        { k: "h3", t: "What Bengaluru FDE Job Listings Ask For" },
        {
            k: "p",
            r: [
                "On 7 December 2026 we read eight forward deployed listings located in Bengaluru, posted during 2026 and several already closed: investor job boards (",
                src("Sarvam AI", JOB_SARVAM),
                ", ",
                src("Handshake", JOB_HANDSHAKE),
                ", ",
                src("Sprinto", JOB_SPRINTO),
                "), AnitaB.org (",
                src("Google Cloud GenAI", JOB_GOOGLE_GENAI),
                ", ",
                src("Google Cloud Applied AI", JOB_GOOGLE_CAAI),
                "), Lever (",
                src("Neuron7", JOB_NEURON7),
                ", ",
                src("Gushwork", JOB_GUSHWORK),
                ") and Workable (",
                src("a Weekday AI client", JOB_WEEKDAY),
                "). The pattern across them:",
            ],
        },
        {
            k: "ul",
            items: [
                [k("Experience:"), " from 1-2 years at Gushwork and 2+ at Handshake and the Weekday client, up to 4+ preferred at Sarvam and 6+ at Neuron7; the middle of the range is 2-4 years."],
                [k("Languages:"), " Python in most posts, TypeScript and React at Handshake, and Java, Go or C# accepted by the Weekday client."],
                [k("Cloud:"), " any of AWS, GCP or Azure, with Vertex AI and BigQuery for the Google roles; Docker and Kubernetes appear as a plus."],
                [k("LLM stack:"), " RAG, tool use, context engineering and eval pipelines, with LangGraph, LlamaIndex, CrewAI or Google ADK, and MCP servers in one Google role."],
                [k("Client work:"), " embedding with enterprise customers, discovery calls, onboarding and training, and acting as their main technical contact."],
                [k("Work model:"), " mostly on site in Bengaluru, Neuron7 hybrid and Sprinto remote; Gushwork wants hours that overlap with US customers. Travel is rarely spelt out."],
                [k("Domains:"), " BFSI and public sector (Sarvam), service resolution (Neuron7), compliance (Sprinto) and small-business agents (Gushwork)."],
                [k("Stated pay:"), " only the Weekday client listing gives a band, ₹20-80 LPA for 2+ years. Read it alongside our ", link("India FDE salary guide", "/blogs/forward-deployed-engineer-salary-in-india"), "."],
            ],
        },
        {
            k: "p",
            r: [
                "Learnbay's 12-month ",
                link("forward deployed engineer course", FDE_PROGRAM),
                " trains for this profile in the order the ",
                link("FDE learning roadmap", "/blogs/forward-deployed-engineer-roadmap"),
                " sets out, with client-style projects from discovery to handover and extra startup briefs on ",
                link("AI Co-Lab", "/ai-co-lab"),
                ". Bengaluru learners join live online on weekday evenings or weekend mornings, or go hybrid, which adds hands-on project time at Learnbay's BTM Layout lab on the Outer Ring Road. Career support means referrals to Learnbay's 350+ hiring partners, never a guaranteed job; if AI is new to you, begin with the ",
                link("Bangalore AI course", AI_BANGALORE),
                ".",
            ],
        },
    ],
    faq: [
        {
            q: "Who is hiring forward deployed engineers in Bangalore right now?",
            a: "Bengaluru FDE listings we read on 7 December 2026 came from Sarvam AI, Google Cloud, Handshake, Neuron7, Gushwork and Sprinto, plus Weekday AI recruiting for an unnamed client. Several had already closed, so openings move quickly. GCCs are a second source: AI skills appeared in 13.6% of GCC job postings in Bengaluru in 2026 (Zinnov-KDEM, via YourStory). Learnbay's FDE course is built around the skills both kinds of employer list.",
        },
        {
            q: "What salary do FDE jobs in Bengaluru offer?",
            a: "Few Bengaluru listings publish pay. The one band we found, a Weekday AI client listing posted in September 2026 for an on-site Bengaluru role, quotes ₹20-80 LPA for 2+ years of experience. That wide range reflects how much the role varies by company and seniority. These are market figures, not Learnbay outcomes; our India FDE salary guide compares the main national sources.",
        },
        {
            q: "Are forward deployed engineer jobs in Bangalore on-site or remote?",
            a: "Mostly on site. Of eight Bengaluru listings read in December 2026, Gushwork, Handshake and the Weekday client asked for in-office work, Neuron7 was hybrid and Sprinto was remote. Gushwork also wanted working hours that overlap with US customers, and Sarvam's role embeds engineers in client environments. Check each listing's work model and time zone before you apply.",
        },
        {
            q: "How many GCCs are there in Bengaluru in 2026?",
            a: "It depends on how they are counted. Nasscom-Zinnov FY26 data puts 1,080 GCC units in Bengaluru, out of 3,728 in India, employing 34% of India's GCC workforce (Zinnov, July 2026). A separate Zinnov-KDEM study counts 1,088 GCCs across Karnataka, 51% of the national total (YourStory, November 2026). A unit is one city location, so one company can hold several units.",
        },
        {
            q: "Is Bengaluru the best city in India for AI jobs inside GCCs?",
            a: "On current data it leads clearly. Bengaluru carried 44% of India's senior AI leadership postings within GCCs in 2026, and Karnataka's GCCs employ 111,000 AI and ML professionals, 43% of the national figure (Zinnov-KDEM, via YourStory, November 2026). More than 120 AI and ML centres of excellence operate in the state, about a third on generative or agentic AI.",
        },
        {
            q: "Which programming language do I need for FDE jobs in Bangalore?",
            a: "Python, above all. Most Bengaluru FDE listings we read name it, and Sarvam asks for strong Python with RAG and agent frameworks. Handshake's role leans on TypeScript and React, and one recruiter listing accepts Java, Go or C#. Learnbay's FDE course teaches in Python and offers an optional bridge for Java, JavaScript, C# or Go developers.",
        },
        {
            q: "What job titles should I search besides forward deployed engineer in Bengaluru?",
            a: "Try forward deployment engineer (Sprinto), forward deployed software engineer (Sarvam AI's FDSE), and AI integration engineer, which Neuron7 uses as an alternate name for its senior FDE role. Applied AI engineer, AI deployment engineer and AI solutions engineer cover similar client-facing work. Read the duties rather than the title: the common thread is building, deploying and supporting AI for a customer.",
        },
        {
            q: "Can I prepare for an FDE role while working in Whitefield or Electronic City?",
            a: "Yes. Every Learnbay FDE class is live online, so your office location does not matter: weekday batches meet Monday to Thursday evenings (8:00-10:30 PM IST) and weekend batches meet Saturday and Sunday mornings (8:00 until noon IST). If you want in-person project time, the hybrid option adds sessions at the BTM Layout lab, and the 3-year Flexi Pass covers missed classes.",
        },
    ],
    sources: [
        `${ZINNOV} | Nasscom-Zinnov FY26E via Zinnov: Bengaluru 1,080 of 3,728 GCC units, 34% of 2.36 Mn GCC professionals, 320+ Global 2000 units, 280+ mid-market units (13 Jul 2026) | read 7 Dec 2026`,
        `${YS_KDEM} | Zinnov-KDEM "GCCs in Karnataka": 1,088 GCCs (51%), 111,000 AI/ML professionals (43%), Bengaluru 44% of senior AI leadership GCC postings, AI skills in 13.6% of Bengaluru GCC postings vs 9.8%, 120+ AI CoEs, 29%+ of India's AI startups (19 Nov 2026) | read 7 Dec 2026`,
        `${AIM_KDEM} | Zinnov-KDEM via AIM: 120+ AI/ML CoEs, one in three on GenAI/agentic AI, LangChain share of AI postings up 7.8x 2024-2026, CoE fields incl. finance, chip design, retail, telecom, healthcare (19 Nov 2026) | read 7 Dec 2026`,
        `${JLL} | JLL 9M 2026: India 61.06 mn sq ft, GCCs 26.2 mn sq ft (42.9%), Bengaluru 17.11 mn sq ft (28.0%), Q3 sector shares tech 25.6%, BFSI 25.3%, manufacturing 16.1% (26 Oct 2026) | read 7 Dec 2026`,
        `${COLLIERS} | Colliers via NBM&CW: ORR, Whitefield and North Bengaluru named as GCC hubs; GCC demand since 2021 by sector tech 39%, BFSI 22%, engineering and manufacturing 16% (24 Jul 2026) | read 7 Dec 2026`,
        `${YS_SEMI} | Bengaluru Tech Summit: 3 of 5 engineers in India's semiconductor capability centres in Bengaluru, 100+ fabless chip companies in Karnataka (17 Nov 2026) | read 7 Dec 2026`,
        `${AIM_POLICY} | Karnataka GCC policy: 500 new GCCs, 3.5 lakh jobs by 2029, Mysuru, Mangaluru and Tumakuru named under Beyond Bengaluru (19 Nov 2024, updated 29 Dec 2024) | read 7 Dec 2026`,
        `${AIM_SARVAM} | Sarvam AI hiring FDEs; clients Tata Capital, SBI Life, CRED, IDFC, LIC; skills LLMs, RAG, agent frameworks (8 Jul 2026) | read 7 Dec 2026`,
        `${JOB_WEEKDAY} | Weekday AI client FDE, Bengaluru on-site: 2+ yrs, Python/Java/TS/Go/C#, GCP/AWS/Azure, GenAI and agents, Rs 20-80 LPA (posted 29 Sep 2026) | read 7 Dec 2026`,
        `${JOB_SARVAM} | Sarvam AI FDE, Bengaluru: 4+ yrs preferred, Python, AWS/GCP, RAG, tool use, evals, LangGraph/LlamaIndex/Google ADK, client-embedded, BFSI/public sector a plus (posted 7 Jul 2026, closed) | read 7 Dec 2026`,
        `${JOB_HANDSHAKE} | Handshake FDE I, Bengaluru in-office: 2+ yrs, TypeScript/React, AWS/GCP, customer-facing (posted 24 Jul 2026, closed) | read 7 Dec 2026`,
        `${JOB_GOOGLE_GENAI} | Google Cloud FDE GenAI, Bengaluru/Mumbai/Gurugram: 3 yrs Python and ML, RAG, LangGraph/CrewAI, MCP, embeds with customers (2026, closed) | read 7 Dec 2026`,
        `${JOB_GOOGLE_CAAI} | Google Cloud FDE Applied AI, Bengaluru: 2 yrs software dev, Vertex AI/BigQuery, conversational agents, Global 1000 customers (2026, closed) | read 7 Dec 2026`,
        `${JOB_NEURON7} | Neuron7 Senior FDE, Bengaluru hybrid: 6+ yrs, Python, Azure/AWS/GCP, LLM/RAG, enterprise clients, Salesforce/ServiceNow/SAP, alt title Senior AI Integration Engineer (no date shown) | read 7 Dec 2026`,
        `${JOB_GUSHWORK} | Gushwork FDE, Bengaluru on-site: 1-2 yrs, AI agents, discovery calls, onboarding, US-hours overlap (no date shown) | read 7 Dec 2026`,
        `${JOB_SPRINTO} | Sprinto Forward Deployment Engineer, Bengaluru remote: LLM and agent workflows, discovery with security and IT owners, GRC domain (2026, closed) | read 7 Dec 2026`,
    ],
};
