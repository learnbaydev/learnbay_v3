import { AI_COURSE } from "../course-ai";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES } from "../links";
/**
 * AI Course in India (new URL, client approved the plan 9 Dec 2026): the AI FAQ hub. Every AI city page links its
 * shared questions here; this page links every AI city page. Live from 21 Dec 2026, indexable.
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet): AI course in India, artificial intelligence course in
 * India, AI course with placement in India, online AI course in India. "best AI courses in India" stays with the
 * India comparison blog (/blogs/best-ai-courses-in-india-compared). Built on the Bangalore AI page's live data
 * (stories, support, fee block), as the FDE India page is.
 *
 * Uniqueness pass (9 Dec 2026): own module summaries, a `local` section on learning AI from anywhere in India (state
 * plans, tier-2 cities, remote and hybrid roles, one time zone), and every line once copied from the Bangalore page
 * rewritten. All claims kept.
 */
const BAIN = "https://www.bain.com/about/media-center/press-releases/20252/widening-talent-gap-threatens-executives-ai-ambitions--bain--company/";
const CBRE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
const PWC = "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html";
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// local section sources, each read on 9 Dec 2026 (reused facts from fde-local/india.ts are marked there, 7 Dec 2026)
const FOUNDIT = "https://news.careers360.com/india-job-market-2025-ai-hiring-growth-foundit-insights-tracker-report/amp";
const BT_GCC = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
const JLL = "https://www.jll.com/en-in/insights/beyond-metros-the-tier-two-emergence";
const LABS = "https://www.tribuneindia.com/news/business/centre-has-approved-58-ai-centres-of-excellence-543-data-ai-labs-across-india/";
const GPUS = "https://telecomtalk.info/over-38000-gpus-onboarded-under-indiaai-mission/1005751/";
const MAHA = "https://www.thehitavada.com/Encyc/2026/4/30/mah-announces-ai-policy-envisages-rs-10000-cr-investment.html";
const UP = "https://invest.up.gov.in/ai-city/";
const HARYANA = "https://www.impriindia.com/insights/policy-update/haryana-ai-mission-2026-building-an-ai-enabled-state/";
const TELANGANA = "https://www.deccanchronicle.com/southern-states/telangana/ai-city-to-be-established-near-hyderabad-under-public-private-partnership-1884651";
const BIHAR = "https://www.drishtiias.com/state-pcs-current-affairs/bihar-cabinet-approves-artificial-intelligence-policy-2026";
const XPHENO = "https://www.peoplematters.in/news/recruiting-and-onboarding/indias-tech-hiring-drops-to-28-month-low-as-active-openings-fall-to-93000-50047";
const INDEED = "https://www.hrkatha.com/news/more-remote-jobs-available-for-indian-workforce/";
const SUNRISE = "https://www.businesstoday.in/latest/trends/photo/one-country-one-clock-two-skies-why-arunachal-sees-the-new-years-sun-1-hour-45-minutes-before-gujarat-570041-2026-11-28";
const TRAI = "https://www.fonearena.com/blog/488465/indias-telecom-subscriber-base-june-2026.html";
const LLM_BUILDERS = "https://india.entrepreneur.com/en-in/news-and-trends/india-expands-ai-mission-with-12-llm-builders/497343";
const TRIBUNE_GCC = "https://www.tribuneindia.com/news/business/india-s-gccs-are-increasingly-leading-the-ai-mandate-for-global-enterprises-driving-global-value-creation-nasscom-zinnov-report/";
// read 7 Dec 2026 for fde-local/india.ts; facts reused, sentences new
const ZINNOV = "https://zinnov.com/centers-of-excellence/zinnov-nasscom-india-gcc-landscape-2026-report/";
const EY_CBE = "https://www.ey.com/en_in/newsroom/2026/09/coimbatore-could-host-nearly-200-gccs-by-2032-up-from-over-75-today";
// audit fix (10 Dec 2026): hiring evidence for the "projects in demand" table and the 2026 hiring part, each read 10 Dec 2026
// Analytics India Magazine, 3 Dec 2026: 56 new GCCs in 2026; NVIDIA Bengaluru 760,000 sq ft (AI and engineering teams);
// OpenAI Mumbai and Bengaluru offices; Infosys + Truist AI-first GCC in Hyderabad (~1,000 absorbed); Wipro + bp (~3,000);
// Merck Bengaluru campus with an AI focus (~3,300); Starbucks and Walgreens GCC agreements with Tamil Nadu (Chennai)
const AIM_GCC = "https://analyticsindiamag.com/gcc/2026-the-year-indias-gccs-evolved-into-aiccs-and-shed-the-back-office-label-forever";
// People Matters, 24 Nov 2026: SBI hiring a Chief AI Officer, 3 DGMs (risk and operational analytics, AI governance and
// compliance, data engineering, model application development, AI operations) and 2 AI architects
const SBI_AI = "https://www.peoplematters.in/news/ai-and-emerging-tech/after-cyberattack-sbi-is-hiring-ai-experts-at-salaries-up-to-indian-rupee16-crore-53511";
// Business Today, 11 Jul 2026: HDFC Bank's Neev, an in-house enterprise GenAI platform for customer service, lending and
// relationship management, wealth and internal operations
const HDFC_NEEV = "https://www.businesstoday.in/technology/artificial-intelligence/story/hdfc-bank-bets-big-on-ai-with-in-house-genai-platform-neev-plans-to-transform-customer-service-lending-and-operations-542375-2026-07-11";
// Business Today, 15 Oct 2026: Infosys hiring about 20,000 freshers, AI training before client projects; 80,000+ staff
// use AI coding tools; AI services over 8% of revenue
const INFY = "https://www.businesstoday.in/technology/news/story/infosys-is-hiring-20000-freshers-in-the-ai-era-but-will-their-jobs-look-the-same-561834-2026-10-15";
// Apparel Resources, 4 Jul 2026: Flipkart 250+ AI models across customer experience, seller services and engineering;
// GenAI in customer support; an agentic e-commerce platform in development
const FLIPKART = "https://apparelresources.com/business-news/retail/flipkart-accelerates-ai-strategy-250-models-custom-llms/";
// TelecomTalk, 9 Nov 2026: Airtel's in-house AI agent platform Agent Bridge, for customer-facing services and internal
// operations; AI decides when radio equipment sleeps to save energy
const AIRTEL = "https://telecomtalk.info/bhartiairtel-builds-agent-ai-platform-gpu-capacity/1013766/";
// BioSpectrum, 23 Oct 2026 (Quess Corp India Healthcare GCC Outlook 2026): 67,000 healthcare GCC openings in 2026; about 60%
// of centres have AI capability; Bengaluru and Hyderabad 58.4% of projected 2026 hiring demand
const QUESS = "https://www.biospectrumindia.com/news/16/28712/indias-healthcare-gccs-to-generate-67000-jobs-in-2026-quess-corp-report.html";
const ANSR = "https://pr.timesofsandiego.com/article/Private-Equity-Backed-Enterprises-Drive-64percent-of-New-GCCs-in-Indias-Emerging-Tier-II-Cities-ANSR-Report-Reveals/6a19b0b72c0fec000268d745";
export const AI_INDIA_CITY = {
    course: "ai",
    place: "india",
    slug: "artificial-intelligence-ai-course-training-india",
    city: "India",
    key: "india",
    locality: "Bengaluru",
    region: "Karnataka",
    centre: null,
    // isNew left out: indexable, on the release plan for 21 Dec 2026
    title: "AI Course in India, Live Online with Placement | Learnbay",
    // 151 characters, 892px at 13px (audit, 10 Dec 2026)
    description: "Learnbay's AI course in India: a 9-month live online program in GenAI, AI agents and ML, with 400+ live hours and placement support. From ₹7,999/month.",
    ogDescription: "Live online AI and ML training for learners anywhere in India: GenAI, agentic AI and machine learning projects, Microsoft and IIT Patna certificates, placement support.",
    keywords: [
        "AI course in India",
        "artificial intelligence course in India",
        "AI course with placement in India",
        "online AI course in India",
        "AI training in India",
        "AI ML course in India",
        "artificial intelligence certification course in India",
        "AI course fees in India",
    ],
    updated: "2026-12-21",
    // audit fix (10 Dec 2026): the H1 carries the main keyword "AI course in India" as written
    h1: "AI Course in India",
    h1Span: "Live Online, with Placement Assistance",
    reviewShuffle: 5,
};
const C = AI_INDIA_CITY;
const cities = Object.entries(COURSE_PAGES.ai).filter(([key, p]) => key !== "india" && p.page);
const COPY = {
    hero: {
        eyebrow: "AI & ML Program · Live Online Across India",
        lede: [
            "A live ",
            k("artificial intelligence course in India"),
            " for working people and graduates in every state. It is taught online, so your city never limits you. You ship GenAI apps, AI agents and ML models on real briefs, then mentors, mock interviews and placement support take you to the job search.",
        ],
    },
    answer: "Learnbay's AI course in India is a 9-month live online program (the GenAI and Agentic AI Master Program) with 400+ hours of classes on Python, machine learning, generative AI and AI agents. It costs ₹1,59,000 + GST, or from ₹7,999 a month, with Microsoft and IIT Patna certificates and placement assistance.",
    about: {
        h2: "AI Course in India: The Short Version",
        intro: [
            "The syllabus, mentors and projects are identical for every learner, whichever state you log in from. Live online batches carry the whole course, but seven cities also add an optional classroom lab for project work. In the end, three builds anchor your portfolio:",
        ],
        outcomes: [
            { icon: "rocket", title: "A GenAI app on the cloud", body: "Live behind a public link that any recruiter in India can open." },
            { icon: "brain", title: "A grounded RAG assistant", body: "Answers drawn from real company documents, checked for made-up replies." },
            { icon: "zap", title: "An end-to-end agent workflow", body: "Agents that carry one business process from trigger to result." },
        ],
        note: [
            k("Why now:"),
            " India may have over 2.3 million AI job openings by 2027, yet only about 1.2 million trained people, Bain estimates (",
            src("Bain & Company", BAIN),
            ").",
        ],
        careerH2: "Is Artificial Intelligence a Good Career in India in 2027?",
        career: [
            [
                "Yes, and the openings are not confined to one city. Bengaluru holds 25.4% of India's AI-tagged listings, and Delhi NCR is close behind (",
                src("CBRE Research, Feb 2026", CBRE),
                "). Mumbai, Hyderabad, Pune, Chennai and Kolkata share the rest.",
            ],
            ["AI skills also lift pay. In fact, roles that need them pay 56% more on average than similar roles (", src("PwC Global AI Jobs Barometer, 2025", PWC), ")."],
            ["Starting from scratch? First read ", link("what generative AI is", "/blogs/generative-ai-complete-guide"), ", then the ", link("next big trends in AI", "/blogs/top-ai-trends"), "."],
        ],
        stats: [
            { value: "2.3M+", label: "AI job openings in India by 2027 (Bain)" },
            { value: "56%", label: "wage premium for AI-skilled roles (PwC)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: STAR_NOTE,
    },
    local: {
        h2: "Learning AI from Anywhere in India",
        blocks: [
            {
                k: "p",
                r: [
                    "Anywhere with a stable connection works. Every class, review and mock interview is live online in IST. So the course is the same in Imphal, Indore or Bengaluru. Only the job market around you changes by region.",
                ],
            },
            { k: "h3", t: "Where India's AI Openings Are Concentrated" },
            {
                k: "p",
                r: [
                    "AI hiring is spread across seven metros, but unevenly. The shares below come from a CBRE Research study of 64,500+ AI-tagged Naukri listings (",
                    src("CBRE Research via Business Today, Feb 2026", CBRE),
                    "). Also, the last column names the Learnbay lab in each city.",
                ],
            },
            {
                k: "table",
                caption: "Share of AI-tagged job listings by city (CBRE Research, Feb 2026), with the Learnbay classroom lab in that city",
                head: ["City", "Share of AI listings", "Learnbay lab"],
                rows: [
                    ["Bengaluru", "25.4%", "BTM Layout"],
                    ["Delhi NCR", "24.8%", "Noida Sector 3"],
                    ["Mumbai", "19.2%", "Churchgate"],
                    ["Hyderabad", "12.5%", "HITEC City"],
                    ["Pune", "9.6%", "Viman Nagar"],
                    ["Chennai", "6.4%", "Nungambakkam"],
                    ["Kolkata", "2.1%", "Salt Lake Sector V"],
                ],
            },
            {
                k: "p",
                r: [
                    "Read the table as a map of where employers post, not of where you must live. Still, Bengaluru and Delhi NCR hold about half the listings. So learners in other states often aim for hybrid roles in those two hubs.",
                ],
            },
            {
                k: "p",
                r: [
                    "Demand keeps climbing, too. foundit counted 2,90,256 AI-linked postings in 2025, then projected 32% growth to nearly 3.8 lakh roles in 2026 (",
                    src("foundit via Careers360, Jan 2026", FOUNDIT),
                    ").",
                ],
            },
            { k: "h3", t: "State-Wise AI Hubs and What Each State Is Building" },
            {
                k: "p",
                r: [
                    "Several states now fund their own AI plans. As a result, those plans shape where new labs, data centres and AI jobs appear. The table lists only commitments we could verify at the source, with the date of each report.",
                ],
            },
            {
                k: "table",
                caption: "State AI plans and approvals, as reported by the named sources (read 9 Dec 2026)",
                head: ["State", "What is planned or approved", "Source"],
                rows: [
                    ["Maharashtra", "AI Policy 2026: ₹10,000 crore of investment targeted by 2031, AI training for 2 lakh youths, five AI Innovation Cities and 2,000 GPUs", [src("The Hitavada, Apr 2026", MAHA)]],
                    ["Uttar Pradesh", "An AI City proposed at Vrindavan Yojana IT City, Lucknow, on 258.59 acres, with Phase I on 20+ acres, meant to bring hardware, compute and AI solution builders into one zone", [src("Invest UP, Jun 2026", UP)]],
                    ["Haryana", "A state AI Mission with AI hubs in Gurugram and Panchkula, and 50,000 youth to be trained in AI, ML and data science over 2025-2028", [src("IMPRI, Oct 2026", HARYANA)]],
                    ["Telangana", "A 200-acre AI City in the Future City zone near Hyderabad, planned as a public-private partnership", [src("Deccan Chronicle, Jun 2025", TELANGANA)]],
                    ["Bihar", "AI Policy 2026, with incentives for AI firms, startups and GCCs; priority sectors include agriculture, healthcare and education", [src("Drishti IAS, Oct 2026", BIHAR)]],
                    ["Tamil Nadu", "2 AI Centres of Excellence and 18 Data & AI Labs approved under the IndiaAI Mission", [src("The Tribune, Jul 2026", LABS)]],
                ],
            },
            {
                k: "note",
                r: [
                    "These are government plans and approvals, not jobs open today, and none of them is a Learnbay outcome. Telangana's AI City comes from a June 2025 announcement; we found no later construction update.",
                ],
            },
            {
                k: "p",
                r: [
                    "The detail behind those headlines matters for learners. For example, Maharashtra also plans six AI Excellence Centres, AI help for 5,000 MSMEs and a ₹500 crore venture fund (",
                    src("The Hitavada, Apr 2026", MAHA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Haryana, meanwhile, had trained 1,037 people for AI-related roles by 19 March 2026. It has also set aside ₹20 crore for AI, robotics and drone centres in Karnal, Panchkula and Panipat (",
                    src("IMPRI, Oct 2026", HARYANA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Nationally, 686 IndiaAI fellowships have gone to students across 178 institutions (",
                    src("The Tribune, Jul 2026", LABS),
                    "). So every state will have more trained people, and stronger portfolios will win wherever you apply.",
                ],
            },
            { k: "h3", t: "Tier-2 and Tier-3 Cities: Faster Growth, Smaller Base" },
            {
                k: "p",
                r: [
                    "Smaller cities are growing fastest. In foundit's 2025 data, AI hiring rose 40% in Jaipur, 38% in Indore and 36% in Mysuru (",
                    src("foundit via Careers360, Jan 2026", FOUNDIT),
                    "). Their base is small, though, so a handful of employers can swing these numbers.",
                ],
            },
            {
                k: "p",
                r: [
                    "Global capability centres are also moving outward. Tier-2 cities took 15% of projected 2026 GCC hiring, up 23% on the year. Staff turnover there is 8-12%, against 18-22% in the big metros (",
                    src("foundit via Business Today, Jul 2026", BT_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Even so, tier-1 cities hold over 90% of GCC activity (",
                    src("JLL, Jun 2026", JLL),
                    "). So expect to interview with, and at times travel to, a team in a larger hub.",
                ],
            },
            {
                k: "p",
                r: [
                    "Public money is also building AI capacity outside the metros. The IndiaAI Mission has approved 543 Data & AI Labs in smaller-city ITIs and polytechnics, plus 58 AI Centres of Excellence (",
                    src("The Tribune, Jul 2026", LABS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In addition, the mission has put 38,000+ GPUs on a shared portal for startups and academia, from a ₹10,372 crore outlay (",
                    src("TelecomTalk, Mar 2026", GPUS),
                    ").",
                ],
            },
            { k: "h3", t: "A Regional Guide for Learners Outside the Lab Cities" },
            { k: "p", r: ["Each region has an anchor hub. So this guide shows the nearest lab city for learners in growing cities, and what is happening around them. Every figure comes from a source cited on this page."] },
            {
                k: "ul",
                items: [
                    [k("North:"), " Jaipur and Lucknow learners look to Delhi NCR, where the Noida lab sits. Jaipur's AI hiring rose 40% in 2025, and Uttar Pradesh has also proposed an AI City in Lucknow."],
                    [k("Haryana and the Chandigarh region:"), " Gurugram and Panchkula are the named hubs of Haryana's AI Mission. So learners here can study online, then meet NCR employers for interviews."],
                    [k("West:"), " Indore, Ahmedabad, Nagpur and Surat learners can choose the Mumbai or Pune lab, or stay online. In particular, Indore's AI hiring grew 38% in 2025."],
                    [
                        k("Tamil Nadu and Karnataka:"),
                        " Coimbatore already hosts 75+ GCCs, with nearly 200 projected by 2032 (",
                        src("EY-CII, Sep 2026", EY_CBE),
                        "). Chennai is its nearest lab city, while Mysuru learners can reach Bengaluru.",
                    ],
                    [k("Andhra Pradesh and Telangana:"), " Visakhapatnam is one of the GCC growth corridors ANSR names (", src("ANSR, May 2026", ANSR), "), and the HITEC City lab in Hyderabad is the regional base."],
                    [k("East and Northeast:"), " Bhubaneswar is on ANSR's list too. Learners in Patna, Ranchi, Guwahati and Shillong can pick the Kolkata lab in Salt Lake Sector V or stay fully online."],
                    [k("Kerala:"), " Kochi is another ANSR corridor. Learners in Kochi and Thiruvananthapuram study online, with Bengaluru and Chennai the closest lab cities."],
                ],
            },
            { k: "h3", t: "AI in Public Services: Work Beyond the IT Hubs" },
            {
                k: "p",
                r: [
                    "Government is becoming an AI buyer in every state. The IndiaAI Mission has found 762 AI use cases across 62 central ministries. It is also setting up an IndiaAI Safety Institute for safety research (",
                    src("The Tribune, Jul 2026", LABS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "IT firms, startups and consultancies often deliver these projects from state capitals and smaller cities. They also tend to demand the guardrails, audit trails and human approval steps taught in the responsible AI module.",
                ],
            },
            {
                k: "p",
                r: [
                    "Private demand, however, is spread by sector. In foundit's 2026 GCC tracker, tech firms and banking took 56% of projected hiring. Healthcare and life sciences took 11%, manufacturing 9% and retail 7% (",
                    src("foundit via Business Today, Jul 2026", BT_GCC),
                    ").",
                ],
            },
            { k: "h3", t: "India-Built AI Models and What They Mean for Learners" },
            {
                k: "p",
                r: [
                    "India is also building its own foundation models. The IndiaAI Mission picked twelve groups, for example Sarvam AI, Gnani AI, Soket AI, Gan AI, the IIT Bombay-led BharatGen, Fractal Analytics and Tech Mahindra (",
                    src("Entrepreneur India, Sep 2025", LLM_BUILDERS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "BharatGen aims for a multilingual, multimodal model of up to one trillion parameters. Tech Mahindra, in contrast, targets an 8-billion-parameter model for Hindi dialects and Indic languages (",
                    src("Entrepreneur India, Sep 2025", LLM_BUILDERS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "For learners, that points to more work in Indian languages. Assistants and agents will need to answer in Hindi, Tamil or Bengali, not only English. So the prompting, fine-tuning and evaluation chapters apply directly.",
                ],
            },
            { k: "h3", t: "Remote, Hybrid or Office-Based: How AI Roles Are Set Up" },
            {
                k: "p",
                r: [
                    "Most tech jobs in India still expect you at a desk. Xpheno found 70% of 93,000 active tech openings were full-time office roles. Hybrid postings, meanwhile, fell 26% on the year (",
                    src("People Matters, Jun 2026", XPHENO),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Remote work is a minority, yet it is growing. Indeed found 9.1% of Indian postings offered it in October 2025, up from 7.6% a year before. IT infrastructure, operations and support led at 18.2% (",
                    src("HR Katha, Nov 2025", INDEED),
                    ").",
                ],
            },
            {
                k: "cards",
                items: [
                    { icon: "briefcase", title: "Office-first roles", body: "Still the majority. So plan to relocate or commute to a hub, or target employers with an office in your own city." },
                    { icon: "layers", title: "Hybrid roles", body: "A few office days each week. Living near a hub, as Mysuru is near Bengaluru, therefore keeps these open." },
                    { icon: "rocket", title: "Fully remote roles", body: "Fewer and more contested. Here a deployed portfolio and clear written updates count most of all." },
                ],
            },
            {
                k: "p",
                r: [
                    "The course prepares you the same way for all three. You attend, submit projects and sit mock interviews online. As a result, you get used to video reviews, which is how distributed teams work.",
                ],
            },
            { k: "p", r: ["Chasing remote work? Then check each listing before you invest hours in it:"] },
            {
                k: "ul",
                items: [
                    [k("Read the location line closely:"), " \"remote within India\", \"hybrid, Bengaluru\" and \"remote, APAC hours\" are, in fact, three different jobs."],
                    [k("Ask about travel:"), " client-facing AI roles sometimes need site visits, even though daily work is remote."],
                    [k("Check the working hours:"), " a team serving Europe or the US may also expect overlap late in the IST evening."],
                    [k("Look for a real interview process:"), " a genuine employer tests your skills. So be wary of any listing that asks you for money."],
                ],
            },
            { k: "h3", t: "Three Common Starting Points Outside the Metros" },
            {
                k: "cards",
                items: [
                    { icon: "brain", title: "A fresh graduate", body: "Lean on Python and the ML foundations, then build two deployed projects before you apply. Mentors also give freshers extra time." },
                    { icon: "cpu", title: "An IT services engineer", body: "Your delivery experience counts. So add RAG and agent projects, and move into AI work at your employer or a GCC." },
                    { icon: "briefcase", title: "A domain professional", body: "A banker, pharmacist or plant engineer can add a domain elective. That way, you build AI for the industry you know." },
                ],
            },
            { k: "h3", t: "How Live Online Batches Work Across India" },
            {
                k: "p",
                r: [
                    "India runs on one clock, set at 82.5°E near Mirzapur. Yet the sun rises in Dong, Arunachal Pradesh, about 1 hour 45 minutes before Guhar Moti, Kutch (",
                    src("Business Today, Nov 2026", SUNRISE),
                    ").",
                ],
            },
            { k: "p", r: ["For live classes, one clock keeps things simple: nobody converts time zones. Still, each slot feels different from region to region:"] },
            {
                k: "ul",
                items: [
                    [k("Weekday evenings, 8:00-10:30 PM IST:"), " after sunset in every state. In the Northeast, though, evening comes earliest, so many people eat before class."],
                    [k("Weekend mornings, 8:00 AM-12:00 PM IST:"), " the far east is a couple of hours into its day. In Kutch, by contrast, the winter sun rises at about 7:38 AM."],
                    [k("Mentors and batchmates:"), " everyone works to the same clock. So doubt sessions and group work need no time-zone arithmetic."],
                    [k("Missed a slot?"), " The 3-year Flexi Pass lets you catch the topic again in a later live batch."],
                ],
            },
            {
                k: "p",
                r: [
                    "Connectivity is rarely the blocker now. India had 1,087.50 million broadband users at the end of June 2026 (",
                    src("TRAI data via FoneArena, Jul 2026", TRAI),
                    "). For live classes, a wired or fixed wireless line works well, with a phone hotspot as backup.",
                ],
            },
            {
                k: "p",
                r: [
                    "Most of that access is mobile: 1,021.43 million mobile links, against 47.71 million wired and 18.36 million fixed wireless (",
                    src("TRAI data via FoneArena, Jul 2026", TRAI),
                    "). So a phone can carry a class in a pinch, but coding along needs a laptop.",
                ],
            },
            { k: "p", r: ["Before your first class, a short setup saves stress later:"] },
            {
                k: "ul",
                items: [
                    [k("A laptop you can install software on:"), " Python starts in Google Colab, in a browser. Later, though, APIs and containers are easier on a machine you control."],
                    [k("A headset with a microphone:"), " doubt sessions and mock interviews go better because mentors can hear you clearly."],
                    [k("A quiet corner and a fixed slot:"), " block the class hours in your calendar, then tell family or flatmates when you are live."],
                    [k("A plan for outages:"), " keep mobile data ready. If a whole session drops, the Flexi Pass lets you catch the topic later."],
                ],
            },
            { k: "h3", t: "A Study Week from a Tier-2 City" },
            {
                k: "p",
                r: ["Here is one way the weekday batch's roughly 10 live hours, plus project time, can sit around a full-time job. Weekend learners, instead, swap the four evenings for two morning blocks."],
            },
            {
                k: "table",
                caption: "A sample week on the weekday batch (all times IST)",
                head: ["Day", "Time", "What you do"],
                rows: [
                    ["Monday to Thursday", "8:00-10:30 PM", "Live class with your mentor and batch"],
                    ["Friday", "Evening, about 1 hour", "Revise the week's notes and list your doubts"],
                    ["Saturday", "Morning, 2-3 hours", "Build the module project; book a 1:1 doubt session if you are stuck"],
                    ["Sunday", "Flexible", "Rest, or tidy the project for mentor review"],
                ],
            },
            { k: "p", r: ["On the weekend batch, the same week is arranged the other way round:"] },
            {
                k: "table",
                caption: "A sample week on the weekend batch (all times IST)",
                head: ["Day", "Time", "What you do"],
                rows: [
                    ["Saturday", "8:00 AM-12:00 PM", "Live class, then a short break before any family plans"],
                    ["Sunday", "8:00 AM-12:00 PM", "Live class, with the module project briefed at the end"],
                    ["Two weekday evenings", "About 1-2 hours each", "Project work and a quick look back at the weekend's notes"],
                    ["Any day", "As needed", "A 1:1 doubt session when something does not click"],
                ],
            },
            {
                k: "p",
                r: [
                    "Close to a lab city? Then a Saturday lab session can replace a solo project block. Ghaziabad and Faridabad sit near the Noida lab, Mysuru near Bengaluru and Howrah near Salt Lake Sector V. Labs stay optional everywhere.",
                ],
            },
            { k: "h3", t: "Your First Month, Wherever You Live" },
            { k: "p", r: ["The opening weeks are identical in every state. They are paced so that a beginner in a small town keeps up with an engineer in a metro."] },
            {
                k: "ul",
                items: [
                    [k("First, three days of induction:"), " AI, generative AI and agentic AI explained, role mapping, a LinkedIn tune-up and your Colab setup."],
                    [k("Next, about six weeks of Python:"), " variables, loops, functions, files, regex and objects, then NumPy, Pandas, Matplotlib and Seaborn."],
                    [k("Along the way:"), " doubt sessions, your first reviewed exercises, and classmates from many states in one live room."],
                ],
            },
            { k: "h3", t: "What It Costs to Learn from Home" },
            {
                k: "p",
                r: [
                    "Learning from your own city also spares you metro rents while you train. JLL estimates that living in cities like Kochi and Kolkata costs 10-35% less than in tier-1 metros (",
                    src("JLL, Jun 2026", JLL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The fee, however, is the same everywhere: ₹1,59,000 + GST, or from ₹7,999 a month on no-cost EMI. A profile review can also bring a scholarship of up to 25%, wherever you apply from.",
                ],
            },
            { k: "h3", t: "Project Ideas Tied to Regional Industries" },
            {
                k: "p",
                r: [
                    "Capstones follow the course brief, but Bring Your Own Project (BYOP) lets you add one of your own. These ideas draw on sectors named above, so your work speaks to employers near you. They are suggestions, not past learner projects.",
                ],
            },
            {
                k: "cards",
                items: [
                    { icon: "brain", title: "Farm advisory assistant", body: "A RAG bot that answers crop and scheme questions in Hindi or a regional language, for agriculture-led states such as Bihar." },
                    { icon: "chat", title: "Clinic intake summariser", body: "An LLM that turns patient notes into structured summaries, with a human sign-off before anything is saved." },
                    { icon: "file", title: "Citizen services agent", body: "Guides people through a public-service form. IndiaAI has mapped 762 AI use cases across 62 ministries." },
                    { icon: "briefcase", title: "Loan file copilot", body: "Reads KYC and income papers and flags gaps for a credit officer at a bank or NBFC in any city." },
                    { icon: "cpu", title: "Factory maintenance agent", body: "Reads machine logs, predicts failures with an ML model and drafts work orders for the plant team." },
                    { icon: "layers", title: "Retail demand planner", body: "Forecasts store demand by region and explains each forecast in plain language for category managers." },
                ],
            },
            { k: "h3", t: "Online Only or a Lab City? How to Decide" },
            {
                k: "ul",
                items: [
                    [k("Stay fully online"), " if no lab city is within easy reach or your weekends are already full. You still lose nothing from the syllabus."],
                    [k("Add lab sessions"), " if you learn better face to face or want to meet mentors and peers. Labs run in Bengaluru, Pune, Delhi NCR, Hyderabad, Chennai, Mumbai and Kolkata."],
                    [k("Plan the job search separately:"), " where you study and where you work can differ. So check hybrid and remote options in your target hub."],
                ],
            },
            { k: "h3", t: "Turning a Regional Problem into a Capstone" },
            { k: "p", r: ["A local idea makes a stronger portfolio piece once it follows a clear path from problem to proof. So use this sequence with your mentor:"] },
            {
                k: "ol",
                items: [
                    [k("Pick one narrow problem"), " a business near you actually has, for instance slow loan checks or missed machine maintenance."],
                    [k("Find data you may use:"), " public datasets, synthetic records or documents a business agrees to share, with personal details removed."],
                    [k("Build a simple baseline first,"), " an ML model or a plain prompt. Then you can show how much the later version improves."],
                    [k("Add RAG or an agent"), " only where it helps, then test it against wrong or invented answers."],
                    [k("Deploy and measure:"), " put it behind a public link, track latency and cost, and record the result in numbers."],
                    [k("Finally, write a one-page case study"), " that a recruiter in any city can read in two minutes."],
                ],
            },
            { k: "h3", t: "Online AI Course in India: What to Check Before You Enrol" },
            { k: "p", r: ["Online programs differ more than their brochures suggest. In practice, five questions separate a live, project-led course from a video library:"] },
            {
                k: "ul",
                items: [
                    [k("Is it live?"), " Learnbay classes run with mentors on fixed IST slots, not as pre-recorded modules."],
                    [k("How big is the class?"), " Batches cap at 25 seats, so you get airtime in doubt sessions."],
                    [k("Who reviews your work?"), " Each module ends in a project a mentor checks before you move on."],
                    [k("What if life gets busy?"), " The 3-year Flexi Pass lets you rejoin later batches instead of losing your place."],
                    [k("What does career support cover?"), " Assured AI job interviews, mock interviews, resume rebuilds and referrals. Even so, no course can guarantee a job."],
                ],
            },
            { k: "h3", t: "What Changed in India's AI Hiring During 2026" },
            {
                k: "p",
                r: [
                    "The biggest shift was where AI work sits. India opened 56 new capability centres in 2026, and many now run as AI hubs rather than back offices (",
                    src("Analytics India Magazine, Dec 2026", AIM_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Global tech firms also grew their Indian teams. For example, NVIDIA took a 10-year lease on 760,000 sq ft in Bengaluru for AI and engineering staff. OpenAI, meanwhile, announced offices in Mumbai and Bengaluru, the same report notes."],
            },
            {
                k: "p",
                r: ["Service firms took a different route. Infosys absorbed about 1,000 people into an AI-first centre for Truist in Hyderabad. Similarly, Wipro took on about 3,000 staff to rebuild bp's core finance operations."],
            },
            {
                k: "p",
                r: [
                    "Banks moved as well. SBI advertised six senior AI posts, including a Chief AI Officer and two AI architects. The deputy roles cover AI governance, data engineering and AI operations (",
                    src("People Matters, Nov 2026", SBI_AI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "HDFC Bank, in contrast, built Neev, its own GenAI platform for customer service, lending, wealth and internal work (",
                    src("Business Today, Jul 2026", HDFC_NEEV),
                    "). So banks want governed, auditable AI, not chatbots alone.",
                ],
            },
            {
                k: "p",
                r: ["In short, AI roles now sit in capability centres, IT services, banks and product firms at once. That spread is why the course mixes RAG, agents, deployment and responsible AI instead of teaching one tool."],
            },
            { k: "h3", t: "From Your Current Job to an AI Role" },
            {
                k: "p",
                r: ["Most learners do not start from zero. Instead, they bring a job that already overlaps with AI work. This table maps common starting points to roles the program prepares you for. Treat it as a planning guide, not a promised title."],
            },
            {
                k: "table",
                caption: "Starting points and the AI roles they lead to (a planning guide, not a placement record)",
                head: ["Your job today", "A realistic next role", "Modules to lean on", "A first portfolio piece"],
                rows: [
                    ["Software developer or tester", "AI Engineer or Generative AI Engineer", "Advanced Generative AI; Agentic AI and Automation", "A RAG app with tests that catch wrong answers"],
                    ["Support, cloud or infrastructure engineer", "MLOps / LLMOps Engineer", "LLMOps and Production Deployment", "A served model with a token-cost and latency view"],
                    ["Data, MIS or reporting analyst", "Machine Learning Engineer", "Python for GenAI; Foundation for GenAI", "A classification model behind a small API"],
                    ["Banking, insurance or operations staff", "AI Automation Engineer", "Agentic AI and Automation; Responsible AI", "An agent that checks papers and asks a person to approve"],
                    ["Fresher or career switcher", "AI Engineer, entry level", "Every module in order, from Python up", "Two deployed builds, each with a one-page write-up"],
                ],
            },
            {
                k: "p",
                r: ["Pick one row, then share it with your mentor in week one. That way, your capstone choice and your mock interviews point at the same target."],
            },
            { k: "h3", t: "How to Read an AI Job Post in India" },
            {
                k: "p",
                r: ["Indian AI job posts often list twenty tools. Yet most teams test only a handful of skills. So read each post in this order:"],
            },
            {
                k: "ul",
                items: [
                    [k("The duties, first:"), " titles vary a lot. \"AI Engineer\", \"GenAI Developer\" and \"Applied Scientist\" can all describe the same retrieval work."],
                    [k("The verbs:"), " build, deploy, evaluate and monitor tell you the team ships models. By contrast, \"explore\" and \"research\" can mean demos only."],
                    [k("The must-have stack:"), " Python plus one LLM framework is common. LangChain, LlamaIndex, LangGraph and CrewAI are all taught in the GenAI and agent modules."],
                    [k("Cloud and deployment:"), " Azure OpenAI, AWS Bedrock, Docker and FastAPI also appear often. The LLMOps module covers that ground."],
                    [k("Governance words:"), " guardrails, PII, audit or human review point to a regulated client. Banks and healthcare centres, especially, ask about them."],
                    [k("Experience bands:"), " \"3-5 years\" can mean years in software or data, not in GenAI alone. So your earlier work still counts."],
                ],
            },
            { k: "h3", t: "What AI Interviews in India Usually Test" },
            { k: "p", r: ["Interview loops differ by employer, but most follow a similar shape. Here is what to prepare, round by round:"] },
            {
                k: "ol",
                items: [
                    [k("A screening call:"), " first, a recruiter checks your notice period, location and expected pay. So keep a one-line pitch for each project ready."],
                    [k("A coding round:"), " next comes Python and data handling, often in a shared editor. Practise Pandas and plain functions, not only notebooks."],
                    [k("A concepts round:"), " then questions on embeddings, retrieval, evaluation and why a model gives wrong answers."],
                    [k("A project deep-dive:"), " the panel opens your deployed project and asks what you would change. A live link helps most here."],
                    [k("A design or case round:"), " experienced hires, in particular, design a RAG or agent system for a given load and budget."],
                    [k("A manager round:"), " finally, how you handle unclear briefs, deadlines and feedback."],
                ],
            },
            {
                k: "p",
                r: ["Use the course's mock interviews to rehearse each round. Also ask your mentor which round worries you most, then practise that one twice."],
            },
            { k: "h3", t: "Before You Enrol: A Short Checklist" },
            {
                k: "ul",
                items: [
                    [k("Block 8-10 hours a week"), " for nine months, then tell your manager or family early."],
                    [k("Check your laptop:"), " it should run a browser editor and video calls, and later Docker too."],
                    [k("Take the 10-minute skill-gap test"), " first, so the counsellor sees where you stand."],
                    [k("Choose weekday or weekend"), " by your busiest season at work, not your easiest week."],
                    [k("Ask about the scholarship"), " at the profile review, because that is where it is decided. EMI plans, by contrast, are chosen when you enrol."],
                    [k("Write down one target role"), " from the table above, then keep it where you study."],
                ],
            },
        ],
    },
    modes: {
        h3: "How You Learn: Live Online, from Any City",
        intro: "Your state does not change the course. Each batch has the same syllabus and mentors, so your only choice is the timing that suits your work.",
        weekday: ["Monday to Thursday evenings, roughly 10 live hours a week", "One-on-one doubt time with a mentor", "3-year Flexi Pass: drop a week, pick up in a later batch"],
        weekend: ["Saturday and Sunday mornings, roughly 8 live hours", "AI Co-Lab briefs from AI startups", "Bring Your Own Project (BYOP), guided by a mentor"],
        third: ["Near Bengaluru, Pune, Delhi NCR, Hyderabad, Chennai, Mumbai or Kolkata? Book face-to-face project time at that city's lab", "Skip the labs if you like: nothing in the course depends on them"],
    },
    join: {
        h2: "How to Join the AI Course in India",
        steps: [
            [k("Book a demo session:"), " join a live class as a guest. Then ask a counsellor about fees, EMI and timings by phone or at any Learnbay centre."],
            [k("Check your skill gap:"), " next, a 10-minute online test compares your skills with the AI roles you are aiming for."],
            [k("Profile review:"), " a counsellor turns your background into a study plan and also decides scholarships of up to 25%."],
            [k("Enroll:"), " finally, pick a weekday or weekend batch and pay ₹1,59,000 + GST, or from ₹7,999 a month on no-cost EMI."],
        ],
        hours: "Weekday classes: Monday to Thursday, 8:00-10:30 PM IST. Weekend classes: Saturday and Sunday, 8:00 AM-12:00 PM IST. Also budget a few more hours each week for project work.",
    },
    why: {
        h2: "Why Choose Learnbay's AI Training in India?",
        intro: [
            [
                "Hiring managers judge AI candidates on what they have shipped. So every module of this ",
                k("AI training in India"),
                " closes with a mentor-reviewed project. Each capstone, in turn, hands you a business problem with a result you must measure.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Work that ships", body: "Industry capstones, plus AI Co-Lab briefs from 30+ AI startups." },
            { icon: "layers", title: "A hiring-ready stack", body: "LLMs, RAG, agents, MCP and LLMOps, run on Azure and AWS." },
            { icon: "users", title: "Live mentors", body: "Mentor-led live classes and 1:1 doubt sessions, not a video library." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Repeat any topic by joining another live batch within three years." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "Backed by resume rebuilds, mock interviews and referrals." },
            { icon: "award", title: "Microsoft and IIT Patna", body: "Two certificates, and a third for your capstone project." },
        ],
        whoH3: "Who Is This AI Course For?",
        who: [
            { icon: "cpu", title: "IT professionals", body: "Coders, QA engineers and support staff in any city, retraining for AI roles." },
            { icon: "briefcase", title: "Domain experts", body: "Banking, healthcare, retail or HR staff: what you know about your industry becomes the edge." },
            { icon: "brain", title: "Graduates and freshers", body: "Python begins at zero, and mentors give you extra time." },
        ],
        whoMore: [
            "Already code every day? Look at ",
            link("GenAI and Agentic AI for Software Developers", "/artificial-intelligence/genai-software-developers"),
            ". Want to deploy AI inside client systems? The ",
            link("Forward Deployed Engineer course in India", "/artificial-intelligence/forward-deployed-engineer-course-in-india"),
            " is built for that.",
        ],
        fitH3: "Is This AI Course Right for You?",
        fit: {
            yes: ["You want an AI role, from IT or from another field", "You can set aside 8-10 hours a week", "You prefer building to watching", "You want a portfolio as well as a certificate"],
            no: ["You are counting on an offer inside 3 months", "You want recorded videos and nothing else", "You can't commit to a project every few weeks"],
        },
        vsH3: "Learnbay vs Recorded Courses vs a Full-Time Degree",
    },
    domain: {
        h2: "Why Pair AI with a Domain Specialisation?",
        intro: [
            "Recruiters favour people who understand both AI and the industry it serves. So with 4+ years in one sector, a domain elective eases the move. Mentors also help you pick one within Learnbay's ",
            k("AI course in India"),
            ".",
        ],
    },
    cert: { h2: "AI Certification: Microsoft and IIT Patna", lead: "Two issuers that hiring teams across India already know, on a single AI program:" },
    syllabus: {
        h2: "Artificial Intelligence Course Syllabus (2027)",
        intro: "Seven modules and 400+ live hours run from your first Python script to AI agents working in production. Expand a module to read every chapter it covers.",
        bodies: [
            "Three days to map your target AI role, sharpen your LinkedIn for recruiters nationwide and set up Python on Colab.",
            "About six weeks of Python, from variables and regex to Pandas and Seaborn, taught from zero for any background.",
            "Regression, classification, deep learning and NLP up to BERT and transformers: the theory under every GenAI tool you use later.",
            "Two months on LLMs, prompting, RAG, LangChain, LoRA fine-tuning, Stable Diffusion and deployment on Azure OpenAI.",
            "Agents built with AutoGen, CrewAI and LangGraph, linked over MCP and A2A, plus no-code builders and AWS Bedrock.",
            "Ship apps with FastAPI and containers, then track latency, token spend and failures the way production teams do.",
            "Two weeks on bias, guardrails, human approval loops and audit trails that meet enterprise and regulatory expectations.",
        ],
    },
    genai: {
        h2: "Generative AI and Agentic AI in the Syllabus",
        body: [
            [
                "The generative AI module starts with prompting GPT, LLaMA and Claude. Next, you connect models to company data through RAG and vector databases. Then you adapt them with LoRA and QLoRA, and build apps on LangChain, LlamaIndex and Azure OpenAI.",
            ],
            [
                "In the agentic AI module, you first build agents that reason, plan and use tools. After that, you scale up to multi-agent teams on LangGraph, CrewAI and AutoGen, linked over MCP. How the two fields differ is explained in ",
                link("what agentic AI is", "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics"),
                ".",
            ],
        ],
    },
    tools: { h2: "AI Tools and Tech Stack You'll Learn", lead: "tools and frameworks you use hands-on, from Colab notebooks to agents deployed on Azure and AWS." },
    placement: {
        h2: "AI Course in India with Placement Assistance",
        lead: ["Career help runs in parallel with your classes. The ", k("AI course with placement"), " assistance gives you:"],
        bullets: ["Assured AI job interviews", "A mentor-reviewed project portfolio", "Resume rebuild and MNC-style mock interviews", "Referrals across 350+ hiring partners"],
        jobsH2: "Which AI Jobs Can You Get in India?",
        jobsLead: ["Roles you can apply for once you finish:"],
        market: [
            {
                k: "p",
                r: [
                    "Want to know which roles are growing fastest? See ",
                    link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
                    ", and read how AI is changing ",
                    link("India's job market", "/blogs/impact-of-ai-on-indias-job-market"),
                    ".",
                ],
            },
            { k: "h3", t: "Where Global Capability Centres Fit In" },
            {
                k: "p",
                r: [
                    "Many AI jobs in India sit inside global capability centres. In FY26, the country counted 2,117 of them, with about 2.36 million staff (",
                    src("Nasscom-Zinnov, Mar 2026", ZINNOV),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Over 1,200 of those centres have AI and ML teams. In addition, 250+ run their own AI centres of excellence. About 250,000 AI professionals work across these GCCs (",
                    src("The Tribune, Jul 2026", TRIBUNE_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Hiring follows. foundit projects 510,452 GCC hires in 2026, and 64% of new roles ask for AI, data science or automation skills (",
                    src("foundit via Business Today, Jul 2026", BT_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "So look past job titles when you search. For instance, an analyst post at a bank's or retailer's centre may involve the RAG, agent and LLMOps work the course teaches.",
                ],
            },
            { k: "h3", t: "Getting Hired from Outside the Metros" },
            {
                k: "ul",
                items: [
                    [k("Make your work visible:"), " deploy every capstone behind a public link. Then a recruiter in another city can try it before the first call."],
                    [k("Point your search at the hubs:"), " list Bengaluru, Hyderabad or Delhi NCR as preferred locations, and also state whether you can relocate."],
                    [k("Practise on camera:"), " many first rounds happen on video. So use the mock interviews to get comfortable explaining a project on screen."],
                    [k("Use the referral network:"), " placement assistance includes referrals across 350+ hiring partners, especially useful when you are not in the room."],
                    [k("Budget for a move:"), " if an offer needs relocation, first price in rent and a deposit in the new city."],
                    [k("Keep local options open:"), " banks, hospitals, factories and public projects near you also use AI now, as the state plans above show."],
                ],
            },
        ],
        salaryH3: "AI Salaries in India by Role",
        salaryLead: ["Experience moves pay quickly. Mid and senior ranges for AI roles across India (", src("Taggd, 2026", TAGGD), "):"],
        salaryNote: ["Freshers with 0-2 years typically begin around ₹6-10 LPA. These are market figures, not Learnbay outcomes. In the end, your pay depends on experience, employer and city."],
    },
    projects: {
        h2: "Real-Time Artificial Intelligence Projects",
        intro: "Every capstone puts you inside a business problem, draws on several modules and finishes with an outcome you must demonstrate.",
        // national mix (audit fix, 10 Dec 2026): Loan Underwriting Copilot (banks), Sale-Day Customer Service Agents (e-commerce),
        // Production LLMOps Platform (IT services and capability centres); the demand table below gives the hiring evidence
        pick: [0, 3, 6],
        demand: {
            h3: "AI Projects Indian Employers Hire For",
            lead: [
                "Which briefs matter most depends on who is hiring near you. So this table pairs India's main AI employers with the program work that matches them. Every employer line comes from a report we read, not from Learnbay placements.",
            ],
            caption: "Industries hiring for AI across India, and the matching program project or module (employer facts as reported; not Learnbay outcomes)",
            head: ["Industry", "Who hires across India", "What you build in the program"],
            rows: [
                [
                    "Capability centres (Bengaluru, Hyderabad, Chennai)",
                    ["NVIDIA's 760,000 sq ft Bengaluru office for AI teams; an AI-first Truist centre run by Infosys in Hyderabad; Starbucks and Walgreens centres agreed with Tamil Nadu (", src("Analytics India Magazine, Dec 2026", AIM_GCC), ")"],
                    "Production LLMOps Platform: a RAG app containerised, deployed and monitored for cost",
                ],
                [
                    "Banking (Mumbai and national)",
                    ["SBI: a Chief AI Officer, AI architects and AI governance roles (", src("People Matters, Nov 2026", SBI_AI), "); HDFC Bank: the Neev GenAI platform for service and lending (", src("Business Today, Jul 2026", HDFC_NEEV), ")"],
                    "Loan Underwriting Copilot: a credit model with a RAG layer that cites the lending policy",
                ],
                [
                    "E-commerce (Bengaluru-led)",
                    ["Flipkart: 250+ AI models across customer experience and seller services, and GenAI in support (", src("Apparel Resources, Jul 2026", FLIPKART), ")"],
                    "Sale-Day Customer Service Agents: order, refund and delivery agents linked over MCP",
                ],
                [
                    "IT services (all hub cities)",
                    ["Infosys: about 20,000 freshers, trained in AI before client projects (", src("Business Today, Oct 2026", INFY), ")"],
                    "The Agentic AI and Automation module: agents built on AutoGen, CrewAI and LangGraph",
                ],
                [
                    "Healthcare and pharma (Bengaluru, Hyderabad)",
                    ["Merck: a Bengaluru campus with an AI focus (", src("Analytics India Magazine, Dec 2026", AIM_GCC), "); 67,000 healthcare centre openings in 2026 (", src("Quess via BioSpectrum, Oct 2026", QUESS), ")"],
                    "Clinical Discharge Assistant: a fine-tuned model that masks patient details",
                ],
                [
                    "Telecom (national networks)",
                    ["Airtel: Agent Bridge, its in-house AI agent platform for customer services and internal operations (", src("TelecomTalk, Nov 2026", AIRTEL), ")"],
                    "Network Outage Root-Cause Agent: groups alarms and reads logs to name the cause",
                ],
            ],
            source: [
                "Read 10 Dec 2026: ",
                src("Analytics India Magazine, 3 Dec 2026", AIM_GCC),
                "; ",
                src("People Matters, 24 Nov 2026", SBI_AI),
                "; ",
                src("Business Today, 11 Jul 2026", HDFC_NEEV),
                "; ",
                src("Apparel Resources, 4 Jul 2026", FLIPKART),
                "; ",
                src("Business Today, 15 Oct 2026", INFY),
                "; ",
                src("BioSpectrum, 23 Oct 2026", QUESS),
                "; ",
                src("TelecomTalk, 9 Nov 2026", AIRTEL),
                ". Market facts, never Learnbay results.",
            ],
        },
    },
    centre: {
        h2: "Learn Live Online, with Classroom Labs in Seven Cities",
        body: [
            ["Classes are live online, so a learner in Guwahati studies exactly what a learner in Gurugram does. Seven cities also add a Learnbay lab for optional in-person project work. Pick yours:"],
            cities.flatMap(([, p], i) => [...(i ? [", "] : []), link(`AI course in ${p.city}`, p.page)]).concat(["."]),
        ],
    },
    guidesIntro: "Comparing programs or mapping your switch into AI? Then start with these Learnbay guides on course choices, career paths and the skills recruiters test.",
    faq: [
        { q: "How should a working professional choose an AI course in India?", a: "Pick one taught live by mentors, built on real projects, with placement support and timed around a full-time job. Learnbay's AI course, for example, runs on weekday evenings or weekend mornings. It also caps batches at 25 seats and awards Microsoft and IIT Patna certificates. Our comparison of AI courses in India sets the options side by side." },
        { q: "Can I do the AI course online from anywhere in India?", a: "Yes. Classes, project reviews and mock interviews are all live online, so any city works. Also, if you live near a Learnbay centre, you can book the optional classroom labs." },
        { q: "Where are Learnbay's classroom labs in India?", a: "Bengaluru (BTM Layout), Pune (Viman Nagar), Delhi NCR (Noida Sector 3), Hyderabad (HITEC City), Chennai (Nungambakkam), Mumbai (Churchgate) and Kolkata (Sector V). Still, every lab is optional, so you can finish the course entirely online." },
        { q: "What is the cost of an AI course in India?", a: "A short tool course costs a few thousand rupees. However, programs of 6-12 months with live mentors, projects and job support usually cost ₹1-3 lakh. Learnbay's 9-month AI course is ₹1,59,000 + GST, or from ₹7,999 a month. Scholarships also go up to 25%." },
        { q: "Which cities in India hire the most AI professionals?", a: "Bengaluru leads with 25.4% of India's AI job listings, and Delhi NCR follows at 24.8% (CBRE Research, February 2026). Then come Mumbai, Hyderabad, Pune, Chennai and Kolkata." },
        { q: "Can I learn AI without a coding background?", a: "Yes. Python is taught from the basics, so non-IT learners and freshers also get extra mentor time. If you would rather not code at all, though, the no-code Applied AI Practitioner Program is the alternative." },
        { q: "Is the AI course the same in every Indian state?", a: "Yes. One syllabus, one mentor team and the same projects and certificates apply wherever you log in from. Only the optional classroom labs depend on your city, but the course is complete without them." },
        { q: "Can I join the live AI classes from the Northeast or a hill state?", a: "Yes. All of India uses IST, so the class slots are the same for you: weekdays 8:00-10:30 PM, weekends 8:00 AM-12:00 PM. A stable line with a phone hotspot as backup is enough. Also, the 3-year Flexi Pass covers weeks you miss." },
        { q: "Which Indian employers are hiring for AI skills right now?", a: "Capability centres, banks, IT services, e-commerce, healthcare and telecom all hire. For example, SBI is recruiting a Chief AI Officer and AI architects, and Infosys plans about 20,000 fresher hires with AI training. These are reported market facts, not Learnbay placements." },
        { q: "Which AI projects matter most to Indian recruiters?", a: "Projects that match the employer's industry. So a bank values a loan or fraud model with cited reasons, and an online retailer values service agents. IT services and capability centres, in particular, look for deployed apps with cost and quality monitoring." },
    ],
    faqLabel: "AI Course in India",
    faqSub: "Answers for learners anywhere in India: online classes, labs, fees, eligibility and placement",
    courseDescription: "Live online AI course for learners in every Indian state: 9 months and 400+ hours of Python, machine learning, generative AI, RAG, agentic AI and LLMOps, learned through real projects, with Microsoft and IIT Patna certificates, optional classroom labs in seven cities and placement assistance.",
    closing: {
        title: "Still weighing it up? See where your AI skills stand in 10 minutes.",
        body: "A short online test shows how your skills compare with the AI roles hiring across India. Rather speak to someone first? Then WhatsApp or call us.",
        related: ["Shortlisting programs? Read ", link("how the leading AI courses in India compare", "/blogs/best-ai-courses-in-india-compared"), "."],
    },
    areasLede: "Learners log in to the live AI classes from every state; seven cities also host an optional classroom lab.",
    sources: [
        "https://www.bain.com/... | India 2.3M+ AI job openings by 2027, ~1.2M talent | 3 Dec 2026 (Bangalore AI page)",
        "https://www.businesstoday.in/... | CBRE (18 Feb 2026): 64,500+ AI-tagged Naukri listings; Bengaluru 25.4%, Delhi NCR 24.8%, Mumbai 19.2%, Hyderabad 12.5%, Pune 9.6%, Chennai 6.4%, Kolkata 2.1% | re-read 9 Dec 2026",
        "https://www.pwc.com/... | 56% wage premium for AI-skilled roles | 2 Dec 2026 (Bangalore AI page)",
        "https://taggd.in/blogs/ai-engineer-salary/ | salary bands by role | 2 Dec 2026 (Bangalore AI page)",
        `${FOUNDIT} | foundit Insights Tracker (13 Jan 2026): 2,90,256 AI-linked roles in 2025, +32% to nearly 3.8 lakh projected for 2026; tier II AI hiring growth Jaipur 40%, Indore 38%, Mysuru 36% | 9 Dec 2026`,
        `${BT_GCC} | foundit (1 Jul 2026): tier 2 share 15% of projected 2026 GCC hiring, +23%; attrition 8-12% vs 18-22% | 7 Dec 2026 (fde-local/india.ts)`,
        `${JLL} | JLL (10 Jun 2026): tier 1 cities over 90% of GCC activity | 7 Dec 2026 (fde-local/india.ts)`,
        `${LABS} | Lok Sabha reply via ANI (29 Jul 2026): 543 Data & AI Labs in ITIs and polytechnics in tier 2/3 cities, 58 AI CoEs, 762 AI use cases across 62 ministries; Tamil Nadu 2 CoEs, 18 labs | 9 Dec 2026`,
        `${GPUS} | IndiaAI Mission (30 Mar 2026): 38,000+ GPUs on the compute portal for startups and academia; outlay Rs 10,372 crore | 9 Dec 2026`,
        `${MAHA} | Maharashtra AI Policy 2026 (30 Apr 2026): Rs 10,000 crore investment by 2031, 2 lakh youths trained, 5 AI Innovation Cities, 2,000 GPUs | 9 Dec 2026`,
        `${UP} | Invest UP AI City page (updated 5 Jun 2026): Vrindavan Yojana IT City, Lucknow, 258.59 acres, Phase I 20+ acres | 9 Dec 2026`,
        `${HARYANA} | IMPRI (13 Oct 2026): Haryana AI Mission, AI hubs in Gurugram and Panchkula, 50,000 youth to be trained 2025-2028 | 9 Dec 2026`,
        `${TELANGANA} | Deccan Chronicle (11 Jun 2025): 200-acre AI City, Future City zone near Hyderabad, PPP; no later construction update found | 9 Dec 2026`,
        `${BIHAR} | Drishti IAS (30 Oct 2026): Bihar AI Policy 2026 approved; incentives for AI firms, startups, GCCs; priority sectors | 9 Dec 2026`,
        `${XPHENO} | Xpheno via People Matters (2 Jun 2026): 93,000 active tech openings, 70% full-time work-from-office, hybrid -26% YoY | 9 Dec 2026`,
        `${INDEED} | Indeed via HR Katha (27 Nov 2025): 9.1% of postings offered remote work in Oct 2025 vs 7.6% a year earlier; IT infrastructure, operations and support 18.2% | 9 Dec 2026`,
        `${SUNRISE} | Business Today (28 Nov 2026): IST at 82.5E near Mirzapur; 1 Jan 2027 sunrise Dong 5:53 am, Guhar Moti 7:38 am, 1h45m apart | 9 Dec 2026`,
        `${TRAI} | TRAI June 2026 data via FoneArena (29 Jul 2026): 1,087.50 million broadband subscribers | 9 Dec 2026`,
        `${LLM_BUILDERS} | Entrepreneur India (19 Sep 2025): 12 foundation model builders under IndiaAI incl. Sarvam, Gnani, Soket, Gan, BharatGen (up to 1 trillion parameters, multilingual, multimodal), Fractal, Tech Mahindra (8B, Hindi dialects and Indic languages) | 9 Dec 2026`,
        `${TRIBUNE_GCC} | Nasscom-Zinnov via The Tribune (3 Jul 2026): 1,200+ GCCs with AI/ML capability, 250+ AI CoEs, 250,000 AI professionals | 9 Dec 2026`,
        `${ZINNOV} | Nasscom-Zinnov (Mar 2026): 2,117 GCCs, ~2.36 million talent, FY26 | 7 Dec 2026 (fde-local/india.ts)`,
        `${BT_GCC} | foundit (1 Jul 2026): 510,452 projected GCC hires in 2026, 64% of new roles need AI, data science or intelligent automation skills | 7 Dec 2026 (fde-local/india.ts)`,
        `${EY_CBE} | EY-CII (30 Sep 2026): Coimbatore 75+ GCCs, nearly 200 by 2032 | 7 Dec 2026 (fde-local/india.ts)`,
        `${ANSR} | ANSR (29 May 2026): tier 2 GCC corridors Coimbatore, Indore, Jaipur, Bhubaneswar, Kochi, Lucknow, Visakhapatnam | 7 Dec 2026 (fde-local/india.ts)`,
        `${AIM_GCC} | Analytics India Magazine (3 Dec 2026): 56 new GCCs in 2026; NVIDIA Bengaluru 760,000 sq ft for AI and engineering teams; OpenAI offices in Mumbai and Bengaluru; Infosys + Truist AI-first GCC, Hyderabad (~1,000); Wipro + bp finance (~3,000); Merck Bengaluru campus with AI focus; Starbucks and Walgreens GCC agreements with Tamil Nadu | 10 Dec 2026`,
        `${SBI_AI} | People Matters (24 Nov 2026): SBI hiring a Chief AI Officer, 3 DGMs (risk and operational analytics, AI governance and compliance, data engineering, model application development, AI operations), 2 AI architects | 10 Dec 2026`,
        `${HDFC_NEEV} | Business Today (11 Jul 2026): HDFC Bank's in-house GenAI platform Neev for customer service, lending and relationship management, wealth and internal operations | 10 Dec 2026`,
        `${INFY} | Business Today (15 Oct 2026): Infosys about 20,000 freshers, AI training before client projects; 80,000+ staff use AI coding tools | 10 Dec 2026`,
        `${FLIPKART} | Apparel Resources (4 Jul 2026): Flipkart 250+ AI models across customer experience, seller services and engineering; GenAI in customer support; agentic e-commerce platform | 10 Dec 2026`,
        `${AIRTEL} | TelecomTalk (9 Nov 2026): Airtel Agent Bridge, in-house AI agent platform for customer-facing services and internal operations | 10 Dec 2026`,
        `${QUESS} | BioSpectrum (23 Oct 2026), Quess Corp India Healthcare GCC Outlook 2026: 67,000 openings in 2026, ~60% AI capability, Bengaluru + Hyderabad 58.4% of projected demand | 10 Dec 2026`,
    ],
};
/** no IBM on this page (client, 21 Dec 2026): the shared AI course facts without its certificate, logo and tool */
const noIbm = (t) => t.replace("IBM, Microsoft and IIT Patna", "Microsoft and IIT Patna");
const COURSE = {
    ...AI_COURSE,
    certLines: AI_COURSE.certLines.filter((l) => !JSON.stringify(l).includes("IBM")),
    certs: AI_COURSE.certs.filter((c) => !c.title.includes("IBM")),
    collab: AI_COURSE.collab.filter((c) => c !== "ibm"),
    tools: AI_COURSE.tools.map((g) => ({ ...g, items: g.items.filter((t) => !JSON.stringify(t).includes("IBM")) })),
    credential: noIbm(AI_COURSE.credential),
    coreFaq: (c) => AI_COURSE.coreFaq(c).map((g) => ({ ...g, items: g.items.map((f) => (typeof f.a === "string" ? { ...f, a: noIbm(f.a) } : f)) })),
};
export const applyAiIndia = (d) => buildCourseCity(d, COURSE, C, COPY, { borrowed: true });
