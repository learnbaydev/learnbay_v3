import { readTime } from "../fde-blog-kit";
import { DS_MASTER_PARTNERS, MODIFIED_10_DEC, assertAbsent, findText, splitPara, swapText } from "./best-data-science-course-in-pune";
import { h3, p, table } from "./kit";
/**
 * /blogs/best-data-science-course-in-hyderabad, audit pass of 10 Dec 2026 (AUDIT-FIX-BRIEF.md). Runs on the upgraded
 * comparison blog (compare-ds-hyderabad.ts); every published block, claim and FAQ stays.
 *  1. Partner naming (client, 10 Dec 2026): the Data Science & GenAI Master Program
 *     (/datascience/data-science-and-ai-master-certification-program) is "Learnbay + IBM + Microsoft"; IIT Patna is
 *     no longer tied to it anywhere (copy, headings, tables, alt text, meta, schema text, heading ids).
 *  2. Readability: transition words and shorter sentences in the published copy (same facts, same order);
 *     the meta description fits 920px; alt texts under 125 characters.
 *  3. Competitor tone: Ameerpet institutes are no longer called "low-cost" (no price judgement on a named rival).
 *  4. Two short additions built only from facts already in this article (its ten reviews, the program fee on its
 *     EMI card and its project hours): a syllabus-depth table with what depth means in an interview, and a
 *     sharper "low fee is not the same as value" part under the existing value chart.
 * Local institutes: already covered (TalentSprint at the IIIT Hyderabad and IIT Hyderabad campuses, Innomatics,
 * Boston Institute of Analytics, Codegnan, 360DigiTMG, NareshIT and Teks Academy, each with its Hyderabad centre).
 */
