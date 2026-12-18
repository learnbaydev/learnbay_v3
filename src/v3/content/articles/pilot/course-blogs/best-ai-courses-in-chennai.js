import { ASSET } from "@/v3/lib/asset";
import { LEADS, PARTNER_LOGOS } from "../comparison-blog-kit";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";

/**
 * /blogs/best-ai-courses-in-chennai (new, 9 Dec 2026; course-city plan, seo-plan/COURSE-CITY-BLOG-PLAN-2026-12-09.md).
 * A comparison of AI programs that teach in, or run batches for, Chennai. Template: components/article-copy (v2).
 *
 * Keyword split (Keyword Owners sheet, 9 Dec 2026): this blog owns "best ai courses in chennai" (170/month) and the
 * "top AI courses in Chennai" variant. The AI Chennai page owns "AI course / courses / training / institute / classes /
 * fees in Chennai" and is linked twice with its own anchor (overview foot and closing CTA). "Machine learning course in
 * Chennai" belongs to the ML Chennai page and is not targeted here (one navigation link in the panel only).
 *
 * Learnbay facts: src/content/locations/course-city/course-ai.ts (GenAI and Agentic AI Master Program: 9 months, 400+
 * live hours, ₹1,59,000 + GST, no-cost EMI from ₹7,999/month, 25 seats, 3-year Flexi Pass, IBM, Microsoft, IIT Patna
 * and capstone certificates, assured AI job interviews, 350+ hiring partners). Chennai centre: Apeejay Business Centre,
 * Haddows Road, Nungambakkam (optional classroom labs, counselling visits; FDE_CENTRES.chennai, read 4 Dec 2026).
 * Learnbay ratings as noted 4 Dec 2026 (fde-blog-kit) and the Chennai Google listing (4.5, 43 reviews, 4 Dec 2026).
 *
 * Competitors: each official page read on 9 Dec 2026.
 * - HCL GUVI, Intel and IITM Pravartak certified AI & ML program: guvi.in/mlp/artificial-intelligence-and-machine-learning
 * - IITM Pravartak + Emeritus, Advance Certificate Programme in AI, ML and Agentic AI: iitmpravartak.emeritus.org
 * - Great Lakes + Great Learning, PG Program in AI & ML (UT Austin): mygreatlearning.com (read in a browser; WebFetch
 *   got HTTP 403); Chennai campus and OMR office: greatlakes.edu.in/chennai/contact
 * - ExcelR, Gen AI and Agentic AI Course in Chennai (Kilpauk address on its 100-hour Chennai GenAI page)
 * - DataMites, Artificial Intelligence Engineer (Anna Nagar, Guindy, Perungudi)
 * - Imarticus, PG Program in Data Science and Analytics with GenAI (Aminjikarai)
 * - 360DigiTMG, AI course in Chennai (Nungambakkam)
 * - FITA Academy, Artificial Intelligence course (Velachery and six more branches)
 * - SLA Institute (Softlogic), Artificial Intelligence course (KK Nagar, Navalur)
 * Checked, not ranked: Besant Technologies (read), Boston Institute of Analytics (no street address found), Credo
 * Systemz (its AI pages refused automated reading on 9 Dec 2026, so nothing from them is stated as fact).
 * Added on 10 Dec 2026 (audit, AUDIT-FIX-BRIEF.md): upGrad AI Pro, Generative AI and Agentic AI, read that day at
 * upgrad.com/offline-centres/generative-ai-course-in-velachery-chennai/ (Porur centre address, 3 months, classroom,
 * no fee or hours shown, upGrad + IIIT Bangalore add-on certificate, results disclaimer). Competitor placement labels
 * are now attributed flatly rather than quoted; a cost-per-live-hour section and a depth-for-interviews section were
 * added; prose tightened for readability.
 *
 * Market sources read 9 Dec 2026: CBRE via Business Today (Feb 2026), Hyring (updated 27 Nov 2026), Taggd (21 Apr
 * 2026); the other market sources were read on 9 Dec 2026 for the AI Chennai page (ai-chennai.ts) and are reused here
 * in new words. They are market figures, never Learnbay outcomes.
 *
 * Uniqueness: written fresh against /blogs/best-forward-deployed-engineer-courses-in-chennai, /blogs/best-ai-courses-in-pune
 * and /blogs/best-ai-courses-in-delhi (and kept clear of the Hyderabad AI blog being written in parallel).
 */

const SLUG = "best-ai-courses-in-chennai";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/genai-and-agentic-ai-master-program";
const CITY = "/datascience/chennai/artificial-intelligence-ai-course-training-chennai";
const ML_CITY = "/datascience/chennai/machine-learning-course-training-in-chennai";
const DS_CITY = "/datascience/chennai/data-science-course-training-in-chennai";
const FDE_CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-chennai";
const FDE_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-chennai";
const INDIA_BLOG = "/blogs/best-ai-courses-in-india-compared";
const COVER = `${ASSET}/images/blog/best-ai-courses-in-chennai-cover-1200.webp`;
const READ = "9 December 2026";

/* ---------- sources ---------- */
// CBRE Research via Business Today, 18 Feb 2026: Chennai 6.4% of India's AI job postings, 64,500+ AI-tagged Naukri listings (read 9 Dec 2026)
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// Analytics India Magazine, 30 Sep 2026: more than 400 GCCs, over 2.1 lakh professionals in Chennai
const AIM_GCC = "https://analyticsindiamag.com/gcc/chennais-gcc-boom-is-getting-bigger-but-is-there-room-for-smaller-occupiers";
// foundit Insights Tracker via Business Today, 1 Jul 2026: Chennai 9% of India's GCC hiring
const BT_FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Quess via CXOToday, 5 Nov 2026: AI, data and cyber 30.3% of GCC tech demand; 38-42% talent gap
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
// Analytics India Magazine, 25 Feb 2026: embedUR edge AI centre in Chennai, room for 100 engineers
const AIM_EMBEDUR = "https://analyticsindiamag.com/ai-news/embedur-systems-launches-modelnova-edge-ai-hub-in-chennai";
// Analytics India Magazine, 23 Oct 2026: LTM BlueVerse Industrial AI Lab, Chennai
const AIM_LTM = "https://analyticsindiamag.com/ai-news/ltm-launches-blueverse-industrial-ai-lab-in-chennai";
// Business Today, 13 Jan 2026: Tamil Nadu and Sarvam AI, Sovereign AI Park, ₹10,000 crore initial, 1,000+ deep-tech jobs
const SARVAM = "https://www.businesstoday.in/amp/technology/story/tamil-nadu-sarvam-ai-sign-rs-10000-crore-mou-to-build-indias-first-sovereign-ai-park-to-create-1000-deep-tech-jobs-510689-2026-01-13";
// Analytics India Magazine, 5 Aug 2026: TN budget 2026-27, ₹398 crore to the AI, IT and Digital Services department
const TN_BUDGET = "https://analyticsindiamag.com/ai-news/ai-industrial-investment-skilling-get-big-push-in-tamil-nadu-budget-2026-27";
// BW People, 30 Nov 2026: FedEx Data and AI GCC office in Chennai
const BW_FEDEX = "https://www.bwpeople.in/article/fedex-opens-new-data-ai-gcc-office-in-chennai-635856";
// Internshala, updated 30 Jun 2026: AI engineer salary in Chennai ₹12.1-14 LPA
const INTERNSHALA = "https://internshala.com/blog/ai-engineer-salary-in-india/";
// Hyring India Salary Model 2026, updated 27 Nov 2026: Chennai AI engineer median ₹16.8 LPA; fresher ₹7.1-11.4 LPA, intermediate ₹11.4-28.6 LPA, senior ₹28.6-43.7 LPA
const HYRING = "https://hyring.com/jobseeker-toolkit/salary/ai-engineer-salary-in-chennai";
// Taggd, 21 Apr 2026: India bands by AI role; GenAI fresher roles ₹8-12 LPA; GCCs ₹10-18 LPA at entry
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";

/* ---------- official program pages, read 9 Dec 2026 ---------- */
const GUVI = "https://www.guvi.in/mlp/artificial-intelligence-and-machine-learning";
const IITM = "https://iitmpravartak.emeritus.org/advance-certificate-programme-in-ai-machine-learning-and-agentic-ai";
const IITM_PCP = "https://iitmpravartak.emeritus.org/professional-certificate-programme-in-generative-ai-and-ml";
const GL = "https://www.mygreatlearning.com/pg-program-artificial-intelligence-course";
const GL_CHENNAI = "https://www.greatlakes.edu.in/chennai/contact";
const EXCELR = "https://www.excelr.com/gen-ai-and-agentic-ai-course-in-chennai";
const EXCELR_GENAI = "https://www.excelr.com/generative-ai-course-training-in-chennai";
const DATAMITES = "https://datamites.com/artificial-intelligence-course-training-chennai/";
const IMARTICUS = "https://imarticus.org/postgraduate-program-in-data-science-analytics/";
const IMARTICUS_CHN = "https://imarticus.org/postgraduate-program-in-data-science-analytics-chennai/";
const D360 = "https://360digitmg.com/india/artificial-intelligence-ai-and-deep-learning-in-chennai";
const FITA = "https://www.fita.in/artificial-intelligence-course-in-chennai/";
const FITA_GENAI = "https://www.fita.in/generative-ai-course-in-chennai";
const SLA = "https://www.slainstitute.com/artificial-intelligence-course-in-chennai/";
const BESANT = "https://www.besanttechnologies.com/gen-ai-course-in-chennai";
const BIA = "https://bostoninstituteofanalytics.org/india/chennai/guindy/school-of-technology-ai/data-science-and-artificial-intelligence/";
const UPGRAD_CHN = "https://www.upgrad.com/offline-centres/generative-ai-course-in-velachery-chennai/";
const IITM_BS = "https://study.iitm.ac.in/ds/";
const NPTEL = "https://nptel.ac.in/";

const LB = {
    title: "Learnbay + IIT Patna + IBM: GenAI and Agentic AI Master Program",
    short: "Learnbay",
    provider: "Learnbay + IIT Patna + IBM",
    program: "GenAI and Agentic AI Master Program",
    page: PROGRAM,
    pageLabel: "learnbay.co",
    length: "9 months, 400+ live hours",
    fee: "₹1,59,000 + GST",
    total: "₹1,87,620 with 18% GST",
    feeSort: 159000,
    chennai: "Optional classroom labs at Nungambakkam (Haddows Road); classes live online",
    mode: "Live online, weekday evenings or weekend mornings; 25 seats a batch",
    cert: "IIT Patna, IBM, Microsoft, plus a capstone certificate",
    career: "Assured AI job interviews, 350+ hiring partners",
    careerWhat: "Assured AI job interviews, referrals across 350+ hiring partners, mock interviews, a rebuilt resume and a mentor-checked portfolio; the program states that no course can guarantee a job",
    grid: [
        "Yes: regression to BERT",
        "Yes: neural nets, NLP, Transformers",
        "Yes: multimodal and Graph RAG, with evaluation",
        "Yes: LoRA and QLoRA",
        "Yes: AutoGen, CrewAI, LangGraph",
        "Both, plus ACP",
        "Yes: a 1-month module",
        "Yes: a 2-week module",
    ],
    live: "400+ live hours over 9 months; weekday batch Monday to Thursday, 8:00 to 10:30 PM IST; weekend batch 8:00 AM to 12:00 PM IST",
    rating: "4.7 on Google (2,599); 4.5 on Course Report (165); 4.69 on SwitchUp (101); Chennai listing 4.5 on Google (43)",
    syllabus: "First, a 3-day induction maps your target role. Python for GenAI (1.5 months) then covers OOP, regex, NumPy, Pandas and plotting. Next, Foundation for GenAI (1 month) runs from regression to neural networks, attention and BERT.",
    edge: "Advanced Generative AI (2 months) covers prompting, Hugging Face, multimodal and Graph RAG with evaluation, and LoRA and QLoRA tuning. After that, Agentic AI (1.5 months) adds AutoGen, CrewAI, LangGraph, MCP, ACP, A2A and Bedrock agents.",
    check: "Nine months of live classes need a steady 8-10 hours a week. However, the 3-year Flexi Pass softens that: miss a module during a release crunch, and you rejoin it with a later batch.",
    suits: "Working professionals and graduates in Chennai who want ML, GenAI, agents and LLMOps in one live track",
};

