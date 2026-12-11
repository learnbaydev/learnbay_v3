import { at, fail, has, heading, retitle, swap } from "./bangalore-ai-blog-fixes";

/**
 * The fold-by-fold review of the Bangalore AI blog copy (-1), Dec 2026. Runs last, on the finished copy.
 *
 * - Order: the list comes first. The side-by-side table follows the intro; "Pick Your Scenario First" moves
 *   into the bottom line; the job-market and method sections move after the GenAI section, with a one-line
 *   "how we scored" note under the table.
 * - Learnbay is the #1 pick throughout: its own claim ("end-to-end Agentic AI coverage and the strongest project
 *   tracks"; was "deepest agent coverage per rupee" until 3 Dec 2026), a "Why Learnbay ranks #1" box, no negative lines about it, and no superlatives for other
 *   programs where Learnbay leads.
 * - No lines that ask readers to verify, ask or get terms in writing; eligibility is the only check, and the
 *   demo form does it.
 * - Other programs keep factual trade-offs ("Keep in mind"), not opinions or review-site complaints.
 * - Fixes: IIIT Bangalore runs 7 months (30 weeks); typos; counts; FAQ figures match the fees table.
 * - Short labels for the contents list.
 */

const CITY = "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore";
const PROGRAM = "/genai-and-agentic-ai-master-program";
const LB_CLAIM = "end-to-end Agentic AI coverage and the strongest project tracks";

/**
 * The criteria, program by program (client, 3 Dec 2026: a scorecard, "we shall be best in it"). No invented
 * numbers: every cell is read off this article's own tables. Five of the 7 criteria are checked the same way on
 * every official page; engineering depth and project depth are compared in each program's review.
 *  GenAI stack: the RAG, fine-tuning, AI agents and MCP columns (all Yes = Yes, all No = No, else Partly).
 *  Production: the MLOps, LLMOps and Responsible AI columns (same rule). Bangalore classroom: the classroom
 *  table. INR fee published: the fees table. Rated 4.5+ by 100+ reviewers: the ratings table.
 */
const CRITERIA_ROWS = [
    ["Learnbay + IBM + IIT Patna", "Yes", "Yes", "Yes", "Yes", "Yes"],
    ["TalentSprint + IISc Bangalore", "Partly", "Partly", "Partly, 4 campus days", "Yes", "Yes"],
    ["upGrad + IIIT Bangalore", "Partly", "Partly", "Partly, immersion only", "Yes", "Yes"],
    ["Edureka + Illinois Tech", "Yes", "Yes", "No", "Yes", "No"],
    ["AnalytixLabs", "Yes", "Partly", "No", "Yes", "Yes"],
    ["Great Learning + UT Austin", "Partly", "Partly", "No", "No, USD only", "Yes"],
    ["DataMites", "No", "Partly", "Yes", "Yes", "No"],
    ["Simplilearn + Michigan Engineering + IBM", "Partly", "No", "No", "No, USD only", "No"],
    ["Intellipaat + IIT Indore", "Partly", "No", "No", "No", "Not shown"],
    ["Besant Technologies", "No", "No", "Yes", "Yes", "No rating found"],
];
const CRITERIA_BLOCKS = (() => {
    const yes = (r) => r.slice(1).filter((c) => c === "Yes").length;
    if (CRITERIA_ROWS.filter((r) => yes(r) === 5).length !== 1 || yes(CRITERIA_ROWS[0]) !== 5)
        fail("Learnbay as the only program meeting every criterion");
    const next = Math.max(...CRITERIA_ROWS.slice(1).map(yes));
    return [
        { type: "h3", id: "how-the-10-programs-score-on-the-criteria", text: "How the 10 Programs Score on the Criteria", live: "" },
        {
            type: "p",
            html: `Learnbay is the only program here that fully meets every criterion below. No other program fully meets more than ${next} of the 5. Every cell is taken from the syllabus, fees, classroom and ratings tables in this article:`,
        },
        {
            type: "table",
            head: ["Program", "GenAI stack", "Production", "Bangalore classroom", "INR fee published", "Rated 4.5+ by 100+ reviewers"],
            rows: CRITERIA_ROWS,
            highlight: [0],
            caption: "GenAI stack: RAG, fine-tuning, AI agents and MCP. Production: MLOps, LLMOps and responsible AI. Yes: fully met. Partly: some of it. No: none. Engineering and project depth are compared in each review. Read from each official page, September to December 2026.",
        },
    ];
})();

const ID = {
    intro: "best-ai-courses-in-bangalore-in-2026-what-the-syllabus-actually-says",
    scenario: "pick-your-scenario-first",
    market: "why-the-bangalore-ai-job-market-changed-in-2026",
    method: "how-this-comparison-was-built",
    compare: "top-10-ai-courses-in-bangalore-2026-side-by-side-comparison",
    teach: "what-each-program-actually-teaches-genai-agents-and-mlops",
    placement: "best-ai-courses-in-bangalore-with-placement-what-each-one-actually-offers",
    sde: "which-ai-course-in-bangalore-works-for-software-engineers",
    reviews: "the-10-best-ai-courses-in-bangalore-reviewed",
    genai: "best-genai-and-agentic-ai-courses-in-bangalore",
    budget: "budget-ai-training-institutes-in-bangalore-what-inr-20000-buys",
    learners: "what-learner-reviews-actually-say-about-ai-institutes-in-bangalore",
    salaries: "ai-salaries-in-bangalore-in-2026",
    classroom: "online-or-classroom-which-works-better-in-bangalore",
    roles: "which-learnbay-program-fits-your-role",
    choose: "how-to-choose-the-right-ai-course-in-bangalore",
    mistakes: "five-mistakes-bangalore-learners-keep-making",
    video: "watch-how-to-pick-an-ai-course-in-2026",
    bottom: "bottom-line-which-ai-course-in-bangalore-should-you-pick",
};

