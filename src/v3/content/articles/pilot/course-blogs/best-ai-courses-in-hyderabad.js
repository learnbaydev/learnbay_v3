import { ASSET } from "@/v3/lib/asset";
import { LEADS, PARTNER_LOGOS } from "../comparison-blog-kit";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";

/**
 * /blogs/best-ai-courses-in-hyderabad (new, 9 Dec 2026; course-city blog plan, COURSE-BLOG-BRIEF.md).
 *
 * Keyword split (Keyword Owners sheet): this blog owns "best ai courses in hyderabad" (210/month) and its "top"
 * variant. The city page /datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad owns "AI course /
 * courses / training / institute / classes / fees in Hyderabad", so those terms appear here only as its link anchor.
 *
 * Learnbay program: GenAI and Agentic AI Master Program (facts from locations/course-city/course-ai.ts and the
 * program's module list in locations/pilot/bangalore-ai.ts). Hyderabad: live online, optional classroom labs at the
 * HITEC City lab (HUDA Techno Enclave), counselling at the KPHB centre, NSL Centrum Mall (ai-hyderabad.ts).
 *
 * Local-first, as the FDE Hyderabad blog: only programs that teach or run batches in Hyderabad are ranked (a
 * classroom, centre or campus sessions in the city). Every official page below was read on 9 Dec 2026:
 *  - IIIT Hyderabad + TalentSprint, AI/ML: https://talentsprint.com/course/ai-machine-learning-iiit-hyderabad (and the
 *    hub https://talentsprint.com/iiit-hyderabad, which says 12 months)
 *  - IIIT Hyderabad + TalentSprint, GenAI: https://talentsprint.com/course/generative-ai-and-prompt-engineering-iiit-hyderabad
 *  - IIT Hyderabad + TalentSprint: https://talentsprint.com/course/artificial-intelligence-iit-hyderabad
 *  - IIT Hyderabad AI Launchpad, Applied AI: https://ailaunchpad.cse.iith.ac.in/programs/applied-ai
 *  - Codegnan: https://codegnan.com/courses/data-science-with-agentic-ai-course-in-hyderabad/
 *  - NareshIT: https://nareshit.com/courses/generative-ai-online-training
 *  - Quality Thought: https://qualitythought.in/gen-ai/ and https://qualitythought.in/contact-us/
 *  - Boston Institute of Analytics: the Begumpet course page and https://bostoninstituteofanalytics.org/campus-locations/
 *  - DataMites: https://datamites.com/artificial-intelligence-course-training-hyderabad/
 *  - 360DigiTMG: https://360digitmg.com/india/hyderabad/artificial-intelligence-ai-certification-course-training-institute
 *  - Not ranked (see "Also checked"): Innomatics, Kelly Technologies, ExcelR, ISB Executive Education.
 *  - Added on 10 Dec 2026 (audit, AUDIT-FIX-BRIEF.md): upGrad AI Pro, Generative AI and Agentic AI, read that day at
 *    https://www.upgrad.com/offline-centres/generative-ai-agentic-ai-course-in-ameerpet/ (Ameerpet centre address,
 *    3 months, hybrid, no fee or hours shown, upGrad + IIIT Bangalore add-on certificate, results disclaimer).
 * Google ratings for NareshIT and Quality Thought were read on Maps on 4 Dec 2026 (research/hyderabad.md); other
 * scores are the ones each provider shows on its own page, labelled as such. No batch dates are shown.
 * 10 Dec 2026 audit pass: competitor marketing phrases are attributed flatly (no quoted taglines), a cost-per-live-hour
 * section and a depth-for-interviews section were added, and the prose was tightened for readability.
 *
 * Market sources (each read 9 Dec 2026): see the constants below. Market figures are never Learnbay outcomes.
 */
export const SLUG = "best-ai-courses-in-hyderabad";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const DATE = "9 December 2026";

const PROGRAM = "/genai-and-agentic-ai-master-program";
const CITY = "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad";
const FDE_CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad";
const FDE_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-hyderabad";
const INDIA_BLOG = "/blogs/best-ai-courses-in-india-compared";
const DS_BLOG = "/blogs/best-data-science-course-in-hyderabad";
const ML_CITY = "/datascience/hyderabad/machine-learning-course-training-in-hyderabad";
const DS_CITY = "/datascience/hyderabad/data-science-course-training-in-hyderabad";
const GENAI_BLOG = "/blogs/best-generative-ai-agentic-ai-courses";
const CO_LAB = "/ai-co-lab";
const COVER = `${ASSET}/images/blog/best-ai-courses-in-hyderabad-cover-1200.webp`;