const PICKS = [
    LB,
    {
        title: "HCL GUVI + IITM Pravartak + Intel: Advanced AI and ML Program",
        short: "HCL GUVI",
        provider: "HCL GUVI + IITM Pravartak + Intel",
        program: "Intel and IITM Pravartak Certified AI and ML Program",
        page: GUVI,
        pageLabel: "guvi.in",
        length: "9 months, 250+ live hours",
        fee: "₹1,79,999 incl. GST",
        total: "₹1,79,999",
        feeSort: 179999,
        chennai: "No Chennai street address on the page; incubated by IIT Madras, with a 2-day offline immersion with IITM Pravartak",
        mode: "Live online at weekends, recordings kept",
        cert: "HCL GUVI, Intel and IITM Pravartak",
        career: "Placement assistance, 1,000+ hiring partners",
        careerWhat: "Mock interviews, resume reviews and referrals to 1,000+ hiring partners, labelled placement assistance and placement guidance; no job guarantee is stated",
        grid: ["Yes: trees, random forest, XGBoost", "Yes: PyTorch, TensorFlow, vision, NLP", "Yes: FAISS, Pinecone, Weaviate", "Yes: LoRA, PEFT, quantisation", "Partly: LangChain agents only", "MCP only", "Yes: MLflow, Docker, Kubernetes", "Yes"],
        live: "250+ live hours over 9 months of weekend classes",
        rating: "No Trustpilot score shown (113 reviews; Trustpilot cites a guidelines breach)",
        syllabus: "Thirty-one modules start with Python, SQL and Pandas, then classical ML through XGBoost. Next come deep learning, vision, NLP and Transformers. Finally, it covers LLMs, prompting, RAG on FAISS, Pinecone and Weaviate, LoRA and PEFT tuning, agents and MCP.",
        edge: "Production gets real weight: MLflow, DVC, Docker, Kubernetes, FastAPI and AWS. Module 31 is also set aside for the AWS Certified AI Practitioner exam. The certificate carries the IITM Pravartak and Intel names next to GUVI's.",
        check: "Agents are covered through LangChain and multi-agent systems, but LangGraph, CrewAI, AutoGen and A2A are not named. Also, both EMI plans (₹16,949 x 12 or ₹9,412 x 24) total more than the one-time fee.",
        suits: "Beginners and career switchers who want a long, weekend-only program with an IITM Pravartak name on the certificate",
    },
    {
        title: "Great Lakes + Great Learning + UT Austin: PG Program in AI and Machine Learning",
        short: "Great Lakes",
        provider: "Great Lakes + Great Learning + UT Austin",
        program: "PG Program in Artificial Intelligence and Machine Learning",
        page: GL,
        pageLabel: "mygreatlearning.com",
        length: "12 months, 8-10 hours a week",
        fee: "₹2,75,000 + GST",
        total: "₹3,24,500 with 18% GST",
        feeSort: 275000,
        chennai: "Great Lakes has a campus at Manamai (ECR) and an office on OMR; this program is online",
        mode: "Online: recorded lectures, weekend mentor sessions, monthly masterclasses",
        cert: "UT Austin McCombs and Great Lakes Executive Learning",
        career: "Career support, no placement guarantee",
        careerWhat: "GL Excelerate job board for 2 years, AI mock interviews, a resume builder and career mentoring; the FAQ says placements are not guaranteed",
        grid: ["Yes", "Yes", "Yes: incl. agentic RAG", "Partly: LoRA, QLoRA in a self-paced add-on", "Yes: LangChain, LangGraph, ReAct", "MCP only", "Yes: MLflow, Docker, GitHub Actions", "Yes: guardrail layers, prompt injection"],
        live: "Recorded lectures, a weekly 2-hour weekend mentorship and monthly faculty masterclasses",
        rating: "4.8 on Trustpilot (5,511, all Great Learning courses)",
        syllabus: "It starts with Python, ML and advanced ML, then neural networks and NLP with GenAI. Next come AI agents on LangChain and LangGraph, deployment, SQL and computer vision. Finally come Advanced Agentic AI, MLOps and LLMOps, and a capstone.",
        edge: "It is the only program here with a US business school on its certificate: McCombs at UT Austin. It also adds 9.5 continuing education units, and guardrail layers and prompt injection are taught by name.",
        check: "At ₹2,75,000 + GST, it is the highest fee. Most learning is recorded, with a weekly 2-hour live mentor session. LoRA-style tuning sits in a self-paced add-on, and project counts differ (4, 11 and 38+).",
        suits: "Mid-career professionals who want a university-branded online certificate and can learn mainly from recorded lectures",
    },
    {
        title: "ExcelR: Gen AI and Agentic AI Course, Kilpauk",
        short: "ExcelR",
        provider: "ExcelR",
        program: "Generative AI and Agentic AI Course in Chennai",
        page: EXCELR,
        pageLabel: "excelr.com",
        length: "6 months, 240 hours (140 live)",
        fee: "Not published",
        total: "Not published",
        feeSort: null,
        chennai: "Kilpauk address (Poonamallee High Road) on its Chennai GenAI page",
        mode: "Live instructor-led sessions with recordings",
        cert: "ExcelR, plus an AiVariant internship certificate",
        career: "No placement wording on the agentic page",
        careerWhat: "The agentic course page shows no placement wording; ExcelR's older 100-hour Chennai GenAI page mentions placement assistance and a job readiness program with 2,000+ partner companies",
        grid: ["Partly: fundamentals only", "Yes: NLP, Transformers, GANs", "Yes: RAGAS, Graph RAG", "Yes: PEFT, LoRA, QLoRA", "Yes: LangGraph, AutoGen, CrewAI", "MCP only", "Yes: LangSmith, LangFuse, MLflow", "Yes"],
        live: "140 live hours inside a 240-hour, 6-month course; the other 100 hours are foundation courses",
        rating: "4.8 shown beside a Google icon on its page, no review count",
        syllabus: "It opens with Python, ML and deep learning basics, then NLP, Transformers, GANs and VAEs. Next come prompting, RAG with RAGAS and Graph RAG, and vector databases. Then come LangChain, LangGraph and LlamaIndex, fine-tuning, deployment and observability.",
        edge: "Its GenAI syllabus is the closest to Learnbay's here. It names PEFT, LoRA, QLoRA, SFT and GRPO, agents in LangGraph, AutoGen and CrewAI, and MCP. Observability with LangSmith and LangFuse is also covered.",
        check: "No fee is published. Classical ML is also a short fundamentals block, A2A is not named, and MCP is spelt out two ways. Finally, the Kilpauk address appears on the older GenAI page, not this one.",
        suits: "Developers who already know ML basics and want a GenAI and agents syllabus, with a Kilpauk contact point",
    },
    {
        title: "IITM Pravartak + Emeritus: Advance Certificate Programme in AI, ML and Agentic AI",
        short: "IITM Pravartak + Emeritus",
        provider: "IITM Pravartak + Emeritus",
        program: "Advance Certificate Programme in AI, Machine Learning and Agentic AI",
        page: IITM,
        pageLabel: "iitmpravartak.emeritus.org",
        length: "15 months, 8-10 hours a week",
        fee: "₹2,10,000 + GST",
        total: "₹2,47,800 with 18% GST",
        feeSort: 210000,
        chennai: "Optional immersion at IIT Madras Research Park, Taramani, for those who complete it",
        mode: "Online: recorded faculty lectures, live masterclasses and weekly doubt sessions",
        cert: "3 IITM Pravartak certificates and 6 IBM completion certificates",
        career: "Emeritus career services, no guarantee",
        careerWhat: "Emeritus Career Services support plus an IIMJobs Pro membership; no placement guarantee is described",
        grid: ["Yes", "Yes: deep learning, LLMs, embeddings", "Yes: advanced RAG", "Not named", "Yes: LangChain, AutoGen, Flowise", "MCP only", "Partly: Kubernetes, Flask", "Partly: ethics and governance"],
        live: "Phase 1 (10 months) is recorded lectures with weekly live doubt sessions; Phase 2 (5 months) has weekly live sessions",
        rating: "2.5 on Trustpilot (7 reviews, Emeritus as a company)",
        syllabus: "Phase 1, about 10 months, covers ML and deep learning with an optional MLOps track. Phase 2, about 5 months, then moves to agentic AI: advanced RAG, LangChain, AutoGen, Flowise and OpenAgents, MCP, and deploying and monitoring agents.",
        edge: "It awards nine certificates: three from IITM Pravartak, IIT Madras's Technology Innovation Hub, and six from IBM. It is also the only route here ending with an optional visit to IIT Madras Research Park.",
        check: "Phase 1 is mostly recorded, and the immersion depends on minimum sign-ups. LoRA-style tuning and A2A are also not named. So read the credential as an IITM Pravartak certificate, not an IIT Madras degree.",
        suits: "Graduates who want an IIT Madras innovation-hub certificate and can study steadily for 15 months, mostly self-paced",
    },
    {
        title: "DataMites + IABAC + NASSCOM FutureSkills: Artificial Intelligence Engineer",
        short: "DataMites",
        provider: "DataMites + IABAC + NASSCOM FutureSkills",
        program: "Artificial Intelligence Engineer",
        page: DATAMITES,
        pageLabel: "datamites.com",
        length: "8 months, 160 hours of teaching",
        fee: "₹1,00,598 classroom (₹1,54,000 list); ₹94,809 live online",
        total: "GST not stated",
        feeSort: 94809,
        chennai: "Classrooms at Anna Nagar, Guindy Industrial Estate and Perungudi (OMR)",
        mode: "Classroom, live online or blended",
        cert: "IABAC and NASSCOM FutureSkills, plus an internship certificate",
        career: "Placement support, internship, no job promise",
        careerWhat: "Job connect, resume building, mock interviews and interview question banks from a placement team; the FAQ states it does not promise a job",
        grid: ["Yes", "Yes: DNN, CNN, RNN, BERT and GPT intro", "Not in the syllabus", "Not named", "Not named", "Neither", "Partly: Flask, AWS, Azure", "Partly: one ethics module"],
        live: "160 hours of live online or classroom teaching across 5 months, then a 3-month internship",
        rating: "4.9 on its page (16,790 reviews), source not named",
        syllabus: "First come an AI foundation, Python, statistics and two ML levels. Then come Flask deployment, SQL and MongoDB, PySpark, Tableau and Power BI. Finally, an AI expert level covers deep networks, vision, RNNs, NLP, prompting, reinforcement learning and GANs.",
        edge: "It has three Chennai classrooms: Anna Nagar, Guindy and Perungudi on OMR. In addition, the IABAC and NASSCOM FutureSkills certificates and a 3-month internship round it out.",
        check: "RAG and agents appear in the eligibility blurb but not the syllabus. Also, no fine-tuning, MCP or agent framework is named. Finally, the page gives four lengths: 8 months, 9 months, 160 hours and 440 hours.",
        suits: "Freshers and early-career learners near Anna Nagar, Guindy or OMR who want classical ML and deep learning in a classroom",
    },
    {
        title: "Imarticus Learning + NSDC: PG Program in Data Science and Analytics with GenAI",
        short: "Imarticus",
        provider: "Imarticus Learning",
        program: "Postgraduate Program in Data Science and Analytics with GenAI",
        page: IMARTICUS,
        pageLabel: "imarticus.org",
        length: "6 months (weekday) or 10 months (weekend), 300+ hours",
        fee: "₹1,89,900 incl. taxes (₹1,98,000 on the Chennai page)",
        total: "₹1,89,900 to ₹1,98,000",
        feeSort: 189900,
        chennai: "Centre at East West Centre, Aminjikarai",
        mode: "Classroom or live online",
        cert: "Postgraduate certificate backed by NSDC and Skill India",
        career: "Job assurance and 10 interviews, with published conditions",
        careerWhat: "The page states 100% job assurance and 10 guaranteed interviews, conditional on 40%+ grades, passing every mock interview and the capstone, and 80%+ attendance per module; full terms sit on a separate page",
        grid: ["Yes", "Yes", "Yes: a RAG chatbot", "Not named", "Not named (LangChain in a project)", "Neither", "Partly: Flask, Gradio, SageMaker", "Partly: bias and responsible use"],
        live: "300+ hours of live online and classroom sessions",
        rating: "4.7 shown beside a Google icon on the Chennai page, no count",
        syllabus: "It is a data science program with a GenAI layer. First come Python, statistics, machine learning, deep learning and NLP. Then it adds LLMs, a RAG chatbot and deployment with Flask, Gradio, Streamlit, Hugging Face and SageMaker.",
        edge: "It is the only program here that puts a number on its interview offer, ten interviews. It also publishes the conditions behind them on the Chennai page.",
        check: "It is data science first, so agents, MCP and fine-tuning are not named. Its Chennai page shows an older syllabus without GenAI topics. Its fee also differs between pages, and eligibility caps experience at 5 years.",
        suits: "Fresh graduates and early-career analysts who want a data science foundation with a GenAI add-on and interview support",
    },
    {
        title: "360DigiTMG: Artificial Intelligence Course, Nungambakkam",
        short: "360DigiTMG",
        provider: "360DigiTMG",
        program: "Artificial Intelligence and Deep Learning Course",
        page: D360,
        pageLabel: "360digitmg.com",
        length: "2 to 3 months; 40 hours of sessions plus 100+ hours of assignments",
        fee: "₹40,000 (₹55,000 shown beside it)",
        total: "Page says prices are applicable with 18% taxes",
        feeSort: 40000,
        chennai: "Centre at Tirumurthy Nagar, Nungambakkam",
        mode: "Classroom or live online, weekday and weekend batches",
        cert: "360DigiTMG, plus an AiSPRY internship certificate",
        career: "Job assistance; the page labels it 100%, with no terms",
        careerWhat: "Resume preparation, mock interviews and circulation of profiles to consultants; the page states 100% job assistance, and no job guarantee or terms are shown",
        grid: ["Partly: mentioned, no module", "Yes: CNN, RNN, YOLO, Transformers", "Not named", "Partly: no LoRA or PEFT", "Partly: tools list only", "Neither", "Partly: MLflow, Docker, Streamlit", "Partly: bias, explainable AI"],
        live: "40 hours of classroom or live online sessions (80 in another section)",
        rating: "4.8 on its page (463 reviews), source not named",
        syllabus: "Twenty-three modules centre on deep learning. First come perceptrons, CNNs and vision (R-CNN, YOLO), then RNN, LSTM and GRU, Transformers, autoencoders and GANs. Next are reinforcement learning, speech, chatbots, AutoML and explainable AI. Finally come LLMs, diffusion and prompting.",
        edge: "It has the lowest published fee in this list and the deepest treatment of computer vision. It also includes two capstones and an internship certificate from AiSPRY.",
        check: "Forty session hours is short for this many topics, and another section says 80. RAG, MCP and agent frameworks are also not in the syllabus. Finally, the length is given as 2, 2.5 or 3 months.",
        suits: "Engineers near Nungambakkam who want a short, inexpensive deep learning and vision course",
    },
    {
        title: "FITA Academy: Artificial Intelligence Course, Velachery and Six More Branches",
        short: "FITA Academy",
        provider: "FITA Academy",
        program: "Artificial Intelligence Course in Chennai",
        page: FITA,
        pageLabel: "fita.in",
        length: "60+ hours",
        fee: "Not published",
        total: "Not published",
        feeSort: null,
        chennai: "Anna Nagar, Velachery, Tambaram, T Nagar, Porur, Thoraipakkam (OMR), Pallikaranai",
        mode: "Classroom or live online, weekday and weekend batches, sessions recorded",
        cert: "FITA Academy certificate",
        career: "Placement support; the page labels it 100%, with no terms",
        careerWhat: "Placement support until a job offer, per the page, with 3,000+ hiring partners stated; the word guarantee is not used and no terms are published",
        grid: ["Yes: regression to random forest", "Yes (NLP named only)", "Not named", "Not named", "Not named (LangChain in highlights)", "Neither", "Partly: AWS setup", "Not named"],
        live: "60+ hours, classroom or live online",
        rating: "4.9 on its page (4,633 ratings); 3.7 on Trustpilot (1 review)",
        syllabus: "It starts with Python through regex and debugging, then NumPy, SciPy and Pandas. Next come regression and boosting, supervised and unsupervised learning, and hypothesis tests. Finally, a reinforcement learning overview and TensorFlow deep learning with Keras close the list.",
        edge: "Seven Chennai branches put a classroom within reach of most parts of the city. In addition, a separate Gen AI page covers RAG with LangChain, Amazon Bedrock and SageMaker in about 60 days.",
        check: "The AI course itself stops at deep learning, so there is no RAG, agents, MCP or responsible AI. No fee is published. Also, the page's own FAQ counts six locations while listing seven.",
        suits: "Beginners who want classical ML and deep learning in a classroom close to home, before any GenAI work",
    },
    {
        title: "SLA Institute (Softlogic): Artificial Intelligence Course, KK Nagar and Navalur",
        short: "SLA Institute",
        provider: "SLA Institute (Softlogic Systems)",
        program: "Artificial Intelligence Course in Chennai",
        page: SLA,
        pageLabel: "slainstitute.com",
        length: "2 to 3 months",
        fee: "₹25,000-50,000 typical range in its FAQ; batch fee blank",
        total: "GST not stated",
        feeSort: 25000,
        chennai: "KK Nagar and Navalur (OMR)",
        mode: "Classroom, live online or hybrid",
        cert: "Softlogic certificate of completion, plus a Codethon certificate",
        career: "Placement support with no end date stated; no terms",
        careerWhat: "Placement support with no end date, per the page, and 1,000+ hiring partners stated; aptitude and communication hours are built into weekday batches; no terms are published",
        grid: ["Partly: regression, no trees named", "Yes: CNN, RNN, BERT and GPT", "Not named", "Not named (transfer learning only)", "Not named", "Neither", "Partly: Flask, FastAPI, cloud", "Partly: ethics and bias"],
        live: "2 to 3 months; weekday batches mix 2 technical hours with 1 hour of aptitude and 1 of communication",
        rating: "4.90 on its page (1,633), source not named; 4.0 on Trustpilot (4 reviews)",
        syllabus: "Seven modules start with an AI introduction and ethics, Python and ML fundamentals. Next come deep learning with CNNs, RNNs and transfer learning, and NLP up to BERT and GPT. Finally, it deploys on Flask, FastAPI and major clouds.",
        edge: "Weekday batches add aptitude and spoken-communication hours to the technical class. So it suits freshers preparing for campus-style recruitment rounds.",
        check: "No RAG, fine-tuning or agents are in the syllabus. The batch fee fields are also blank, leaving only a typical range in the FAQ. Finally, the prerequisites mention Java or C++ for a Python course.",
        suits: "Freshers moving from non-IT roles who want a short classroom course with aptitude and communication practice",
    },
];