const META = [
    [
        "Ten programs compared on syllabus, projects, HITEC City classroom options and GCC hiring support.",
        "Ten programs compared on syllabus, projects, HITEC City classrooms and GCC hiring support.",
    ],
];
/** alt texts over 125 characters, shortened (same picture, same facts); before the partner swaps */
const ALT = [
    [
        "Grouped bar chart comparing Hyderabad and all-India growth in GCC hiring from May to September 2026, and in AI/ML hiring for May and August 2026.",
        "Bar chart of Hyderabad vs all-India growth in GCC hiring (May to Sep 2026) and in AI/ML hiring (May and Aug 2026).",
    ],
    [
        "Dot plot of job readiness against relative cost band for eight Hyderabad data science programs, with Learnbay with IIT Patna and IBM in the best-value zone.",
        "Dot plot of job readiness vs cost band for eight Hyderabad data science programs, with Learnbay in the best-value zone.",
    ],
    [
        "The Learnbay Data Science and GenAI Master Program roadmap for Hyderabad learners: induction, eleven modules, AI Co-Lab and domain electives over 13 months.",
        "Learnbay Data Science and GenAI Master Program roadmap for Hyderabad: 11 modules, AI Co-Lab and electives over 13 months.",
    ],
    [
        "Grid comparing ten Hyderabad data science programs on Python and SQL, ML, deep learning, GenAI, agentic AI, deployment, BI tools and domain projects.",
        "Grid of 10 Hyderabad data science programs by skill: Python, SQL, ML, deep learning, GenAI, agents, deployment, BI, projects.",
    ],
    [
        "Chart of data scientist median total pay at Hyderabad employers, grouped into big tech, product and healthcare, BFSI GCCs, and analytics and IT services.",
        "Median data scientist pay at Hyderabad employers: big tech, product and healthcare, BFSI GCCs, analytics and IT services.",
    ],
];
/* ---------- readability: the published sentences with transitions, split where they ran long ---------- */
const READ = [
    ["Pharma, banking and big tech teams in HITEC City", "As a result, pharma, banking and big tech teams in HITEC City"],
    ["The growth is hard to miss.", "The growth is also hard to miss."],
    ["The city added more than 70 GCCs in FY25", "For example, the city added more than 70 GCCs in FY25"],
    ["GCC hiring in Hyderabad has outrun the national figure", "GCC hiring in Hyderabad has also outrun the national figure"],
    ["Indeed, the city led national GCC hiring growth", "In fact, the city led national GCC hiring growth"],
    ["AI roles are a large share of this.", "AI roles are also a large share of this."],
    ["Deloitte, Qualcomm and Wells Fargo add analytics", "Deloitte, Qualcomm and Wells Fargo also add analytics"],
    ["Location matters for a daily commute.", "Location also matters for a daily commute."],
    ["Sanofi, Amgen, Lilly and Bristol Myers Squibb have announced room", "In fact, Sanofi, Amgen, Lilly and Bristol Myers Squibb have announced room"],
    ["The plans are large.", "The plans are also large."],
    ["Hence, a course with healthcare projects", "So a course with healthcare projects"],
    ["pick live online classes, since a drive from Kukatpally", "pick live online classes, because a drive from Kukatpally"],
    ["Hybrid formats add in-person project time", "Hybrid formats also add in-person project time"],
    ["Campus-linked programs from IIT Hyderabad and IIIT Hyderabad add short visits", "Meanwhile, campus-linked programs from IIT Hyderabad and IIIT Hyderabad add short visits"],
    ["show what a live session looks like", "also show what a live session looks like"],
    [
        "tech professionals who want an IIIT certificate, and Innomatics suits",
        "tech professionals who want an IIIT certificate. Innomatics, in contrast, suits",
    ],
    ["Codegnan and 360DigiTMG lead the low band.", "Meanwhile, Codegnan and 360DigiTMG lead the low band."],
    ["Hence, only one Hyderabad program lands", "As a result, only one Hyderabad program lands"],
    ["The six classroom institutes, from Innomatics", "In contrast, the six classroom institutes, from Innomatics"],
    ["Two full modules go to GenAI", "Next, two full modules go to GenAI"],
    ["MLOps, Power BI, Tableau, SQL and Spark complete the stack.", "Finally, MLOps, Power BI, Tableau, SQL and Spark complete the stack."],
    ["In Hyderabad, the healthcare elective lines up", "In Hyderabad, for example, the healthcare elective lines up"],
    ["AI Co-Lab startup projects add one more item", "AI Co-Lab startup projects also add one more item"],
    ["Learners can take their capstone work in person", "Learners can also take their capstone work in person"],
    ["of steady weekly study, and the 9-month", "of steady weekly study, so the 9-month"],
    ["Course access stays open for 3 years", "Course access also stays open for 3 years"],
    ["The 9-month PG track adds a module", "The 9-month PG track also adds a module"],
    ["Freshers and non-coders, as the course is designed", "Freshers and non-coders, because the course is designed"],
    ["Later modules cover computer vision", "Later modules then cover computer vision"],
    ["Freshers, since the program is designed for working professionals", "Freshers, because the program is designed for working professionals"],
    ["A 16-week specialisation in data analysis", "Finally, a 16-week specialisation in data analysis"],
    ["occasional BaseCamps; there is no Hyderabad classroom.", "occasional BaseCamps, but there is no Hyderabad classroom."],
    ["teaching live, since recorded faculty videos", "teaching live, because recorded faculty videos"],
    ["Later modules cover advanced GenAI and agentic AI", "Later modules then cover advanced GenAI and agentic AI"],
    ["western corridor, since the course is designed for students", "western corridor, because the course is designed for students"],
    ["The later units cover RAG, LLM evaluation", "The later units also cover RAG, LLM evaluation"],
    ["The diploma adds a 2-month internship", "The diploma also adds a 2-month internship"],
    ["Working professionals with experience, since the course is designed for beginners.", "Working professionals with experience, because the course is designed for beginners."],
    ["Working professionals, given that the course is designed for beginners", "Working professionals, because the course is designed for beginners"],
    ["Python, SQL, Power BI, PySpark and deep learning are mostly self-paced.", "However, Python, SQL, Power BI, PySpark and deep learning are mostly self-paced."],
    ["taught live, since much of the course", "taught live, because much of the course"],
    ["Working professionals, since the morning batches", "Working professionals, because the morning batches"],
    ["The full module list is shared on request.", "The full module list, though, is shared on request."],
    ["after GenAI depth, since Teks designs", "after GenAI depth, because Teks designs"],
    ["Most classroom institutes in Hyderabad publish star ratings", "However, most classroom institutes in Hyderabad publish star ratings"],
    ["Scores cover the provider as a whole.", "Scores also cover the provider as a whole."],
    ["Freshers care most about a fixed timetable", "Freshers, meanwhile, care most about a fixed timetable"],
    ["What differs is the support.", "What differs, though, is the support."],
    ["For a GCC role, a strong portfolio", "For a GCC role, though, a strong portfolio"],
    ["A course that fits your stage and your target employer beats", "In short, a course that fits your stage and your target employer beats"],
    ["Working professionals should look for evening or weekend live classes", "So working professionals should look for evening or weekend live classes"],
    ["GCC interview panels test what you can build", "That matters because GCC interview panels test what you can build"],
    ["Make sure these are full modules, not one-hour add-ons.", "So make sure these are full modules, not one-hour add-ons."],
    ["A healthcare or BFSI project gives you something concrete", "A healthcare or BFSI project therefore gives you something concrete"],
    ["Choose a centre near your Metro stop, or learn live online.", "Instead, choose a centre near your Metro stop, or learn live online."],
    ["Deloitte's 2026 roles in Gachibowli", "For example, Deloitte's 2026 roles in Gachibowli"],
    ["different mix of employers. <a href=", "different mix of employers. For instance, <a href="],
    ["Sites with a wider employer mix sit lower. <a href=", "Sites with a wider employer mix, however, sit lower. For example, <a href="],
    ["</a> reports ₹13.8 LPA", "</a> also reports ₹13.8 LPA"],
    ["harder to pin down, as few salaries are shared online.", "harder to pin down, because few salaries are shared online."],
    ["Early-stage startup pay varies too much", "Meanwhile, early-stage startup pay varies too much"],
    ["Microsoft's Hyderabad level table on levels.fyi shows the climb.", "For example, Microsoft's Hyderabad level table on levels.fyi shows the climb."],
    ["Hence, expect a median near ₹32 LPA", "In short, expect a median near ₹32 LPA"],
    ["switchers in Hyderabad, since they already know", "switchers in Hyderabad, because they already know"],
    ["Write up every project as a short case study.", "Then write up every project as a short case study."],
    [
        "experienced coders who want an IIIT certificate, and Innomatics suits",
        "experienced coders who want an IIIT certificate. Innomatics, meanwhile, suits",
    ],
    ["Choose Learnbay + IBM + Microsoft and its", "Then choose Learnbay + IBM + Microsoft and its"],
    ["TalentSprint with IIIT Hyderabad is the better match.", "Then TalentSprint with IIIT Hyderabad is the better match."],
    ["And freshers who want a classroom in Kukatpally or Dilsukhnagar", "Finally, freshers who want a classroom in Kukatpally or Dilsukhnagar"],
    ["Put simply, the <strong>best data science", "In short, the <strong>best data science"],
    ["Is the course built for freshers or for working professionals?", "First, is the course built for freshers or for working professionals?"],
    ["And which Hyderabad GCCs hired from its most recent graduates?", "Second, which Hyderabad GCCs hired from its most recent graduates?"],
    // FAQ answers
    [
        "It combines 13 months of live classes, full GenAI, agent and MLOps modules and 170+ project hours with capstone sessions at the HITEC City office.",
        "It combines 13 months of live classes with full GenAI, agent and MLOps modules. It also adds 170+ project hours and capstone sessions at the HITEC City office.",
    ],
    ["TalentSprint with IIIT Hyderabad suits experienced coders who want an IIIT certificate.", "TalentSprint with IIIT Hyderabad, however, suits experienced coders who want an IIIT certificate."],
    ["For freshers, Innomatics in Kukatpally", "For freshers, meanwhile, Innomatics in Kukatpally"],
    ["Boston Institute of Analytics adds internships and on-job training", "Boston Institute of Analytics also adds internships and on-job training"],
    ["Ask for the exact terms in writing.", "So ask for the exact terms in writing."],
    ["Glassdoor puts the average across all employers", "In contrast, Glassdoor puts the average across all employers"],
    ["median of ₹32.2 LPA sits close to Bengaluru's", "median of ₹32.2 LPA also sits close to Bengaluru's"],
    ["Both are live online on weekends with campus visits and need coding experience.", "Both run live online on weekends with campus visits, but both need coding experience."],
    // competitor tone: no price judgement on a named institute
    ["with many low-cost classroom institutes such as NareshIT.", "with many classroom institutes such as NareshIT."],
    ["Working professionals usually need evening, weekend or live online classes", "Working professionals, however, usually need evening, weekend or live online classes"],
    ["Freshers usually start as data analysts or associate data scientists", "So freshers usually start as data analysts or associate data scientists"],
    ["Kokapet is the newest GCC area", "Kokapet, meanwhile, is the newest GCC area"],
    ["The city's classroom institutes mostly target freshers", "The city's classroom institutes, in contrast, mostly target freshers"],
    // readability, 10 Dec 2026 pass: long sentences split and plainer words (same facts, same order)
    [
        "cover GenAI and agentic solutions, JPMorganChase posted an AI engineering and prompt architecture role, and Wells Fargo hired for risk analytics with GenAI.",
        "cover GenAI and agentic solutions. JPMorganChase posted an AI engineering and prompt architecture role. And Wells Fargo hired for risk analytics with GenAI.",
    ],
    ["Four programs are designed mainly for working professionals: ", "Four programs are built mainly for working professionals. They are "],
    ["switchers in Hyderabad, because they already know the data or the domain.", "switchers in Hyderabad. That is because they already know the data or the domain."],
    ["target working professionals first: ", "target working professionals first. They are "],
    [
        "Then count the hours you build with an instructor, test the GenAI and deployment modules, ask for named projects, match the domain to Hyderabad's pharma and banking employers, and read the career-support terms.",
        "Then count the hours you build with an instructor, and test the GenAI and deployment modules. Next, ask for named projects and match the domain to Hyderabad's pharma and banking employers. Finally, read the career-support terms.",
    ],
    ["come next with broad syllabi, TalentSprint with IIIT Hyderabad is strong", "come next with broad syllabi. TalentSprint with IIIT Hyderabad is strong"],
    ["credit risk scoring and an enterprise AI assistant, plus an internship on Innomatics products.", "credit risk scoring and an enterprise AI assistant. There is also an internship on Innomatics products."],
    ["Capital Park in Madhapur, with weekend classes, and at seven other city campuses, including", "Capital Park in Madhapur, with weekend classes. The same formats run at seven other city campuses, including"],
    ["top payers at ₹16.3 LPA on average, and Novartis appears on the levels.fyi list", "top payers at ₹16.3 LPA on average. Also, Novartis appears on the levels.fyi list"],
    ["AI teams from the western corridor of HITEC City, Madhapur, Gachibowli and the Financial District.", "AI teams from the city's western corridor. That means HITEC City, Madhapur, Gachibowli and the Financial District."],
    [
        "Recent openings include clinical data scientists at Novartis, a manufacturing sciences data scientist at Lilly and senior data science managers at Bristol Myers Squibb.",
        "Recent openings include clinical data scientists at Novartis and a manufacturing sciences data scientist at Lilly. Bristol Myers Squibb is also hiring senior data science managers.",
    ],
    ["adds referrals and 5 mock interviews, Boston Institute of Analytics adds internships,", "adds referrals and 5 mock interviews. Boston Institute of Analytics adds internships,"],
    ["cover computer vision, speech, NLP, Transformers, and a closing module on GenAI and agentic AI with LLM fine-tuning", "cover computer vision, speech, NLP and Transformers. A closing module then covers GenAI and agentic AI, with LLM fine-tuning"],
    ["deep learning, NLP and computer vision, then GenAI, RAG with ChromaDB", "deep learning, NLP and computer vision. Then come GenAI, RAG with ChromaDB"],
    ["is the strongest first choice for most Hyderabad professionals in 2027, with live GenAI teaching", "is the strongest first choice for most Hyderabad professionals in 2027. It offers live GenAI teaching"],
    ["host Novartis, Sanofi and JPMorganChase, Gachibowli hosts Microsoft", "host Novartis, Sanofi and JPMorganChase. Gachibowli hosts Microsoft"],
    ["hire in Gachibowli, Amazon in the Financial District, and Novartis, Sanofi and JPMorganChase around", "hire in Gachibowli, and Amazon in the Financial District. Novartis, Sanofi and JPMorganChase hire around"],
    ["Hyderabad had around 515 GCCs employing more than 3 lakh people as of March 2026, as per the FICCI", "As of March 2026, Hyderabad had around 515 GCCs with more than 3 lakh staff. That is as per the FICCI"],
    ["runs a 6-month AI certification, and TalentSprint with IIIT Hyderabad runs", "runs a 6-month AI certification. Also, TalentSprint with IIIT Hyderabad runs"],
    ["capability centres in Hyderabad, and these centres run data", "capability centres in Hyderabad. These centres run data"],
    ["of India's AI job openings, about 1 in 8, according to a CBRE study", "of India's AI job openings, or about 1 in 8. That is according to a CBRE study"],
    ["such as Novartis and Sanofi, while BFSI suits", "such as Novartis and Sanofi. Meanwhile, BFSI suits"],
    ["pick live online classes, because a drive from Kukatpally", "pick live online classes. That is because a drive from Kukatpally"],
    ["132 hours of hands-on projects and 4 hackathons, with examples such as", "132 hours of hands-on projects and 4 hackathons. Examples include"],
    ["on-job training with its diplomas, and Codegnan runs", "on-job training with its diplomas. Codegnan also runs"],
    ["add short visits, and classroom institutes suit freshers", "add short visits. Also, classroom institutes suit freshers"],
    ["NLP and computer vision, with an introduction to GenAI and Flask deployment.", "NLP and computer vision. It also gives an introduction to GenAI and Flask deployment."],
    ["GenAI, agents and deployment, and more project work.", "GenAI, agents and deployment. More project work also moves it right."],
    ["global capability centres, and its AI hiring grew faster", "global capability centres. Also, its AI hiring grew faster"],
    ["of Hyderabad's GCCs, and the city hosts centres for nine", "of Hyderabad's GCCs. The city also hosts centres for nine"],
    ["Bengaluru has more GCCs and AI openings, but Hyderabad added", "Bengaluru has more GCCs and AI openings. But Hyderabad added"],
    ["have announced room for about 9,500 people, with AI and data science named in each plan.", "have announced room for about 9,500 people. Each plan names AI and data science."],
    ["in total pay, and the top 10% earn above", "in total pay. The top 10% earn above"],
    ["</a>, which leans towards GCCs, big tech and MNCs, reports a", "</a> leans towards GCCs, big tech and MNCs. It reports a"],
    ["often mention patient mentors who keep explaining until a concept clicks, and live classes", "often mention patient mentors who keep explaining until a concept clicks. They also mention live classes"],
    ["lists the skills in order, and the <a", "lists the skills in order. And the <a"],
    ["designed mainly for", "built mainly for"],
    ["is designed for", "is built for"],
    ["including AI and data analytics specialists, as per its <a", "including AI and data analytics specialists. That is as per its <a"],
    ["in August 2026, as per Naukri JobSpeak, and strong projects help", "in August 2026, as per Naukri JobSpeak. And strong projects help"],
    ["sit beyond the last station, so most people there finish the trip by road.", "sit beyond the last station. So most people there finish the trip by road."],
    ["only on their own pages, which this comparison does not count.", "only on their own pages. This comparison does not count those."],
    ["for a reliable city figure, and offers there often include equity.", "for a reliable city figure. Offers there also often include equity."],
    ["with LangGraph and MCP, and deployment with Docker, MLflow and LLMOps.", "with LangGraph and MCP. They also cover deployment with Docker, MLflow and LLMOps."],
    ["\"job guarantee\", and each means something different.", "\"job guarantee\". Each means something different."],
    ["professionals, however, usually need", "professionals, though, often need"],
    ["usually want to know what support", "often want to know what support"],
    ["freshers usually start as", "freshers often start as"],
    ["fake news detection, plus project bootcamps and hackathons.", "fake news detection. There are also project bootcamps and hackathons."],
    ["big data basics, with an introduction to deep learning and MLOps.", "big data basics. It also gives an introduction to deep learning and MLOps."],
    ["However, ", "But "],
    [", while India's rose 10%", ". In contrast, India's rose 10%"],
    ["staff in HITEC City, and Lilly and Bristol", "staff in HITEC City. Lilly and Bristol"],
    ["of steady weekly study, so the 9-month", "of steady weekly study. So the 9-month"],
    ["2-month internship, and the master diploma adds", "2-month internship. The master diploma adds"],
    ["no readable score; ratings that providers", "no readable score. Ratings that providers"],
    ["near a metro station, which is why classroom hubs", "near a metro station. That is why classroom hubs"],
    ["career-support terms in writing, and attend one demo class first.", "career-support terms in writing. Also, attend one demo class first."],
    ["focus on skills and certificates, so read the terms", "focus on skills and certificates. So read the terms"],
    ["a ₹39.5 LPA median, and the top 10% earn more", "a ₹39.5 LPA median. The top 10% earn more"],
    ["both syllabi side by side, and will tell you plainly", "both syllabi side by side. They will tell you plainly"],
    ["near JNTU Metro in Kukatpally, and near Victoria Memorial Metro", "near JNTU Metro in Kukatpally. A second centre sits near Victoria Memorial Metro"],
    ["for working professionals, so check the audience", "for working professionals. So check the audience"],
    ["other city campuses, including Raidurg", "other city campuses, such as Raidurg"],
    ["7 branches, including Hitec City", "7 branches, such as Hitec City"],
    ["are designed for full-time learners", "are built for full-time learners"],
    ["Programs designed for working professionals", "Programs built for working professionals"],
    // the two quick answers ran just over 60 words: each split into two paragraphs inside its box (same words)
    ["can take an evening. Hybrid formats", "can take an evening.</p><p>Hybrid formats", "optional"],
    ["and deployment modules. Next, ask", "and deployment modules.</p><p>Next, ask", "optional"],
];
/* ---------- syllabus depth (from the ten reviews above) ---------- */
const DEPTH = [
    h3("How Deep Each Hyderabad Syllabus Goes"),
    p("Ticking a box for GenAI is not the same as teaching it in full. This table therefore sets out what each program's own module list says about GenAI, deployment and project work, as reviewed above."),
    table(["Program", "GenAI and agents", "Deployment and MLOps", "Project work named"], [
        ["Learnbay + IBM + Microsoft", "Two full modules: RAG, LangChain, fine-tuning, CrewAI, LangGraph, AWS Bedrock", "A full MLOps module, shipped on AWS and Azure", "170+ project hours, 32+ capstone hours"],
        ["TalentSprint + IIIT Hyderabad", "One module on Transformers, LangChain, RAG and agentic systems", "MLOps, deployment and LLMOps on the 9-month PG track", "132 hours of projects and 4 hackathons"],
        ["TalentSprint + IIT Hyderabad", "A closing module on GenAI and agentic AI, with fine-tuning", "Not named in the module list", "Capstones, project bootcamps and hackathons"],
        ["upGrad + IIIT Bangalore", "Not among the core modules listed", "Cloud and big data; no MLOps module listed", "30-plus domain projects and a capstone"],
        ["Innomatics", "Advanced GenAI and agentic AI with LangGraph and MCP", "Docker, MLflow and LLMOps", "A project per module, 9 capstones and an internship"],
        ["Boston Institute of Analytics", "RAG, LLM evaluation, and agents with MCP and human review", "Not detailed in the units listed", "15+ projects and case studies, and a capstone"],
        ["Codegnan", "GenAI, RAG with ChromaDB, agentic AI and MCP", "FastAPI for serving models", "Eight named projects"],
        ["360DigiTMG", "GenAI with LLMs and vision models, taught live", "A 35-hour MLOps and cloud AI block", "Two capstones and a one-month internship project"],
        ["NareshIT", "An introduction to GenAI", "Flask deployment", "Hands-on projects across the modules"],
        ["Teks Academy", "Not in the published module list", "An introduction to MLOps", "20 industry projects"],
    ], "Syllabus depth of the 10 Hyderabad programs, from each provider's own module list as reviewed in this guide."),
    p("Depth changes the interview. A GCC panel may ask how you chose a chunk size, or why an agent called the wrong tool. Those questions are easy only if you built the system yourself, with someone reviewing it."),
    p("So read the depth column first and the fee second. A long topic list built on introductory modules still leaves the hard parts for you to learn on the job."),
];
/* ---------- a lower fee is not the same as value (sharpens the existing value chart) ---------- */
const VALUE = [
    h3("Why a Lower Fee Can Still Cost You More"),
    p("The chart ranks cost bands, not outcomes. So a low band is good value only if the course still gives you four things. These are live teaching, named projects, a reviewer for your work and written career-support terms."),
    p("Each missing piece costs you later. For example, recorded-only lessons leave you to debug alone. And unnamed projects give a GCC panel nothing to probe. Short access also means a busy quarter at work can end your course."),
    table(["If the course lacks", "What it costs you later", "Ask before you pay"], [
        ["Live hours with an instructor", "Slower debugging and weaker interview answers", "How many hours are taught live?"],
        ["Named, graded projects", "Little to discuss in a GCC technical round", "Can I see the project titles and datasets?"],
        ["Reviews of your project work", "Mistakes reach the interview unchecked", "Who reviews my code, and how often?"],
        ["Written career terms", "No clear idea of the support you will get", "What is promised, and on what conditions?"],
        ["Long access", "A missed module is simply gone", "Can I rejoin a later batch, and for how long?"],
    ], "What a lower fee can leave out, and what to ask"),
    p("Then divide the fee by the work it pays for. Learnbay's Data Science & GenAI Master Program is ₹1,59,000 + 18% GST for 170+ project hours and 32+ capstone hours. That is about ₹790 per hour of named project work, before GST."),
    p("Live classes come on top, with 25 seats per batch and 3 years of course access. In short, a mid-band fee with full modules can cost less per useful hour than a low-band fee with gaps."),
];
export function retarget(art) {
    let out = swapText(art, [...META, ...ALT, ...DS_MASTER_PARTNERS, ...READ]);
    assertAbsent(out, /IIT Patna|iit-patna/i);
    // the syllabus paragraph ran over 60 words: split before its GenAI sentence
    const blocks = splitPara(out.blocks, "Next, two full modules go to GenAI");
    // the depth table closes the skills section's own copy (before its interlink line and skill-gap card)
    blocks.splice(findText(blocks, "which prepares learners well for these roles") + 1, 0, ...DEPTH);
    // the value part follows the value chart's own conclusion
    blocks.splice(findText(blocks, "only one Hyderabad program lands in the best-value zone") + 1, 0, ...VALUE);
    out = { ...out, blocks, modified: MODIFIED_10_DEC, readTime: readTime(blocks) };
    return out;
}