// Market and salary sources, each read on 9 Dec 2026
// CBRE Research via Business Today, 18 Feb 2026: Hyderabad 12.5% of India's AI job openings (64,500+ Naukri listings)
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// FICCI-Anarock via People Matters, 14 Sep 2026: ~515 GCCs (Mar 2026), 3 lakh+ staff, 50-70 more within a year
const GCC = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Telangana Today, 25 Apr 2026: LinkedIn AI Labor Market Report 2026, Hyderabad AI engineering hiring +51%+
const LINKEDIN = "https://telanganatoday.com/hyderabad-sees-over-51-pc-growth-as-demand-spreads-beyond-bengaluru";
// Anarock, 10 Aug 2026: H1 2026 GCC leasing in Hyderabad 3.1 mn sq ft, +68%, 16% of India's GCC leasing
const ANAROCK = "https://anarock.com/blogs/gcc-india-how-global-capability-centres-are-reshaping-commercial-real-estate-demand";
// Analytics India Magazine, 11 Feb 2026: UBS Gachibowli centre, ~3,000 hires in two years, AI among growth areas
const UBS = "https://analyticsindiamag.com/ai-news/ubs-opens-new-gcc-in-hyderabad-plans-to-add-3000-jobs";
// Analytics India Magazine, 24 Sep 2026: Syneos Health centre, 700+ staff, AI teams
const SYNEOS = "https://analyticsindiamag.com/ai-news/us-biopharma-co-syneos-health-opens-137000-sq-ft-global-life-sciences-and-technology-centre-in-hyderabad";
// Deccan Chronicle, 5 Dec 2026: Global AI City, Telangana AI Innovation Hub, HyperVault (TCS) AI data centre up to 1 GW
const DC_AI = "https://www.deccanchronicle.com/amp/southern-states/telangana/hyderabads-ai-push-goes-beyond-software-2011219";
// Taggd, 21 Apr 2026: Hyderabad mid-level AI engineers ₹12-28 LPA; national bands by role
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// Hyring, updated 27 Nov 2026: AI engineer, Hyderabad, modelled CTC median ₹18.9 LPA, P25 ₹12.9 LPA, P75 ₹32.1 LPA
const HYRING = "https://hyring.com/jobseeker-toolkit/salary/ai-engineer-salary-in-hyderabad";
// foundit via IANS, Telangana Today, 2 Sep 2026: AI pay 0-3 yrs ₹8.87-15.41 LPA (India), +23% 2024-26; Hyderabad "closest challenger"
const FOUNDIT = "https://telanganatoday.com/ai-jobs-in-india-see-23-pcsalary-growth-between-2024-and-2026-foundit-report";
// Wikipedia, Hyderabad Metro: Red Line Miyapur-LB Nagar, Blue Line Nagole-Raidurg, interchange at Ameerpet
const METRO = "https://en.wikipedia.org/wiki/Hyderabad_Metro";
const LEARNBAY = {
    title: "Learnbay + IIT Patna + IBM: GenAI and Agentic AI Master Program",
    short: "Learnbay",
    provider: "Learnbay + IIT Patna + IBM",
    program: "GenAI and Agentic AI Master Program",
    page: { href: PROGRAM, label: "learnbay.co", internal: true },
    length: "9 months",
    live: "400+ live hours",
    feeSort: 159000,
    fee: "₹1,59,000 + 18% GST",
    total: "₹1,87,620 with GST; no-cost EMI from ₹7,999 a month",
    where: "HITEC City lab (HUDA Techno Enclave) for optional project sessions; KPHB centre (NSL Centrum Mall) for counselling",
    mode: "Live online, weekday nights or weekend mornings, with optional classroom labs",
    cert: "IBM, Microsoft, IIT Patna (Applied AI course completion), capstone",
    placement: "Assured AI job interviews, mock rounds, referrals across 350+ hiring partners",
    rating: "4.7 on Google (2,599 reviews, read 4 Dec 2026)",
    grid: [
        "Yes: regression to BERT",
        "Yes: vector DBs, LangChain, LlamaIndex",
        "Yes: LoRA and QLoRA",
        "Yes: AutoGen, CrewAI, LangGraph",
        "Yes: MCP, ACP and A2A",
        "Yes: full module, monitoring and cost",
        "Yes: full module, human sign-off",
    ],
    score: ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    inside: "Seven modules run over 9 months. First, a three-day induction maps your target role, and Python for GenAI starts from the first line of code. Next comes a month of machine learning, deep learning and NLP, up to BERT. Two months of generative AI then cover prompting, Hugging Face, RAG on vector databases, and LoRA and QLoRA fine-tuning. Diffusion models and Azure OpenAI also sit in that block. After that, you build agents in AutoGen, CrewAI and LangGraph and link them over MCP, ACP and A2A. LLMOps then ships the work with FastAPI, containers, monitoring and cost control. Finally, a responsible AI module closes on guardrails, human sign-off and audit readiness.",
    apart: "Of the eleven syllabi here, it is the only one that names every skill in our grid as taught content, A2A included. Teaching is also live for 400+ hours, so you can question a mentor in every class. Batches hold 25 seats, and capstones come with AI Co-Lab briefs from 30+ AI startups. If you miss a module, the 3-year Flexi Pass lets you rejoin it with a later batch.",
    check: "Classes stream live, so you can join from anywhere in the city. For project work, you can also book classroom lab sessions at HITEC City through a counsellor. Counsellors meet you at the KPHB centre too. Plan for 8 to 10 hours a week. Job assistance runs for a year after completion and asks for 70% in assessments; still, no course can guarantee a job.",
    spec: {
        who: "Developers, analysts, domain specialists and graduates who want GenAI and agents end to end, alongside a job",
        length: "9 months, 400+ live hours",
        fee: "₹1,59,000 + 18% GST; no-cost EMI over 6, 9 or 12 months from ₹7,999 a month; scholarship up to 25% on profile review",
        career: "Assured AI job interviews, portfolio and resume reviews, mock interviews, referrals across 350+ hiring partners",
    },
};
const QUALITY = {
    title: "Quality Thought: Gen AI Development Program, Ameerpet",
    short: "Quality Thought",
    provider: "Quality Thought",
    program: "Gen AI Development Program",
    page: { href: "https://qualitythought.in/gen-ai/", label: "qualitythought.in" },
    length: "4 months (3 months in another section)",
    live: "200+ training hours; live share not stated",
    feeSort: 60000,
    fee: "₹60,000",
    total: "GST not stated",
    where: "Aditya Enclave, Nilgiri Block, Ameerpet; branches named in Madhapur, KPHB and Miyapur",
    mode: "Institute training with recorded sessions on its LMS; format not spelt out",
    cert: "Quality Thought, with a verification ID; Ramana Soft internship certificate",
    placement: "Placement support; its page states 500+ hiring partners and a 95% rate, with no source",
    rating: "4.6 on Google (2,358, Ameerpet listing, read 4 Dec 2026)",
    grid: [
        "Partly: an ML workflow; CNN and RNN named",
        "Yes: Pinecone, Chroma, Weaviate, Milvus",
        "Yes: LoRA, QLoRA, full fine-tuning",
        "Yes: LangChain agents, Semantic Kernel, CrewAI",
        "Partly: in page tags, not the syllabus",
        "Yes: Docker, Kubernetes, CI/CD, three clouds",
        "Yes: bias, fairness, GDPR and HIPAA",
    ],
    score: ["Yes", "Partly", "Yes", "Partly", "Yes", "Partly", "Yes"],
    inside: "The module list starts with the ML workflow and deep learning: CNNs, RNNs and LSTMs in PyTorch or TensorFlow. Next come transformers, embeddings and tokenisation, then RAG on four vector stores. Fine-tuning is taught three ways: LoRA, QLoRA and full fine-tuning. Agents are then built with LangChain, Semantic Kernel and CrewAI. After that, a production block covers MLOps, AIOps, Docker, Kubernetes and CI/CD on AWS, Azure and GCP. Finally, a responsible AI block covers bias, fairness and data rules such as GDPR and HIPAA.",
    apart: "Its production block is broad for a ₹60,000 published fee, with Kubernetes and CI/CD named. The institute also sits on the Aditya Enclave block in Ameerpet, a short walk from the metro interchange.",
    check: "The page gives 4 months in one place but 3 months with 200 session hours in another. It also does not say how many hours are live. MCP and A2A appear only in page tags, not in the syllabus. A pay-after-placement option is mentioned for eligible candidates, but no terms are published. Finally, GST is not mentioned beside the fee.",
    spec: {
        who: "Python learners near Ameerpet who want a classroom GenAI program with deployment in scope",
        length: "4 months on one section of the page, 3 months on another",
        fee: "₹60,000; GST not stated",
        career: "Placement support, mock interviews and an internship with Ramana Soft; no terms published",
    },
};
const CODEGNAN = {
    title: "Codegnan: Data Science with GenAI and Agentic AI, Nizampet and Ameerpet",
    short: "Codegnan",
    provider: "Codegnan",
    program: "Data Science with Agentic AI Course in Hyderabad",
    page: { href: "https://codegnan.com/courses/data-science-with-agentic-ai-course-in-hyderabad/", label: "codegnan.com" },
    length: "100-day intensive program",
    live: "Hours not stated",
    feeSort: 55000,
    fee: "₹55,000 offer (listed at ₹70,000)",
    total: "GST not stated",
    where: "Nizampet X Roads beside JNTUH Metro, and PANCOM Business Center, Ameerpet",
    mode: "Classroom training in Hyderabad, or online",
    cert: "Codegnan completion and module-wise certificates; Nasscom, Microsoft and HackerRank named",
    placement: "Placement assistance, 150+ drives a year, 850+ hiring partners",
    rating: "4.8 from 2,932 Google reviews (widget on its own page)",
    grid: [
        "Yes: regression to XGBoost, CNNs",
        "Yes: vector databases",
        "Yes: LoRA, QLoRA, Unsloth",
        "Yes: multi-agent systems",
        "Yes: builds an MCP server; A2A named",
        "Partly: cloud deployment; LLMOps not named",
        "Partly: safety and guardrails",
    ],
    score: ["Yes", "Yes", "Partly", "Not stated", "Yes", "Partly", "Yes"],
    inside: "A data science base comes first. It covers Python with FastAPI and Streamlit, pandas and NumPy, and feature engineering. Then come regression, SVMs, decision trees, XGBoost and k-means, followed by deep learning, NLP and computer vision. The AI half adds generative AI, RAG with vector databases and an MCP section where you build a server. It also names the A2A protocol, multi-agent systems, agent evaluation, safety and guardrails. Finally, you fine-tune Llama with LoRA, QLoRA and Unsloth.",
    apart: "Besides Learnbay, it is the only local syllabus that names both MCP and A2A, and LoRA fine-tuning sits beside them. It also keeps two classrooms on the Red Line side of the city: Nizampet, near JNTUH Metro, and Ameerpet.",
    check: "The page states 100 days but no hours, so you cannot see how much teaching is live. The ₹55,000 is also a limited-time figure, and GST is not mentioned. Its counters differ too: one block shows 0 students placed and another 3,245+. Finally, the main branch is in Vijayawada.",
    spec: {
        who: "Beginners and early-career developers near Kukatpally or Ameerpet who want ML and agents in one classroom course",
        length: "100 days; hours not stated",
        fee: "₹55,000 offer, listed at ₹70,000; GST not stated",
        career: "Placement assistance with mock interviews, drives and 850+ hiring partners; no guarantee terms",
    },
};
const IIITH = {
    title: "IIIT Hyderabad + TalentSprint: PG Certification Program in AI and Machine Learning",
    short: "IIIT Hyderabad + TalentSprint",
    provider: "IIIT Hyderabad + TalentSprint",
    program: "PG Certification Program in Artificial Intelligence and Machine Learning",
    page: { href: "https://talentsprint.com/course/ai-machine-learning-iiit-hyderabad", label: "talentsprint.com" },
    length: "9 months (PG); 6-month Advanced option",
    live: "368 hours of live weekend classes and labs",
    feeSort: 300000,
    fee: "₹3,00,000 + 18% GST (Advanced: ₹2,00,000 + GST)",
    total: "₹3,54,000 with GST; application fee ₹2,000",
    where: "Two visits to the IIIT Hyderabad campus; classes online",
    mode: "Live online on weekends, with recorded archives",
    cert: "Issuer not stated on the course page",
    placement: "No placement service described",
    rating: "No independent rating found",
    grid: [
        "Yes: algorithms to advanced deep learning",
        "Yes: RAG with LangChain",
        "Partly: BERT and GPT fine-tuning; LoRA not named",
        "Partly: agentic systems in one module",
        "No",
        "Yes: MLOps and LLMOps (PG option only)",
        "Partly: monitoring, governance and reliability",
    ],
    score: ["Yes", "Partly", "Partly", "Yes", "Partly", "Yes", "No"],
    inside: "A bridge in Python, maths and statistics comes first. The modules then run from programming and classical algorithms to problem formulation and neural networks, then deep learning. After that, advanced deep learning covers generative AI and agentic systems. The PG option adds a fifth module on MLOps, LLMOps and agentic AI in production. Beside the classes run 132 hours of hands-on projects, four hackathons and fifteen suggested capstones.",
    apart: "It publishes 368 hours of live weekend classes and labs, the second-largest live figure here. Its classical ML and deep learning modules are also among the deepest in this list. Besides, two visits to the IIIT Hyderabad campus are built in.",
    check: "At ₹3,00,000 plus 18% GST, it is the highest fee here, and fees are non-refundable. The page also describes no placement service. MCP and A2A are not named, and LoRA is not mentioned. Finally, the TalentSprint hub page says 12 months, while the course page says 9 or 6. Entry asks for a year of experience and coding.",
    spec: {
        who: "Tech professionals with 1+ years and a coding background who value IIIT Hyderabad's name over career services",
        length: "9 months (PG) or 6 months (Advanced, without the projects)",
        fee: "₹3,00,000 or ₹2,00,000, each with 18% GST on top; non-refundable",
        career: "None described",
    },
};
const BIA = {
    title: "Boston Institute of Analytics: Generative AI and Agentic AI Development, Begumpet",
    short: "Boston Institute of Analytics",
    provider: "Boston Institute of Analytics",
    program: "Generative AI & Agentic AI Development",
    page: {
        href: "https://bostoninstituteofanalytics.org/india/hyderabad/begumpet/school-of-technology-ai/generative-ai-agentic-ai-development/",
        label: "bostoninstituteofanalytics.org",
    },
    length: "4 months (certification), 6 (diploma) or 10 (master diploma)",
    live: "200+ hours of learning and practice; live share not stated",
    feeSort: null,
    fee: "Not published",
    total: "Not published; no-cost EMI mentioned",
    where: "Begumpet campus (Oyster Complex, Greenlands Road), plus HITEC City, Gachibowli, Raidurg, Financial District, Uppal and Nanakramguda",
    mode: "Classroom, or classroom blended with instructor-led online sessions",
    cert: "Two certificates, GenAI and agentic AI; issuer not named",
    placement: "Resume building, interview preparation, 350+ corporate partners",
    rating: "4.9 shown on its own page; source not stated",
    grid: [
        "Not stated",
        "Yes: a multi-modal RAG system",
        "Not stated",
        "Yes: LangChain, AutoGen, CrewAI, LangGraph",
        "Not stated",
        "Yes: deployment and AgentOps",
        "Yes: agents deployed with guardrails",
    ],
    score: ["Partly", "Partly", "Yes", "Partly", "Yes", "No", "Yes"],
    inside: "The Begumpet page describes outcomes rather than a module list. First comes multi-modal RAG. Then agents and multi-agent systems are built in LangChain, AutoGen, CrewAI and LangGraph. After that come deployment and AgentOps with guardrails. The page lists 15+ agentic projects and one enterprise capstone, across three tiers of 4, 6 or 10 months.",
    apart: "It lists more Hyderabad campuses than any other provider here: Begumpet, HITEC City, Gachibowli, Raidurg, the Financial District, Uppal and Nanakramguda. So if a classroom near your office matters most, that reach is its strength.",
    check: "No fee is published on the course, centre or fees pages. The page also gives no detailed syllabus, so fine-tuning, MCP and classical ML cannot be confirmed. In addition, the certificate names no issuer. The page also gives two learner counts, 15k+ in one place and 2,000+ in another.",
    spec: {
        who: "Learners who want an in-person class close to a west Hyderabad office and can confirm the syllabus on a call",
        length: "4, 6 or 10 months, by tier",
        fee: "Not published",
        career: "Resume building, interview preparation and access to 350+ corporate partners; no guarantee",
    },
};
const NARESH = {
    title: "NareshIT: Gen AI and Agentic AI with Python, Ameerpet",
    short: "NareshIT",
    provider: "NareshIT (Naresh i Technologies)",
    program: "Gen AI and Agentic AI with Python",
    page: { href: "https://nareshit.com/courses/generative-ai-online-training", label: "nareshit.com" },
    length: "4 months",
    live: "Hours not stated",
    feeSort: 27000,
    fee: "₹27,000",
    total: "GST not stated",
    where: "Durga Bhavani Plaza, Satyam Theatre Road, Ameerpet; branches at KPHB and JNTU",
    mode: "Ameerpet batches online and offline; evening batch live online",
    cert: "Course completion certificate; issuer not named",
    placement: "Resume reviews, mock interviews, placement drives",
    rating: "4.4 on Google (7,787, Ameerpet head office, read 4 Dec 2026)",
    grid: [
        "Partly: ML and deep learning as topics",
        "Yes: vector DBs, advanced RAG",
        "Yes: LoRA and QLoRA",
        "Yes: LangChain, LangGraph, CrewAI",
        "Partly: MCP; A2A not named",
        "Yes: LLMOps and deployment modules",
        "Yes: an AI security module, guardrails",
    ],
    score: ["Yes", "Yes", "Partly", "Not stated", "Yes", "Partly", "Partly"],
    inside: "The page lists seventeen modules and 187 topics, but only the first module's topics in detail. Those take in Python, ML, deep learning, NLP, LLMs, prompting, RAG and vector databases. They also cover LangChain, CrewAI, MCP, FastAPI, Hugging Face, and LoRA and QLoRA fine-tuning. Later module titles include LangGraph, advanced RAG, multimodal AI, LLMOps and AI security. After those come local LLMs, deployment and DevOps, projects, interview preparation and an internship.",
    apart: "At ₹27,000, it has the lowest published fee among the ranked programs. Even so, its module titles reach agents, MCP, LLMOps and AI security. NareshIT is also one of Ameerpet's largest institutes, with branches at KPHB and JNTU.",
    check: "Most modules appear as titles only, and no hours are published, so ask for the full topic list. Batches are also large: the Ameerpet batch shows 100 seats. GST is not mentioned, and the certificate issuer is not named. Finally, the site's placement banner describes assistance, not a guarantee.",
    spec: {
        who: "Budget-first beginners near Ameerpet who can learn in a large batch",
        length: "4 months; hours not stated",
        fee: "₹27,000 per batch; GST not stated",
        career: "Resume reviews, mock interviews and access to placement drives",
    },
};