// read 10 Dec 2026 (audit): a Chennai classroom the 9 Dec list had missed; placed after 360DigiTMG on the scorecard
const UPGRAD = {
    title: "upGrad + IIIT Bangalore: AI Pro Generative AI and Agentic AI, Porur",
    short: "upGrad",
    provider: "upGrad (IIIT Bangalore add-on certificate)",
    program: "AI Pro: Generative AI and Agentic AI Course",
    page: UPGRAD_CHN,
    pageLabel: "upgrad.com",
    length: "3 months; hours not stated",
    fee: "Not published",
    total: "Not published; scholarships of up to 50% mentioned",
    feeSort: null,
    chennai: "upGrad centre, K&T Business Tower, Porur (the address on its Velachery page)",
    mode: "Offline classroom at the selected upGrad centre",
    cert: "upGrad, plus an IIIT Bangalore add-on certificate after an IIITB masterclass",
    career: "Placement assistance; results may vary, per the page",
    careerWhat: "Resume building, mock interviews and job referrals, with 1,200+ hiring partners stated; the page adds that past performance is no guarantee of future results",
    grid: ["Not named", "Not named", "Yes: a RAG module, FAISS", "Not named", "Yes: LangChain, LangGraph", "Neither", "Partly: a deployment module", "Partly: named as a practice"],
    live: "Not stated; 3 months in a classroom",
    rating: "No rating shown on the page",
    syllabus: "Four modules cover LLMs and output control, then RAG on vector databases with FAISS. Next, you build agents with LangChain and LangGraph. Finally, deployment and responsible AI practices close the course, with 15+ projects and a capstone.",
    edge: "It brings a national brand's classroom to Porur, on the western side of the city. In addition, attending an IIITB masterclass earns an IIIT Bangalore add-on certificate.",
    check: "No fee or teaching hours are published, so ask for both in writing. Classical ML, deep learning, fine-tuning, MCP and A2A are also not named. Three months is short for agents and deployment.",
    suits: "Learners near Porur who already know Python and want a short classroom course on RAG and agents",
};
PICKS.splice(8, 0, UPGRAD);

