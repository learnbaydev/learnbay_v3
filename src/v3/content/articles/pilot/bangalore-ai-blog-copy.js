import { ASSET } from "@/v3/lib/asset";
import { fixArticle } from "./bangalore-ai-blog-fixes";
import { polishBlog } from "./bangalore-ai-blog-polish";
import { addInterlinks } from "./blog-interlinks";
import { AI_BLOG_LINKS, AI_BLOG_PANEL } from "./bangalore-ai-blog-links";

/**
 * The final redesign of /blogs/best-ai-courses-in-bangalore-with-placement-assistance (was the "-1" working
 * copy; made final by the client, 3 Dec 2026, served at the real slug): the live article,
 * plus Phase 1 of the cannibalisation plan (Search Console, Sep-Nov 2026: this blog ranks #11 for
 * "ai courses in bangalore" and #14 for "ai course in bangalore", ahead of the city page at #41 / #28).
 *
 * Goal: the blog keeps "best ... compared" (research intent); the city page owns "AI course(s) / training
 * in Bangalore" (enrol intent). So this copy:
 *  - opens with an honest overview (our picks, what we found) and puts the GenAI & Agentic AI salary & ROI form where the
 *    quick answer was, at the end of the intro;
 *  - links to the city page from the overview, the Learnbay review, the role table, the classroom
 *    section and the bottom line, with varied anchors (AI course in Bangalore / with placement / AI classes
 *    in Bangalore / AI training in Bangalore);
 *  - points the #1 pick's secondary button at the city page;
 *  - adds lead blocks at the decision points (skill-gap check after the skill shift, demo after salaries and
 *    after the how-to-choose checklist, a city card after the Learnbay review);
 *  - keeps the URL; the title, H1 year, meta, and the headings and FAQ questions that repeat "AI Course in
 *    Bangalore" change in fixArticle (they ship together with the city page);
 *  - before all that, fixArticle (bangalore-ai-blog-fixes.ts): 10 programs (Besant added), 2027 edition, disclosure, date, title,
 *    meta, reworded headings, the GenAI section, fees table, FAQs and ItemList schema;
 *  - drops the live "Not sure which track" strip, which now sits right under the salary & ROI form.
 * Self-canonical (the canonical is the blog's own URL).
 */
export const BLOG_SLUG = "best-ai-courses-in-bangalore-with-placement-assistance";
/** the old working-copy URL (slug + "-1"): now a permanent redirect to the final page */
export const BLOG_COPY_SLUG = `${BLOG_SLUG}-1`;

const CITY = "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore";
const a = (href, text) => `<a href="${href}">${text}</a>`;

/** index of the first block matching `test`, at or after `from`; throws if the live data changed shape */
function find(blocks, test, what, from = 0) {
    const i = blocks.findIndex((b, j) => j >= from && test(b));
    if (i < 0)
        throw new Error(`bangalore-ai-blog-copy: could not find ${what}`);
    return i;
}
const isHeading = (id) => (b) => (b.type === "h2" || b.type === "h3") && b.id === id;

