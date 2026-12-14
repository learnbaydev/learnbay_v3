import { readTime } from "../fde-blog-kit";
import { at, h2, h3, p, quick, table } from "./kit";
/**
 * /blogs/best-data-science-course-in-pune, audit pass of 10 Dec 2026 (AUDIT-FIX-BRIEF.md). Runs on the upgraded
 * comparison blog (compare-ds-pune.ts); every published block, claim and FAQ stays.
 *  1. Partner naming (client, 10 Dec 2026): the Data Science & GenAI Master Program
 *     (/datascience/data-science-and-ai-master-certification-program) is "Learnbay + IBM + Microsoft"; IIT Patna is
 *     no longer tied to it anywhere (copy, headings, tables, alt text, meta, schema text, heading ids).
 *  2. Readability: transition words and shorter sentences in the published copy (same facts, same order).
 *  3. Two short additions built only from facts already in this article (its ten reviews, the program fee on its
 *     EMI card and its project hours): a syllabus-depth table with what depth means in an interview, and a
 *     "low fee is not the same as value" section with the fee per hour of named project work.
 * Local institutes: already covered (Symbiosis, MIT-WPU, Boston Institute of Analytics, Ethans Tech, 3RI
 * Technologies, SevenMentor, ExcelR and Imarticus, each with its Pune centre).
 */
export const MODIFIED_10_DEC = "2026-12-10T00:00:00+05:30";
/** exact text swaps across the whole article (copy, FAQ, meta, schema); every non-optional swap must be found */
export function swapText(art, swaps) {
    let json = JSON.stringify(art);
    const missing = [];
    for (const [from, to, optional] of swaps) {
        const f = JSON.stringify(from).slice(1, -1);
        if (!json.includes(f)) {
            if (!optional)
                missing.push(from);
            continue;
        }
        json = json.split(f).join(JSON.stringify(to).slice(1, -1));
    }
    if (missing.length)
        throw new Error(`retarget ${art.slug}: swap text not found:\n- ${missing.join("\n- ")}`);
    return JSON.parse(json);
}
/** index of the first block whose JSON contains this text */
export function findText(bs, text) {
    const f = JSON.stringify(text).slice(1, -1);
    const i = bs.findIndex((b) => JSON.stringify(b).includes(f));
    if (i < 0)
        throw new Error(`retarget: no block with "${text}"`);
    return i;
}
/** a paragraph over 60 words split in two, before the sentence that starts with `at` (same words, same order) */
export function splitPara(bs, at) {
    const i = bs.findIndex((b) => b.type === "p" && b.html.includes(` ${at}`));
    if (i < 0)
        throw new Error(`retarget: no paragraph with "${at}"`);
    const html = bs[i].html;
    const k = html.indexOf(` ${at}`);
    return [...bs.slice(0, i), { type: "p", html: html.slice(0, k) }, { type: "p", html: html.slice(k + 1) }, ...bs.slice(i + 1)];
}
/** fails loudly if a name the client ruled out is still anywhere in the article */
export function assertAbsent(art, re) {
    const m = JSON.stringify(art).match(re);
    if (m)
        throw new Error(`retarget ${art.slug}: "${m[0]}" is still in the article`);
}
/** partner naming for the DS and AI Master Program (IBM + Microsoft), shared by the DS city blogs; the outcome is
 *  checked with assertAbsent, so each wording is optional here */