const N = PICKS.length;
const numbered = PICKS.map((pk, i) => ({ ...pk, title: `${i + 1}. ${pk.title}` }));
const rid = (pk) => slug(pk.title);
const at = (short) => numbered.find((pk) => pk.short === short);

/* ---------- headings ---------- */

const H_FOUND = `What Reading ${N} Chennai AI Syllabi Taught Us`;
const H_TOP = `Best AI Courses in Chennai for 2027: ${N} Programs Side by Side`;
const H_STACK = "Which Chennai Programs Teach the 2027 AI Stack?";
const H_HOURS = "Live Hours: How Much of Each Program Happens in Real Time";
const H_DEPTH = "Syllabus Depth Decides Which Chennai Interview Rounds You Pass";
const H_VALUE = "A Lower Fee Is Not Always Better Value: Cost Per Live Hour";
const H_REVIEWS = `The ${N} Programs, Reviewed One at a Time`;
const H_FEES = "What Each Chennai AI Program Costs, Lowest to Highest";
const H_PLACE = "Placement Wording: What Each Program Actually Commits To";
const H_WHERE = "Where Each Program Meets: Chennai Classrooms and Online Batches";
const H_MARKET = "Why AI Skills Pay Off in Chennai: The 2026 Hiring Picture";
const H_SALARY = "AI Engineer Pay in Chennai: Four Sources Compared";
const H_FIT = "Matching a Chennai AI Program to Where You Start";
const H_KIND = "GenAI, Agentic AI or Classic AI/ML: Which Kind of Program Do You Need?";
const H_METHOD = "How We Ranked the Chennai Programs";
const H_RATINGS = "Ratings and the Review Counts Behind Them";
const H_OTHERS = "Chennai Names We Checked but Did Not Rank";
const H_CHECKS = "Eight Questions to Ask a Chennai Institute Before You Pay";
const H_MISTAKES = "Six Shortlisting Mistakes We See From Chennai Learners";
const H_GLOSSARY = "Glossary: Terms You Will Meet in Chennai AI Syllabi";
const H_BOTTOM = `Bottom Line: Which of the ${N} Should You Choose?`;

const id = (h) => `#${slug(h)}`;

/* ---------- small helpers ---------- */

const table = (head, rows, caption, highlight = [0]) => ({
    type: "table",
    head,
    rows,
    ...(highlight ? { highlight } : {}),
    ...(caption ? { caption } : {}),
});

/* ---------- intro and overview ---------- */

const intro = [
    h2(H_FOUND, "What we found"),
    quick(`Reading ${N} syllabi showed one clear pattern: the labels look alike, but the module lists do not. Only one program, Learnbay's, takes you from Python to deployed, governed AI agents, live.`),
    p(`Chennai holds 6.4% of India's AI job postings, according to a CBRE study of 64,500+ AI-tagged Naukri listings (${ext(CBRE, "CBRE Research via Business Today, Feb 2026")}). So training institutes have followed that demand into Velachery, Anna Nagar and OMR.`),
    p("The result is a crowded shortlist. Classroom institutes now sell three-month AI courses, and edtech platforms add IIT Madras innovation-hub certificates. Business schools also put their name on online diplomas."),
    p(`So we read ${N} programs Chennai learners can join, module by module, on ${READ} and 10 December 2026. Each one teaches in a Chennai classroom or names a Chennai campus, centre or immersion on its official page.`),
    p("Our question for every syllabus was simple. Does it take you from Python to RAG, AI agents and a deployed, monitored application? That is the work Chennai's capability centres now interview for, and here is what came out."),
];

const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `${N} Chennai syllabi, read line by line, in brief.`,
    featured: {
        need: "Best overall for working professionals",
        name: "Learnbay GenAI and Agentic AI Master Program",
        why: "Machine learning foundations, GenAI, AI agents with MCP and A2A, LLMOps and responsible AI in one live track. Optional classroom labs at Nungambakkam also host project sessions.",
        href: `#${rid(at("Learnbay"))}`,
        facts: ["400+ live hours over 9 months", "IIT Patna, IBM and Microsoft certified", "No-cost EMI from ₹7,999 a month"],
        logos: [PARTNER_LOGOS.iitPatna, PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "Weekend-only, IITM Pravartak certificate", name: "HCL GUVI", why: "250+ live hours over 9 months, with Intel and IITM Pravartak on the certificate.", href: `#${rid(at("HCL GUVI"))}` },
        { need: "A US university name, mostly recorded", name: "Great Lakes + UT Austin", why: "12 months online, with a strong agents and guardrails syllabus.", href: `#${rid(at("Great Lakes"))}` },
    ],
    found: [
        `Only Learnbay's syllabus teaches A2A by name, while five of the ${N} mention MCP.`,
        "Four classroom institutes (DataMites, 360DigiTMG, FITA Academy and SLA Institute) name no agent framework in their AI syllabus.",
        `Three of the ${N} publish no fee at all, and four print conflicting durations or hours on the same page.`,
    ],
    foot: `Studying from Chennai? Learnbay's ${a(CITY, "AI Course in Chennai")} page lists the fee, EMI options and the Nungambakkam lab.`,
};

/* ---------- side by side ---------- */

const sideBySide = [
    h2(H_TOP, `Top ${N} compared`),
    quick("Learnbay ranks first, because it is the only Chennai option teaching ML foundations, RAG, fine-tuning, agents with MCP and A2A, LLMOps and responsible AI together. It also runs 400+ live hours. HCL GUVI and Great Lakes follow, then ExcelR for GenAI depth."),
    p("Every row below comes from the provider's own program page, read on 9 or 10 December 2026. Where a page contradicts itself, the review further down also says so."),
    table(["#", "Provider", "Program", "Length", "Listed fee", "Chennai access", "Certificate"], numbered.map((pk, i) => [String(i + 1), pk.provider, pk.program, pk.length, pk.fee, pk.chennai, pk.cert]), `The ${N} programs in ranking order. Facts as listed on each official page, ${READ}.`),
    {
        type: "topPick",
        badge: "#1 in Chennai for 2027 · Learner Rated 4.7",
        title: "Learnbay GenAI and Agentic AI Master Program",
        html: "Built for <strong>working professionals and graduates in Chennai</strong> who want to go from Python to deployed AI agents with live mentors. You keep your job while you learn.",
        points: ["400+ live hours, weekday or weekend batches", "RAG, fine-tuning, agents with MCP and A2A", "LLMOps and responsible AI as graded modules", "Optional classroom labs at Nungambakkam", "Assured AI job interviews, 350+ hiring partners"],
        primary: "Book Live Demo Session",
        secondary: { label: "See the full program", href: PROGRAM },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

/* ---------- syllabus ---------- */

const stack = [
    h2(H_STACK, "Syllabus compared"),
    quick(`Three of the ${N} teach LoRA-style fine-tuning and named agent frameworks in the core syllabus: Learnbay, HCL GUVI and ExcelR. However, only Learnbay adds A2A next to MCP, plus a full ML foundation, a 1-month LLMOps module and a graded responsible AI module.`),
    p("Eight skills decide whether a 2027 AI syllabus is current, so we graded each from the published module list. Partly means the skill is named but thin, while Not named means we could not find it."),
    table(["Program", "Classical ML", "DL + NLP", "RAG", "Fine-tuning", "AI agents", "MCP / A2A", "LLMOps", "Responsible AI"], numbered.map((pk) => [pk.short, ...pk.grid]), `Read from each official syllabus on ${READ}. Great Lakes' fine-tuning sits in a self-paced add-on, so it is marked Partly.`),
    p("Four patterns stand out once the grid is filled in."),
    p("<strong>Most classroom institutes stop before agents.</strong> DataMites, 360DigiTMG, FITA Academy and SLA Institute teach solid machine learning and deep learning. However, none names LangGraph, CrewAI or AutoGen in its AI syllabus, so they suit a first step."),
    p("<strong>Agent protocols split the field.</strong> MCP appears in five syllabi: Learnbay, HCL GUVI, Great Lakes, ExcelR and IITM Pravartak. A2A, which lets agents from different systems cooperate, is taught by name only at Learnbay."),
    p("<strong>Fine-tuning is rarer than RAG.</strong> Seven programs teach RAG in some form, but only Learnbay, HCL GUVI and ExcelR put LoRA or PEFT in the core modules. Product teams also ask about it when prompting falls short."),
    p("<strong>Production is where courses end early.</strong> Most classroom options deploy a Flask or Streamlit demo and stop. Learnbay, HCL GUVI, Great Lakes and ExcelR, by contrast, go on to monitoring, cost tracking or container platforms such as Kubernetes."),
    note("Ask this first", "ask in which module you deploy an LLM application, watch its token cost and roll it back. If the answer is a lecture rather than a graded project, the course ends at the notebook."),
    {
        type: "report",
        kind: "PDF",
        title: "Check the grid against our module list",
        text: "Download the full GenAI and Agentic AI Master Program syllabus, from Python to LLMOps and responsible AI, and hold it against any Chennai shortlist.",
        cta: "Download syllabus",
    },
    h3(H_HOURS),
    p("Hours tell you how much mentor time you get. A recorded hour and a live hour are not the same thing, so we separated them wherever the page did."),
    table(["Program", "Live teaching, as published"], numbered.map((pk) => [pk.short, pk.live]), `As stated on each official page, ${READ}. Where a page gives two figures, both are shown.`),
    p("Learnbay's 400+ live hours are the most in this list, followed by Imarticus at 300+ and HCL GUVI at 250+. Great Lakes and IITM Pravartak, meanwhile, lean on recorded lectures. The shortest classroom courses run 40 to 60 hours."),
    {
        type: "skillGapCta",
        title: "Which of these eight skills are you missing?",
        text: "A 10-minute online test on SkillsNxt maps what you already know against the 2027 AI stack in this grid.",
        cta: "Check Your AI Skill Gap",
        formLocation: "blog_review_skillgap",
    },
];

/* ---------- depth and interviews (10 Dec 2026 audit) ---------- */

const depth = [
    h2(H_DEPTH, "Depth and interviews"),
    quick("Interviews for GenAI roles tend to climb from ML basics to RAG, agents and production. So each rung a syllabus skips is a round you answer from theory, and only Learnbay's syllabus names every rung."),
    table(["Rung", "What the module list must name", "What you can then answer", "Programs here that name it all"], [
        ["ML base", "Regression, trees, neural networks, NLP", "How you chose and validated a model", "Learnbay, HCL GUVI, Great Lakes, IITM Pravartak, DataMites, Imarticus, FITA Academy"],
        ["LLM applications", "RAG with evaluation, plus LoRA or PEFT tuning", "When to retrieve and when to fine-tune", "Learnbay, HCL GUVI, ExcelR"],
        ["Agents", "A named framework, plus MCP and A2A", "How agents share tools and hand work over", "Learnbay only (others name MCP but not A2A)"],
        ["Production", "LLMOps or monitored deployment, plus guardrails", "How you watch cost, catch bad output and roll back", "Learnbay, HCL GUVI, Great Lakes, ExcelR"],
    ], `Read from the eight-skill grid above, ${READ}. The answers are examples of what each rung prepares you to explain.`, null),
    p("A GenAI interview panel rarely stops at model accuracy. Instead, it tends to ask how your assistant finds the right document, what happens when an agent's tool call fails, and who approves risky output."),
    p("Shallow courses still teach real skills. For example, a deep learning course prepares you well for the first rung. However, if your target role builds LLM features, the next three rungs are where offers are decided."),
    p("Depth also needs time. Four rungs, each with a graded project, cannot fit into 40 to 60 hours. Learnbay therefore spreads them over 400+ live hours, from a RAG assistant to workflow agents and a deployed capstone."),
];

/* ---------- reviews ---------- */

const reviewBlocks = [
    h2(H_REVIEWS, `The ${N} reviews`),
    quick("Each review gives the syllabus and the one thing that sets the program apart. It then lists what to check before paying, and finally who it suits."),
    { type: "chips", label: "Jump to a review", items: numbered.map((pk, i) => ({ label: `${i + 1}. ${pk.short}`, href: `#${rid(pk)}` })) },
];
numbered.forEach((pk, i) => {
    reviewBlocks.push(h3(pk.title), p(`<span class="arc-official">${i === 0 ? "Program page" : "Official page"}: ${i === 0 ? a(pk.page, pk.pageLabel) : ext(pk.page, pk.pageLabel)}</span>`));
    if (i === 0) {
        reviewBlocks.push({
            type: "takeaways",
            title: "Why Learnbay ranks #1 in Chennai",
            items: [
                "The only Chennai syllabus that teaches A2A, alongside MCP, ACP and three agent frameworks.",
                "ML foundations, RAG, LoRA tuning, LLMOps and responsible AI each get a named module.",
                "400+ live hours, the most of any program reviewed here, in batches of 25.",
                "Optional classroom labs on Haddows Road, Nungambakkam, for project sessions.",
                "AI Co-Lab work with 30+ AI startups and a Bring Your Own Project option.",
            ],
        });
    }
    reviewBlocks.push(p(`<strong>Syllabus.</strong> ${pk.syllabus}`), p(`<strong>Where it stands out.</strong> ${pk.edge}`));
    if (i === 0) {
        reviewBlocks.push(p("Next, LLMOps and Production Deployment (1 month) covers FastAPI, containers, inference serving, latency and token-cost monitoring and rollback. Finally, Ethics, Guardrails and Responsible AI (2 weeks) adds validation, human approval loops and audit logs."), p("<strong>Chennai access.</strong> Classes run live online, so OMR and Porur learners sit in the same batch as anyone in Nungambakkam. The Haddows Road centre also runs optional classroom labs for project sessions and takes counselling visits."), p("Electives in BFSI, healthcare, manufacturing, retail and supply chain also let you aim the capstone at the industry you already know, from auto plants to banks."));
    }
    reviewBlocks.push(p(`<strong>Check before you pay.</strong> ${pk.check}`), {
        type: "spec",
        items: [
            { k: "Suits", v: pk.suits },
            { k: "Length", v: pk.length },
            { k: "Fee", v: i === 0 ? "₹1,59,000 + 18% GST; no-cost EMI from ₹7,999 a month over 6, 9 or 12 months" : pk.fee },
            { k: "Career help", v: pk.career },
        ],
    });
    if (i === 0) {
        reviewBlocks.push({
            type: "cityCta",
            title: "Studying from Chennai?",
            text: "The Chennai page has this program's fee, EMI plans and lab details. It also offers a counsellor slot at Nungambakkam if you prefer to talk in person.",
            points: ["Live online, weekday or weekend", "Optional labs on Haddows Road", "Live demo session"],
            href: CITY,
            cta: "See Chennai fees & demo",
        });
    }
    if (i === 3) {
        reviewBlocks.push({
            type: "demoCta",
            lead: "compare",
            title: "Torn between a university name and a live track?",
            text: "On one call, a counsellor sets your shortlisted Chennai program beside Learnbay's. Then you compare modules, live hours, fees and career support.",
            points: ["Module-by-module check", "Fees and EMI side by side", "About 15 minutes"],
            cta: "Compare My Shortlist",
        });
    }
});

/* ---------- fees ---------- */

const sortedByFee = [...numbered].sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity));