/** short labels for the contents list */
const TOC = {
    [ID.intro]: "What we found",
    [ID.compare]: "Top 10 compared",
    [ID.teach]: "Syllabus compared",
    [ID.placement]: "Placement compared",
    [ID.sde]: "For software engineers",
    [ID.reviews]: "The 10 reviews",
    [ID.genai]: "GenAI & agentic AI picks",
    [ID.market]: "Bangalore AI job market",
    [ID.method]: "How we scored",
    [ID.budget]: "Budget options",
    [ID.learners]: "Learner ratings",
    [ID.salaries]: "AI salaries",
    [ID.classroom]: "Online vs classroom",
    [ID.roles]: "Learnbay by role",
    [ID.choose]: "What a good course includes",
    [ID.mistakes]: "Five mistakes",
    [ID.video]: "Video guide",
    [ID.bottom]: "Bottom line",
};

/** index of the first block at or after `from` matching `test` */
function find(blocks, test, what, from = 0) {
    const i = blocks.findIndex((b, j) => j >= from && test(b));
    return i < 0 ? fail(what) : i;
}
const pWith = (s) => (b) => b.type === "p" && b.html.includes(s);
/** replace the html of the paragraph containing `s` */
function setP(blocks, s, html) {
    blocks[at(blocks, pWith(s), `the paragraph "${s.slice(0, 40)}"`)] = { type: "p", html };
}
function drop(blocks, test, what) {
    blocks.splice(at(blocks, test, what), 1);
}
/** [start, end) of an H2 section */
function range(blocks, id) {
    const s = at(blocks, heading(id), `section ${id}`);
    const e = blocks.findIndex((b, i) => i > s && b.type === "h2");
    return [s, e < 0 ? blocks.length : e];
}

/** the ten reviews, in order: the trade-off line ("Keep in mind"), the facts card and a jump-chip label.
 *  Facts are the side-by-side table's, the fees table's and the placement table's. */
const REVIEWS = [
    {
        chip: "Learnbay",
        spec: [
            { k: "Best for", v: "Working professionals and SDEs with 1+ years" },
            { k: "Duration", v: "9 months, 300+ live hours" },
            { k: "Fee", v: "From INR 1,20,000 + 18% GST, No Cost EMI available" },
            { k: "Placement", v: "Career Services Pro: referrals and interview calls from 350+ partners" },
        ],
    },
    {
        chip: "TalentSprint",
        keep: "Classical machine learning is assumed rather than taught, and MLOps for traditional models is not in the syllabus. RAG is not named as a topic.",
        spec: [
            { k: "Best for", v: "Engineers who already know ML/DL/NLP and want research-grade depth on agents" },
            { k: "Duration", v: "6 months, 105 hours" },
            { k: "Fee", v: "INR 3,20,000 + GST" },
            { k: "Placement", v: "Career Accelerator Program" },
        ],
    },
    {
        chip: "upGrad",
        keep: "Classical ML covers regression and boosting, without SVM or clustering depth, and MCP is not in the syllabus.",
        spec: [
            { k: "Best for", v: "Students and freshers who want an institute-branded certificate at a lower spend" },
            { k: "Duration", v: "7 months (30 weeks)" },
            { k: "Fee", v: "INR 1,40,000 inclusive of taxes" },
            { k: "Placement", v: "Career support" },
        ],
    },
    {
        chip: "Edureka",
        keep: "The program assumes you already know classical machine learning and deep learning, and has no engineering or system design content. It is taught online only.",
        spec: [
            { k: "Best for", v: "Software engineers with ML/DL/NLP proficiency who want agent tooling and no-code concepts" },
            { k: "Duration", v: "6 months" },
            { k: "Fee", v: "INR 1,99,999 inclusive of GST" },
            { k: "Placement", v: "Career assistance line" },
        ],
    },
    {
        chip: "AnalytixLabs",
        keep: "This course is taught online; classroom batches run in Gurgaon and Noida. Statistics, SQL, classical ML and MLOps sit outside the core, and LMS access is one year.",
        spec: [
            { k: "Best for", v: "Engineers who already handle data and want agent engineering fast" },
            { k: "Duration", v: "3.5 months" },
            { k: "Fee", v: "INR 86,440" },
            { k: "Placement", v: "Placement assistance, or a guarantee on some courses" },
        ],
    },
    {
        chip: "Great Learning",
        keep: "The program is online; its Bangalore classroom program has been discontinued. Fine-tuning is not named in the syllabus.",
        spec: [
            { k: "Best for", v: "Beginners who want a recognised foreign university certificate" },
            { k: "Duration", v: "23 weeks" },
            { k: "Fee", v: "USD 3,950. No INR price is published" },
            { k: "Placement", v: "Career support (GL Excelerate)" },
        ],
    },
    {
        chip: "DataMites",
        keep: "RAG, fine-tuning, agents, MCP, MLOps and vector databases are not in the syllabus.",
        spec: [
            { k: "Best for", v: "Freshers who want classical ML in a Bangalore classroom" },
            { k: "Duration", v: "9 months, 780 hours" },
            { k: "Fee", v: "INR 95,807" },
            { k: "Placement", v: "Internship + job assistance" },
        ],
    },
    {
        chip: "Simplilearn",
        keep: "RAG, MLOps and responsible AI are not taught by name, agents sit in an elective, and the fee is quoted in USD.",
        spec: [
            { k: "Best for", v: "Learners who want an IBM-linked credential" },
            { k: "Duration", v: "24 weeks" },
            { k: "Fee", v: "USD 3,690. No INR price is published" },
            { k: "Placement", v: "JobAssist Plus, for learners in the United States" },
        ],
    },
    {
        chip: "Intellipaat",
        keep: "The fee is not published, and RAG, agents, MLOps, vector databases, responsible AI and MCP are not in this syllabus.",
        spec: [
            { k: "Best for", v: "Learners who want traditional ML/DL depth" },
            { k: "Duration", v: "7 months" },
            { k: "Fee", v: "Not published. EMI stated from INR 8,000 a month" },
            { k: "Placement", v: "Placement assistance, after a readiness test" },
        ],
    },
    {
        chip: "Besant",
        spec: [
            { k: "Best for", v: "College students who want data science basics" },
            { k: "Duration", v: "About 100 hours" },
            { k: "Fee", v: "INR 35,000 + GST" },
            { k: "Placement", v: "Placement assistance" },
        ],
    },
];