// read 10 Dec 2026 (audit): a local classroom the 9 Dec list had missed
const UPGRAD = {
    title: "upGrad + IIIT Bangalore: AI Pro Generative AI and Agentic AI, Ameerpet",
    short: "upGrad",
    provider: "upGrad (IIIT Bangalore add-on certificate)",
    program: "AI Pro: Generative AI and Agentic AI Course",
    page: { href: "https://www.upgrad.com/offline-centres/generative-ai-agentic-ai-course-in-ameerpet/", label: "upgrad.com" },
    length: "3 months",
    live: "Hours not stated; online learning plus classroom sessions",
    feeSort: null,
    fee: "Not published",
    total: "Not published; scholarships of up to 50% mentioned",
    where: "upGrad centre, Swathi Anukar Building, Kumar Basti, Ameerpet; linked pages for seven more Hyderabad areas",
    mode: "Hybrid: online learning with classroom sessions at the Ameerpet centre",
    cert: "upGrad, plus an IIIT Bangalore add-on certificate after an IIITB masterclass",
    placement: "Career support, placement assistance and a placement cell; the page says results may vary",
    rating: "No rating shown on the page",
    grid: [
        "Partly: ML basics, deep learning fundamentals",
        "Yes: RAG pipelines, FAISS",
        "Partly: fine-tuning named; LoRA not named",
        "Yes: LangChain, LangGraph",
        "No",
        "Partly: deployment, MLOps basics",
        "Yes: responsible AI practices",
    ],
    score: ["Yes", "Partly", "Partly", "Not stated", "Yes", "No", "Yes"],
    inside: "Python for AI opens the course, with machine learning basics and deep learning fundamentals. Next come large language models, transformer architecture, fine-tuning and model evaluation. RAG pipelines follow, on vector databases and embeddings with FAISS. After that, you build agents with LangChain and LangGraph. Finally, deployment, MLOps basics and responsible AI practices close the list.",
    apart: "It brings a national brand's classroom to Ameerpet, at upGrad's own centre in Kumar Basti. In addition, attending an IIITB masterclass earns an IIIT Bangalore add-on certificate. The three capstones, a document intelligence platform, a workflow agent and a RAG assistant, also suit document-heavy employers.",
    check: "No fee or teaching hours are published, so ask for both in writing. At 3 months, the course is also short for ML, LLMs, RAG, agents and deployment together. MCP and A2A are not named, and LoRA is not mentioned. Finally, the page gives two project counts: 15+ in one place and 12+ in the FAQ.",
    spec: {
        who: "Learners near Ameerpet who want a short classroom course on RAG and agents from a national brand",
        length: "3 months; hours not stated",
        fee: "Not published; scholarships of up to 50% mentioned",
        career: "Placement assistance and a placement cell; the page says individual results may vary",
    },
};
const IITH = {
    title: "IIT Hyderabad + TalentSprint: Professional Certification Program in Artificial Intelligence",
    short: "IIT Hyderabad + TalentSprint",
    provider: "IIT Hyderabad + TalentSprint",
    program: "Professional Certification Program in Artificial Intelligence",
    page: { href: "https://talentsprint.com/course/artificial-intelligence-iit-hyderabad", label: "talentsprint.com" },
    length: "6 months",
    live: "200 hours of live learning plus 60 hours of lab",
    feeSort: 200000,
    fee: "₹2,00,000 + 18% GST (₹1,50,000 with scholarship)",
    total: "₹2,36,000 with GST at the full fee; application fee ₹2,000",
    where: "A 2-day immersion on the IIT Hyderabad campus; classes online",
    mode: "Live online weekend classes",
    cert: "IIT Hyderabad",
    placement: "No placement service described",
    rating: "No independent rating found",
    grid: [
        "Yes: regression to transformers",
        "Not stated",
        "Partly: LLM fine-tuning; LoRA not named",
        "Partly: agentic AI inside one module",
        "No",
        "Not stated",
        "Yes: responsible AI in module 6",
    ],
    score: ["Partly", "Partly", "Partly", "Partly", "Partly", "Yes", "No"],
    inside: "Six modules run from regression and classification to ensembles, clustering and dimensionality reduction. Then come neural networks and deep learning in PyTorch, computer vision, speech and NLP. After that, advanced deep learning covers transformers. The last module covers VAEs, GANs and diffusion, then LLM training, fine-tuning and prompting. It also covers agentic AI and responsible AI, with capstone projects.",
    apart: "The certificate comes from IIT Hyderabad itself. The syllabus is also the most model-centric in this list, so it sits closer to an ML engineering course than to app-building. In addition, a 2-day campus immersion is included.",
    check: "RAG, MCP, A2A and deployment are not named, so the GenAI application layer is thin. The page also describes no placement service. Eligibility asks for a STEM degree, six months of work and basic coding. However, the form accepts under a year, and the scholarship terms are not spelt out.",
    spec: {
        who: "STEM graduates who want model fundamentals and an IIT Hyderabad certificate more than app-building",
        length: "6 months, 200 live hours plus 60 hours of lab",
        fee: "₹2,00,000 + 18% GST, or ₹1,50,000 + GST with a scholarship",
        career: "None described",
    },
};
const DIGI = {
    title: "360DigiTMG: Artificial Intelligence Course, Madhapur",
    short: "360DigiTMG",
    provider: "360DigiTMG",
    program: "Artificial Intelligence Course in Hyderabad",
    page: { href: "https://360digitmg.com/india/hyderabad/artificial-intelligence-ai-certification-course-training-institute", label: "360digitmg.com" },
    length: "3 months (2 or 2.5 in the course menus)",
    live: "40 or 80 hours of sessions (both stated)",
    feeSort: 40000,
    fee: "₹40,000 (₹55,000 shown beside it)",
    total: "“Applicable with 18% taxes”; unclear whether on top",
    where: "Vijaya Towers, Ayyappa Society Road, Madhapur",
    mode: "Live online, classroom or blended; sessions recorded",
    cert: "360DigiTMG; AiSPRY internship certificate; a university certificate, university not named",
    placement: "Job assistance, a placement cell and job drives; its page states 100% job assistance, with no terms",
    rating: "4.8 (its own page, source not stated)",
    grid: [
        "Yes: deep learning is the core",
        "Not stated",
        "Partly: one passing mention",
        "Partly: a tools heading only",
        "No",
        "Partly: MLflow and Docker in a tools list",
        "Partly: bias, ethics and explainable AI",
    ],
    score: ["Partly", "No", "Partly", "No", "Yes", "Partly", "Yes"],
    inside: "It is a deep learning course at heart. First come neural networks in Keras, CNNs and computer vision, then RNNs, LSTMs and GRUs. Next are NLP and transformers with BERT and GPT, then autoencoders, VAEs and GANs. Reinforcement learning, speech, chatbots, AutoML and explainable AI follow. Finally, LLMs, diffusion models and prompt engineering close the list, with 2 live capstones and an AiSPRY internship.",
    apart: "It covers neural networks and computer vision broadly for ₹40,000. Its Madhapur centre also sits near the IT corridor, and you can choose classroom or live online sessions.",
    check: "RAG, MCP and agent building are not in the modules; agentic AI frameworks appear only as a tools heading. The page also gives three durations, two hour counts and two fee figures. So it is unclear whether 18% tax sits inside the ₹40,000.",
    spec: {
        who: "Graduates who want deep learning and computer vision foundations close to Madhapur",
        length: "3 months by the FAQ; 2 to 2.5 months in the menus",
        fee: "₹40,000; tax treatment unclear",
        career: "Job assistance through a placement cell, job drives and resume help; no terms or guarantee published",
    },
};
const DATAMITES = {
    title: "DataMites + IABAC: Artificial Intelligence Engineer, Madhapur and Kukatpally",
    short: "DataMites",
    provider: "DataMites + IABAC",
    program: "Artificial Intelligence Engineer",
    page: { href: "https://datamites.com/artificial-intelligence-course-training-hyderabad/", label: "datamites.com" },
    length: "8 months (5 of training, 3 of internship); 5+5 and 9 months also stated",
    live: "160 hours of training, live online or classroom",
    feeSort: 67026,
    fee: "₹67,026 blended to ₹1,00,598 classroom (discounted)",
    total: "GST not stated; FAQ quotes ₹45,000 to ₹75,000",
    where: "Ayyappa Society Main Road, Madhapur; opposite JNTU, Kukatpally",
    mode: "Classroom, live virtual or blended",
    cert: "IABAC; NASSCOM FutureSkills shown",
    placement: "Job assistance; the FAQ says it does not promise a job",
    rating: "4.9 from 17,790 reviews (its own page, source not stated)",
    grid: [
        "Yes: regression to YOLO",
        "No",
        "No",
        "No",
        "No",
        "Partly: Flask, AWS EC2, Azure ML basics",
        "Yes: an ethics and bias module",
    ],
    score: ["No", "No", "Partly", "Partly", "Yes", "Partly", "Partly"],
    inside: "Classical machine learning comes first and in depth: regression, SVMs, trees and XGBoost. Then deep learning covers CNNs, RNNs and LSTMs, with YOLO for vision. Next come NLP with BERT, an introduction to GPT, GANs, autoencoders and prompt engineering. After that, reinforcement learning and an ethics module follow. Finally, it ends with 10 capstone projects, one client project and a three-month internship with Rubixe.",
    apart: "It is the only program here that states refund terms on the course page. It is also the most open about the limits of placement, because its FAQ says the team does not promise a job. In addition, two centres give classroom access in Madhapur and Kukatpally.",
    check: "RAG, fine-tuning, AI agents, MCP and LLMOps are not in the syllabus. So it trains a classic AI engineer rather than a GenAI builder. Duration, hours and fees also appear in two or three versions, and GST is not stated.",
    spec: {
        who: "Freshers who want classical ML and deep learning with a classroom in Madhapur or Kukatpally",
        length: "8 months including the internship (other figures also shown)",
        fee: "₹67,026 to ₹1,00,598 after discount, by mode; GST not stated",
        career: "Job assistance through its placement team; no promise of a job",
    },
};
const LAUNCHPAD = {
    title: "IIT Hyderabad AI Launchpad: Applied AI Professional Certification Program",
    short: "IIT Hyderabad AI Launchpad",
    provider: "IIT Hyderabad AI Launchpad",
    program: "Applied AI Professional Certification Program",
    page: { href: "https://ailaunchpad.cse.iith.ac.in/programs/applied-ai", label: "ailaunchpad.cse.iith.ac.in" },
    length: "4 instructor-led days over 4 weekends",
    live: "40+ hours of learning and building",
    feeSort: null,
    fee: "Not published",
    total: "Not published; group discounts for teams",
    where: "IIT Hyderabad campus, Kandi, with online project support",
    mode: "Hybrid: campus days plus online support",
    cert: "IIT Hyderabad Professional Certificate, after assessment",
    placement: "None described",
    rating: "No independent rating found",
    grid: [
        "No (assumed knowledge)",
        "Yes: production RAG with memory",
        "No",
        "Yes: graph-based multi-agent systems",
        "Partly: MCP named; A2A not named",
        "Partly: evaluation, observability and launch",
        "Yes: evaluation and guardrails",
    ],
    score: ["Partly", "Yes", "Partly", "No", "Partly", "No", "No"],
    inside: "Four faculty-led days focus on reliable agents. First comes agent design, then knowledge, memory and production RAG. Next are graph-based multi-agent systems, then evaluation, observability and launch. It ends with demonstrations and an assessment of an application you build yourself. The Model Context Protocol is also named.",
    apart: "IIT Hyderabad's computer science faculty teach it on campus, with a focus on agents for production. It is also the shortest route in this list to an IIT Hyderabad certificate on agentic work.",
    check: "Forty-odd hours cannot replace a full program, so expect no ML, deep learning or fine-tuning, and no career service. No fee is published, and the next cohort is not yet announced. It also expects working Python, REST APIs and basic LLM knowledge. Finally, the Kandi campus is outside the city.",
    spec: {
        who: "Working Python developers who already know LLM basics and want a short IIT Hyderabad agent course",
        length: "4 instructor-led days, 40+ hours",
        fee: "Not published",
        career: "None described",
    },
};