const fees = [
    h2(H_FEES, "Fees"),
    quick("Published fees run from about ₹40,000 at 360DigiTMG to ₹2,75,000 + GST at Great Lakes. Programs that teach GenAI, agents and deployment in depth sit between ₹1,59,000 and ₹2,10,000 before tax. ExcelR, upGrad and FITA Academy publish no fee."),
    table(["Program", "Listed fee", "With taxes", "Length"], sortedByFee.map((pk) => [pk.short, pk.fee, pk.total, pk.length]), `Lowest published figure first, then the programs with no published fee. SLA Institute's figure is the typical range in its FAQ, not a batch fee. Read on ${READ}.`, null),
    p("A lower fee only saves money if you do not have to take a second course. So compare each fee against the eight-skill grid above, not against the other fees alone."),
    h3("What a Fee Should Cover"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Live teaching hours.", html: "A stated number of real-time hours with mentors, separate from recordings.", cross: false },
            { title: "Graded projects.", html: "Deployed work you can show, not only notebooks.", cross: false },
            { title: "Taxes spelt out.", html: "Whether 18% GST is inside the figure or added on top.", cross: false },
            { title: "A way back in.", html: "What happens if you miss a month: a batch switch or nothing.", cross: false },
        ],
    },
    h3("Pricing Signals That Deserve a Second Look"),
    p("Three patterns came up. First, a struck-out list price beside a shown price with a deadline. Second, two different fees for the same program on two pages. Third, a blank fee field with a typical range in the FAQ."),
    p("None of these is wrong in itself. Still, each is a reason to ask for the final payable amount, including GST, in writing before you pay a registration fee."),
    {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee shaping your Chennai shortlist?",
        text: "The GenAI and Agentic AI Master Program is ₹1,59,000 + 18% GST, payable in no-cost EMIs from ₹7,999 a month. A counsellor then shares the exact plan for your profile.",
        points: ["No-cost EMI over 6, 9 or 12 months", "Itemised fee with GST", "Scholarship check"],
        cta: "Get My EMI Plan",
    },
];

/* ---------- value per live hour (10 Dec 2026 audit) ---------- */

const value = [
    h2(H_VALUE, "Cost per live hour"),
    quick("Divide each fee by its live hours and the picture changes. With GST included, Learnbay works out about ₹469 per live hour, the lowest of the Chennai programs that publish both a fee and a live-hour figure."),
    table(["Program", "Fee as published", "Live or taught hours published", "Fee per hour"], [
        ["Learnbay", "₹1,87,620 with GST", "400+ live", "About ₹469 with GST (under ₹400 before it)"],
        ["DataMites", "₹94,809 live online; ₹1,00,598 classroom", "160 taught hours", "₹593 to ₹629, GST not stated"],
        ["Imarticus", "₹1,89,900 incl. taxes", "300+ live online and classroom", "Up to ₹633 with taxes"],
        ["HCL GUVI", "₹1,79,999 incl. GST", "250+ live", "Up to ₹720 with GST"],
        ["360DigiTMG", "₹40,000; 18% taxes applicable", "40 hours (80 in another section)", "₹500 to ₹1,000 before tax"],
        ["Great Lakes, IITM Pravartak", "₹2,75,000 and ₹2,10,000 + GST", "Mostly recorded; no live total", "Cannot be compared"],
        ["ExcelR, upGrad, FITA Academy, SLA Institute", "Not published, or a range only", "Partly published", "Cannot be worked out"],
    ], `Fee divided by the hours each official page publishes, read ${READ} and 10 December 2026. A live hour is a mentor teaching in real time, in a room or online.`, [0]),
    p("Why does the per-hour view matter? Because a live hour is where you ask why your agent looped or your retrieval missed. A low fee spread over fewer, or recorded, hours can therefore cost more per answer you get."),
    h3("Four Signs a Lower Fee Will Cost You Later"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Recordings stand in for classes.", html: "A video can explain a concept, yet it cannot debug your RAG pipeline with you.", cross: true },
            { title: "Projects nobody reviews.", html: "Without a mentor grading your work, the portfolio stays at notebooks, while GCC panels ask about deployed apps.", cross: true },
            { title: "A percentage with no rulebook.", html: "When a page prints 100% and no conditions, you have nothing to point to later.", cross: true },
            { title: "No way back after a busy month.", html: "On a short course, a missed release crunch often means paying again to restart.", cross: true },
        ],
    },
    p("The biggest hidden cost is the second course. In practice, a learner who starts with classical ML often has to buy GenAI and agents later. So add both fees and both durations before you compare."),
    h3("What Learnbay's Fee Buys"),
    table(["Included in ₹1,59,000 + GST", "What it changes for you"], [
        ["400+ live hours, 25 seats per batch", "Time to ask questions in every class"],
        ["A project mentor, AI Co-Lab work with 30+ AI startups, Bring Your Own Project", "Projects you can demo in a Chennai GCC interview"],
        ["3-year Flexi Pass", "Rejoin a later batch at no extra fee"],
        ["IIT Patna, IBM and Microsoft certificates, plus a capstone certificate", "Recognised names a recruiter can check"],
        ["Assured AI job interviews, 350+ hiring partners, 1 year of job assistance", "Career help with stated rules (70% in assessments)"],
        ["No-cost EMI from ₹7,999 a month", "Spread over 6, 9 or 12 months at zero interest"],
    ], "From Learnbay's program page, read 10 December 2026. Learnbay alumni report a 129%* average salary hike (*self-reported and indicative).", null),
    p("<strong>Who should look elsewhere?</strong> If you want only a short computer vision course, or you cannot set aside 8 to 10 hours a week for 9 months, a shorter Chennai classroom course will fit better."),
];

/* ---------- placement ---------- */

const placement = [
    h2(H_PLACE, "Placement compared"),
    quick("No program on this list describes a guaranteed job offer. Learnbay offers assured AI job interviews through 350+ hiring partners, and Imarticus states ten interviews with published conditions. Several classroom institutes, however, use 100% labels without terms."),
    p("Career help goes by many names in Chennai. So we put each program's own label next to what its page says you actually receive:"),
    table(["Program", "Label on the page", "What the page lists"], numbered.map((pk) => [pk.short, pk.career, pk.careerWhat]), `Wording as published on each official page, ${READ}.`),
    p("<strong>Read the label, then the list.</strong> The FITA Academy and 360DigiTMG pages both state 100% support or assistance. Yet both describe help with resumes, mock interviews and referrals, and neither publishes terms that would turn that help into an offer."),
    p("<strong>Conditions are a good sign, not a bad one.</strong> Imarticus, for example, ties its interview offer to grades, attendance and mock interview results. A program with stated rules is easier to hold to account than a bare percentage."),
    p("<strong>Online programs often hand career help to a partner.</strong> Great Lakes runs support through GL Excelerate, and the IITM Pravartak program through Emeritus career services. So in both, the university name is on the certificate, not the placement desk."),
    {
        type: "demoCta",
        title: "See how assured AI job interviews work at Learnbay",
        text: "In a live demo, a counsellor walks through the mock interview rounds, the referral process and who the 350+ hiring partners are.",
        cta: "Book Live Demo Session",
        formLocation: "blog_placement",
    },
];

/* ---------- where each meets ---------- */