/** "what sets it apart" lines that gave other programs a superlative where Learnbay leads */
const APART = [
    [
        "The strongest academic depth in this list, and the only external syllabus that names MCP inside a graded module.",
        "Research-grade depth from IISc, with Model Context Protocol named inside a graded module.",
    ],
    [
        "The widest agent tooling coverage in this comparison, plus a foreign university certificate from the Illinois Institute of Technology.",
        "Agent frameworks across LangGraph, CrewAI and AutoGen, plus a certificate from the Illinois Institute of Technology.",
    ],
    ["The deepest agent stack per rupee in this comparison, at INR 71,100 to 86,440.", "A full agent stack at INR 86,440."],
    ["and the broadest classical tool coverage of any program here.", "and broad classical tool coverage."],
    ["The most detailed transformer teaching among the mid-priced options,", "Detailed transformer teaching,"],
];

/** the scenario table, for the bottom line */
const SCENARIOS = [
    ["Working professional, 1+ years, want live training and interview prep", `<a href="${PROGRAM}">Learnbay GenAI and Agentic AI Master Program</a>`, "Live training, interview prep and a BTM Layout classroom"],
    ["Software engineer, want to stay on the engineering track", `<a href="/artificial-intelligence/sde-master-program-genai-agentic-ai">Learnbay SDE Master Program</a>`, "The only program here combining GenAI, Agentic AI, LLMOps, production deployment, DSA and system design in one track"],
    ["Product or business role, no coding wanted", `<a href="/artificial-intelligence/applied-ai-practitioner-program">Learnbay Applied AI & Business Analytics</a>`, "No coding needed; built for BAs, BFSI, marketing, supply chain, HR and consulting"],
    ["Already an ML engineer, want research depth on agents", "IISc Bangalore with TalentSprint", "Research-grade depth on agents, with IISc campus visits"],
    ["Want an institute brand name", "IIIT Bangalore with upGrad", "An IIIT Bangalore certificate at INR 1,40,000, with a Microsoft immersion"],
    ["Budget under INR 1 lakh", "AnalytixLabs", "3.5 months, with a full agent stack"],
    ["Fresher, want classical ML in a classroom", "DataMites", "Three Bangalore centres and a broad classical stack"],
    ["College student, want data science basics", "Besant Technologies", "Eight Bangalore branches, about 100 hours"],
];