/** ranked by points on the seven criteria (Yes 1, Partly 0.5); ties go to the program that publishes more live hours */
const PROGRAMS = [LEARNBAY, QUALITY, CODEGNAN, IIITH, BIA, NARESH, UPGRAD, IITH, DIGI, DATAMITES, LAUNCHPAD].map((pr, i) => ({ ...pr, title: `${i + 1}. ${pr.title}` }));
const N = PROGRAMS.length;
const LB = PROGRAMS[0];
const rid = (pr) => slug(pr.title);
const by = (s) => PROGRAMS.find((pr) => pr.short === s);
const pts = (pr) => pr.score.reduce((t, m) => t + (m === "Yes" ? 1 : m === "Partly" ? 0.5 : 0), 0);

// the ranking must follow the scorecard, and Learnbay must be the only all-Yes row
for (let i = 1; i < N; i++)
    if (pts(PROGRAMS[i]) > pts(PROGRAMS[i - 1]))
        throw new Error(`best-ai-courses-in-hyderabad: ${PROGRAMS[i].short} outscores the program above it`);
if (PROGRAMS.filter((pr) => pr.score.every((m) => m === "Yes")).map((pr) => pr.short).join() !== "Learnbay")
    throw new Error("best-ai-courses-in-hyderabad: Learnbay must be the only all-Yes row");

const LOCAL = PROGRAMS.filter((pr) => pr.score[4] === "Yes").length;
const MCP_NAMED = PROGRAMS.filter((pr) => /MCP/.test(pr.grid[4]) && !/tags/.test(pr.grid[4])).length;
const NO_FEE = PROGRAMS.filter((pr) => pr.feeSort === null).length;

/* ---------- tables ---------- */
const glanceTable = {
    type: "table",
    head: ["#", "Provider", "Program", "Length", "Fee as published", "Where in Hyderabad", "Certificate"],
    rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.provider, pr.program, pr.length, pr.fee, pr.where, pr.cert]),
    highlight: [0],
    caption: `Read from each official program page on ${DATE}. “Not published” means the page gives no figure.`,
};
const quickFacts = {
    type: "table",
    head: ["Quick fact", "Answer"],
    rows: [
        ["Programs ranked", `${N}, each teaching or running batches in Hyderabad`],
        ["Published fees", `₹27,000 (NareshIT) to ₹3,00,000 + GST (IIIT Hyderabad PG); ${NO_FEE} publish none`],
        ["Most live hours published", "Learnbay 400+, then IIIT Hyderabad + TalentSprint 368"],
        ["Classroom or centre you can walk into", `${LOCAL} of ${N}; the IIT and IIIT programs add campus days`],
        ["Syllabi that name MCP", `${MCP_NAMED} of ${N}; only Learnbay and Codegnan also name A2A`],
        ["Job guarantees", `None of the ${N}`],
    ],
};

const SKILL_HEAD = ["ML + deep learning", "RAG", "Fine-tuning", "AI agents", "MCP / A2A", "Deployment / LLMOps", "Responsible AI"];
const skillGrid = {
    type: "table",
    head: ["Program", ...SKILL_HEAD],
    rows: PROGRAMS.map((pr) => [pr.short, ...pr.grid]),
    highlight: [0],
    caption: `Graded from each published module list on ${DATE}. “Partly” means the skill is named in passing, in a tools list or for one option only; “Not stated” means the page does not show it.`,
};

const sortedByFee = [...PROGRAMS].sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity));
const feeTable = {
    type: "table",
    head: ["Program", "Fee as published", "Taxes and totals", "Length"],
    rows: sortedByFee.map((pr) => [`${pr.short}: ${pr.program}`, pr.fee, pr.total, pr.length]),
    highlight: [sortedByFee.indexOf(LB)],
    caption: `Lowest published fee first, then the programs that publish none. Read on ${DATE}; confirm GST and any offer on a call before paying.`,
};

const priced = PROGRAMS.filter((pr) => pr.feeSort !== null).sort((x, y) => x.feeSort - y.feeSort);
const scatter = {
    type: "scatter",
    title: "Fee order against criteria met",
    xLabel: "Published fee, lowest to highest",
    yLabel: "Criteria met (of 7)",
    yMax: 7,
    points: PROGRAMS.map((pr, i) => ({
        n: i + 1,
        label: pr.short,
        x: pr.feeSort === null ? null : priced.indexOf(pr) / (priced.length - 1),
        y: pts(pr),
        hl: i === 0,
    })),
    caption: "Points from the seven-criteria scorecard below (Yes counts 1, Partly half). Boston Institute of Analytics, upGrad and IIT Hyderabad AI Launchpad publish no fee, so they sit in the right-hand lane.",
};
const hoursTable = {
    type: "table",
    head: ["Program", "Teaching time as published", "Length"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.live, pr.length]),
    highlight: [0],
};
const careerTable = {
    type: "table",
    head: ["Program", "What the page describes", "Certificate"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.placement, pr.cert]),
    highlight: [0],
    caption: `Wording as published on each official page, ${DATE}. No program in this list publishes a job guarantee.`,
};
const ratingTable = {
    type: "table",
    head: ["Provider", "Rating found"],
    rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
    highlight: [0],
    caption: "Google Maps scores were read on 4 December 2026; scores marked “its own page” are shown by the provider and could not be traced to a source.",
};
const accessTable = {
    type: "table",
    head: ["Program", "Where you can study in person", "How classes run"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.where, pr.mode]),
    highlight: [0],
};

const CRITERIA = ["GenAI depth", "Agentic depth", "Production and safety", "Live teaching", "Hyderabad access", "Fee transparency", "Placement support"];
const scoreTable = {
    type: "table",
    head: ["Program", ...CRITERIA, "Points"],
    rows: PROGRAMS.map((pr) => [pr.short, ...pr.score, String(pts(pr))]),
    highlight: [0],
    caption: `Yes: fully met. Partly: some of it. No: not met. Not stated: the official page does not say, scored as No. Read on ${DATE}.`,
};

/* ---------- headings ---------- */

const H_INTRO = "Best AI Courses in Hyderabad in 2027: How This List Was Built";
const H_GLANCE = `Eleven Hyderabad AI Programs at a Glance`;
const H_FIT = "Start With Your Situation, Not the Brand";
const H_SKILLS = "Seven Skills Across Eleven Syllabi";
const H_DEPTH = "How Deep Each Syllabus Goes, and What Interviewers Probe";
const H_HOURS = "Live Teaching Hours: Classes Versus Everything Else";
const H_FEES = "What the Eleven Programs Cost, With GST and EMI";
const H_VALUE = "Why the Lowest Fee Can Cost More: Price Per Live Hour";
const H_PLACEMENT = "Placement Support: What Each Page Actually Promises";
const H_REVIEWS = "The Top AI Courses in Hyderabad, Reviewed One by One";
const H_ALSO = "Also Checked: Programs We Did Not Rank";
const H_MARKET = "Why Hyderabad Is Hiring for AI Skills in 2027";
const H_PAY = "AI Engineer Pay in Hyderabad: Reading the 2026 Data";
const H_ACCESS = "Classroom or Live Online: Getting to Class in Hyderabad";
const H_TRACK = "Generative AI, Agentic AI or AI/ML: Which Track Fits?";
const H_WHO = "Picks by Profile: Freshers, Engineers and Non-IT Professionals";
const H_FDE = "Want Client-Facing AI Work? Consider the FDE Route";
const H_METHOD = "How We Scored: Seven Criteria From Official Pages";
const H_ASK = "Eight Questions to Put to Any Hyderabad Institute";
const H_MISTAKES = "Six Shortlisting Mistakes Hyderabad Learners Make";
const H_GLOSSARY = "Glossary: Terms You Will Meet in These Syllabi";
const H_BOTTOM = "Bottom Line: Choosing From the Best AI Courses in Hyderabad";