const where = [
    h2(H_WHERE, "Classroom or online"),
    quick("Six programs run regular classroom batches in Chennai: DataMites, Imarticus, 360DigiTMG, upGrad, FITA Academy and SLA Institute. Learnbay teaches live online with optional Nungambakkam labs, while the university-linked programs are online."),
    table(["Program", "In Chennai", "How classes run"], numbered.map((pk) => [pk.short, pk.chennai, pk.mode]), `Locations and modes as named on each official page, ${READ}.`),
    h3("Which Programs Are Close to You"),
    {
        type: "ul",
        items: [
            "<strong>OMR and the IT corridor.</strong> DataMites at Perungudi, FITA Academy at Thoraipakkam and SLA Institute at Navalur run classrooms here. Great Lakes' city office is at Kandanchavadi, though its AI program is online.",
            "<strong>Central Chennai.</strong> 360DigiTMG at Tirumurthy Nagar and Learnbay's Haddows Road centre are both in Nungambakkam. Imarticus is a short way north-west at Aminjikarai, and ExcelR at Kilpauk.",
            "<strong>South and south-west.</strong> FITA Academy has branches at Velachery, Pallikaranai, Tambaram and Porur. DataMites also sits in Guindy Industrial Estate, and upGrad's centre is in Porur.",
            "<strong>North-west.</strong> DataMites and FITA Academy both teach in Anna Nagar; SLA Institute's main office is in KK Nagar.",
        ],
    },
    p("Learnbay's centre is in Apeejay Business Centre on Haddows Road, about 1.1 km from Thousand Lights metro station on the Blue Line. It is open 10 AM to 6 PM on weekdays and 10 AM to 3 PM on Saturdays."),
    h3("Classroom, Live Online or Recorded: Choosing for Your Week"),
    p("A classroom suits you if self-study has stalled before and you can reach the centre reliably after work. However, Chennai traffic on OMR and Anna Salai makes that a real question, not a formality."),
    p("Live online suits late shifts and evening client calls, because you can still ask questions in real time. Recorded programs, in contrast, suit learners who already study well alone."),
];

/* ---------- market ---------- */

const market = [
    h2(H_MARKET, "Chennai job market"),
    quick("Chennai holds 6.4% of India's AI job postings and has more than 400 global capability centres. It also took 9% of India's GCC hiring in 2026, and new AI labs keep adding demand."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "6.4%", text: "of India's AI job postings were in Chennai, in a study of 64,500+ AI-tagged Naukri listings.", source: `${ext(CBRE, "CBRE Research via Business Today")}, Feb 2026` },
            { value: "400+", text: "global capability centres operate in Chennai, employing over 2.1 lakh professionals.", source: `${ext(AIM_GCC, "Analytics India Magazine")}, Sep 2026` },
            { value: "9%", text: "of India's GCC hiring went to Chennai in foundit's 2026 tracker.", source: `${ext(BT_FOUNDIT, "foundit via Business Today")}, Jul 2026` },
            { value: "30.3%", text: "of GCC tech hiring demand across India in July-September 2026 asked for AI, data or cybersecurity skills.", source: `${ext(QUESS, "Quess via CXOToday")}, Nov 2026` },
        ],
    },
    p(`New AI teams are opening. For example, embedUR Systems launched an edge AI centre for 100 engineers (${ext(AIM_EMBEDUR, "Analytics India Magazine, Feb 2026")}). LTM also opened its BlueVerse Industrial AI Lab (${ext(AIM_LTM, "Analytics India Magazine, Oct 2026")}).`),
    p(`FedEx added a Data and AI capability centre in November (${ext(BW_FEDEX, "BW People, Nov 2026")}). Meanwhile, Tamil Nadu signed a Sovereign AI Park with Sarvam AI: ₹10,000 crore initially, 1,000+ deep-tech jobs expected (${ext(SARVAM, "Business Today, Jan 2026")}).`),
    p(`The 2026-27 state budget gave ₹398 crore to the AI, IT and Digital Services department. It also funded an AI curriculum built with IIT Madras (${ext(TN_BUDGET, "Analytics India Magazine, Aug 2026")}).`),
    p("More AI-trained graduates will arrive each year, so certificates will be common. Instead, deployed projects and a grasp of agents will set a profile apart. Every figure above is market data, not a Learnbay outcome."),
    h3(H_SALARY),
    p("Chennai pay estimates differ by source and method. So we show each one with what it measures, and you can read them side by side:"),
    table(["Source", "What it measures", "Figure"], [
        ["Internshala (Jun 2026)", "AI engineer salary, Chennai", "₹12.1-14 LPA"],
        ["Hyring Salary Model 2026 (Nov 2026)", "Median AI engineer CTC, Chennai", "₹16.8 LPA"],
        ["Hyring Salary Model 2026 (Nov 2026)", "Fresher to senior bands, Chennai", "₹7.1-11.4 LPA fresher; ₹11.4-28.6 LPA intermediate; ₹28.6-43.7 LPA senior"],
        ["Taggd (Apr 2026)", "GenAI or LLM engineer, India, mid-level", "₹18-35 LPA"],
        ["Taggd (Apr 2026)", "Generalist AI/ML engineer, India, mid-level", "₹12-25 LPA"],
        ["Taggd (Apr 2026)", "Entry-level AI engineer at a GCC, India", "₹10-18 LPA"],
    ], undefined, null),
    p(`Sources, read ${READ}: ${ext(INTERNSHALA, "Internshala")}, ${ext(HYRING, "Hyring")} and ${ext(TAGGD, "Taggd")}. These are market estimates, not the earnings of any course's learners. Separately, Learnbay alumni report a 129%* average salary hike.`),
    p("*Self-reported by Learnbay alumni and indicative only; past results also do not guarantee future outcomes."),
    {
        type: "roiForm",
        eyebrow: "Chennai · AI Salary & ROI",
        title: "What could an AI role pay you in Chennai?",
        stats: [
            { value: "₹16.8 LPA", label: "Median AI engineer CTC in Chennai (Hyring, Nov 2026)" },
            { value: "₹18-35 LPA", label: "Mid-level GenAI and LLM engineers, India (Taggd, 2026)" },
        ],
        source: { text: "Hyring (Nov 2026); Taggd (Apr 2026)", href: id(H_SALARY) },
    },
];

/* ---------- fit ---------- */

const fit = [
    h2(H_FIT, "By background"),
    quick("Freshers need Python and classical ML taught properly. Engineers in IT services, however, gain most from a live track that reaches agents and LLMOps. Domain professionals should also look for electives in their industry."),
    table(["You are", "What you already have", "What to look for", "Programs that fit"], [
        ["A fresher or final-year student", "Fundamentals and time", "Python from basics, classical ML, a classroom or live batch", "Learnbay, DataMites, FITA Academy, SLA Institute"],
        ["A developer or tester in IT services", "Code, SDLC, client delivery", "RAG, agents with MCP, LLMOps on a live schedule", "Learnbay, ExcelR, HCL GUVI, upGrad (RAG and agents only)"],
        ["A data or BI analyst", "SQL, dashboards, business data", "ML depth, then GenAI on top", "Learnbay, Imarticus, HCL GUVI"],
        ["A plant, banking or healthcare professional", "Domain knowledge", "Domain electives and project briefs from your field", "Learnbay (domain electives), Great Lakes"],
        ["A manager or team lead", "Budget and delivery ownership", "Agents, governance and responsible AI, less coding depth", "Great Lakes, IITM Pravartak, Learnbay's managers track"],
    ], `Matched from each program's syllabus and stated audience, ${READ}.`, null),
    p("Picture a Java developer doing support work in Sholinganallur. For them, retrieval, agents and a safe route to production matter more than statistics. A quality engineer at an Oragadam plant, by contrast, knows the defect data but not the Python."),
    p(`Already delivering software to clients and drawn to client-site AI work? Then compare the ${a(FDE_BLOG, "forward deployed engineer programs reviewed for Chennai")}, or see Learnbay's ${a(FDE_CITY, "Forward Deployed Engineer Course in Chennai")}.`),
];

const kind = [
    h2(H_KIND, "GenAI vs agentic vs AI/ML"),
    quick("Pick classic AI/ML if you are new to models, GenAI to build LLM and RAG applications, and agentic AI if you already code. Still, the strongest 2027 programs teach all three in order."),
    table(["Type", "Core skills", "Who it suits", "Chennai examples"], [
        ["Classic AI/ML", "Python, statistics, regression, trees, neural networks, vision", "Freshers and analysts building a base", "DataMites, FITA Academy, SLA Institute, 360DigiTMG"],
        ["Generative AI", "LLMs, prompting, RAG, vector databases, fine-tuning", "Developers building AI features", "ExcelR, upGrad, Imarticus (GenAI layer)"],
        ["Agentic AI", "Tool calling, multi-agent systems, MCP, A2A, monitoring", "Engineers who already write Python", "IITM Pravartak (Phase 2), ExcelR"],
        ["All three in sequence", "Python to deployed agents with LLMOps and guardrails", "Professionals who want one complete track", "Learnbay, HCL GUVI, Great Lakes"],
    ], undefined, [3]),
    p("Generative AI makes content, from answers to summaries. Agentic AI, in contrast, plans and acts toward a goal, calling tools and other agents along the way. Yet an agent course without ML basics leaves gaps that interviewers find quickly."),
];

/* ---------- method and scorecard ---------- */

const CRIT_HEAD = ["Program", "Build depth", "Production depth", "Live teaching", "Chennai access", "Fee clarity", "Career help clarity", "Credential"];
/**
 * Build depth: ML foundations, RAG, LoRA-style tuning and agents with MCP and A2A all named (Yes), some (Partly), none of
 * the GenAI skills (No). Production depth: LLMOps or monitored deployment plus responsible AI with guardrails. Live
 * teaching: 150+ published live hours = Yes. Chennai access: a regular classroom or lab in Chennai you can attend = Yes;
 * an optional or conditional campus visit, or an address on another page = Partly. Fee clarity: an INR fee with tax
 * treatment stated = Yes; conflicting or untaxed figures = Partly; none = No. Career help clarity: support described
 * item by item, with terms for any “100%” or guarantee wording. Credential: a named university, industry or national
 * body on the certificate = Yes; the provider's own certificate = Partly.
 */
const CRIT = {
    Learnbay: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    "HCL GUVI": ["Partly", "Yes", "Yes", "Partly", "Yes", "Yes", "Yes"],
    "Great Lakes": ["Partly", "Yes", "Partly", "Partly", "Yes", "Yes", "Yes"],
    ExcelR: ["Partly", "Yes", "Partly", "Partly", "No", "Partly", "Partly"],
    "IITM Pravartak + Emeritus": ["Partly", "Partly", "Partly", "Partly", "Yes", "Partly", "Yes"],
    DataMites: ["No", "Partly", "Yes", "Yes", "Partly", "Yes", "Yes"],
    Imarticus: ["Partly", "Partly", "Yes", "Yes", "Partly", "Partly", "Partly"],
    "360DigiTMG": ["Partly", "Partly", "Partly", "Yes", "Yes", "Partly", "Partly"],
    upGrad: ["Partly", "Partly", "No", "Yes", "No", "Yes", "Partly"],
    "FITA Academy": ["No", "Partly", "Partly", "Yes", "No", "Partly", "Partly"],
    "SLA Institute": ["No", "Partly", "Partly", "Yes", "Partly", "Partly", "Partly"],
};
const yes = (r) => r.filter((c) => c === "Yes").length;
const allYes = Object.entries(CRIT).filter(([, r]) => yes(r) === r.length).map(([k]) => k);
if (allYes.length !== 1 || allYes[0] !== "Learnbay")
    throw new Error("best-ai-courses-in-chennai: the scorecard no longer matches the ranking");