export function applyBlogCopy(source) {
    const live = fixArticle(source);
    const blocks = live.blocks.filter((b) => !(b.type === "strip" && b.title === "Not sure which track matches your role?"));
    if (blocks.length === live.blocks.length)
        throw new Error("bangalore-ai-blog-copy: could not find the strip");
    const insertAfter = [];

    // 1. The honest overview moves up (after "which of these courses actually teaches...") and replaces the
    //    quick answer; every line is taken from the article itself. The quick answer's old place, the end of
    //    the intro, gets the GenAI & Agentic AI salary & ROI form (the second fold). Its figures
    //    come from the article's own salary data (1 Finance Research, July 2026; foundit, September 2026).
    const qa = find(blocks, (b) => b.type === "callout" && b.title === "Quick answer", "the quick answer");
    const question = find(blocks, (b) => b.type === "p" && /which of these courses actually teaches/.test(b.html), "the intro question");
    insertAfter.push({
        at: question,
        block: {
            type: "overview",
            title: "Honest Overview",
            sub: "What 10 published syllabi told us, before you read the full comparison.",
            // the facts are the article's own (the #1 review and its Bangalore card); the logos are the three
            // partners the city page shows (IBM, Microsoft, NASSCOM, IIT Patna)
            featured: {
                need: "Our pick for working professionals",
                name: "Learnbay GenAI & Agentic AI Master Program",
                why: "End-to-end Agentic AI coverage, from building agents to deploying them, with the strongest project tracks. GenAI, Agentic AI and LLMOps in one track, with a Bangalore classroom option.",
                href: "#1-learnbay--ibm--iit-patna-genai-and-agentic-ai-master-program",
                facts: ["9 months, 300+ live hours", "Live online or BTM Layout classroom", "From ₹7,999/month on no-cost EMI"],
                logos: [
                    { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
                    { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
                    { src: `${ASSET}/images/figma/partner-nasscom.webp`, alt: "NASSCOM", width: 475, height: 68 },
                    { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
                ],
                cta: "Book Live Demo Session",
            },
            picks: [
                {
                    need: "Research-grade credential",
                    name: "IISc Bangalore with TalentSprint",
                    why: "For ML engineers who want research depth on agents.",
                    href: "#2-iisc-bangalore-with-talentsprint-agentic-and-generative-ai",
                },
                {
                    need: "Lowest cost",
                    name: "AnalytixLabs",
                    why: "Agent tooling for under ₹1 lakh.",
                    href: "#5-analytixlabs-full-stack-applied-ai-course",
                },
            ],
            found: [
                "Hiring in Bangalore has moved from building models to shipping and running agents in production.",
                "Your experience, role and need for a classroom decide the course. Fee is the last filter, not the first.",
                "Every program was scored on its published module list, not on landing-page claims.",
            ],
            foot: `Studying in Bangalore? See fees and the BTM Layout classroom for the ${a(CITY, "AI course in Bangalore")}.`,
        },
    });
    // phones: the cover after the overview (the hero skips it there)
    insertAfter.push({ at: question, block: { type: "mobileCover", src: live.cover.src, alt: live.cover.alt, width: live.cover.width, height: live.cover.height } });
    blocks[qa] = {
        type: "roiForm",
        eyebrow: "GenAI & Agentic AI · Salary & ROI",
        title: "What could you earn in a GenAI & Agentic AI role?",
        stats: [
            { value: "Up to +38%", label: "Pay premium for AI roles over traditional IT" },
            { value: "₹61.7-91.25 LPA", label: "Senior AI roles in Bengaluru, the top band in India" },
        ],
        source: { text: "1 Finance Research (Jul 2026), foundit (Sep 2026)", href: "#ai-salaries-in-bangalore-in-2026" },
    };

    // 2. The skill-shift banner image goes (it repeated the CIEL HR bars above it, showed "AI Product +70%"
    //    against the source's +120%, and carried job-site logos as if they were the source); the skill-gap
    //    check takes its place, right under the bars and their takeaway. Replaced in place, so indices hold.
    const skillImg = find(blocks, (b) => b.type === "img" && /SkillDemand/i.test(b.src), "the skill demand image");
    blocks[skillImg] = {
        type: "skillGapCta",
        title: "Not sure which of these skills you are missing?",
        text: "Check your AI skill gap against the roles above in 10 minutes now, with a short online test.",
        cta: "Check Your AI Skill Gap",
    };

    // 3. The #1 pick: its secondary button goes to the city page (was "Check Course" to the program page)
    const pick = find(blocks, (b) => b.type === "topPick", "the #1 pick");
    const pickBlock = blocks[pick];
    //    (the rating is the article's own, from its learner reviews table)
    blocks[pick] = { ...pickBlock, secondary: { label: "See Bangalore Fees & Classroom", href: CITY }, rating: "4.7 on Google · 2,599 reviews" };

    // 4. After the Learnbay review (#1): a card for the city page
    const review = find(blocks, isHeading("1-learnbay--ibm--iit-patna-genai-and-agentic-ai-master-program"), "the Learnbay review");
    const reviewSpec = find(blocks, (b) => b.type === "spec", "the Learnbay review facts", review);
    insertAfter.push({
        at: reviewSpec,
        block: {
            type: "cityCta",
            title: "Learning in Bangalore?",
            text: "The Bangalore page has the fees, EMI and timings for this program, and the BTM Layout classroom.",
            points: ["Classroom at BTM Layout or live online", "From ₹7,999/month on no-cost EMI", "Live demo session"],
            href: CITY,
            cta: "See fees, classroom & demo",
        },
    });

    // 5. End of the salaries section: a demo card
    const classroomH2 = find(blocks, isHeading("online-or-classroom-which-works-better-in-bangalore"), "the online or classroom section");
    insertAfter.push({
        at: classroomH2 - 1,
        block: {
            type: "demoCta",
            title: "Want to move into an AI role at these salaries?",
            text: "See how the GenAI and Agentic AI Master Program teaches the skills behind them in a live demo session.",
            cta: "Book Live Demo Session",
        },
    });

    // 6. Online or classroom: after its table, a line to the city page's classroom section
    const classroomTable = find(blocks, (b) => b.type === "table", "the online or classroom table", classroomH2);
    insertAfter.push({
        at: classroomTable,
        block: { type: "p", html: `Learnbay's BTM Layout classroom timings and address are on the ${a(`${CITY}#Classroom`, "AI classes in Bangalore")} page.` },
    });

    // 7. After the role table: a line to the city page
    const roles = find(blocks, isHeading("which-learnbay-program-fits-your-role"), "the role section");
    const roleTable = find(blocks, (b) => b.type === "table", "the role table", roles);
    insertAfter.push({
        at: roleTable,
        block: { type: "p", html: `Planning to study in Bangalore? Check fees and the BTM classroom for the ${a(CITY, "AI course in Bangalore with placement")}.` },
    });

    // 8. After the how-to-choose flowchart: a demo card
    const choose = find(blocks, isHeading("how-to-choose-the-right-ai-course-in-bangalore"), "the how-to-choose section");
    const flow = find(blocks, (b) => b.type === "img", "the decision flowchart", choose);
    insertAfter.push({
        at: flow,
        block: {
            type: "demoCta",
            title: "See all ten in Learnbay’s program",
            text: "Book a live demo session and see how the GenAI and Agentic AI Master Program covers each point.",
            cta: "Book Live Demo Session",
        },
    });

    // 9. Bottom line: a line to the city page on the Learnbay paragraph
    const bottom = find(blocks, isHeading("bottom-line-which-ai-course-in-bangalore-should-you-pick"), "the bottom line");
    const bottomP = find(blocks, (b) => b.type === "p" && /Bangalore classroom/.test(b.html), "the bottom-line Learnbay paragraph", bottom);
    const bp = blocks[bottomP];
    blocks[bottomP] = { ...bp, html: `${bp.html} See fees and timings for the ${a(CITY, "AI training in Bangalore")}.` };

    // insert from the bottom up, so earlier positions stay valid
    // (blocks pushed for the same spot keep their push order: the later one is spliced first)
    const order = insertAfter.map((x, i) => ({ ...x, i })).sort((x, y) => y.at - x.at || y.i - x.i);
    for (const { at, block } of order)
        blocks.splice(at + 1, 0, block);

    // 10. the fold-by-fold review (order, Learnbay first, no verify lines, fixes): bangalore-ai-blog-polish.ts
    const done = polishBlog({ ...live, blocks });
    return {
        ...done,
        slug: BLOG_SLUG,
        // read time from the copy before the interlinking sentences, so the "min read" label is unchanged
        readTime: readTime(done.blocks),
        // 11. interlinking (client, 3 Dec 2026): bangalore-ai-blog-links.ts
        blocks: addInterlinks(done.blocks, AI_BLOG_LINKS, AI_BLOG_PANEL),
        // the author's real photo, from her byline on the live blog (Learnbay's own image)
        author: { ...done.author, photo: `${ASSET}/images/authors/sonalisha-mohanty.webp` },
        // client, 3 Dec 2026: shown as "AI Expert", with no mention of Learnbay. Background: Analytics Insight
        // interview (20 Aug 2026)
        reviewer: {
            name: "Ravi Pradhan",
            jobTitle: "AI Expert",
            bio: "Worked in investment banking at Credit Suisse and Barclays, automating workflows, before moving into analytics, machine learning, NLP and generative AI.",
            initials: "RP",
            // supplied by the client, 3 Dec 2026
            photo: `${ASSET}/images/authors/ravi-pradhan.webp`,
            sameAs: ["https://www.linkedin.com/in/ravipradhan01"],
        },
    };
}

/** minutes to read the copy's prose (headings, paragraphs, lists, notes, checklists; tables and lead cards are
 *  scanned, not read), at 238 words a minute */
const PROSE = new Set(["h2", "h3", "p", "ul", "ol", "note", "checklist", "verdict", "callout"]);
function readTime(blocks) {
    let words = 0;
    const walk = (v) => {
        if (typeof v === "string")
            words += v.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
        else if (Array.isArray(v))
            v.forEach(walk);
        else if (v && typeof v === "object")
            Object.entries(v).forEach(([k, x]) => k !== "type" && k !== "id" && k !== "live" && walk(x));
    };
    for (const b of blocks)
        if (PROSE.has(b.type))
            walk(b);
    return `${Math.round(words / 238)} min`;
}