/* ---------- body ---------- */
const intro = [
    quick("The best AI course in Hyderabad for 2027 on our seven criteria is Learnbay's GenAI and Agentic AI Master Program: 400+ live hours, all seven skills taught, and optional HITEC City labs. Quality Thought and Codegnan follow for Ameerpet and Kukatpally classrooms. If the institute name matters most, look at IIIT Hyderabad + TalentSprint."),
    quickFacts,
    h2(H_INTRO, "How we built it"),
    quick(`We read ${N} official program pages, module by module, and ranked only programs with a classroom, centre or campus sessions in Hyderabad. Each was then scored on the same seven criteria.`),
    p("Search for AI training in Hyderabad and you get two kinds of result. First, institute pages that rank themselves first; then listicles written by institutes that also rank themselves first. Neither tells you what a syllabus covers."),
    p(`So we read ${N} official program pages, module by module, on ${DATE} and 10 December 2026. We also kept only programs that teach or run batches in Hyderabad: a classroom, a centre or campus sessions.`),
    p("Each one was then graded on the skills that decide AI interviews: RAG, fine-tuning, agents, the Model Context Protocol (MCP), deployment and responsible AI. Fees, live hours and placement wording were copied as published, contradictions included."),
    p("Learnbay publishes this guide, and its program ranks first after the same test. Still, where another program does something better, such as more campuses, a lower fee or an IIT certificate, the review says so."),
];
const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `What ${N} Hyderabad module lists showed us, before the detail.`,
    featured: {
        need: "Best overall for working professionals",
        name: "Learnbay GenAI and Agentic AI Master Program",
        why: "The only syllabus here that names all seven skills we checked, from LoRA fine-tuning to A2A agents and LLMOps. It is also taught live, and Hyderabad learners can add classroom labs at HITEC City.",
        href: `#${rid(LB)}`,
        facts: ["9 months, 400+ live hours", "IBM, Microsoft and IIT Patna certified", "No-cost EMI from ₹7,999 a month"],
        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "Ameerpet classroom with deployment", name: "Quality Thought Gen AI Development", why: "₹60,000, with Kubernetes and CI/CD named. Live hours are not stated.", href: `#${rid(by("Quality Thought"))}` },
        { need: "The institute name matters most", name: "IIIT Hyderabad + TalentSprint", why: "368 live weekend hours at ₹3,00,000 + GST. However, no placement service is described.", href: `#${rid(by("IIIT Hyderabad + TalentSprint"))}` },
    ],
    found: [
        `Only ${MCP_NAMED} of ${N} syllabi name MCP, and only Learnbay and Codegnan name A2A as well.`,
        "None of the three university-backed programs describes a placement or career service.",
        `${NO_FEE} programs publish no fee, and most local pages leave GST unstated.`,
    ],
    foot: `Joining from Hyderabad? The ${a(CITY, "AI Course in Hyderabad")} page lists the fee, EMI options, the HITEC City lab and the KPHB centre.`,
};
const glance = [
    h2(H_GLANCE, `Top ${N} compared`),
    quick("Learnbay ranks first, because it meets all seven criteria with 400+ live hours. Its syllabus also runs from Python to agents, LLMOps and responsible AI. Quality Thought, Codegnan and IIIT Hyderabad + TalentSprint follow, each strong in some columns."),
    glanceTable,
    note("How the order was set", `each program was scored on seven criteria, with Yes counting 1 and Partly half. Ties go to the program that publishes more live hours. <a href="#${slug(H_METHOD)}">See the full method</a>.`),
    {
        type: "topPick",
        badge: "Top Rated by Learners · #1 for 2027",
        title: "Learnbay GenAI and Agentic AI Master Program",
        html: "Built for <strong>working professionals and career switchers</strong> who want to take GenAI apps and AI agents to production. Classes run live on weekday nights or weekend mornings, with placement support.",
        points: ["Python to agents in one live track", "LoRA fine-tuning, MCP and A2A agents", "LLMOps and responsible AI modules", "Optional classroom labs at HITEC City", "Assured AI job interviews, 350+ partners"],
        primary: "Book Live Demo Session",
        secondary: { label: "See the full syllabus", href: `${PROGRAM}#curriculum` },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];
const fit = [
    h2(H_FIT, "Your situation"),
    quick("Your background narrows the list faster than any ranking. A developer, a fresher and a pharma analyst should not shortlist the same three programs."),
    {
        type: "table",
        head: ["If you are", "Look first at", "Because"],
        rows: [
            ["A working developer or IT professional", "Learnbay; NareshIT or Codegnan on a tight budget", "Agents, MCP and deployment are in the syllabus, with evening or weekend timing"],
            ["A fresher or recent graduate", "Learnbay, Codegnan or DataMites", "Python and ML start from zero, with projects you can show"],
            ["An ML-minded engineer who wants theory", "IIIT Hyderabad + TalentSprint or IIT Hyderabad + TalentSprint", "Deep learning depth and a university certificate"],
            ["A developer adding agents quickly", "IIT Hyderabad AI Launchpad", "Four campus days focused on production agents"],
            ["Someone who needs a classroom near work", "Boston Institute of Analytics, Quality Thought, Codegnan, upGrad", "Centres in Begumpet, HITEC City, Ameerpet and Nizampet"],
            ["A non-IT professional (pharma, banking, operations)", "Learnbay", "No prerequisites, extra Python support, domain electives"],
        ],
    },
    p(`Not sure which row is yours? Each of the ${N} reviews below ends with a short card. It says who the program suits, how long it runs and what career help it includes.`),
];
const skills = [
    h2(H_SKILLS, "Syllabus compared"),
    quick(`Learnbay is the only program whose syllabus names all seven skills. By contrast, ${MCP_NAMED} name MCP, two name A2A, and three skip RAG or agent building, teaching classic deep learning instead.`),
    p("Course titles all say GenAI or AI now. However, the module lists say very different things, so this grid reads them skill by skill."),
    skillGrid,
    p("Three patterns stand out once the grid is laid out."),
    p("<strong>The agent layer is where programs part ways.</strong> Learnbay, Codegnan and NareshIT name MCP in their modules, and Learnbay and Codegnan also add A2A. The four-day Launchpad course names MCP too. Quality Thought, however, shows it only in page tags."),
    p("<strong>Two university programs are model-first.</strong> IIIT Hyderabad and IIT Hyderabad, both delivered with TalentSprint, go deep on algorithms, neural networks and transformers. Even so, neither names MCP, and the IIT Hyderabad course does not name RAG."),
    p("<strong>Two local courses teach pre-LLM AI.</strong> DataMites and 360DigiTMG teach solid deep learning and computer vision, but RAG and agent building are missing from both. That suits some roles. Still, it does not prepare you for a GenAI developer interview."),
    note("Quick tip", "Ask every institute to show you the module where you build an agent that calls a tool over MCP. Then ask how it is assessed, because a title in a brochure is not a module."),
    {
        type: "skillGapCta",
        title: "Which of these seven skills are you missing?",
        text: "A 10-minute online test on SkillsNxt maps your current skills against the columns in this grid.",
        cta: "Check Your AI Skill Gap",
        formLocation: "blog_review_skillgap",
    },
];
const depth = [
    h2(H_DEPTH, "Depth and interviews"),
    quick("Depth decides which interview rounds you can answer from experience. We traced four layers, from ML basics to a monitored, governed deployment, and only Learnbay's syllabus covers every layer in full."),
    {
        type: "table",
        head: ["Layer", "What it covers", "A question a Hyderabad panel can ask", "Covered in full here"],
        rows: [
            ["1. Foundations", "Python, statistics, classical ML, deep learning", "Why did your model overfit, and what fixed it?", "Learnbay, Codegnan, IIIT and IIT Hyderabad with TalentSprint, 360DigiTMG, DataMites"],
            ["2. GenAI applications", "LLMs, RAG on vector databases, fine-tuning", "How do you stop a RAG assistant citing the wrong SOP?", "Learnbay, Quality Thought, Codegnan, NareshIT (RAG and fine-tuning both named)"],
            ["3. Agents and protocols", "Tool-calling and multi-agent systems, MCP, A2A", "Your agent's tool call fails mid-task. What happens next?", "Learnbay and Codegnan (MCP and A2A both named)"],
            ["4. Production and governance", "Deployment, monitoring, cost control, guardrails", "Token spend doubled overnight. Where do you look first?", "Learnbay, Quality Thought, Boston Institute of Analytics, NareshIT"],
        ],
        caption: `Read from the skill grid above (official pages, ${DATE}). The questions are examples of what each layer prepares you for, not quotes from any employer.`,
    },
    p("In practice, each layer you skip becomes a round you can only answer from theory. For example, a course that ends at deep learning prepares you for model questions, but not for RAG or agent design."),
    p("Depth also shows up in your portfolio. A notebook proves layer one, while a RAG assistant with evaluation proves layer two. Then an agent calling tools over MCP proves layer three, and a monitored, guarded app proves layer four."),
    p("That is also why live hours and depth travel together. Four layers do not fit into 40 or 100 hours, so short courses choose. Learnbay, by contrast, spreads them across 400+ live hours, with agents and a deployed capstone."),
    p("Hyderabad's document-heavy employers make layers two and four matter most. A pharma or banking team will ask how your assistant cites a source and who signs off its output, so a syllabus that stops early leaves those answers blank."),
];
const hours = [
    h2(H_HOURS, "Live hours"),
    quick("Learnbay publishes 400+ live hours and IIIT Hyderabad + TalentSprint 368. Three providers give totals that mix teaching with practice, while Codegnan, NareshIT and upGrad publish no hours at all."),
    hoursTable,
    p("Hours are the easiest figure to inflate. For instance, a page that says 200+ hours of learning and practice may count assignments, recordings and self-study inside the total."),
    p("What matters is the time a mentor teaches you live and answers questions. So ask for that number in writing, and ask how many of those hours fall in your batch slot."),
    p("Schedules differ too. The TalentSprint programs teach on weekends. Learnbay, meanwhile, runs weekday nights, Monday to Thursday from 8:00 to 10:30 PM, or weekend mornings from 8:00 AM to noon. NareshIT also offers a 7:30 AM offline batch in Ameerpet."),
];
const fees = [
    h2(H_FEES, "Fees"),
    quick(`Published fees run from ₹27,000 at NareshIT to ₹3,00,000 plus GST at IIIT Hyderabad + TalentSprint. Learnbay is ₹1,59,000 plus 18% GST, with no-cost EMI from ₹7,999 a month. ${NO_FEE} programs publish no fee.`),
    feeTable,
    p("Read the totals column before the fee column. For example, 18% GST adds ₹28,620 to Learnbay's fee and ₹54,000 to IIIT Hyderabad's PG option. A page that never mentions GST may also add it at payment."),
    h3("Fee Against Job Readiness"),
    p("A low fee is only a saving if the course gets you hired. So this chart places each program by fee order, lowest on the left, against the criteria it meets."),
    scatter,
    p("Learnbay sits alone at the top. The lower-fee Ameerpet options cluster lower, because each misses live-hour figures, fee transparency or part of the agent layer. Meanwhile, the university programs cost the most but score lower on career support."),
    {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee deciding your shortlist?",
        text: "The GenAI and Agentic AI Master Program is ₹1,59,000 + 18% GST. No-cost EMI runs over 6, 9 or 12 months, from ₹7,999 a month, and a counsellor shares the exact plan.",
        points: ["No-cost EMI, zero-interest", "Every fee line listed", "Scholarship checked on profile"],
        cta: "Get My EMI Plan",
    },
];
const value = [
    h2(H_VALUE, "Value per live hour"),
    quick("A low fee only saves money if it buys live teaching, projects and career help. Per live hour, Learnbay works out under ₹400 before GST, the lowest of every program here that publishes both a fee and a live-hour count."),
    {
        type: "table",
        head: ["Program", "Published fee (before GST)", "Hours the page publishes", "Fee per hour"],
        rows: [
            ["Learnbay", "₹1,59,000", "400+ live hours", "Under ₹400 per live hour (₹469 with GST)"],
            ["DataMites", "₹67,026 to ₹1,00,598", "160 hours, live online or classroom", "₹419 to ₹629; GST not stated"],
            ["360DigiTMG", "₹40,000", "40 or 80 hours of sessions (both stated)", "₹500 to ₹1,000"],
            ["IIIT Hyderabad + TalentSprint", "₹3,00,000", "368 live hours", "About ₹815 per live hour"],
            ["IIT Hyderabad + TalentSprint", "₹2,00,000", "200 live hours plus 60 lab hours", "₹1,000 per live hour"],
            ["Quality Thought", "₹60,000", "200+ training hours; live share not stated", "₹300 per training hour; live figure unknown"],
            ["NareshIT, Codegnan", "₹27,000; ₹55,000 offer", "Not published", "Cannot be worked out"],
            ["Boston Institute of Analytics, upGrad, IIT Hyderabad AI Launchpad", "Not published", "Mixed or not published", "Cannot be worked out"],
        ],
        highlight: [0],
        caption: "Published fee divided by the hours each page publishes, read 9 and 10 December 2026. Hours that are not live, or not published, cannot be compared like for like.",
    },
    p("The per-hour view changes the order. A fee that looks low may buy fewer taught hours, or hours that are mostly recorded, so the real price of each mentor hour rises."),
    h3("Four Ways a Low Fee Ends Up Costing More"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Recorded-only teaching.", html: "A video cannot tell you why your retrieval step failed. A live mentor can, and that is what you pay for.", cross: true },
            { title: "No graded projects or mentor.", html: "Without a reviewed project, you interview with notebooks only, or you pay later for a portfolio course.", cross: true },
            { title: "Placement wording without terms.", html: "A percentage with no written terms is support you cannot hold anyone to.", cross: true },
            { title: "Short access and no way back in.", html: "Miss three weeks for a release and a 3-month course is over, so you pay again to restart.", cross: true },
        ],
    },
    p("The second-course trap is the costliest of the four. In practice, a course that stops at deep learning often leads to another for RAG and agents. So add both fees, both durations and the months between them before you compare."),
    h3("What the Learnbay Fee Includes"),
    {
        type: "table",
        head: ["Included in ₹1,59,000 + GST", "Why it matters for your outcome"],
        rows: [
            ["400+ live hours with mentors", "You can stop a class and ask why something broke"],
            ["25 seats per batch", "Mentor time is shared by fewer learners"],
            ["Project mentor, AI Co-Lab briefs from 30+ AI startups", "Your portfolio shows work built for a real brief"],
            ["3-year Flexi Pass", "A missed module is rejoined, not repaid"],
            ["IBM, Microsoft and IIT Patna certificates, plus a capstone certificate", "Named issuers on every certificate"],
            ["Assured AI job interviews, 350+ hiring partners, 1 year of job assistance", "Written placement terms: 70% in assessments and the projects done"],
            ["No-cost EMI from ₹7,999 a month", "The fee spreads over 6, 9 or 12 months at zero interest"],
        ],
        caption: "From Learnbay's program page, read 10 December 2026. Learnbay alumni report a 129%* average salary hike (*self-reported and indicative).",
    },
    p("<strong>Who should not pick Learnbay?</strong> If you only want a short deep learning refresher, or you cannot give 8 to 10 hours a week for 9 months, a shorter course will suit you better."),
];
const placement = [
    h2(H_PLACEMENT, "Placement"),
    quick("Learnbay offers assured AI job interviews and referrals across 350+ hiring partners. By contrast, the three university-backed programs describe no placement service. No page in this list guarantees a job."),
    careerTable,
    p("Two lessons come out of this table."),
    p("<strong>A 100% label describes assistance, not a job.</strong> Three pages here (360DigiTMG, Quality Thought and NareshIT) state 100% assistance or support. Yet each lists services such as mock interviews and drives, and none publishes terms that commit to an offer."),
    p("<strong>A famous name does not include career help.</strong> The IIIT Hyderabad and IIT Hyderabad programs with TalentSprint describe no placement service, and neither does the Launchpad course. So if you need referrals, budget time for your own job search."),
    p("DataMites, for its part, says plainly that it does not promise a job, which is the clearest wording in the list."),
    h3("Learner Ratings, and What They Rate"),
    p("Ratings help less than they seem to. Most rate the institute as a whole, not the AI program, and three scores here appear only on the provider's own page."),
    ratingTable,
    p("So weigh the count behind each number. For example, NareshIT's 4.4 from nearly 7,800 Google reviews tells you more than a 4.9 with no traceable source."),
];