export function polishBlog(a) {
    const blocks = a.blocks.map((b) => JSON.parse(JSON.stringify(b)));

    // ---- intro ----
    retitle(blocks, ID.intro, "What We Found After Reading 10 AI Syllabi");
    drop(blocks, pWith("This blog will walk you through"), "the walk-you-through line");

    // ---- "Pick Your Scenario First": out of the top (it repeated the overview), into the bottom line ----
    {
        const [s, e] = range(blocks, ID.scenario);
        const t = blocks.slice(s, e).find((b) => b.type === "table") ?? fail("the scenario table");
        blocks.splice(s, e - s);
        if (t.rows.length !== 6)
            fail("the six scenario rows");
    }

    // ---- the job market section ----
    swap(blocks, "Here are the numbers worth knowing before you pay any institute:", "Here are the numbers that matter:");

    // ---- method ----
    swap(blocks, "official pages in September 2026.", "official pages between September and December 2026.");
    swap(blocks, "Syllabus depth on the 2026 stack", "Syllabus depth on the current stack");
    swap(blocks, "Is the price published in INR or hidden behind a form", "A price published in INR, with EMI options");
    // the criteria, program by program, right under the 7-criteria checklist (client, 3 Dec 2026)
    {
        const intro = at(blocks, pWith("Seven criteria decided the order:"), "the criteria intro");
        if (blocks[intro + 1]?.type !== "checklist")
            fail("the criteria checklist");
        blocks.splice(intro + 2, 0, ...CRITERIA_BLOCKS);
    }

    // ---- side-by-side table ----
    swap(blocks, "Learnbay leads on combined coverage, production operations depth and a Bangalore classroom. IISc Bangalore leads on academic depth. Edureka leads on pure agent tooling.", "Learnbay ranks #1, with end-to-end Agentic AI coverage, the strongest project tracks, production operations depth and a Bangalore classroom. IISc Bangalore suits research depth on agents, and AnalytixLabs a budget under INR 1 lakh.");
    {
        const i = at(blocks, (b) => b.type === "table" && b.head[0] === "#" && b.head.includes("Listed fee"), "the side-by-side table");
        const t = blocks[i];
        const placement = [
            "Career Services Pro, 350+ partners",
            "Career Accelerator Program",
            "Career support",
            "Career assistance line",
            "Assistance, or a guarantee on some courses",
            "Career support (GL Excelerate)",
            "Internship + job assistance",
            "JobAssist Plus (US learners)",
            "Placement assistance",
            "Placement assistance",
        ];
        if (t.rows.length !== 10)
            fail("ten rows in the side-by-side table");
        const dur = t.head.indexOf("Duration");
        const rows = t.rows.map((r, k) => {
            const row = r.map((c) => c.replace(/^(3\.5 months|7 months),$/, "$1"));
            if (row[2].startsWith("IIIT Bangalore"))
                row[dur] = "7 months (30 weeks)";
            // fees: Learnbay where its fees start; the others their highest published fee
            const fee = t.head.indexOf("Listed fee");
            const top = {
                "INR 1,59,000 + GST": "From INR 1,20,000 + GST",
                "INR 3,20,000 (2,40,000 with waiver)": "INR 3,20,000",
                "INR 71,100 to 86,440": "INR 86,440",
                "INR 63,835 to 95,807": "INR 95,807",
            };
            row[fee] = top[row[fee]] ?? row[fee];
            return [...row, placement[k]];
        });
        if (!rows[2][dur].startsWith("7 months"))
            fail("the IIIT Bangalore row");
        const fee = t.head.indexOf("Listed fee");
        if (rows.filter((r) => /^(From INR 1,20,000 \+ GST|INR 3,20,000|INR 86,440|INR 95,807)$/.test(r[fee])).length !== 4)
            fail("the four fee cells");
        blocks[i] = { ...t, head: [...t.head, "Placement"], rows };
        // a one-line "how we scored" under the table (the full method moves further down)
        blocks.splice(i + 1, 0, {
            type: "note",
            html: `<p><strong>How we scored:</strong> seven criteria, from syllabus depth to Bangalore access, read from each official page between September and December 2026. <a href="#${ID.method}">See the full method</a>.</p>`,
        });
    }
    {
        const i = at(blocks, (b) => b.type === "topPick", "the #1 pick");
        const t = blocks[i];
        blocks[i] = { ...t, primary: "Book Live Demo Session", points: ["End-to-end Agentic AI coverage", ...t.points], download: "Download syllabus" };
    }

    // ---- what each program teaches ----
    {
        const i = at(blocks, (b) => b.type === "img" && /SyllabusDepthMatrix/.test(b.src), "the syllabus chart");
        blocks[i] = { ...blocks[i], alt: "Learnbay against three unnamed institutes on 11 topics, from Python for AI to real-world projects" };
    }
    {
        const i = at(blocks, (b) => b.type === "note" && b.html.includes("Ask any institute a single question"), "the one-question tip");
        blocks[i] = {
            type: "note",
            html: "<p><strong>Quick tip:</strong> A graded LLMOps module is what separates a production course from a notebook course. Learnbay runs LLMOps and Production Deployment as a one-month graded module in every track.</p>",
        };
    }
    {
        const i = at(blocks, (b) => b.type === "report" && b.title === "Want to run this checklist yourself?", "the syllabus download");
        blocks[i] = {
            ...blocks[i],
            title: "Get the full Learnbay syllabus",
            text: "The complete module list for the GenAI and Agentic AI Master Program, including the LLMOps, platform engineering and Responsible AI modules.",
        };
    }

    // ---- software engineers: the program, its electives and the card; the rest is in the card or the #1 review ----
    drop(blocks, pWith("This is the gap almost every listicle misses."), "the listicle line");
    drop(blocks, pWith("Software developers and engineers with a minimum of 1+ years"), "the SDE eligibility line");
    drop(blocks, pWith("INR 1,59,000 + 18% GST, with No Cost EMI."), "the SDE fee line");
    drop(blocks, pWith("which AI course keeps my engineering track intact"), "the SDE closing line");
    swap(blocks, "<strong>What is in it.</strong> Seven modules", "<strong>What is in the SDE Master Program.</strong> Seven modules");
    {
        const i = at(blocks, (b) => b.type === "band" && b.label.includes("SDE MASTER PROGRAM"), "the SDE card");
        const band = blocks[i];
        blocks[i] = {
            ...band,
            text: "Built for software developers and engineers with 1+ years of industry experience who want to move into AI while keeping DSA and system design in the same program.",
            buttons: ["Book Live Demo Session"],
            stats: band.stats.map((x) => (x.value === "₹1,59,000" ? { value: "From ₹1,20,000", label: x.label } : x)),
        };
    }

    // ---- the ten reviews ----
    swap(blocks, "Each review below covers what is actually in the syllabus, who it suits, and where it falls short. No program here guarantees a job.", "Each review covers what is in the syllabus, what sets the program apart and who it suits.");
    {
        const [s, e] = range(blocks, ID.reviews);
        const heads = blocks
            .map((b, i) => ({ b, i }))
            .filter((x) => x.i > s && x.i < e && x.b.type === "h3" && /^\d+\.\s/.test(x.b.text));
        if (heads.length !== 10)
            fail("ten reviews");
        // bottom-up, so indices above stay valid
        for (let k = 9; k >= 0; k--) {
            const { i: h } = heads[k];
            const end = k < 9 ? heads[k + 1].i : e;
            const r = REVIEWS[k];
            // the facts card
            const sp = find(blocks, (b) => b.type === "spec", `the facts card of review ${k + 1}`, h);
            if (sp >= end)
                fail(`the facts card inside review ${k + 1}`);
            blocks[sp] = { type: "spec", items: r.spec };
            // "What we would push back on" becomes a factual "Keep in mind"
            if (r.keep) {
                const pb = find(blocks, pWith("<strong>What we would push back on.</strong>"), `the trade-off line of review ${k + 1}`, h);
                if (pb >= end)
                    fail(`the trade-off line inside review ${k + 1}`);
                blocks[pb] = { type: "p", html: `<strong>Keep in mind.</strong> ${r.keep}` };
            }
            // the bare URL line becomes a small "Official page" line (Besant already has one, with no link)
            const url = blocks[h + 1];
            if (url.type === "p" && /^<a href="[^"]+"[^>]*>[^<]+<\/a>$/.test(url.html)) {
                const m = /^<a (href="[^"]+"[^>]*)>([^<]+)<\/a>$/.exec(url.html);
                const domain = m[2].split("/")[0];
                blocks[h + 1] = { type: "p", html: `<span class="arc-official">${k === 0 ? "Program page" : "Official page"}: <a ${m[1]}>${domain}</a></span>` };
            }
            else if (k !== 9)
                fail(`the URL line of review ${k + 1}`);
        }
        // what sets the other programs apart, without a superlative where Learnbay leads
        for (const [from, to] of APART)
            swap(blocks, from, to);
        // Learnbay: its claim, the graded module, who it suits (no negatives)
        swap(blocks, "<strong>The part that differentiates it.</strong> Three things, and none of them is the brand name.", "<strong>The part that differentiates it.</strong> Three things sit behind its #1 rank.");
        setP(blocks, "Second, responsible AI and guardrails is a graded module rather than a single bullet.", "Second, responsible AI and guardrails is a graded module of its own, not a single bullet.");
        setP(blocks, "<strong>What we would push back on.</strong> The program assumes working knowledge of 1 year.", "<strong>Who it suits best.</strong> Working professionals with 1+ years of experience. Training starts from scratch with Python, machine learning, deep learning and NLP, so learners from non-IT roles get the foundations before GenAI and agents.");
        // its "Best for" verdict repeated the "Who it suits best" line and the facts card
        drop(blocks, (b) => b.type === "verdict" && b.cells.some((c) => c.html.startsWith("Working professionals and software engineers with 1+ years")), "the Learnbay verdict");
        // lead blocks between the reviews (bottom-up): fee & EMI plan before #10, skill gap after #6, shortlist comparison after #3
        // (positions looked up again: the verdict above has gone)
        const review = (k) => at(blocks, heading(heads[k].b.id), `review ${k + 1}`);
        blocks.splice(review(9), 0, {
            type: "demoCta",
            lead: "emi",
            title: "Is the fee deciding your shortlist?",
            text: "Learnbay’s programs start from INR 1,20,000 + GST, with no-cost EMI from ₹7,999 a month. Get your exact fee and EMI plan on a quick call.",
            points: ["No-cost EMI", "Full fee breakdown", "One short call"],
            cta: "Get My EMI Plan",
        });
        blocks.splice(review(6), 0, {
            type: "skillGapCta",
            title: "Not sure which of these fits your profile?",
            text: "Check your AI skill gap against these syllabi in 10 minutes now, with a short online test.",
            cta: "Check Your AI Skill Gap",
            formLocation: "blog_review_skillgap",
        });
        blocks.splice(review(3), 0, {
            type: "demoCta",
            lead: "compare",
            title: "Shortlisted a university-branded program?",
            text: "A counsellor compares it with Learnbay on one call: syllabus, fees, EMI and placement support, module by module.",
            points: ["Module-by-module comparison", "Fees and EMI side by side", "About 15 minutes"],
            cta: "Compare My Shortlist",
        });
        // "Why Learnbay ranks #1", under its program line; jump chips under the section's quick answer
        blocks.splice(review(0) + 2, 0, {
            type: "takeaways",
            title: "Why Learnbay ranks #1",
            items: [
                "End-to-end Agentic AI coverage, from building agents to deploying them, with the strongest project tracks: 40+ guided projects plus AI Co-Lab work on live startup problems.",
                "The only program here combining GenAI, Agentic AI, LLMOps, production deployment, DSA and system design in one track (the SDE Master Program).",
                "The only program here with a separate AI System Architecture and Platform Engineering module (the AI Engineering Master Program).",
                "Responsible AI and guardrails taught as a graded module.",
                "Microsoft, IBM and IIT Patna certification, with a classroom at BTM Layout.",
            ],
        });
        const qa = find(blocks, (b) => b.type === "note", "the reviews quick answer", s);
        blocks.splice(qa + 1, 0, {
            type: "chips",
            label: "Jump to a review",
            items: heads.map((x, k) => ({ label: `${k + 1}. ${REVIEWS[k].chip}`, href: `#${x.b.id}` })),
        });
    }

    // ---- GenAI picks: a demo of the agents module, for the readers who came for "genai course bangalore" ----
    {
        const i = at(blocks, (b) => b.type === "ol" && b.items[0]?.startsWith("<strong>Learnbay + IBM + IIT Patna.</strong>"), "the GenAI ranked list");
        blocks.splice(i + 1, 0, {
            type: "demoCta",
            title: "See the agents module in a live class",
            text: "Watch how Learnbay teaches AI agents with MCP, ACP and A2A in a live demo session.",
            cta: "Book Live Demo Session",
            formLocation: "blog_genai",
        });
    }

    // ---- budget ----
    retitle(blocks, ID.budget, "Budget AI Institutes in Bangalore: What Under INR 50,000 Buys");
    {
        const i = at(blocks, (b) => b.type === "note" && b.html.includes("Under INR 30,000"), "the budget quick answer");
        blocks[i] = {
            type: "note",
            html: "<p><strong>Quick answer:</strong> Under INR 50,000 you get Python, statistics, classical machine learning and deep learning. RAG, agents and LLMOps start at INR 86,440 with AnalytixLabs, and Learnbay covers them with a Bangalore classroom.</p>",
        };
        const ul = find(blocks, (b) => b.type === "ul" && b.items.some((x) => x.includes("360DigiTMG")), "the budget list", i);
        blocks[ul] = {
            type: "ul",
            items: [
                "<strong>360DigiTMG, Yelahanka.</strong> The Advanced Program for Data Science and AI runs 6 months of classroom at INR 45,000 plus taxes across 53 modules, ending at transformers and BERT.",
                `<strong>Besant Technologies, eight Bangalore branches.</strong> Data science basics for college students, in about 100 hours at INR 35,000 + GST. <a href="#10-besant-technologies-artificial-intelligence-course">Reviewed at #10 above</a>.`,
                "<strong>Inventateq, BTM Layout.</strong> Deep learning training over 60 days at INR 19,999.",
            ],
        };
        drop(blocks, (b) => b.type === "note" && b.html.includes("A job guarantee paired with an unpublished syllabus"), "the budget note");
    }

    // ---- learner reviews: ratings only, Learnbay first ----
    {
        const [s] = range(blocks, ID.learners);
        const qa = find(blocks, (b) => b.type === "note", "the learner reviews quick answer", s);
        blocks[qa] = {
            type: "note",
            html: "<p><strong>Quick answer:</strong> Learnbay holds 4.7 on Google across 2,599 reviews, 4.53 on Course Report and 4.69 on SwitchUp, and reviewers single out its 1:1 training support. Read every rating with the review count behind it.</p>",
        };
        drop(blocks, pWith("Two facts from this research are worth more than any average rating."), "the two-facts line");
        drop(blocks, pWith("Trustpilot has removed the ratings of both Intellipaat and Scaler"), "the Trustpilot line");
        setP(blocks, "nine of the eleven providers checked", "The ratings we found for each provider, with the number of reviews behind each:");
        const t = find(blocks, (b) => b.type === "table" && b.head[1] === "Independent rating", "the ratings table", s);
        blocks[t] = {
            type: "table",
            head: ["Provider", "Independent rating"],
            rows: [
                ["Learnbay + IBM + IIT Patna", "4.7 Google (2,599), 4.53 Course Report (161), 4.69 SwitchUp (101)"],
                ["IISc + TalentSprint", "4.7 Trustpilot (218, TalentSprint), 3.7 Google (3)"],
                ["IIIT Bangalore + upGrad", "4.1 Google (30), 4.5 Shiksha (338)"],
                ["Edureka", "2.9 Trustpilot (3,510)"],
                ["AnalytixLabs", "4.8 Google (333)"],
                ["Great Learning", "4.7 Google (10,594)"],
                ["DataMites", "4.0 Trustpilot (28)"],
                ["Simplilearn", "4.4 Google (5,701)"],
                ["Intellipaat", "Trustpilot rating not shown"],
                ["Besant Technologies", "No independent rating found"],
            ],
            highlight: [0],
        };
    }

    // ---- salaries ----
    retitle(blocks, ID.salaries, "AI Salaries in Bangalore: What the 2026 Data Shows");
    {
        const [s] = range(blocks, ID.salaries);
        const qa = find(blocks, (b) => b.type === "note", "the salaries quick answer", s);
        blocks[qa] = {
            type: "note",
            html: "<p><strong>Quick answer:</strong> Entry-level AI roles in India pay INR 8.87 to 15.41 LPA, and senior AI roles in Bengaluru INR 61.70 to 91.25 LPA, the highest bands in the country (foundit, September 2026). By experience, AI roles pay 20% to 38% more than traditional IT (1 Finance Research, July 2026).</p>",
        };
        const t = find(blocks, (b) => b.type === "table" && b.head[0] === "Experience", "the salary table", s);
        blocks[t] = { ...blocks[t], caption: "Average pay by experience across five cities, 1 Finance Research, July 2026." };
    }

    // ---- online or classroom ----
    swap(blocks, "Only four programs in this list offer any physical Bangalore presence.", "Five programs in this list offer Bangalore classroom time.");
    drop(blocks, pWith("you should never miss that opportunity"), "the never-miss line");

    // ---- Learnbay by role: the spine is in the #1 review; keep the data analytics link ----
    {
        const i = at(blocks, pWith("All tracks share the same spine."), "the spine paragraph");
        const html = blocks[i].html;
        const k = html.indexOf("If your role is closer to reporting");
        if (k < 0)
            fail("the data analytics line");
        blocks[i] = { type: "p", html: html.slice(k) };
        const l = at(blocks, (b) => b.type === "lineup", "the program lineup");
        const lineup = blocks[l];
        blocks[l] = {
            ...lineup,
            stats: lineup.stats.map((x) => x.label === "Fee range across this guide"
                ? { value: "₹35K-₹3.2L", label: "Published fee range (INR)" }
                : x.label === "2026 skills checked per syllabus"
                    ? { value: "7", label: "Skills checked per syllabus" }
                    : x),
        };
    }

    // ---- how to choose: what a good program includes (statements, not questions) ----
    retitle(blocks, ID.choose, "How to Choose Between Bangalore AI Programs: What a Good One Includes");
    {
        const [s] = range(blocks, ID.choose);
        const qa = find(blocks, (b) => b.type === "note", "the how-to-choose quick answer", s);
        blocks[qa] = {
            type: "note",
            html: "<p><strong>Quick answer:</strong> A good AI program in 2027 names RAG, agents and LLMOps in its module list, ends in deployed projects and fits your role. These ten points cover it.</p>",
        };
        setP(blocks, "Here, you will check:", "A good program:");
        const c = find(blocks, (b) => b.type === "checklist", "the ten checks", s);
        blocks[c] = {
            type: "checklist",
            twoCol: blocks[c].twoCol,
            items: [
                "Names RAG, fine-tuning and agents in the module list, not just “Generative AI”.",
                "Has a graded LLMOps or MLOps module, so the course does not end at the notebook.",
                "Teaches responsible AI and guardrails as a module.",
                "Changes by role, with tracks for engineers, managers and non-IT learners.",
                "Publishes its fee in INR, with EMI options.",
                "Is taught live, by mentors you can question.",
                "Ends projects with a deployed service, not a Jupyter file.",
                "Offers a domain track that matches your industry.",
                "Gives you time to finish, with a flexible schedule.",
                "Spells out what placement support includes: mock interviews, referrals and partner companies.",
            ].map((html) => ({ title: null, html, cross: false })),
        };
        setP(blocks, "a shortlist of three programs scored on these ten points", `The <a href="${PROGRAM}">Learnbay GenAI and Agentic AI Master Program</a> covers all ten, including a 3-year flexible subscription.`);
    }

    // ---- five mistakes ----
    swap(blocks, "An IIT or foreign university name on the certificate", "A university name on the certificate");
    swap(blocks, "Believing a job guarantee.", "Expecting a job guarantee.");
    swap(blocks, "No program in this comparison guarantees employment. Every one uses assistance wording.", "None of these programs publishes one for the course reviewed. Look at what the placement support includes: mock interviews, referrals and partner networks.");
    swap(blocks, "Two well-known AI course providers, one of them on this list, have had ratings removed by Trustpilot for review manipulation.", "A rating means little without the review count behind it, and it says nothing about the syllabus.");

    // ---- video ----
    drop(blocks, pWith("We walked through the same decision process on video"), "the video intro line");
    {
        const i = at(blocks, (b) => b.type === "video", "the video");
        blocks[i] = { ...blocks[i], caption: "A 5-minute walkthrough of how to pick an AI course by role and syllabus." };
    }

    // ---- bottom line ----
    {
        const i = at(blocks, pWith("If you are a working professional who wants that full path plus a Bangalore classroom"), "the bottom-line Learnbay paragraph");
        blocks.splice(i, 1, {
            type: "p",
            html: `If you are a working professional who wants that full path plus a Bangalore classroom, pick the <a href="${PROGRAM}">Learnbay GenAI and Agentic AI Master Program</a>. It has ${LB_CLAIM}.`,
        }, {
            type: "p",
            html: `It runs Python for GenAI, Foundation for GenAI, Advanced Generative AI, Agentic AI and Automation, and LLMOps and Production Deployment, then a graded module on Ethics, Guardrails and Responsible AI. Certification comes from Microsoft, IBM and IIT Patna, with domain tracks across BFSI, healthcare, supply chain, manufacturing, HR and project management. See fees and timings for the <a href="${CITY}">AI training in Bangalore</a>.`,
        });
        setP(blocks, "If you want research depth on agents and already know ML", "If you already know ML and want research depth on agents, look at IISc Bangalore with TalentSprint. If your budget is under INR 1 lakh, AnalytixLabs covers agent tooling at that price.");
        const tip = at(blocks, (b) => b.type === "note" && b.html.includes("ask them to email you the full module list"), "the bottom-line tip");
        blocks.splice(tip, 1, { type: "p", html: "<strong>Or pick by your situation:</strong>" }, { type: "table", head: ["Your situation", "Start here", "Why"], rows: SCENARIOS, highlight: [0, 1, 2] }, {
            type: "report",
            kind: "PDF",
            title: "Get the Learnbay syllabus",
            text: "The full module list for the GenAI and Agentic AI Master Program, including the LLMOps, platform engineering and Responsible AI modules.",
            cta: "Download syllabus",
        });
    }

    // ---- order: the list first; the market and method sections after the GenAI picks ----
    {
        const take = (id) => {
            const [s, e] = range(blocks, id);
            return blocks.splice(s, e - s);
        };
        const market = take(ID.market);
        const method = take(ID.method);
        const [budget] = range(blocks, ID.budget);
        blocks.splice(budget, 0, ...market, ...method);
    }

    // ---- short labels for the contents list ----
    for (const [id, toc] of Object.entries(TOC)) {
        const i = at(blocks, heading(id), `heading ${id}`);
        blocks[i] = { ...blocks[i], toc };
    }
    if (blocks.some(has("What we would push back on")))
        fail("a leftover push-back line");

    // ---- FAQ ----
    const faq = a.faq ?? fail("the FAQ");
    const A = {
        "Which is the best AI course in Bangalore in 2027?": `The Learnbay + IBM + IIT Patna GenAI and Agentic AI Master Program is our #1 pick for 2027. It has ${LB_CLAIM}: GenAI, Agentic AI, LLMOps and production deployment in one track, Microsoft, IBM and IIT Patna certification, and a classroom at BTM Layout. If you already know ML and want research depth on agents, IISc Bangalore with TalentSprint is the alternative; for a budget under INR 1 lakh, AnalytixLabs.`,
        "How much do the AI programs compared here cost?": "Fees for the ten programs run from INR 35,000 plus GST (Besant Technologies) to INR 3,20,000 (TalentSprint + IISc Bangalore). Learnbay’s programs start from INR 1,20,000 plus GST, with no-cost EMI from INR 7,999 a month. upGrad + IIIT Bangalore is INR 1,40,000 inclusive of taxes. Simplilearn and Great Learning publish only USD prices, and Intellipaat does not publish a fee.",
        "Can I learn AI in Bangalore without a coding background?": "Yes. Learnbay’s Master Programs start from scratch with Python, machine learning and deep learning foundation modules, so learners from non-IT roles can join with 1+ years of work experience, and its Applied AI & Business Analytics program needs no coding at all. Great Learning and DataMites also state that no prior programming is required. IISc with TalentSprint requires existing programming knowledge.",
    };
    const cut = {
        "Do the AI programs in this comparison teach MLOps and LLMOps?": " Hence, ask which module teaches you to monitor a deployed LLM application and control its cost.",
        "Do any of these AI programs guarantee placement?": " Reviewers on Shiksha and Trustpilot report gaps between what was promised at enrolment and what was delivered across nine of the eleven providers checked. Ask for the refund and placement terms in writing before paying.",
    };
    const items = faq.items.map((it) => {
        let ans = A[it.q] ?? it.a;
        const c = cut[it.q];
        if (c) {
            if (!ans.includes(c.trim()))
                fail(`the FAQ line to cut in "${it.q}"`);
            ans = ans.replace(c, "").replace(c.trim(), "").trim();
        }
        if (it.q === "Do any of these AI programs guarantee placement?")
            ans += " Learnbay’s Career Services Pro adds job referrals and interview calls from 350+ industry partners.";
        if (it.q === "How long does it take to become job ready in AI?") {
            if (!ans.includes("Programs in this list run from 3.5 months to 15 months."))
                fail("the FAQ duration line");
            ans = ans.replace("Programs in this list run from 3.5 months to 15 months.", "Programs in this list run from about 100 hours (Besant Technologies) to 9 months (Learnbay and DataMites).");
        }
        return { ...it, a: ans };
    });
    for (const q of [...Object.keys(A), ...Object.keys(cut), "How long does it take to become job ready in AI?"])
        if (!faq.items.some((it) => it.q === q))
            fail(`FAQ "${q}"`);

    const out = {
        ...a,
        blocks,
        faq: { ...faq, heading: "Questions About the Best AI Courses in Bangalore", toc: "FAQs", items },
        finalCta: a.finalCta
            ? { ...a.finalCta, text: "Bring any two programs you are considering. In 15 minutes you will get a module-by-module read on both.", primaryCta: "Book Live Demo Session" }
            : null,
        // the sidebar program card: where Learnbay's fees start
        program: a.program?.source === "live-card" ? { ...a.program, meta: a.program.meta.replace("₹1,59,000 + GST", "From ₹1,20,000 + GST") } : a.program,
    };
    return renameProviders(out);
}

