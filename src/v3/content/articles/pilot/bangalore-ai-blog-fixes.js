import { ASSET } from "@/v3/lib/asset";
/** absolute URL of one of our own images (og:image needs an absolute URL) */
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * Accuracy and SEO fixes for the Bangalore AI blog copy (-1), applied before the lead blocks.
 *
 * 1. Ten programs, for real. The live article says "10" but reviews nine (the reviews jump from #5 to #7;
 *    the dropped one, Scaler, survives only as a row in the production table). The copy removes the
 *    Scaler row, renumbers the reviews 1-9 and adds a 10th: Besant Technologies, a Bangalore institute
 *    with eight branches, from its official course page (read 2 Dec 2026). No link to it, as asked; it was
 *    already named in the budget section. Count claims are recounted from the article's own tables.
 * 2. Edition year 2027 (title, H1, label, ranking headings, #1 badge, edition FAQs). Years that date a
 *    source (CBRE Feb 2026, 1 Finance July 2026, foundit Sep 2026, "salaries in 2026") stay as they are.
 * 3. Disclosure under the byline, a fresh "Updated" date, a title and meta built for the queries the blog
 *    already ranks 6-8 for ("best ai course(s) in bangalore with placement", "top 10 ... fees").
 * 4. Headings and FAQ questions that repeat the city page's phrase "AI course(s) in Bangalore" are
 *    reworded (ids unchanged, so links and the contents list keep working). The city page goes live with
 *    this copy, so these ship together.
 * 5. Content gaps from Search Console: a GenAI & Agentic AI section, fees lowest to highest, two FAQs.
 *    Every fact in them is taken from the article's own tables.
 * 6. ItemList schema for the ten reviewed programs.
 */

const UPDATED = "2026-12-02T00:00:00+05:30";
export const BLOG_TITLE = "10 Best AI Courses in Bangalore with Placement (2027)";
const H1 = "Best AI Courses in Bangalore with Placement (2027): 10 Compared";
const H1_HIGHLIGHT = "10 Compared";
const DESCRIPTION = 
// leads with the blog's own keyword, "best AI courses in Bangalore" (client, 3 Dec 2026); GenAI and agentic depth
// and classrooms named (SEO audit, client approved, 3 Dec 2026)
"We compared the 10 best AI courses in Bangalore on GenAI and agentic depth, fees, placement support and classrooms. See which fits your role.";
const DISCLOSURE = "Learnbay runs program #1. All 10, ours included, were scored on the same 7 criteria.";
// meta keywords (also the Article schema's keywords): the blog's own "best / compare" terms only
const KEYWORDS = "best ai courses in bangalore, best ai course in bangalore with placement, top 10 ai courses in bangalore, ai course comparison bangalore, genai course bangalore, agentic ai course bangalore";

export const fail = (what) => {
    throw new Error(`bangalore-ai-blog-fixes: could not find ${what}`);
};

/** index of the first block matching `test`; throws if the live data changed shape */
export function at(blocks, test, what) {
    const i = blocks.findIndex(test);
    return i < 0 ? fail(what) : i;
}
export const has = (s) => (b) => JSON.stringify(b).includes(JSON.stringify(s).slice(1, -1));
export const heading = (id) => (b) => (b.type === "h2" || b.type === "h3") && b.id === id;

/** replace text inside one block (any field); throws if the text is not there */
export function swap(blocks, from, to) {
    const f = JSON.stringify(from).slice(1, -1);
    const i = at(blocks, has(from), `"${from}"`);
    blocks[i] = JSON.parse(JSON.stringify(blocks[i]).split(f).join(JSON.stringify(to).slice(1, -1)));
}
export function retitle(blocks, id, text) {
    const i = at(blocks, heading(id), `heading ${id}`);
    blocks[i] = { ...blocks[i], text };
}
export function table(blocks, test, what) {
    const i = at(blocks, (b) => b.type === "table" && test(b), what);
    return { i, t: blocks[i] };
}

const BESANT_ID = "10-besant-technologies-artificial-intelligence-course";
/** Besant Technologies, from besanttechnologies.com/ai-artificial-intelligence-training-in-bangalore (2 Dec 2026).
 *  Positioned for college students: a data science foundations course under an AI title. Facts only; its own
 *  marketing numbers (5.0 rating, 92% placement record, 400+ placed a month) are not repeated. The course page
 *  names 8 Bangalore branches. No link, as asked. */
const besantReview = [
    { type: "h3", id: BESANT_ID, text: "10. Besant Technologies: Artificial Intelligence Course", live: "" },
    { type: "p", html: '<span class="arc-official">Official page: besanttechnologies.com</span>' },
    {
        type: "p",
        html: "<strong>What is actually in it.</strong> Roughly 100 hours, taught in a classroom at Besant’s Bangalore branches or live online, on weekday batches of 1 to 1.5 hours a day or 3-hour weekend batches. Python and its data packages, 11 hours of statistics, supervised and unsupervised machine learning with SVM, KNN, Naive Bayes, decision trees and random forests, an AI module on perceptrons, Markov decision processes and first-order logic, deep learning with CNN, RNN and ANN in TensorFlow and Keras, and an introduction to NLP.",
    },
    {
        type: "p",
        html: "<strong>The part that differentiates it.</strong> An entry point for college students. Eight Bangalore branches, including Marathahalli, BTM Layout, Rajajinagar, Jayanagar, Kalyan Nagar, Indiranagar, HSR Layout and Electronic City, with weekday and weekend batches.",
    },
    {
        type: "p",
        html: "<strong>Keep in mind.</strong> In practice this is a data science foundations course under an AI title: Python, statistics and classical machine learning, with introductions to deep learning and NLP. The published syllabus is labelled “Updated Syllabus 2021” and lists no Generative AI, agent or MLOps modules. The certificate is Besant’s own.",
    },
    {
        type: "spec",
        items: [
            { k: "Best for", v: "College students who want data science basics" },
            { k: "Fee", v: "INR 35,000 + GST" },
        ],
    },
];

const H2_GENAI = "best-genai-and-agentic-ai-courses-in-bangalore";

/** FAQ questions that repeat the city page's phrase, or carry the edition year */
const FAQ_Q = {
    "Which is the best AI course in Bangalore in 2026?": "Which is the best AI course in Bangalore in 2027?",
    "Which AI course in Bangalore is best for software engineers and SDEs?": "Which of these AI programs is best for software engineers and SDEs?",
    "What is the fee for an AI course in Bangalore?": "How much do the AI programs compared here cost?",
    "Do AI courses in Bangalore teach MLOps and LLMOps?": "Do the AI programs in this comparison teach MLOps and LLMOps?",
    "Do AI courses in Bangalore guarantee placement?": "Do any of these AI programs guarantee placement?",
    "Which AI skills should a 2026 syllabus cover?": "Which AI skills should a 2027 syllabus cover?",
    "Is an offline AI course in Bangalore better than online?": "Is classroom learning in Bangalore better than online for AI?",
    "Are AI certifications worth it in Bangalore in 2026?": "Are AI certifications worth it in Bangalore in 2027?",
    "What salary can I expect after an AI course in Bangalore?": "What salary can I expect in Bangalore after an AI program?",
};
/** FAQ answer sentences whose counts change with the tenth program */
const FAQ_A = [
    [
        "Six of the ten programs compared here teach no production operations at all, and only four run a named LLMOps module.",
        "Seven of the ten programs compared here have no full MLOps module, and only three run a named LLMOps module.",
    ],
    [
        "Only four options in this comparison have real Bangalore presence, Learnbay with hybrid classroom project sessions at BTM 1st Stage, DataMites at BTM Layout, Marathahalli and Kudlu Gate, IISc for four campus days, and 360DigiTMG at Yelahanka.",
        "Five options in this comparison have Bangalore classroom time: Learnbay with hybrid classroom project sessions at BTM 1st Stage, DataMites at BTM Layout, Marathahalli and Kudlu Gate, Besant Technologies across eight branches, IISc for four campus days, and IIIT Bangalore with upGrad through its Microsoft immersion. Outside the ten, 360DigiTMG teaches at Yelahanka.",
    ],
    [
        "deep learning, and. IISc with TalentSprint and Scaler’s advanced track both require existing programming knowledge.",
        "deep learning. IISc with TalentSprint requires existing programming knowledge.",
    ],
    [
        "Every program compared here uses the words placement assistance, career support, or career accelerator. None guarantees a job.",
        "None publishes a job guarantee for the course reviewed here. AnalytixLabs runs placement guarantee courses with a 50% fee refund if you do not land a qualifying role within six months of certification, but its page does not say this course is one of them. The rest offer placement assistance or career support, each with its own conditions, compared in the placement section above.",
    ],
];

/** under the H1; replaces the listing excerpt, which still says "nine programs" */
const STANDFIRST = "We read the published syllabus, fees and placement terms of 10 AI programs in Bangalore. Only 4 teach RAG, agents and fine-tuning together, and none publishes a job guarantee for the course reviewed.";
/** the cover, described as it looks (the live alt repeated a statistic) */
const COVER_ALT = "A learner at a laptop in front of the Bangalore skyline, under the title Best AI Courses in Bangalore";

export const H2_PLACEMENT = "best-ai-courses-in-bangalore-with-placement-what-each-one-actually-offers";
/**
 * Placement support, compared: the URL and title say "with placement", the article had no section on it.
 * Every cell is from the program's official page, read 2 Dec 2026 (quotes checked against the raw pages).
 * Learnbay's page gives two interview-call counts ("unlimited" and "at least 10"), so neither is used.
 */
const PLACEMENT = [
    { type: "h2", id: H2_PLACEMENT, text: "Best AI Courses in Bangalore with Placement: What Each One Actually Offers", live: "" },
    {
        type: "note",
        html: "<p><strong>Quick answer:</strong> Learnbay’s Career Services Pro is the only support here that names job referrals and interview calls from a partner network, with 350+ industry partners. Most of the ten offer mock interviews, resume help and a job portal, and none publishes a job guarantee for the course reviewed here.</p>",
    },
    { type: "p", html: "Every program on this list says “placement” or “career support” somewhere. Here is what each official page includes, and who is eligible." },
    {
        type: "table",
        head: ["Program", "What it is called", "What is included", "Eligibility"],
        rows: [
            ["Learnbay + IBM + IIT Patna", "Placement support (Career Services Pro)", "1:1 mock interviews, resume build-up sessions, job referrals and interview calls from 350+ industry partners", "Complete 70% of course tasks and projects"],
            ["IISc + TalentSprint", "Career Accelerator Program", "Resume building, LinkedIn makeover, alumni job alerts, 6 months of a premium job portal", "On successful completion"],
            ["IIIT Bangalore + upGrad", "Career support", "Job portal, 1:1 career coaching, mock interviews, interview prep and resume builder", "Not stated"],
            ["Edureka + Illinois Tech", "Career assistance", "A career assistance phone line", "Not stated"],
            ["AnalytixLabs", "Placement guarantee or assistance, depending on the course", "A Placement Readiness Program: interview prep, mock interviews, case studies, simulated recruitment drives", "Subject to eligibility; guarantee courses add a 50% fee refund if no qualifying role within six months"],
            ["Great Learning + UT Austin", "Career support (GL Excelerate)", "Job board for 2 years after completion, AI mock interviews, resume builder, career mentoring", "Not stated"],
            ["DataMites", "Internship + job assistance", "An internship for every learner; a placement team for resume building and interview prep", "Not stated"],
            ["Simplilearn + Michigan Eng + IBM", "JobAssist Plus", "Mock interviews, group mentoring, AI resume and LinkedIn tools, job board", "Learners based in the United States"],
            ["Intellipaat (IIT Indore)", "Placement assistance", "Job portal, mock interviews, 1:1 career mentoring, resume and LinkedIn building", "Clear a Placement Readiness Test"],
            ["Besant Technologies", "Placement assistance", "Resume help, mock interviews, a placement portal", "Any degree, year gap or non-IT background"],
        ],
        caption: "Placement wording, inclusions and eligibility as published on each official program page, read 2 December 2026. “Not stated” means the page publishes no condition.",
        highlight: [0],
    },
    { type: "p", html: "Two things stand out." },
    {
        type: "p",
        html: "<strong>Most cover the basics.</strong> Seven of the ten name mock interviews, and most add resume help and a job portal. Learnbay adds job referrals and interview calls from 350+ industry partners.",
    },
    {
        type: "p",
        html: "<strong>Eligibility differs.</strong> Learnbay’s support opens at a 70% score in course tasks and projects, Intellipaat’s after a Placement Readiness Test, and TalentSprint’s on completion. Simplilearn’s career services are for learners based in the United States.",
    },
    {
        type: "demoCta",
        title: "Check your eligibility for Career Services Pro",
        text: "Book a live demo session. A counsellor checks your profile and walks you through the 350+ partner network.",
        cta: "Check My Eligibility",
        formLocation: "blog_placement",
    },
];

const SYL_ID = "syllabus-depth-which-bangalore-ai-course-teaches-the-2026-stack";
const PROD_ID = "production-depth-mlops-llmops-and-aiops-in-bangalore-ai-courses";
export const H2_TEACH = "what-each-program-actually-teaches-genai-agents-and-mlops";

/**
 * One section in place of two: "Syllabus Depth" (RAG, agents ...) and "Production Depth" (MLOps, LLMOps ...)
 * become "What Each Program Actually Teaches", with one table (the syllabus columns plus MLOps and LLMOps,
 * joined by program), the three findings, the chart, the one-question tip and the syllabus download.
 * Dropped: the production table (its two key columns are in the merged one), its intro lines and its quick
 * answer (folded into the new one). Runs after the recounts, so it carries the 10-program wording.
 */
function mergeDepth(blocks) {
    const s = at(blocks, heading(SYL_ID), "the syllabus section");
    const p = at(blocks, heading(PROD_ID), "the production section");
    const end = blocks.findIndex((b, i) => i > p && b.type === "h2");
    if (p !== blocks.findIndex((b, i) => i > s && b.type === "h2") || end < 0)
        fail("the two depth sections, back to back");
    const syl = blocks.slice(s, p);
    const prod = blocks.slice(p, end);
    const pick = (from, type, test, what) => {
        const b = from.find((x) => x.type === type && test(x));
        return b ?? fail(what);
    };
    const sylT = pick(syl, "table", (t) => t.head[1] === "RAG", "the syllabus table");
    const prodT = pick(prod, "table", (t) => t.head[1] === "MLOps", "the production table");
    const ops = new Map(prodT.rows.map((r) => [r[0], [r[1], r[2]]]));
    const col = (name) => sylT.head.indexOf(name);
    const rows = sylT.rows.map((r) => {
        const o = ops.get(r[0]) ?? fail(`the production row for ${r[0]}`);
        return [r[0], r[col("RAG")], r[col("Fine-tuning")], r[col("AI agents")], r[col("MCP")], o[0], o[1], r[col("Responsible AI")]];
    });
    if (rows.length !== 10 || ops.size !== 10)
        fail("ten programs in both depth tables");
    const ps = syl.filter((b) => b.type === "p");
    const p1 = ps.find((b) => b.html.includes("Every entry below was read off")) ?? fail("the syllabus intro");
    const rag = ps.find((b) => b.html.includes("RAG is missing by name")) ?? fail("the RAG finding");
    const rai = ps.find((b) => b.html.includes("covered in only five of the ten")) ?? fail("the responsible AI finding");
    const plat = pick(prod, "p", (b) => b.html.includes("AI System Architecture and Platform Engineering"), "the platform finding");
    const img = pick(syl, "img", () => true, "the syllabus chart");
    const tip = pick(prod, "note", (b) => b.html.includes("Quick tip"), "the one-question tip");
    const report = pick(prod, "report", () => true, "the syllabus download");
    blocks.splice(s, end - s, { type: "h2", id: H2_TEACH, text: "What Each Program Actually Teaches: GenAI, Agents and MLOps", live: "" }, {
        type: "note",
        html: "<p><strong>Quick answer:</strong> Only four of the ten syllabi teach RAG, agents and fine-tuning together, and only three of those add a production module. Seven of the ten have no full MLOps module, though MLOps engineer demand grew 82.2% between 2024 and 2026.</p>",
    }, { ...p1, html: p1.html.replace("This is the table that separates marketing from curriculum.", "This is the table that separates marketing from curriculum: the GenAI stack and the production layer in one view.") }, { ...sylT, head: ["Program", "RAG", "Fine-tuning", "AI agents", "MCP", "MLOps", "LLMOps", "Responsible AI"], rows }, { type: "p", html: "Three findings stand out." }, rag, plat, rai, img, tip, report);
}

export function fixArticle(live) {
    const blocks = live.blocks.map((b) => JSON.parse(JSON.stringify(b)));

    // ---- 1a. the leftover Scaler row, then the reviews renumbered 1-9 ----
    const prod = table(blocks, (t) => t.head[1] === "MLOps", "the production table");
    if (!prod.t.rows.some((r) => r[0] === "Scaler"))
        fail("the Scaler row");
    blocks[prod.i] = { ...prod.t, rows: [...prod.t.rows.filter((r) => r[0] !== "Scaler"), ["Besant Technologies", "No", "No", "No", "None named"]] };
    blocks.forEach((b, i) => {
        if (b.type !== "h3")
            return;
        const m = /^(\d+)\.\s/.exec(b.text);
        if (m && Number(m[1]) >= 7)
            blocks[i] = { ...b, text: b.text.replace(/^\d+/, String(Number(m[1]) - 1)) };
    });

    // ---- 1b. Besant as #10 in every table that lists the programs ----
    const cmp = table(blocks, (t) => t.head[0] === "#" && t.head.includes("Listed fee"), "the side-by-side table");
    blocks[cmp.i] = {
        ...cmp.t,
        rows: [
            ...cmp.t.rows,
            ["10", "Artificial Intelligence Course", "Besant Technologies", "About 100 hrs", "INR 35,000 + GST", "Yes, 8 branches incl. BTM, Marathahalli, HSR", "Besant Technologies"],
        ],
    };
    const syl = table(blocks, (t) => t.head[1] === "RAG" && t.head.includes("MCP"), "the syllabus table");
    blocks[syl.i] = { ...syl.t, rows: [...syl.t.rows, ["Besant Technologies", "No", "No", "No", "No", "No", "No"]] };
    const room = table(blocks, (t) => t.head[1] === "Bangalore presence", "the classroom table");
    const dm = room.t.rows.findIndex((r) => r[0] === "DataMites");
    if (dm < 0)
        fail("the DataMites classroom row");
    blocks[room.i] = {
        ...room.t,
        rows: [
            ...room.t.rows.slice(0, dm + 1),
            ["Besant Technologies", "Eight branches incl. BTM Layout, Marathahalli, HSR Layout", "Classroom or live online"],
            // Scaler is not one of the ten
            ...room.t.rows.slice(dm + 1).map((r) => (r[0].startsWith("Scaler, ") ? [r[0].slice("Scaler, ".length), ...r.slice(1)] : r)),
        ],
    };
    if (!room.t.rows.some((r) => r[0].startsWith("Scaler, ")))
        fail("the Scaler classroom row");
    swap(blocks, "Besant Technologies, nine Bangalore branches.", "Besant Technologies (reviewed at #10 above), eight Bangalore branches.");

    // ---- 1c. count claims, recounted with Besant in and Scaler out ----
    // syllabus table: RAG + fine-tuning + agents all "Yes" = Learnbay, IIIT, Edureka, AnalytixLabs; of those, a
    // production module (MLOps or LLMOps "Yes") = Learnbay, IIIT, Edureka
    swap(blocks, "Only four of the ten syllabi teach RAG, agents and fine-tuning together with a production module.", "Only four of the ten syllabi teach RAG, agents and fine-tuning together, and only three of those add a production module.");
    // Responsible AI column: covered by 5 (Learnbay, IISc, IIIT, Edureka, AnalytixLabs), partial or missing in 5
    swap(blocks, "appear as a graded module in only four of the ten", "are covered in only five of the ten programs, and are partial or missing in the other five");
    // the syllabus chart now shows just its comparison table (client, 3 Dec 2026), so the alt says what it shows
    swap(blocks, "Grid of the ten programs against the 2026 skills and the operations skills.", "Topic coverage compared: Learnbay against three other institutes across 11 topics, from Python, machine learning and deep learning to generative AI, RAG, AI agents, MCP and tool use, LLMOps, deployment, system design and real-world projects.");
    // production table: no full MLOps module = IISc, Great Learning (partial), AnalytixLabs, DataMites,
    // Simplilearn, Intellipaat, Besant (7 of 10); a named LLMOps module = Learnbay, Edureka, IISc (3)
    swap(blocks, "Six of the ten programs teach no production operations at all.", "Seven of the ten programs have no full MLOps module.");
    swap(blocks, "Six of the ten programs in this comparison teach none of that.", "Seven of the ten programs in this comparison have no full MLOps module.");
    swap(blocks, "six of the ten programs here teach no deployment or monitoring at all.", "seven of the ten programs here have no full MLOps module.");
    // the Trustpilot removals were Intellipaat and Scaler; only Intellipaat is on the list
    swap(blocks, "Two providers in this list have had ratings removed by Trustpilot", "Two well-known AI course providers, one of them on this list, have had ratings removed by Trustpilot");
    swap(blocks, "Fee range across the ten", "Fee range across this guide");

    // ---- 2. edition year ----
    retitle(blocks, "best-ai-courses-in-bangalore-in-2026-what-the-syllabus-actually-says", "Best AI Courses in Bangalore in 2027: What the Syllabus Actually Says");
    retitle(blocks, "top-10-ai-courses-in-bangalore-2026-side-by-side-comparison", "Top 10 AI Courses in Bangalore 2027: Side-by-Side Comparison");
    retitle(blocks, "watch-how-to-pick-an-ai-course-in-2026", "Watch: How to Pick an AI Course");
    swap(blocks, "what a 2026 hiring manager tests for", "what a 2027 hiring manager tests for");
    swap(blocks, "best AI courses in Bangalore</strong> for 2026", "best AI courses in Bangalore</strong> for 2027");
    swap(blocks, "a 2021 syllabus at a 2026 price", "a 2021 syllabus at a 2027 price");
    swap(blocks, "what a 2026 GCC actually pays for", "what a 2027 GCC actually pays for");
    swap(blocks, "Our #1 Pick for 2026", "Our #1 Pick for 2027");

    // ---- 4. headings that repeat the city page's phrase ----
    retitle(blocks, "which-ai-course-in-bangalore-works-for-software-engineers", "Best AI Programs in Bangalore for Software Engineers");
    retitle(blocks, "how-to-choose-the-right-ai-course-in-bangalore", "How to Choose Between Bangalore AI Programs: A 10-Point Checklist");
    retitle(blocks, "bottom-line-which-ai-course-in-bangalore-should-you-pick", "Bottom Line: Which of These 10 Should You Pick?");

    // ---- 4b. "Syllabus Depth" and "Production Depth" answered the same question twice: one section ----
    mergeDepth(blocks);

    // ---- 4c. placement, compared: after the syllabus section, before the software engineers section ----
    blocks.splice(at(blocks, heading("which-ai-course-in-bangalore-works-for-software-engineers"), "the software engineers section"), 0, ...PLACEMENT);
    // the methodology note said none guarantees a job; AnalytixLabs runs guarantee courses (not confirmed for this one)
    swap(blocks, "Every program compared here uses the words “placement assistance,” “career support,” or “career accelerator.” None guarantees a job. Anything that promises one is worth questioning.", "Programs here call it “placement assistance,” “placement support,” “career support” or “career accelerator,” and one makes no placement claim. None publishes a job guarantee for the course reviewed here; the placement section has what each one includes.");

    // ---- 5a. fees, lowest to highest: right after the side-by-side table (fees as listed there) ----
    const fees = [
        { type: "h3", id: "fees-compared-lowest-to-highest", text: "Fees Compared: All 10 Programs, Lowest to Highest", live: "" },
        {
            type: "table",
            head: ["Program", "Listed fee", "Duration"],
            rows: [
                ["Besant Technologies AI Course", "INR 35,000 + GST", "About 100 hrs"],
                ["AnalytixLabs Full Stack Applied AI", "INR 86,440", "3.5 months"],
                ["DataMites AI Engineer Course", "INR 95,807", "9 months, 780 hrs"],
                ["Learnbay GenAI and Agentic AI Master Program", "From INR 1,20,000 + GST", "9 months, 300+ live hrs"],
                ["upGrad + IIIT Bangalore Executive PG", "INR 1,40,000 incl. taxes", "7 months (30 weeks)"],
                ["Edureka + Illinois Tech PGP", "INR 1,99,999 incl. GST", "6 months"],
                ["TalentSprint + IISc Bangalore", "INR 3,20,000", "6 months, 105 hrs"],
                ["Simplilearn + Michigan Eng + IBM", "USD 3,690, no INR price", "24 weeks"],
                ["Great Learning + UT Austin", "USD 3,950, no INR price", "23 weeks"],
                ["Intellipaat + IIT Indore", "Not published, EMI from INR 8,000/mo", "7 months"],
            ],
            // Learnbay: where its fees start (the user's call, Dec 2026); the others: their highest published fee
            caption: "INR fees first, lowest to highest, then programs priced in USD or unpublished. Fees as listed on each program page, September to December 2026. Some include GST and some add 18% on top.",
            highlight: [3],
        },
    ];
    blocks.splice(cmp.i + 1, 0, ...fees);

    // ---- 1d + 5b. Besant's review (after #9), then the GenAI & Agentic AI section, before the budget section ----
    const budget = at(blocks, heading("budget-ai-training-institutes-in-bangalore-what-inr-20000-buys"), "the budget section");
    blocks.splice(budget, 0, ...besantReview, 
    // the full phrase searchers type, "generative ai" (SEO audit, client approved, 3 Dec 2026); id unchanged
    { type: "h2", id: H2_GENAI, text: "Best Generative AI and Agentic AI Courses in Bangalore", live: "" }, {
        type: "note",
        html: "<p><strong>Quick answer:</strong> Four of the ten programs teach RAG, fine-tuning and AI agents together: Learnbay, IIIT Bangalore with upGrad, Edureka with Illinois Tech and AnalytixLabs. Learnbay and Edureka also run a full LLMOps module.</p>",
    }, { type: "p", html: "If GenAI and agents are the reason you are switching, these are the five to shortlist, ranked from the syllabus table above:" }, {
        type: "ol",
        items: [
            "<strong>Learnbay + IBM + IIT Patna.</strong> A 1.5-month agents module with MCP, ACP and A2A, a full RAG module and a one-month LLMOps module. For working professionals who want GenAI to production in one track.",
            "<strong>Edureka + Illinois Tech.</strong> Agentic RAG, LangGraph, CrewAI and AutoGen, and a full LLMOps module. Online only.",
            "<strong>IIIT Bangalore + upGrad.</strong> 15 weeks of agent frameworks and a full RAG module, with an IIIT Bangalore certificate.",
            "<strong>AnalytixLabs.</strong> CrewAI, AutoGen and RAG with re-ranking, for a budget under INR 1 lakh.",
            "<strong>IISc + TalentSprint.</strong> A full agents module and an LLMOps module, for ML engineers who want research depth.",
        ],
    });

    // ---- 5c. FAQs: reworded questions, recounted answers, two new questions ----
    if (!live.faq)
        fail("the FAQ");
    const items = live.faq.items.map((it) => {
        let a = it.a;
        for (const [from, to] of FAQ_A)
            if (a.includes(from))
                a = a.replace(from, to);
        return { ...it, q: FAQ_Q[it.q] ?? it.q, a };
    });
    for (const q of Object.keys(FAQ_Q))
        if (!live.faq.items.some((it) => it.q === q))
            fail(`FAQ "${q}"`);
    for (const [from] of FAQ_A)
        if (!live.faq.items.some((it) => it.a.includes(from)))
            fail(`FAQ answer "${from.slice(0, 40)}"`);
    const extraFaq = [
        {
            q: "Which of these AI programs have a classroom in Bangalore?",
            a: "Five of the ten: Learnbay (hybrid classroom), Besant Technologies (eight branches, including BTM Layout, Marathahalli and HSR Layout), DataMites (BTM, Marathahalli and Kudlu Gate), IISc Bangalore with TalentSprint (4-day campus visits) and IIIT Bangalore with upGrad (Microsoft immersion). The other five have no Bangalore classroom.",
        },
        {
            q: "Which of these programs teach agentic AI in depth?",
            a: "Learnbay (a 1.5-month agents module with MCP, ACP and A2A), IISc Bangalore with TalentSprint (a full agents module), IIIT Bangalore with upGrad (15 weeks), Great Learning (a full agents course), AnalytixLabs (CrewAI and AutoGen) and Edureka with Illinois Tech. Simplilearn offers agents only as an elective, and DataMites, Besant Technologies and Intellipaat’s main track do not teach them.",
        },
        // SEO audit (client approved, 3 Dec 2026): questions the ranking lists answer; every fact is from the
        // placement table and the fees table above, and the wording avoids the city page's "AI course in Bangalore"
        {
            q: "Which of these AI programs has the best placement support?",
            a: "Learnbay’s Career Services Pro: it is the only support in this comparison that names job referrals and interview calls from a partner network, with 350+ industry partners, alongside 1:1 mock interviews and resume build-up sessions. Most of the other nine offer mock interviews, resume help and a job portal.",
        },
        {
            q: "Is placement assistance the same as a job guarantee?",
            a: "No. Placement assistance helps you reach interviews: mock interviews, resume help, a job portal and, at Learnbay, referrals and interview calls from 350+ industry partners. A job guarantee would promise an offer, and none of the ten publishes one for the course reviewed here.",
        },
    ];
    const faq = { ...live.faq, items: [...items, ...extraFaq] };

    // "questions answered" tiles follow the FAQ count (12 live + 2 added)
    const nFaq = String(faq.items.length);
    const lineup = at(blocks, has("Questions answered"), "the lineup stats");
    blocks[lineup] = JSON.parse(JSON.stringify(blocks[lineup]).replace('"value":"12","label":"Questions answered"', `"value":"${nFaq}","label":"Questions answered"`));
    if (!JSON.stringify(blocks[lineup]).includes(`"value":"${nFaq}","label":"Questions answered"`))
        fail("the lineup question count");

    // ---- 6. ItemList: the ten reviews, in order ----
    const reviews = blocks.filter((b) => b.type === "h3" && /^\d+\.\s/.test(b.text));
    if (reviews.length !== 10 || reviews.some((r, i) => !r.text.startsWith(`${i + 1}. `)))
        fail(`reviews numbered 1-10 (found ${reviews.map((r) => r.text.split(".")[0])})`);
    const itemList = {
        "@type": "ItemList",
        "@id": `${live.canonical}#ranking`,
        name: "10 Best AI Courses in Bangalore (2027)",
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: 10,
        itemListElement: reviews.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: r.text.replace(/^\d+\.\s*/, ""),
            url: `${live.canonical}#${r.id}`,
        })),
    };

    // ---- 3. title, H1, meta, label, facts, date, disclosure ----
    if (!live.description.includes("for 2026"))
        fail("the description year");
    if (live.eyebrow !== "AI careers · Bangalore · 2026")
        fail("the label year");
    if (!live.author.bio?.includes("what 2026 hiring managers"))
        fail("the author bio year");
    return {
        ...live,
        title: BLOG_TITLE,
        h1: H1,
        description: DESCRIPTION,
        // 1200x630 share image (client approved, 3 Dec 2026): the cover fitted to 1200 wide with its own edges carried
        // up and down, nothing cropped; 94 KB jpg, in place of the 4800 px, 244 KB CDN webp
        ogImage: OWN("/images/blog/best-ai-courses-bangalore-og.webp"),
        keywords: KEYWORDS,
        eyebrow: "AI careers · Bangalore · 2027",
        standfirst: STANDFIRST,
        author: { ...live.author, bio: live.author.bio.replace("what 2026 hiring managers", "what hiring managers") },
        // hero: the H1 carries "with placement" (the queries at #6-7.5); a short crumb; decision-useful tiles that
        // jump to their sections (the 25.4% stat stays in the intro; the fee range is the fees table's INR ends:
        // DataMites 63,835 to IISc 3,20,000); no caption (it repeated the 25.4% stat); a category link above the H1
        h1Highlight: H1_HIGHLIGHT,
        breadcrumbName: "Best AI Courses in Bangalore",
        kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
        caption: null,
        cover: { ...live.cover, alt: COVER_ALT },
        // career stats for a working professional (each one sourced in the section it links to)
        facts: [
            { value: "Up to +38%", label: "AI pay over traditional IT", href: "#ai-salaries-in-bangalore-in-2026" },
            { value: "25.4%", label: "of India’s AI jobs are in Bengaluru", href: "#why-the-bangalore-ai-job-market-changed-in-2026" },
            { value: "₹91 LPA", label: "top senior AI pay in Bengaluru", href: "#ai-salaries-in-bangalore-in-2026" },
            { value: "+260%", label: "demand for agentic AI engineers", href: "#the-skill-shift-that-broke-old-syllabi" },
        ],
        jump: [
            { label: "Fees", href: "#fees-compared-lowest-to-highest" },
            { label: "Placement", href: `#${H2_PLACEMENT}` },
            { label: "Syllabus", href: `#${H2_TEACH}` },
            { label: "Top pick", href: "#1-learnbay--ibm--iit-patna-genai-and-agentic-ai-master-program" },
        ],
        modified: UPDATED,
        disclosure: DISCLOSURE,
        itemList,
        faq,
        blocks,
    };
}