/* ---------- reviews ---------- */

/** splits a review field into paragraphs of 40 words or fewer (house rule), sentence by sentence; the bold label opens the first */
const words = (s) => s.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
function paras(label, text) {
    const sentences = text.split(/(?<=[.!?”])\s+(?=[A-Z“₹0-9])/);
    const out = [];
    const start = `<strong>${label}</strong>`;
    let cur = start;
    for (const s of sentences) {
        if (words(s) + words(label) > 40)
            throw new Error(`best-ai-courses-in-hyderabad: sentence over 40 words: ${s.slice(0, 60)}`);
        if (cur !== start && words(cur) + words(s) > 40) {
            out.push(cur);
            cur = s;
        }
        else
            cur = `${cur} ${s}`;
    }
    out.push(cur);
    return out.map((h) => p(h));
}
const reviewBlocks = () => {
    const out = [
        h2(H_REVIEWS, `All ${N} reviewed`),
        quick("Each review runs the same way. First comes what the syllabus contains, then where the program stands apart, and finally what to check before you enrol."),
        { type: "chips", label: "Skip to a program", items: PROGRAMS.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: `#${rid(pr)}` })) },
    ];
    PROGRAMS.forEach((pr, i) => {
        out.push(h3(pr.title), p(`<span class="arc-official">${pr.page.internal ? "Program page" : "Official page"}: ${pr.page.internal ? a(pr.page.href, pr.page.label) : ext(pr.page.href, pr.page.label)}</span>`));
        if (i === 0)
            out.push({
                type: "takeaways",
                title: "Why Learnbay tops this Hyderabad list",
                items: [
                    "All seven skills in our grid are named, from LoRA fine-tuning to MCP, ACP and A2A agents.",
                    "400+ live hours, the most published in this comparison, with 25 seats per batch.",
                    "Capstones with AI Co-Lab startup briefs, and a 3-year Flexi Pass to rejoin any module.",
                    "IBM, Microsoft and IIT Patna certificates, plus a capstone certificate.",
                    "Live online from anywhere in Hyderabad, with optional labs at HITEC City and counselling at KPHB.",
                ],
            });
        out.push(...paras("Inside the syllabus.", pr.inside), ...paras("Where it stands apart.", pr.apart), ...paras("Check before you enrol.", pr.check), {
            type: "spec",
            items: [
                { k: "Who it suits", v: pr.spec.who },
                { k: "Length", v: pr.spec.length },
                { k: "Fee", v: pr.spec.fee },
                { k: "Career help", v: pr.spec.career },
            ],
        });
        if (i === 0)
            out.push(p(`Learnbay alumni report a 129%* average salary hike. <em>*Self-reported and indicative; a past record is no guarantee of your outcome.</em> The startup projects run through ${a(CO_LAB, "AI Co-Lab")}.`));
        if (i === 2)
            out.push({
                type: "demoCta",
                lead: "compare",
                title: "Weighing an Ameerpet classroom against a live program?",
                text: "On one call, a counsellor puts your shortlist beside Learnbay. You compare modules, live hours, lab access, fees with GST and placement terms.",
                points: ["Module-by-module check", "Fees and GST side by side", "Around 15 minutes"],
                cta: "Compare My Shortlist",
            });
        if (i === 5)
            out.push({
                type: "skillGapCta",
                title: "Not sure which syllabus matches your level?",
                text: "Take a 10-minute online test, then see which of these programs your current skills already fit.",
                cta: "Check Your Skill Gap",
                formLocation: "blog_review_skillgap",
            });
    });
    return out;
};
const also = [
    h2(H_ALSO, "Also checked"),
    quick("Five more programs surface for Hyderabad searches, and we left each out of the ranking for a stated reason. Either the course has no Hyderabad classroom, the page gives no address, or the audience is very different."),
    {
        type: "ul",
        items: [
            "<strong>IIIT Hyderabad + TalentSprint, Certificate Programme in Generative AI and Prompt Engineering.</strong> Three months and 78 weekend hours, with one campus visit. The fee is ₹1,60,000, or ₹1,20,000 with a scholarship, plus 18% GST. It covers RAG, agents and responsible AI, but not fine-tuning or MCP.",
            "<strong>Innomatics Research Labs, Advanced Generative AI Program.</strong> ₹34,999 on its NASSCOM page, GST not stated. Its centres are in Kukatpally and Kothapet. However, the enrolment form offers online only, and agents are not in the curriculum.",
            "<strong>Kelly Technologies, Generative AI Training.</strong> Eight weeks and 60 live hours, taught live online from an Ameerpet office, with RAG and multi-agent systems. Still, no fee is shown, and there is no classroom batch for this course.",
            "<strong>ExcelR, Generative AI and Agentic AI Course in Hyderabad.</strong> A broad syllabus with LoRA, MCP and six capstones, over 6 months with 140 live hours. However, no fee is shown, and neither the course nor the contact page gives a Hyderabad address.",
            "<strong>ISB Executive Education, AI in Business: Fundamentals to Applications.</strong> ₹1,45,000 plus taxes (₹1,71,100) for 23 weeks, live online and self-paced, for managers with 3+ years of experience. It also teaches AI use rather than building, with no campus component stated.",
        ],
    },
    p(`Each was read on ${DATE}. National online programs, such as IISc with TalentSprint and Simplilearn with IIT Kanpur, also have no Hyderabad classroom. So they are compared in our ${a(INDIA_BLOG, "India-wide comparison of AI courses")}.`),
];
const market = [
    h2(H_MARKET, "Hyderabad AI job market"),
    quick("Hyderabad holds 12.5% of India's AI job openings and about 515 global capability centres. AI engineering hiring there also grew more than 51% in a year, and banks, drug makers and clinical research firms hire alongside IT."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "12.5%", text: "of India's AI job openings are in Hyderabad, fourth among Indian cities, from 64,500+ AI-tagged Naukri listings.", source: `CBRE Research, via ${ext(CBRE, "Business Today")}, Feb 2026` },
            { value: "515", text: "global capability centres operate in Hyderabad, about a fifth of India's total, employing over 3 lakh people.", source: `FICCI-Anarock, via ${ext(GCC, "People Matters")}, Sep 2026` },
            { value: "51%+", text: "growth in AI engineering hiring in Hyderabad in a year, in LinkedIn's AI Labor Market Report 2026.", source: `${ext(LINKEDIN, "Telangana Today")}, Apr 2026` },
            { value: "+68%", text: "rise in GCC office leasing in Hyderabad in the first half of 2026, to 3.1 million sq ft.", source: `${ext(ANAROCK, "Anarock")}, Aug 2026` },
        ],
    },
    p(`Named employers show where the work sits. For example, UBS opened a Gachibowli centre in February 2026. It plans about 3,000 hires over two years, with AI among its growth areas (${ext(UBS, "Analytics India Magazine, Feb 2026")}).`),
    p(`Life sciences is the other engine. Syneos Health's Hyderabad centre has 700+ staff, AI teams among them (${ext(SYNEOS, "Analytics India Magazine, Sep 2026")}). Much of that work is reading, checking and summarising regulated documents.`),
    p(`The state is also building a Global AI City with high-end GPUs and an AI Innovation Hub. In addition, HyperVault, a TCS company, plans an AI data centre campus of up to 1 GW (${ext(DC_AI, "Deccan Chronicle, Dec 2026")}).`),
    p("For a course shortlist, that mix matters. Document-heavy employers reward RAG and responsible AI, while GCC product teams reward agents and deployment. So a syllabus that stops at deep learning misses both."),
    note("Note", "These are market and company figures. They describe Hyderabad's job market, not the results of any course on this list."),
    {
        type: "roiForm",
        eyebrow: "Hyderabad · AI Salary & ROI",
        title: "Where could an AI role take your pay in Hyderabad?",
        stats: [
            { value: "₹12-28 LPA", label: "Mid-level AI engineers in Hyderabad, second only to Bengaluru" },
            { value: "₹18.9 LPA", label: "Modelled median CTC for AI engineers in Hyderabad" },
        ],
        source: { text: "Taggd (Apr 2026), Hyring (Nov 2026)", href: `#${slug(H_PAY)}` },
    },
];
const pay = [
    h2(H_PAY, "Salaries"),
    quick("Mid-level AI engineers in Hyderabad earn about ₹12-28 LPA, by Taggd's 2026 data. A salary model also puts the city's median AI engineer CTC near ₹18.9 LPA, while entry-level AI pay across India runs about ₹8.87-15.41 LPA."),
    {
        type: "table",
        head: ["Figure", "What it measures", "Source"],
        rows: [
            ["₹12-28 LPA", "Mid-level AI engineers, Hyderabad", "Taggd, Apr 2026"],
            ["₹18.9 LPA median; ₹12.9-32.1 LPA middle half", "Modelled CTC for AI engineers in Hyderabad, excluding bonus and equity", "Hyring, updated Nov 2026"],
            ["₹8.87-15.41 LPA", "AI professionals with 0-3 years, India-wide", "foundit, via IANS, Sep 2026"],
            ["+23%", "Compounded growth in AI pay from 2024 to 2026, India-wide", "foundit, via IANS, Sep 2026"],
        ],
    },
    p(`Sources: ${ext(TAGGD, "Taggd")}, ${ext(HYRING, "Hyring")} and ${ext(FOUNDIT, "Telangana Today")} on the foundit report, all read on ${DATE}. These are market figures, not outcomes of any course here.`),
    p("The rows measure different things. Taggd reports a band for engineers with a few years behind them. Hyring's figure, however, is a model estimate, not a survey. Finally, foundit's band is national and covers early-career roles."),
    p("The same foundit report calls Hyderabad the closest challenger to Bengaluru on AI pay and hiring. Still, where you land in a band depends mostly on what you have built and deployed."),
    {
        type: "demoCta",
        title: "Aiming for these Hyderabad pay bands?",
        text: "Join a live demo of the GenAI and Agentic AI Master Program. Then see which modules and projects map to the roles behind these figures.",
        cta: "Book Live Demo Session",
    },
];
const access = [
    h2(H_ACCESS, "Online or classroom"),
    quick(`${LOCAL} of the ${N} give you a centre or classroom in Hyderabad. They sit in Ameerpet (Quality Thought, NareshIT, Codegnan, upGrad), Madhapur (360DigiTMG, DataMites) and seven Boston Institute of Analytics campuses.`),
    accessTable,
    p(`Learnbay teaches live online, wherever you are. For project work, you can also book an optional classroom lab at HUDA Techno Enclave, HITEC City. Counsellors meet you at Level 3, NSL Centrum Mall, KPHB, open until 9:00 PM.`),
    p(`The metro shapes the commute. The Red Line runs from Miyapur to LB Nagar through Kukatpally. The Blue Line runs from Nagole to Raidurg through HITEC City, and the two meet at Ameerpet (${ext(METRO, "Wikipedia, read Dec 2026")}).`),
    p("That makes Ameerpet the easiest classroom hub to reach from both lines. Even so, from Gachibowli or the Financial District, an Ameerpet evening class can cost an hour each way. A live online session from your desk costs none."),
    p("So choose a classroom if solo study has failed you before and you can commit to the commute. Otherwise, choose live online if shift rotations or client calls make your week hard to predict."),
];
const track = [
    h2(H_TRACK, "Which track"),
    quick("Generative AI teaches you to build with large language models, and agentic AI teaches models to plan and act. AI/ML, however, teaches the models themselves. Most 2027 Hyderabad roles want the first two, on an ML base."),
    {
        type: "table",
        head: ["Track", "What you learn", "Programs here that lead with it", "Typical roles"],
        rows: [
            ["Generative AI", "Prompting, RAG, fine-tuning, LLM apps", "Learnbay, Quality Thought, NareshIT", "GenAI developer, LLM engineer"],
            ["Agentic AI", "Tool-calling agents, MCP, multi-agent systems", "Learnbay, Codegnan, IIT Hyderabad AI Launchpad", "AI agent developer, AI automation engineer"],
            ["AI/ML", "Algorithms, deep learning, computer vision", "IIIT and IIT Hyderabad with TalentSprint, 360DigiTMG, DataMites", "ML engineer, computer vision engineer"],
        ],
        highlight: [0],
    },
    p("A program that teaches only one track leaves gaps. Learnbay, however, covers all three in sequence. First comes a month of ML and deep learning, then two months of generative AI, then agentic AI, deployment and responsible AI."),
    p(`For a national view of programs on the GenAI and agent side, see our ${a(GENAI_BLOG, "generative AI and agentic AI course comparison")}.`),
];
const who = [
    h2(H_WHO, "By profile"),
    quick("Freshers need Python and projects first, and engineers need agents and deployment. Non-IT professionals, meanwhile, need a program that starts from zero and values their domain."),
    h3("Freshers and Recent Graduates"),
    p("Look for Python from the first class and classical ML before LLMs. Also look for at least two projects you can explain end to end. Learnbay, Codegnan and DataMites all start from zero."),
    p("Avoid programs built for experienced engineers. For example, the TalentSprint programs ask for six months to a year of work experience. The IIT Hyderabad Launchpad course also expects working Python and API skills on day one."),
    h3("Software Engineers in the IT Corridor"),
    p("You already write code, so skip long Python modules and judge the agent and deployment columns. Learnbay, Codegnan and NareshIT name MCP. Learnbay also adds A2A, a full LLMOps module and responsible AI."),
    p("Timing matters as much as content. Weekday-night or weekend-morning live classes fit a Gachibowli or Madhapur day shift. In contrast, 7:30 AM classroom batches in Ameerpet suit fewer people in full-time jobs."),
    h3("Non-IT Professionals in Pharma, Banking and Operations"),
    p("Hyderabad's large life sciences and banking workforce brings judgement that AI teams need. For instance, a drug-safety associate or a credit analyst already knows what a wrong answer costs."),
    p("So choose a program with no prerequisites and extra Python support. Learnbay starts Python from basics and adds mentor time for non-IT learners. Its domain electives also let your capstone sit in your own field."),
    {
        type: "band",
        label: "LEARNBAY · GENAI AND AGENTIC AI MASTER PROGRAM",
        title: "Build GenAI apps and AI agents,",
        accent: "live online from anywhere in Hyderabad.",
        text: "For working professionals and career switchers, IT or non-IT, who want to ship RAG assistants and agent workflows. You keep your job while you learn.",
        tags: [
            "400+ live hours across 9 months",
            "RAG, LoRA fine-tuning, MCP and A2A agents",
            "LLMOps deployment and responsible AI modules",
            "IBM, Microsoft and IIT Patna certificates",
            "Optional classroom labs at HITEC City",
        ],
        links: [{ label: "GenAI and Agentic AI Master Program details", href: PROGRAM }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "9 months", label: "400+ live hours" },
            { value: "25", label: "seats per batch" },
            { value: "₹1,59,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];
const fde = [
    h2(H_FDE, "FDE route"),
    quick("If you already ship code and want to deploy AI inside clients' systems, a forward deployed engineer (FDE) program fits better. Hyderabad also has its own FDE comparison."),
    p(`FDE work adds client discovery, security reviews and handover to the build. So we compare the local options, IIT Hyderabad's practitioner course included, in our list of the ${a(FDE_BLOG, "best forward deployed engineer courses in Hyderabad")}.`),
    p(`Learnbay's own track for that role is the ${a(FDE_CITY, "Forward Deployed Engineer Course in Hyderabad")}. It runs 12 months, with 400+ live hours and the same HITEC City labs.`),
];
const method = [
    h2(H_METHOD, "How we scored"),
    quick(`Module lists decided the scores, not brochures. Each program was checked against seven criteria on its official page, read on ${DATE} or 10 December 2026. Yes counts 1 and Partly half; ties then go to more published live hours.`),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "GenAI depth.", html: "Are RAG and fine-tuning both taught as named content?", cross: false },
            { title: "Agentic depth.", html: "Do you build agents, and is MCP or A2A named in the modules?", cross: false },
            { title: "Production and safety.", html: "Are deployment or LLMOps and responsible AI or guardrails both covered?", cross: false },
            { title: "Live teaching.", html: "Does the page publish 300+ live hours? Fewer, or a figure that mixes in self-study, counts as Partly.", cross: false },
            { title: "Hyderabad access.", html: "Is there a classroom or centre in the city you can walk into? Campus days only count as Partly.", cross: false },
            { title: "Fee transparency.", html: "Is an INR fee published, with taxes stated?", cross: false },
            { title: "Placement support.", html: "Does the page describe interviews, referrals or a placement team, beyond general career advice?", cross: false },
        ],
    },
    scoreTable,
    p(`Learnbay is the only program to meet all seven. By contrast, no other program fully meets more than ${Math.max(...PROGRAMS.slice(1).map((pr) => pr.score.filter((m) => m === "Yes").length))}. Where a page contradicts itself, the review names the conflict, and the score uses the weaker reading.`),
];
const ask = [
    h2(H_ASK, "Questions to ask"),
    quick("Eight questions sort most Hyderabad programs in one phone call. So ask them in writing, then compare the answers side by side."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "How many hours are taught live by a mentor, not recorded?", cross: false },
            { title: null, html: "Which module covers RAG, and how is it evaluated?", cross: false },
            { title: null, html: "Do I build an agent that calls tools over MCP, and is it graded?", cross: false },
            { title: null, html: "Is fine-tuning (LoRA or QLoRA) a module or a mention?", cross: false },
            { title: null, html: "Where do I deploy my projects, and who reviews them?", cross: false },
            { title: null, html: "Is GST included in the fee, and what are the refund terms?", cross: false },
            { title: null, html: "How many learners share my batch?", cross: false },
            { title: null, html: "What does placement support include, and what does it not promise?", cross: false },
        ],
    },
    p("Learnbay's answers come first: 400+ live hours, RAG with vector databases, and agents over MCP, ACP and A2A. LoRA and QLoRA fine-tuning and an LLMOps module are also taught."),
    p(`The fee is ₹1,59,000 plus 18% GST, and batches hold 25 seats. Placement support means assured AI job interviews, not a job guarantee. The ${a(PROGRAM, "GenAI and Agentic AI Master Program")} page also lists every module.`),
];
const mistakes = [
    h2(H_MISTAKES, "Mistakes to avoid"),
    quick("Most regrets come from reading a course title and skipping its module list. These six traps also show up again and again in Hyderabad searches."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Trusting the word GenAI in a title.", html: "Two programs here carry AI titles but teach no RAG or agents, so read the modules.", cross: true },
            { title: "Comparing fees without GST.", html: "18% on ₹1,59,000 is ₹28,620, but on ₹3,00,000 it is ₹54,000. So ask for the total.", cross: true },
            { title: "Counting hours that are not taught.", html: "A figure for hours of learning can also include assignments and recordings.", cross: true },
            { title: "Assuming an IIT name includes placement.", html: "Three university-backed programs here describe no career service.", cross: true },
            { title: "Picking by a rating with no source.", html: "A 4.9 shown on an institute's own page is not a Google score.", cross: true },
            { title: "Ignoring the commute.", html: "An Ameerpet evening class from the Financial District can take two hours a day.", cross: true },
        ],
    },
];
const glossary = [
    h2(H_GLOSSARY, "Glossary"),
    quick("Six terms appear on nearly every Hyderabad syllabus in this list. Once you know them, the module lists are also easier to compare."),
    {
        type: "glossary",
        items: [
            { term: "RAG", html: "Retrieval-augmented generation: an LLM answers from documents it retrieves, such as company policies, so it cites sources instead of guessing." },
            { term: "Fine-tuning (LoRA, QLoRA)", html: "Adjusting a model on your own data. LoRA and QLoRA train small add-on weights, so it runs on modest hardware." },
            { term: "AI agent", html: "A model that plans steps, calls tools or APIs and checks results to finish a task." },
            { term: "MCP", html: "Model Context Protocol: a standard way for agents to connect to tools and data sources." },
            { term: "A2A", html: "Agent-to-agent protocol: a standard for agents from different systems to pass work between them." },
            { term: "LLMOps", html: "Deploying, monitoring and controlling the cost of LLM applications once they are live." },
        ],
    },
];
const bottom = [
    h2(H_BOTTOM, "Bottom line"),
    quick("For most working professionals, Learnbay's GenAI and Agentic AI Master Program is the strongest of the best AI courses in Hyderabad. It is the only one that teaches all seven skills live, at under ₹400 per live hour."),
    p("Hyderabad's AI programs split three ways. First, Ameerpet and Madhapur institutes offer classrooms and lower fees, with syllabi that range from deep learning only to agents. Second, university programs offer a strong name and deep theory, but little career help."),
    p("A third group teaches the full current stack live, from Python and ML to RAG, fine-tuning, agents, deployment and responsible AI. On our seven criteria, however, only one program here sits fully in it."),
    p(`That is the ${a(PROGRAM, "Learnbay GenAI and Agentic AI Master Program")}: 9 months, 400+ live hours and assured AI job interviews. It also carries IBM, Microsoft and IIT Patna certificates, at ₹1,59,000 plus GST, with no-cost EMI.`),
    p("<strong>Or match your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["You want the full GenAI and agent stack, live, alongside a job", a(`#${rid(LB)}`, "Learnbay"), "All seven skills, 400+ live hours, optional HITEC City labs"],
            ["You want an Ameerpet classroom with deployment in scope", "Quality Thought", "₹60,000, Kubernetes and responsible AI named"],
            ["You want MCP and A2A in a Kukatpally or Ameerpet classroom", "Codegnan", "₹55,000 offer, 100 days, hours not stated"],
            ["The IIIT Hyderabad name matters most", "IIIT Hyderabad + TalentSprint", "368 live weekend hours, ₹3,00,000 + GST, no placement service"],
            ["You want the lowest published fee", "NareshIT", "₹27,000 for 4 months, large batches"],
            ["You want a short IIT Hyderabad course on agents", "IIT Hyderabad AI Launchpad", "4 campus days, fee not published"],
        ],
        highlight: [0],
    },
    {
        type: "cityCta",
        title: "Joining from Hyderabad?",
        text: "Learnbay's Hyderabad page has the fee, EMI options and class timings. It also lists the HITEC City lab and the KPHB centre, where counsellors meet you in person.",
        points: ["Weekday-night or weekend-morning live classes", "Optional classroom labs at HITEC City", "No-cost EMI from ₹7,999 a month"],
        href: CITY,
        cta: "See Hyderabad fees & book a demo",
    },
    p(`For fees, timings and the lab address, visit the ${a(CITY, "AI Course in Hyderabad")} page. Whichever program you choose, though, read its module list before its title.`),
    {
        type: "report",
        kind: "PDF",
        title: "Get the GenAI and Agentic AI Master Program syllabus",
        text: "Every module and chapter as a PDF, from Python for GenAI to agentic AI and LLMOps. The capstone briefs are also included.",
        cta: "Download syllabus",
    },
];
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "AI course comparisons",
            items: [
                { label: "Best AI Courses in India", href: INDIA_BLOG },
                { label: "Best AI Courses in Pune", href: "/blogs/best-ai-courses-in-pune" },
                { label: "Best AI Courses in Delhi", href: "/blogs/best-ai-courses-in-delhi" },
                { label: "Best GenAI and Agentic AI Courses", href: GENAI_BLOG },
            ],
        },
        {
            title: "More comparisons in Hyderabad",
            items: [
                { label: "Best FDE Courses in Hyderabad", href: FDE_BLOG },
                { label: "Best Data Science Course in Hyderabad", href: DS_BLOG },
            ],
        },
        {
            title: "Guides",
            items: [
                { label: "AI Course Fees in India", href: "/blogs/ai-course-fees-in-india" },
                { label: "AI Engineer Salary in India", href: "/blogs/ai-engineer-salary-in-india" },
                { label: "How to Become an AI Engineer", href: "/blogs/how-to-become-an-ai-engineer" },
                { label: "AI Projects", href: "/blogs/ai-projects" },
            ],
        },
        {
            title: "Courses in Hyderabad",
            items: [
                { label: "Data Science Course in Hyderabad", href: DS_CITY },
                { label: "Machine Learning Course in Hyderabad", href: ML_CITY },
                { label: "FDE Course in Hyderabad", href: FDE_CITY },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI and Agentic AI Master Program", href: PROGRAM },
                { label: "Forward Deployed AI Engineer Program", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            ],
        },
    ],
};