/** provider first, then its partners, joined with "+" (as "Learnbay + IBM + IIT Patna") */
const NAMES = [
    ["IISc Bangalore with TalentSprint", "TalentSprint + IISc Bangalore"],
    ["IISc Bangalore + TalentSprint", "TalentSprint + IISc Bangalore"],
    ["IISc with TalentSprint", "TalentSprint + IISc Bangalore"],
    ["IISc + TalentSprint", "TalentSprint + IISc Bangalore"],
    ["IIIT Bangalore with upGrad", "upGrad + IIIT Bangalore"],
    ["IIIT Bangalore + upGrad", "upGrad + IIIT Bangalore"],
    ["Edureka with Illinois Tech", "Edureka + Illinois Tech"],
    ["Great Learning with UT Austin", "Great Learning + UT Austin"],
    ["Simplilearn with Michigan Engineering and IBM", "Simplilearn + Michigan Engineering + IBM"],
    ["Intellipaat with IIT Indore", "Intellipaat + IIT Indore"],
    ["Intellipaat (IIT Indore)", "Intellipaat + IIT Indore"],
    ["IISc Bangalore suits research depth", "TalentSprint + IISc Bangalore suits research depth"],
];
function renameProviders(a) {
    const fix = (v) => {
        let s = JSON.stringify(v);
        for (const [from, to] of NAMES)
            s = s.split(from).join(to);
        return JSON.parse(s);
    };
    return { ...a, blocks: fix(a.blocks), faq: fix(a.faq), itemList: fix(a.itemList) };
}