const NEXT = Math.max(...Object.entries(CRIT).filter(([k]) => k !== "Learnbay").map(([, r]) => yes(r)));

const method = [
    h2(H_METHOD, "How we ranked"),
    quick(`We ranked on the published syllabus first. Then we applied six practical tests: production depth, live teaching, Chennai access, fee clarity, career help clarity and the credential. Every page was read on ${READ} or 10 December 2026.`),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Build depth.", html: "ML foundations, RAG, LoRA-style tuning and agents with MCP and A2A, each named in the module list.", cross: false },
            { title: "Production depth.", html: "Deployment you monitor and can roll back, plus responsible AI with guardrails.", cross: false },
            { title: "Live teaching.", html: "Published live hours with mentors, counted apart from recordings; 150+ hours counts as a full Yes.", cross: false },
            { title: "Chennai access.", html: "A classroom or lab in Chennai you can actually attend on a regular basis.", cross: false },
            { title: "Fee clarity.", html: "An INR fee on the page, with the GST treatment stated.", cross: false },
            { title: "Career help clarity.", html: "Support listed item by item, with terms behind any 100% or guarantee wording.", cross: false },
            { title: "Credential.", html: "A named university, industry or national body on the certificate.", cross: false },
        ],
    },
    h3(`Scorecard: How the ${N} Programs Score on Seven Tests`),
    p(`Learnbay is the only program that fully meets all seven. The next best, HCL GUVI, fully meets ${NEXT}. Every cell is also read off the syllabus, hours, fee, placement and location tables in this article:`),
    table(CRIT_HEAD, numbered.map((pk) => [pk.short, ...CRIT[pk.short]]), "Yes: fully met. Partly: some of it, or conflicting figures. No: not met or not published. Order follows the ranking, which weighs build depth most."),
    p("The ranking is not a straight count. Instead, build depth carries the most weight, because interviews test it. That is why ExcelR ranks fourth with no published fee, and DataMites sits sixth despite its classrooms."),
    p("Where a page contradicted itself on hours, fees or modules, we used the headline figure. We then named the conflict in that program's review."),
];

/* ---------- ratings ---------- */

const ratings = [
    h2(H_RATINGS, "Learner ratings"),
    quick("Learnbay averages 4.7 across 2,599 Google reviews and 4.5 on Course Report. Several Chennai institutes, however, show high scores on their own pages without a source. So weigh only ratings you can trace to an independent platform."),
    table(["Provider", "Rating and where it comes from"], numbered.map((pk) => [pk.provider, pk.rating]), `Read on ${READ}, except Learnbay's (noted 4 December 2026). “On its page” means the figure is printed by the provider itself.`),
    p("A rating printed on a course page is self-reported until you find it on Google, Trustpilot or Course Report. Trustpilot, for instance, shows no score for HCL GUVI or Besant Technologies, citing its guidelines."),
    p("Scores also cover whole companies. For example, Great Learning's 4.8 on Trustpilot spans every course it sells, not this AI program alone. So read three recent reviews of the exact course before trusting any average."),
];

/* ---------- others ---------- */

const others = [
    h2(H_OTHERS, "Not ranked"),
    quick("Besant Technologies, Boston Institute of Analytics and Credo Systemz come up in Chennai searches. We did not rank them: conflicting course details, no street address, or pages we could not read."),
    {
        type: "ul",
        items: [
            `<strong>Besant Technologies.</strong> Its ${ext(BESANT, "Gen AI course in Chennai")} lists RAG, LangChain, LangGraph and fine-tuning over 30+ hours, at branches from Velachery to Siruseri. The AI course page gives 80 hours in one place and 30+ in another, and no fee is published.`,
            `<strong>Boston Institute of Analytics.</strong> Its ${ext(BIA, "Data Science and AI program")} has Chennai campus pages for Guindy, Porur and other areas, with 4, 6 or 10-month tracks, but none of the pages we read gives a street address or a fee.`,
            "<strong>Credo Systemz.</strong> Its GenAI and agentic AI course pages could not be read on 9 December 2026, so we state nothing about them. Its forward deployed engineer course is reviewed in our Chennai FDE comparison.",
        ],
    },
    p("Three IIT Madras-linked options are also worth knowing about, even though they are not short professional programs:"),
    {
        type: "ul",
        items: [
            `<strong>IIT Madras BS in Data Science and Applications.</strong> A full ${ext(IITM_BS, "online degree")} from IIT Madras, for learners ready to commit to a multi-year course.`,
            `<strong>NPTEL.</strong> ${ext(NPTEL, "IIT and IISc courses")} on AI and ML that you can audit at no charge, with an optional paid proctored exam for a certificate. A sensible way to test your interest before you pay for a full program.`,
            `<strong>IITM Pravartak's shorter option.</strong> A ${ext(IITM_PCP, "7-month Professional Certificate in Generative AI and ML")} at ₹1,65,000 + GST, run with Emeritus at weekends. Its page states IITM Pravartak is not involved in career services.`,
        ],
    },
];

/* ---------- by role, checks, mistakes, glossary ---------- */

const roles = [
    h2("Where the Master Program Sits Among Learnbay's AI Tracks", "Learnbay by role"),
    quick("The GenAI and Agentic AI Master Program is Learnbay's main AI track for Chennai. Role-specific versions exist for developers, cloud engineers, managers and client-facing engineers."),
    table(["Your role or goal", "Learnbay program", "Length"], [
        ["Working professional or graduate moving into AI", a(PROGRAM, "GenAI and Agentic AI Master Program"), "9 months"],
        ["Software developer or SDE", a("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program, GenAI and Agentic AI"), "7-8 months"],
        ["Engineer building AI platforms", a("/ai-engineering-master-program", "AI Engineering Master Program"), "See program page"],
        ["IT professional delivering AI at client sites", a("/artificial-intelligence/forward-deployed-engineer-course", "Forward Deployed AI Engineer Program"), "12 months"],
    ], undefined, [0]),
    p(`For the national picture, our ${a(INDIA_BLOG, "comparison of AI programs across India")} ranks the online options that are not tied to any city.`),
];

const checks = [
    h2(H_CHECKS, "Questions to ask"),
    quick("Spend twenty minutes on these eight questions and most weak options drop out. Ask for each answer in writing, ideally as a page link."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "How many hours are live?", html: "And how many are recordings or self-paced add-ons.", cross: false },
            { title: "Which module teaches agents?", html: "Name the framework: LangGraph, CrewAI or AutoGen.", cross: false },
            { title: "Is MCP or A2A taught?", html: "As a module or lab, not a slide.", cross: false },
            { title: "Where do I deploy and monitor?", html: "Ask for the module that covers cost tracking and rollback.", cross: false },
            { title: "What is the total with GST?", html: "One number, including registration, in writing.", cross: false },
            { title: "Who issues the certificate?", html: "The institute itself, a partner body or a university.", cross: false },
            { title: "What exactly is the placement help?", html: "Mock interviews, referrals, interview counts and conditions.", cross: false },
            { title: "Can I sit in on a live class?", html: "A real batch, not a recorded demo.", cross: false },
        ],
    },
    p(`Learnbay's ${a(PROGRAM, "GenAI and Agentic AI Master Program")} answers all eight on its program page, and you can sit in on a live class before you decide.`),
];

const mistakes = [
    h2(H_MISTAKES, "Mistakes to avoid"),
    quick("Most poor choices start the same way: the course title is read first and the module list last."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Choosing the nearest classroom first.", html: "A centre ten minutes away is no help if the syllabus stops before RAG and agents.", cross: true },
            { title: "Taking “100%” at face value.", html: "Ask what the percentage covers and where the terms are written.", cross: true },
            { title: "Reading an innovation-hub certificate as a degree.", html: "IITM Pravartak certificates carry weight, but they are not IIT Madras degrees.", cross: true },
            { title: "Counting total hours, not live hours.", html: "A 240-hour course with 140 live hours is a 140-hour course with homework.", cross: true },
            { title: "Skipping the deployment module.", html: "Chennai's GCC interviews ask how you ran a model in production, not only how you built it.", cross: true },
            { title: "Paying before seeing a live class.", html: "A recorded demo shows the best day; a live batch shows a normal one.", cross: true },
        ],
    },
];

const glossary = [
    h2(H_GLOSSARY, "Glossary"),
    quick("These eight terms appear in almost every Chennai AI syllabus we read. Knowing them first also makes a counsellor call or a demo class easier to judge."),
    {
        type: "glossary",
        items: [
            { term: "RAG", html: "Retrieval-augmented generation: the model looks up your documents before answering, so replies cite real sources." },
            { term: "LoRA and QLoRA", html: "Ways to adapt a large model by training a small set of extra weights, cheaply enough for one GPU." },
            { term: "AI agent", html: "A system that plans steps toward a goal and calls tools or APIs to carry them out." },
            { term: "MCP", html: "Model Context Protocol: a standard way for an agent to connect to tools and data sources." },
            { term: "A2A", html: "Agent-to-agent protocol: lets agents built on different systems pass work to each other." },
            { term: "LLMOps", html: "Running LLM applications in production: versioning, serving, monitoring quality and token cost, and rolling back." },
            { term: "Guardrails", html: "Checks on what goes into and comes out of a model, to block unsafe, private or made-up answers." },
            { term: "GCC", html: "Global capability centre: a multinational's own tech and operations hub in India, a major AI employer in Chennai." },
        ],
    },
];

/* ---------- bottom line ---------- */