/* ---------- FAQ (comparison questions; the city page answers enrolment questions) ---------- */
const FAQ = [
    {
        q: "Which is the best AI course in Hyderabad for working professionals?",
        a: "On our seven criteria, Learnbay's GenAI and Agentic AI Master Program ranks first. It teaches ML, RAG, agents, LLMOps and responsible AI over 400+ live hours. Classes run on weekday nights or weekend mornings, and HITEC City labs are optional.",
    },
    {
        q: "How much do the AI programs on this Hyderabad list cost?",
        a: "Published fees run from ₹27,000 (NareshIT) to ₹3,00,000 + GST (IIIT Hyderabad PG), and three publish none. Learnbay is ₹1,59,000 + GST with no-cost EMI. Per live hour, that is under ₹400, the lowest where both figures are published.",
    },
    {
        q: "Do IIT Hyderabad and IIIT Hyderabad offer AI programs for working professionals?",
        a: "Yes, three. IIIT Hyderabad + TalentSprint runs a 9-month PG in AI and ML, and IIT Hyderabad + TalentSprint a 6-month AI certification. IIT Hyderabad AI Launchpad also runs a four-day Applied AI course. None describes a placement service.",
    },
    {
        q: "Which Hyderabad AI program suits freshers?",
        a: "One that starts Python from zero and ends with projects you can explain. Learnbay, Codegnan and DataMites accept beginners. By contrast, the TalentSprint programs ask for work experience, and the Launchpad course expects working Python.",
    },
    {
        q: "Can non-IT professionals in Hyderabad learn AI through these programs?",
        a: "Yes, if the program has no prerequisites. For example, Learnbay starts Python from basics and adds mentor support for non-IT learners. Its domain electives also suit people from pharma, banking or operations.",
    },
    {
        q: "Are there classroom AI programs in Hyderabad, or only online?",
        a: "Both. Quality Thought, NareshIT, Codegnan and upGrad teach in Ameerpet, and 360DigiTMG and DataMites in Madhapur. Boston Institute of Analytics also lists seven campuses. Learnbay teaches live online, with optional classroom labs at HITEC City.",
    },
    {
        q: "Does any AI institute in Hyderabad guarantee a job?",
        a: `None of the ${N} programs here publishes a job guarantee. A 100% label describes services such as mock interviews and drives. Learnbay, for its part, offers assured AI job interviews and referrals across 350+ hiring partners.`,
    },
    {
        q: "How long do the Hyderabad AI programs take?",
        a: "They run from four campus days (IIT Hyderabad AI Launchpad) and 100 days (Codegnan) to 3 or 4 months (upGrad, NareshIT). The longest are 6 months (IIT Hyderabad + TalentSprint) and 9 months (Learnbay, IIIT Hyderabad PG).",
    },
    {
        q: "What do AI engineers earn in Hyderabad?",
        a: "Taggd's April 2026 data puts mid-level AI engineers in Hyderabad at about ₹12-28 LPA, second only to Bengaluru. Hyring also models a median CTC near ₹18.9 LPA. These are market figures, not course outcomes.",
    },
    {
        q: "Should I choose generative AI, agentic AI or an AI/ML program?",
        a: "Most 2027 roles want generative AI and agents on an ML base. Pure AI/ML programs suit model-focused roles, while GenAI and agent programs suit application builders. Learnbay teaches ML, then GenAI, then agents, in one sequence.",
    },
];
/* ---------- the article ---------- */