export const DS_MASTER_PARTNERS = [
    ["Learnbay with IIT Patna and IBM", "Learnbay + IBM + Microsoft", "optional"],
    ["in collaboration with IBM, IIT Patna and Microsoft", "in collaboration with IBM and Microsoft", "optional"],
    ["In collaboration with IBM, IIT Patna and Microsoft", "In collaboration with IBM and Microsoft", "optional"],
    ["IBM, Microsoft and IIT Patna", "IBM and Microsoft", "optional"],
    ["IBM, IIT Patna and Microsoft", "IBM and Microsoft", "optional"],
    // the review heading's id (deep links, jump chips, overview link)
    ["learnbay-with-iit-patna-and-ibm", "learnbay-ibm-microsoft", "optional"],
];
/** alt texts over 125 characters, shortened (same picture, same facts) */
const ALT = [
    [
        "The Learnbay Data Science and GenAI Master Program roadmap for Pune learners: induction, eleven modules, AI Co-Lab and domain electives across 13 months.",
        "Learnbay Data Science and GenAI Master Program roadmap for Pune: 11 modules, AI Co-Lab and domain electives over 13 months.",
    ],
    [
        "Grid comparing ten data science courses in Pune on Python and SQL, ML, deep learning, GenAI, agentic AI, deployment, BI tools and domain projects.",
        "Grid of 10 Pune data science courses by skill area: Python, SQL, ML, deep learning, GenAI, agents, deployment, BI, projects.",
    ],
];
/* ---------- readability: the published sentences with transitions, split where they ran long ---------- */
const READ = [
    ["The numbers back this up.", "The numbers also back this up."],
    ["Two Pune degrees made the list", "Two Pune degrees also made the list"],
    ["Page two has a scorecard", "Page two also has a scorecard"],
    ["The city has 500+ GCCs, about 14%", "For example, the city has 500+ GCCs, about 14%"],
    ["That base should grow to", "That base should then grow to"],
    ["Office demand tells the same story.", "Office demand also tells the same story."],
    ["BFSI was the top sector, with 35%", "In fact, BFSI was the top sector, with 35%"],
    ["ZS, Siemens, Amdocs, Synechron and Eaton add consulting", "ZS, Siemens, Amdocs, Synechron and Eaton also add consulting"],
    ["Hence, a learner living in east Pune", "As a result, a learner living in east Pune"],
    ["Freshers who need a routine do well", "Freshers who need a routine, however, do well"],
    ["show how a live session runs.", "also show how a live session runs."],
    [
        "leads for a full-time degree, and Boston Institute of Analytics leads for classroom choice",
        "leads for a full-time degree. Boston Institute of Analytics, in contrast, leads for classroom choice",
    ],
    ["upGrad with IIIT Bangalore and Imarticus follow on project count.", "Next on project count come upGrad with IIIT Bangalore and Imarticus."],
    ["A Barclays or Deutsche Bank panel asks you", "For example, a Barclays or Deutsche Bank panel asks you"],
    ["Hence, ask every Pune institute", "So ask every Pune institute"],
    ["Symbiosis and MIT-WPU suit full-time degree seekers.", "Symbiosis and MIT-WPU, in contrast, suit full-time degree seekers."],
    ["The classroom programs, led by", "Finally, the classroom programs, led by"],
    ["Two full modules cover GenAI and AI agents", "Next, two full modules cover GenAI and AI agents"],
    ["Later modules teach MLOps", "Later modules then teach MLOps"],
    ["is a real commitment, and the 9-month", "is a real commitment, so the 9-month"],
    ["Learners earn IBM and Microsoft certifications", "Learners also earn IBM and Microsoft certifications"],
    ["The program adds a geospatial layer", "The program also adds a geospatial layer"],
    ["Deep learning is an elective, and there is no GenAI module.", "Deep learning is an elective, but there is no GenAI module."],
    ["Commerce and arts graduates are not eligible.", "Commerce and arts graduates are also not eligible."],
    ["offline BaseCamps; there is no fixed Pune classroom.", "offline BaseCamps, but there is no fixed Pune classroom."],
    ["mostly live teaching, since the program leads", "mostly live teaching, because the program leads"],
    ["Working professionals, since this is a full-time weekday degree.", "Working professionals, because this is a full-time weekday degree."],
    ["advanced depth, since the course is designed for beginners", "advanced depth, because the course is designed for beginners"],
    ["Mid-career professionals, since this course", "Mid-career professionals, because this course"],
    ["Working professionals, since the program is designed for fresh graduates", "Working professionals, because the program is designed for fresh graduates"],
    ["senior GCC roles, since the course is designed", "senior GCC roles, because the course is designed"],
    ["Working professionals, since this is a full-time degree.", "Working professionals, because this is a full-time degree."],
    ["advanced AI content, since the course is designed for freshers", "advanced AI content, because the course is designed for freshers"],
    ["GenAI and AI agents, since the course is designed for freshers", "GenAI and AI agents, because the course is designed for freshers"],
    ["Deployment is covered as basics rather than", "However, deployment is covered as basics rather than"],
    ["The diploma tracks add an internship", "The diploma tracks also add an internship"],
    ["BI tools such as Power BI and Tableau are not part of the syllabus.", "However, BI tools such as Power BI and Tableau are not part of the syllabus."],
    // a competitor's own wording, attributed flatly (AUDIT-FIX-BRIEF section 2)
    ["The program promises 10 guaranteed interviews, not a guaranteed job.", "Its page states 10 guaranteed interviews, but not a guaranteed job."],
    ["GenAI is limited to an introduction and prompt engineering.", "However, GenAI is limited to an introduction and prompt engineering."],
    ["Electives include Business Intelligence", "Electives also include Business Intelligence"],
    ["Graduates from non-computing streams are not eligible.", "However, graduates from non-computing streams are not eligible."],
    ["GenAI stops at an introduction to LLMs.", "Still, GenAI stops at an introduction to LLMs."],
    ["Each platform rates the whole provider", "Each platform also rates the whole provider"],
    ["own site are excluded.", "own site are also excluded."],
    ["Recorded lectures alone rarely carry", "That matters because recorded lectures alone rarely carry"],
    ["A credit-risk model or a predictive-maintenance project", "So a credit-risk model or a predictive-maintenance project"],
    ["Many Pune syllabi stop at an introduction", "Many Pune syllabi, however, stop at an introduction"],
    ["A centre in Shivaji Nagar is a long trip", "For example, a centre in Shivaji Nagar is a long trip"],
    ['Pune institutes promise "placement assistance"', 'Pune institute pages offer "placement assistance"'],
    ["Each means something different, and none of them", "Each means something different, but none of them"],
    ["Hence, read the career-support terms in writing", "So read the career-support terms in writing"],
    ["Pune employer. <a href=", "Pune employer. In contrast, <a href="],
    ["Senior data scientists in the top 10% earn above", "Senior data scientists in the top 10% also earn above"],
    ["Hence, Pune's median sits", "In short, Pune's median sits"],
    ["Each sector needs a different kind", "But each sector needs a different kind"],
    ["BFSI centres in Kharadi and Yerwada hire for", "Meanwhile, BFSI centres in Kharadi and Yerwada hire for"],
    ["Indeed, about 24% of Pune's GCCs", "In fact, about 24% of Pune's GCCs"],
    ["Hence, pick projects and electives", "So pick projects and electives"],
    ["A Pune hiring manager at a bank", "That is because a Pune hiring manager at a bank"],
    [
        "suits graduates who can study full-time, and Boston Institute of Analytics suits beginners",
        "suits graduates who can study full-time. Boston Institute of Analytics instead suits beginners",
    ],
    ["If you're a graduate who can study full-time", "But if you're a graduate who can study full-time"],
    ["You can explore the ", "Next, you can explore the "],
    // FAQ answers
    [
        "Pune learners get live classes, full GenAI and MLOps modules, 170+ project hours and in-person project sessions in Viman Nagar.",
        "Pune learners get live classes and full GenAI and MLOps modules. They also get 170+ project hours and in-person project sessions in Viman Nagar.",
    ],
    ["They differ most on live hours", "However, they differ most on live hours"],
    ["Most Pune institutes provide placement assistance", "However, most Pune institutes provide placement assistance"],
    ["Freshers should pick a course with at least three", "So freshers should pick a course with at least three"],
    ["Working professionals usually prefer live online classes", "Working professionals, however, usually prefer live online classes"],
    ["Hinjewadi has more IT services", "Hinjewadi, in contrast, has more IT services"],
    ["For BFSI analytics roles, the Kharadi side", "So for BFSI analytics roles, the Kharadi side"],
    ["Adding Python, statistics and machine learning prepares them", "So adding Python, statistics and machine learning prepares them"],
    ["Check the exact hours, since many weekend batches", "Check the exact hours, because many weekend batches"],
    ["Apart from Learnbay and upGrad with IIIT Bangalore", "Also, apart from Learnbay and upGrad with IIIT Bangalore"],
    ["Compare live build hours, named projects", "First, compare live build hours, named projects"],
];
/* ---------- syllabus depth (from the ten reviews above) ---------- */
const DEPTH = [
    h3("Syllabus Depth, Program by Program"),
    p("A topic list can hide how deep a course really goes. So this table compares depth, taken from each program's own syllabus as reviewed above: how far GenAI goes, how deployment is taught and how much project work is named."),
    table(["Program", "GenAI and AI agents", "Deployment and MLOps", "Projects named"], [
        ["Learnbay + IBM + Microsoft", "Two full modules: RAG, fine-tuning, CrewAI, LangGraph, AWS Bedrock", "Full MLOps and LLMOps, on AWS and Azure", "170+ project hours, 32+ capstone hours"],
        ["Symbiosis (SIG)", "No GenAI module; deep learning is an elective", "No full MLOps module", "A summer project and a semester-long industry project"],
        ["upGrad + IIIT Bangalore", "Deeper GenAI only in paid add-on packs", "Deeper MLOps only in paid add-on packs", "30+ projects and a capstone"],
        ["Boston Institute of Analytics", "Transformers, RAG, MCP and agents", "Deployment basics", "15+ projects and case studies, plus two capstones"],
        ["Ethans Tech", "RAG, multi-agent systems, LangGraph and MCP", "No full MLOps module", "15+ hands-on projects"],
        ["Imarticus Learning", "A GenAI module on the national page; ask which version your batch follows", "Model deployment with Flask and AWS", "25+ projects and a 3-week bootcamp"],
        ["3RI Technologies", "An introduction and prompt engineering", "No full MLOps module", "21 real-time projects, with domain capstones"],
        ["MIT-WPU", "No GenAI module", "No full MLOps module; DevOps is an elective", "Three mini projects and a semester internship"],
        ["SevenMentor", "Stops at an introduction to LLMs", "Conceptual MLOps", "About 13 named projects and a Flask capstone"],
        ["ExcelR", "A ChatGPT module", "Short MLOps modules", "Five named projects and a deployed final project"],
    ], "Syllabus depth of the 10 Pune programs, from each provider's own syllabus as reviewed in this guide."),
    p("Depth shows up in the interview. A GCC panel rarely asks you to define RAG. Instead, it asks why your retrieval failed and how you fixed it. That is why full modules and named projects count for more than a long topic list."),
    p("Live hours matter for the same reason. In practice, you learn to debug a model by doing it with an instructor, not by watching a video. So check how many hours are live before you compare fees."),
];
/* ---------- a low fee is not the same as value ---------- */
const VALUE = [
    h2("Does a Lower Fee Mean Better Value Among These Pune Programs?", "Fee vs value"),
    quick("Not always. A low fee often leaves out what gets you hired: live teaching, named projects, a mentor and written career-support terms. So compare what each rupee buys, not only the total."),
    p("The fee alone says little about what you get. For instance, a low price can mean recorded lessons instead of live classes, or a project count with no named projects. It can also mean placement wording with no terms behind it, or access that ends before you finish."),
    table(["What to check", "Why a low fee can cost more", "What to ask the institute"], [
        ["Live teaching", "Recorded-only lessons leave every doubt to you", "How many hours are live, with an instructor?"],
        ["Named projects", "A project total with no titles is hard to verify", "Which projects, on which data?"],
        ["Mentor time", "No one reviews your work before an interview", "Who reviews my project, and how often?"],
        ["Career support", "\"Assistance\" can mean a job board and nothing more", "What exactly is promised, in writing?"],
        ["Access period", "Short access means a missed module is lost", "How long can I rejoin live batches?"],
    ], "Five checks that show what a course fee really buys"),
    p("So work out the fee per hour of real work. Learnbay's Data Science & GenAI Master Program costs ₹1,59,000 + 18% GST and names 170+ project hours and 32+ capstone hours. That comes to about ₹790 for each hour of named project and capstone work, before GST, with the live classes on top."),
    p("For comparison, the program teaches all 11 modules live and keeps 25 seats per batch. Career Services Pro also lists resume reviews, 5 mock interviews and job referrals, and course access lasts 3 years."),
    p("Still, a higher fee is not proof of value either. In short, divide each fee by its live hours and named projects, then read the career-support terms before you pay."),
];
export function retarget(art) {
    let out = swapText(art, [...DS_MASTER_PARTNERS, ...ALT, ...READ]);
    assertAbsent(out, /IIT Patna|iit-patna/i);
    // paragraphs over 60 words, split at a sentence break
    let blocks = splitPara(out.blocks, "Next, two full modules cover GenAI");
    blocks = splitPara(blocks, "Learnbay + IBM + Microsoft teaches all of these as full modules");
    blocks = splitPara(blocks, "Seniority adds the biggest jump.");
    // the depth table closes the skills section's own copy (before its interlink line and skill-gap card)
    blocks.splice(findText(blocks, "Learnbay + IBM + Microsoft teaches all of these as full modules") + 1, 0, ...DEPTH);
    // the value section sits before "How to Choose", where the reader starts weighing fees
    blocks.splice(at(blocks, "how-to-choose-a-data-science-course-in-pune-6-criteria"), 0, ...VALUE);
    out = { ...out, blocks, modified: MODIFIED_10_DEC, readTime: readTime(blocks) };
    return out;
}