const bottom = [
    h2(H_BOTTOM, "Bottom line"),
    quick("For most Chennai professionals and graduates, Learnbay's GenAI and Agentic AI Master Program is the strongest choice. It has the most live hours here and the only syllabus covering all eight 2027 skills. Classroom institutes, meanwhile, suit a short first step."),
    p("Read past the course titles, and Chennai's AI options fall into three groups."),
    p("First, short classroom courses of 40 to 60 hours teach ML and deep learning well, close to home. However, most stop before agents. Second, branded online programs put a university or innovation-hub name on the certificate, with much teaching recorded."),
    p("Third, the smallest group teaches the whole path live: Python, ML, RAG, fine-tuning, agents, deployment and responsible AI. That is the group Chennai's GCC and product-team interviews are built around."),
    p(`Our pick is ${a(PROGRAM, "Learnbay's GenAI and Agentic AI Master Program")}: 400+ live hours over 9 months, with IIT Patna, IBM and Microsoft certificates. It also adds AI Co-Lab startup projects, a 3-year Flexi Pass and optional labs at Nungambakkam.`),
    p("<strong>Or start from your situation:</strong>"),
    table(["Your situation", "Start here", "Why"], [
        ["You work in IT or a domain role and want the full AI path, live", a(PROGRAM, "GenAI and Agentic AI Master Program"), "All eight skills, 400+ live hours, optional Nungambakkam labs"],
        ["You want weekend-only classes and an IITM Pravartak certificate", "HCL GUVI", "250+ live hours over 9 months, ₹1,79,999 incl. GST"],
        ["A US university name matters most and you learn well alone", "Great Lakes + UT Austin", "12 months online, mostly recorded, ₹2,75,000 + GST"],
        ["You already know ML and want GenAI and agents", "ExcelR", "PEFT, LangGraph and MCP in the syllabus; fee not published"],
        ["You need a classroom near Anna Nagar, Guindy or OMR", "DataMites", "Three Chennai centres, classical ML and deep learning"],
        ["You want a short deep learning course at the lowest published fee", "360DigiTMG", "₹40,000, Nungambakkam classroom, about 40 session hours"],
        ["You know Python, live near Porur and want a short RAG and agents class", "upGrad", "3-month classroom course; ask for the fee and hours"],
    ], undefined, [0]),
    p(`Ready to look closer? Fees, EMI plans and the Nungambakkam lab for Learnbay's ${a(CITY, "AI Course in Chennai")} are on its page. A counsellor can also compare it with any program on your list.`),
    p("Whichever you choose, pick the syllabus that ends in something deployed. Then start a portfolio project in the first month, and begin applying before the course is over."),
];

/* ---------- link panel ---------- */

const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "AI course comparisons",
            items: [
                { label: "Best AI Courses in India, Compared", href: INDIA_BLOG },
                { label: "Best AI Courses in Bangalore", href: "/blogs/best-ai-courses-in-bangalore-with-placement-assistance" },
                { label: "Best AI Courses in Pune", href: "/blogs/best-ai-courses-in-pune" },
                { label: "Best AI Courses in Delhi", href: "/blogs/best-ai-courses-in-delhi" },
                { label: "Generative AI and Agentic AI Courses", href: "/blogs/best-generative-ai-agentic-ai-courses" },
            ],
        },
        {
            title: "More in Chennai",
            items: [
                { label: "Best FDE Courses in Chennai", href: FDE_BLOG },
                { label: "Data Science Course in Chennai", href: DS_CITY },
                { label: "Machine Learning Course in Chennai", href: ML_CITY },
                { label: "FDE Course in Chennai", href: FDE_CITY },
            ],
        },
        {
            title: "Guides",
            items: [
                { label: "AI Jobs in India", href: "/blogs/ai-jobs-in-india" },
                { label: "Choosing an AI Course with Placement", href: "/blogs/how-to-choose-best-ai-course-in-india-with-placement" },
                { label: "Generative AI Learning Path", href: "/blogs/step-by-step-generative-ai-learning-path" },
                { label: "Agentic AI Frameworks Guide", href: "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI and Agentic AI Master Program", href: PROGRAM },
                { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
                { label: "Forward Deployed AI Engineer Program", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            ],
        },
    ],
};

/* ---------- FAQ (exactly the visible questions; comparison intent) ---------- */

const FAQ = [
    {
        q: "Which is the best AI course in Chennai for 2027?",
        a: `Of the ${N} programs we compared, Learnbay's GenAI and Agentic AI Master Program ranks first. Only its syllabus names ML foundations, RAG, LoRA, agents with MCP and A2A, LLMOps and responsible AI. It also runs 400+ live hours.`,
    },
    {
        q: "Which top AI courses in Chennai have a classroom?",
        a: "Six run regular classroom batches: DataMites (Anna Nagar, Guindy, Perungudi), Imarticus (Aminjikarai), 360DigiTMG (Nungambakkam), upGrad (Porur), FITA Academy (seven branches) and SLA Institute (KK Nagar, Navalur). Learnbay, meanwhile, teaches live online with optional labs on Haddows Road, Nungambakkam.",
    },
    {
        q: "How much do the AI programs compared here cost?",
        a: "Published fees run from ₹40,000 (360DigiTMG) to ₹2,75,000 + GST (Great Lakes). Learnbay is ₹1,59,000 + GST, with no-cost EMI from ₹7,999 a month. That is ₹469 per live hour with GST. ExcelR, upGrad and FITA Academy publish no fee.",
    },
    {
        q: "Does IIT Madras run an AI program for working professionals?",
        a: "Not as a department program. Instead, IITM Pravartak, IIT Madras's Technology Innovation Hub, certifies a 15-month online program run with Emeritus. It also co-certifies HCL GUVI's AI and ML program. IIT Madras also offers an online BS in Data Science.",
    },
    {
        q: "Does any Chennai AI program guarantee a job?",
        a: `None of the ${N} describes a guaranteed job offer. Imarticus states ten interviews under published conditions, and Learnbay offers assured AI job interviews with referrals across 350+ hiring partners. Labels such as 100% placement support describe help, not an offer.`,
    },
    {
        q: "Can freshers join these Chennai AI programs?",
        a: "Yes. Learnbay has no prerequisites and teaches Python from the basics with extra mentor help. DataMites, FITA Academy, SLA Institute and HCL GUVI also accept beginners. However, Great Lakes and the IITM Pravartak program ask for a bachelor's degree.",
    },
    {
        q: "Which program suits software engineers working on OMR?",
        a: "A live track that reaches agents and LLMOps suits them best. Learnbay's weekday batch runs Monday to Thursday, 8:00 to 10:30 PM IST, with a weekend-morning option. ExcelR also suits engineers who already know ML.",
    },
    {
        q: "How long does it take to become job-ready in AI?",
        a: "For most working professionals, 6 to 12 months of steady study covers Python, ML, RAG, agents and deployment, with projects to show. In contrast, courses of 40 to 60 hours teach the vocabulary, but rarely the portfolio.",
    },
    {
        q: "What do AI engineers earn in Chennai?",
        a: "Estimates differ. Internshala lists ₹12.1-14 LPA (June 2026), while Hyring's 2026 salary model puts the Chennai median at ₹16.8 LPA. Across India, Taggd puts mid-level GenAI and LLM engineers at ₹18-35 LPA. These are market figures, not course outcomes.",
    },
    {
        q: "Can I learn AI in Tamil in Chennai?",
        a: "HCL GUVI lists Tamil among its teaching languages for the AI and ML program. The other programs compared here either teach in English or do not state a language. So ask before you enrol.",
    },
];

/* ---------- the article ---------- */

const body = [
    quick(`The best AI courses in Chennai for 2027, by our reading of ${N} syllabi: Learnbay's GenAI and Agentic AI Master Program first, for ML, GenAI, agents with MCP and A2A, LLMOps and 400+ live hours. HCL GUVI and Great Lakes follow for certificates, and DataMites for Chennai classrooms.`),
    table(["Quick facts", ""], [
        ["Programs compared", `${N}, each read on its official page on ${READ}`],
        ["Published fee range", "About ₹40,000 to ₹2,75,000 + GST"],
        ["Regular Chennai classrooms", `6 of ${N} programs`],
        ["Syllabi teaching A2A", `1 of ${N} (Learnbay)`],
        ["Chennai share of India's AI job postings", "6.4% (CBRE Research, Feb 2026)"],
        ["Chennai AI engineer median CTC", "₹16.8 LPA (Hyring, Nov 2026)"],
    ], undefined, null),
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: `Best AI courses in Chennai for 2027: ${N} programs compared on syllabus, fees and placement`, width: 1200, height: 400 },
    ...sideBySide,
    ...stack,
    ...depth,
    ...reviewBlocks,
    ...fees,
    ...value,
    ...placement,
    ...where,
    ...market,
    ...fit,
    ...kind,
    ...method,
    ...ratings,
    ...others,
    ...roles,
    ...checks,
    ...mistakes,
    ...glossary,
    ...bottom,
    panel,
];

const programLinks = JSON.stringify(body).split(`href=\\"${PROGRAM}\\"`).length - 1;

export const article = {
    slug: SLUG,
    layout: "v2",
    title: `Best AI Courses in Chennai 2027: ${N} Programs Compared`,
    description: `Best AI courses in Chennai for 2027: ${N} programs compared on GenAI and agent syllabus, live hours, fees, Chennai classrooms, certificates and placement.`,
    canonical: URL,
    ogImage: COVER,
    keywords: "best ai courses in chennai, top ai courses in chennai, best ai course in chennai 2027, ai course comparison chennai, generative ai and agentic ai courses chennai compared",
    h1: `Best AI Courses in Chennai (2027): ${N} Programs Compared`,
    h1Highlight: `${N} Programs Compared`,
    eyebrow: "AI courses · Chennai · 2027",
    category: "Course comparison",
    standfirst: `We read the syllabus, fees and placement wording of ${N} AI programs open to Chennai learners. Only one teaches all eight skills of the 2027 AI stack, six run Chennai classrooms, and none promises a job.`,
    caption: null,
    facts: [
        { value: "6.4%", label: "of India's AI job postings are in Chennai", href: id(H_MARKET) },
        { value: `1 of ${N}`, label: "syllabi teach A2A by name", href: id(H_STACK) },
        { value: `6 of ${N}`, label: "run regular Chennai classrooms", href: id(H_WHERE) },
        { value: "₹16.8 LPA", label: "median AI engineer CTC in Chennai", href: id(H_SALARY) },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-18T00:00:00+05:30",
    modified: "2026-12-18T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: `Best AI courses in Chennai for 2027: ${N} programs compared on syllabus, fees and placement`, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "GenAI and Agentic AI Master Program",
        meta: "9 months · 400+ live hours · IIT Patna, IBM and Microsoft certified · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: programLinks }],
    finalCta: {
        title: "Have a Learnbay counsellor check your Chennai AI shortlist",
        text: "Name any two programs from this list; in 15 minutes a counsellor compares their modules, live hours, fees and career help with you.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best AI Courses in Chennai",
    disclosure: `Disclosure: the #1 program here is Learnbay's own. Learnbay has trained 35,000+ learners since 2015; we applied the same seven tests to all ${N} programs, ours included, from each provider's published pages.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Reviews", href: id(H_REVIEWS) },
        { label: "Syllabus", href: id(H_STACK) },
        { label: "Fees", href: id(H_FEES) },
        { label: "Salaries", href: id(H_SALARY) },
    ],
    itemList: {
        "@type": "ItemList",
        "@id": `${URL}#ranking`,
        name: `Best AI Courses in Chennai (2027): ${N} Programs Compared`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: N,
        itemListElement: numbered.map((pk, i) => ({ "@type": "ListItem", position: i + 1, name: `${pk.provider}: ${pk.program}`, url: `${URL}#${rid(pk)}` })),
    },
    liveLdTypes: [],
    related: ["best-ai-courses-in-india-compared", "best-forward-deployed-engineer-courses-in-chennai", "ai-jobs-in-india"],
    next: null,
    blocks: body,
    leads: { ...LEADS.ai(N), noMode: 1, heroTitle: `Not sure which of these ${N} Chennai AI programs fits you?` },
    faq: { heading: "Best AI Courses in Chennai: Your Questions", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026; updated 10 Dec 2026", toc: "FAQs" },
};