const COVER_ALT = `${N} AI programs that teach in Hyderabad, compared on syllabus, live hours, fees and placement support`;
const body = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    ...glance,
    ...fit,
    ...skills,
    ...depth,
    ...hours,
    ...fees,
    ...value,
    ...placement,
    ...reviewBlocks(),
    ...also,
    ...market,
    ...pay,
    ...access,
    ...track,
    ...who,
    ...fde,
    ...method,
    ...ask,
    ...mistakes,
    ...glossary,
    ...bottom,
    panel,
];

const programLinks = JSON.stringify(body).split(`href=\\"${PROGRAM}`).length - 1;
export const article = {
    slug: SLUG,
    layout: "v2",
    // 55 characters
    title: `${N} Best AI Courses in Hyderabad (2027): Fees & Syllabus`,
    // 10 Dec 2026: 120-155 characters and under 920px at 13px (audit.py); keyword and the decisive facts in the first 120
    description: `Best AI courses in Hyderabad for 2027: ${N} programs compared on GenAI and agent depth, live hours, fee per hour, placement terms and classrooms.`,
    canonical: URL,
    ogImage: COVER,
    keywords: "best ai courses in hyderabad, top ai courses in hyderabad, best ai course in hyderabad, ai programs hyderabad comparison, iiit hyderabad ai program, iit hyderabad ai program",
    h1: `Best AI Courses in Hyderabad (2027): ${N} Programs Compared`,
    h1Highlight: `${N} Programs Compared`,
    eyebrow: "AI careers · Hyderabad · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We read the syllabus, fees, live hours and placement terms of ${N} AI programs you can join in Hyderabad. Only ${MCP_NAMED} name MCP, ${LOCAL} have a classroom in the city, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "12.5%", label: "of India's AI job openings are in Hyderabad", href: `#${slug(H_MARKET)}` },
        { value: "₹12-28 LPA", label: "mid-level AI engineer pay in Hyderabad", href: `#${slug(H_PAY)}` },
        { value: `${MCP_NAMED} of ${N}`, label: "syllabi name MCP for AI agents", href: `#${slug(H_SKILLS)}` },
        { value: `${LOCAL} of ${N}`, label: "have a Hyderabad classroom or centre", href: `#${slug(H_ACCESS)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-19T00:00:00+05:30",
    modified: "2026-12-19T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "GenAI and Agentic AI Master Program",
        meta: "9 months · 400+ live hours · IBM, Microsoft & IIT Patna certified · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: programLinks }],
    finalCta: {
        title: "Get a second opinion on your Hyderabad AI shortlist",
        text: "Stuck between two programs, an IIIT or IIT option included? In 15 minutes a counsellor compares their modules, live hours and fees with GST for you.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best AI Courses in Hyderabad",
    disclosure: `Learnbay publishes this guide. Its own program ranks first only after the same seven-criteria test as the other ${N - 1}, read from each official page on ${DATE}.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Syllabus", href: `#${slug(H_SKILLS)}` },
        { label: "Fees", href: `#${slug(H_FEES)}` },
        { label: "Placement", href: `#${slug(H_PLACEMENT)}` },
        { label: "Top pick", href: `#${rid(LB)}` },
    ],
    itemList: {
        "@type": "ItemList",
        "@id": `${URL}#ranking`,
        name: `${N} Best AI Courses in Hyderabad (2027)`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: N,
        itemListElement: PROGRAMS.map((pr, i) => ({ "@type": "ListItem", position: i + 1, name: `${pr.provider}: ${pr.program}`, url: `${URL}#${rid(pr)}` })),
    },
    liveLdTypes: [],
    related: ["best-ai-courses-in-india-compared", "best-forward-deployed-engineer-courses-in-hyderabad", "best-data-science-course-in-hyderabad"],
    next: null,
    blocks: body,
    leads: { ...LEADS.ai(N), noMode: 1, heroTitle: `Not sure which of these ${N} Hyderabad AI programs fits you?` },
    faq: { heading: "Best AI Courses in Hyderabad: Your Questions Answered", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
