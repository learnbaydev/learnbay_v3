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
                why: "End-to-end Agentic AI coverage, from building agents to deploying them, with the strongest project tracks. It also puts GenAI, Agentic AI and LLMOps in one track, with a Bangalore classroom option.",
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
                "We scored every program on its published module list, not on landing-page claims.",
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
            text: "The Bangalore page has the fees, EMI and timings for this program. It also covers the BTM Layout classroom.",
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
    const polished = polishBlog({ ...live, blocks });
    // 12. the readability pass (10 Dec 2026): same facts, shorter sentences (see READABLE below)
    // 13. paragraphs over 60 words (10 Dec 2026): split at sentence breaks (see SPLIT_BEFORE and FAQ_SPLITS below)
    const done = splitLong(readable(polished));
    return {
        ...done,
        slug: BLOG_SLUG,
        // read time from the copy before the interlinking sentences and the readability pass, so the "min read" label is unchanged
        readTime: readTime(polished.blocks),
        // 11. interlinking (client, 3 Dec 2026): bangalore-ai-blog-links.ts
        blocks: addInterlinks(done.blocks, AI_BLOG_LINKS, AI_BLOG_PANEL),
        // the author's real photo, from her byline on the live blog (Learnbay's own image)
        author: { ...done.author, photo: `${ASSET}/images/authors/sonalisha-mohanty.webp` },
        // client, 3 Dec 2026: shown as "AI Expert", with no mention of Learnbay. Background: Analytics Insight
        // interview (20 Aug 2026)
        reviewer: {
            name: "Ravi Pradhan",
            jobTitle: "AI Expert",
            bio: "Worked in investment banking at Credit Suisse and Barclays, automating workflows. Then moved into analytics, machine learning, NLP and generative AI.",
            initials: "RP",
            // supplied by the client, 3 Dec 2026
            photo: `${ASSET}/images/authors/ravi-pradhan.webp`,
            sameAs: ["https://www.linkedin.com/in/ravipradhan01"],
        },
    };
}
/**
 * The readability pass (10 Dec 2026): the same facts, names, figures and links in shorter, plainer sentences,
 * with transitions between them (targets: Flesch 60+, under 25% long sentences, 25%+ transitions, under 10% passive).
 * Each pair replaces text in the final copy (after the fold-by-fold review), so -fixes and -polish stay as they are.
 * Also the AI program naming for AI blogs: "Learnbay + IIT Patna + IBM".
 */
const READABLE = [
    // naming (client order for AI blogs)
    ["Learnbay + IBM + IIT Patna", "Learnbay + IIT Patna + IBM"],
    // labels
    ["The part that differentiates it.", "What sets it apart."],
    ["The electives are the differentiator.", "The electives are what set it apart."],
    ["What is actually in it.", "What is in it."],
    // intro
    ["Only 4 teach RAG, agents and fine-tuning together, and none publishes a job guarantee for the course reviewed.", "Only 4 teach RAG, agents and fine-tuning together. Also, none publishes a job guarantee for the course reviewed."],
    ["All 10, ours included, were scored on the same 7 criteria.", "We scored all 10, ours included, on the same 7 criteria."],
    [
        "Bangalore holds 25.4% of every active AI job opening in India, the highest share of any city, according to CBRE research published in February 2026.",
        "Bangalore holds 25.4% of every active AI job opening in India, according to CBRE research from February 2026. That is the highest share of any city.",
    ],
    ["That is one number that explains why every institute in the country now sells a Bangalore AI course.", "It also explains why every institute in the country now sells a Bangalore AI course."],
    [
        "We read the published syllabus of 10 programs, module by module, and ignored the brochure claims on the front fold.",
        "First, we read the published syllabus of 10 programs, module by module. We ignored the brochure claims on the front fold.",
    ],
    ["TalentSprint + IISc Bangalore suits research depth on agents, and AnalytixLabs a budget under INR 1 lakh.", "TalentSprint + IISc Bangalore suits research depth on agents. Meanwhile, AnalytixLabs suits a budget under INR 1 lakh."],
    [
        "seven criteria, from syllabus depth to Bangalore access, read from each official page between September and December 2026.",
        "seven criteria, from syllabus depth to Bangalore access. We read them off each official page between September and December 2026.",
    ],
    [
        "looking for job-focused live training, practical AI projects, ML, GenAI, RAG and Agentic AI mentorship, and placement support.",
        "who want job-focused live training and practical AI projects. They also get ML, GenAI, RAG and Agentic AI mentorship, and placement support.",
    ],
    // syllabus table
    ["Only four of the ten syllabi teach RAG, agents and fine-tuning together, and only three of those add a production module.", "Only four of the ten syllabi teach RAG, agents and fine-tuning together. Of those, only three add a production module."],
    ["This is the table that separates marketing from curriculum:", "In short, this table separates marketing from curriculum:"],
    ["Every entry below was read off the published module list, not the sales page.", "We read every entry below off the published module list, not the sales page."],
    ["flagship technical syllabi, even though both are marketed as Generative AI programs.", "flagship technical syllabi. Yet both market them as Generative AI programs."],
    ["Learnbay is the only program in this comparison that runs ", "Learnbay is the only program here that runs "],
    [
        " as a separate 1.5-month module on top of its LLMOps module. That is the layer where AIOps sits, and it is the layer most syllabi skip entirely.",
        " as a separate 1.5-month module. It sits on top of its LLMOps module. That is the layer where AIOps sits. It is also the layer most syllabi skip entirely.",
    ],
    [
        "Responsible AI and guardrails are covered in only five of the ten programs, and are partial or missing in the other five, despite the India AI Governance Guidelines released by MeitY in February 2026 making AI governance capacity a stated national priority.",
        "Only five of the ten programs cover responsible AI and guardrails. The other five cover them only in part, or not at all. Yet the India AI Governance Guidelines from MeitY (February 2026) make AI governance capacity a stated national priority.",
    ],
    [
        "module list for the GenAI and Agentic AI Master Program, including the LLMOps, platform engineering and Responsible AI modules.",
        "module list for the GenAI and Agentic AI Master Program. It also shows the LLMOps, platform engineering and Responsible AI modules.",
    ],
    // placement
    [
        "Learnbay’s Career Services Pro is the only support here that names job referrals and interview calls from a partner network, with 350+ industry partners.",
        "Learnbay’s Career Services Pro is the only support here that names job referrals and interview calls from a partner network. That network has 350+ industry partners.",
    ],
    [
        "Most of the ten offer mock interviews, resume help and a job portal, and none publishes a job guarantee for the course reviewed here.",
        "Most of the ten offer mock interviews, resume help and a job portal. But none publishes a job guarantee for the course reviewed here.",
    ],
    ["Here is what each official page includes, and who is eligible.", "So here is what each official page includes, and who is eligible."],
    [
        "Seven of the ten name mock interviews, and most add resume help and a job portal. Learnbay adds job referrals",
        "Seven of the ten name mock interviews. Most also add resume help and a job portal. In addition, Learnbay adds job referrals",
    ],
    [
        "Learnbay’s support opens at a 70% score in course tasks and projects, Intellipaat’s after a Placement Readiness Test, and TalentSprint’s on completion.",
        "Learnbay’s support opens at a 70% score in course tasks and projects. In contrast, Intellipaat’s opens after a Placement Readiness Test, and TalentSprint’s on completion.",
    ],
    ["Simplilearn’s career services are for learners based in the United States.", "Simplilearn’s career services are for learners in the United States."],
    ["is where Bangalore hiring actually happens,", "is where Bangalore hiring happens,"],
    ["A counsellor checks your profile and walks you through the 350+ partner network.", "A counsellor checks your profile, then walks you through the 350+ partner network."],
    // software engineers
    ["Most AI courses are built for analysts and assume you want", "Most AI courses are built for analysts. They assume you want"],
    ["Software engineers need agent engineering, backend design and system design in the same program.", "But software engineers need agent engineering, backend design and system design in the same program."],
    ["Software engineers need agent engineering plus backend and system design.", "But software engineers need agent engineering plus backend and system design."],
    [
        "That developer needs to build LLM services, design retrieval microservices, orchestrate multi-agent workflows, and still clear a DSA and system design interview at a product company.",
        "Instead, that developer needs to build LLM services, design retrieval microservices and orchestrate multi-agent workflows. They must still clear a DSA and system design interview at a product company.",
    ],
    [
        "Python for GenAI, Foundation for GenAI, Advanced Generative AI with LangChain, RAG and AutoGPT, Agentic AI and AI Automation, LLMOps and Production Deployment, then two full modules on Data Structures and Algorithms and System Design.",
        "First come Python for GenAI, Foundation for GenAI, and Advanced Generative AI with LangChain, RAG and AutoGPT. Next are Agentic AI and AI Automation, and LLMOps and Production Deployment. Then two full modules cover Data Structures and Algorithms and System Design.",
    ],
    [
        "No other program in this comparison offers backend engineering for RAG microservices or distributed systems for AI applications as taught electives.",
        "No other program here teaches backend engineering for RAG microservices or distributed systems for AI applications as electives.",
    ],
    [
        "Built for software developers and engineers with 1+ years of industry experience who want to move into AI while keeping DSA and system design in the same program.",
        "Built for software developers and engineers with 1+ years of industry experience. It suits those who want to move into AI but keep DSA and system design in the same program.",
    ],
    // #1 Learnbay
    [
        "End-to-end Agentic AI coverage, from building agents to deploying them, with the strongest project tracks: 40+ guided projects",
        "End-to-end Agentic AI coverage, from building agents to deploying them. It also has the strongest project tracks: 40+ guided projects",
    ],
    [
        "A 3-day induction covering AI role mapping and career paths, then Python for GenAI over 1.5 months, Foundation for GenAI over 1 month, Advanced Generative AI over 2 months built on LangChain, RAG and AutoGPT, Agentic AI and Automation over 1.5 months, LLMOps and Production Deployment over 1 month, then a graded 2-week module on Ethics, Guardrails and Responsible AI.",
        "It opens with a 3-day induction covering AI role mapping and career paths. Then comes Python for GenAI over 1.5 months, then Foundation for GenAI over 1 month. Next, Advanced Generative AI runs over 2 months, built on LangChain, RAG and AutoGPT. After that come Agentic AI and Automation over 1.5 months, and LLMOps and Production Deployment over 1 month. Finally, a graded 2-week module covers Ethics, Guardrails and Responsible AI.",
    ],
    ["First, the operations layer is graded, not optional.", "First, the operations layer is a graded module, not an optional one."],
    [
        "LLMOps and production deployment is a full module, and the sibling AI Engineering Master Program adds AI System Architecture and Platform Engineering as another 1.5-month module covering vector databases, MLOps, CI/CD for AI and GenAI microservices.",
        "LLMOps and production deployment is a full module. Also, the sibling AI Engineering Master Program adds AI System Architecture and Platform Engineering as another 1.5-month module. It covers vector databases, MLOps, CI/CD for AI and GenAI microservices.",
    ],
    ["Seven of the ten programs in this comparison have no full MLOps module.", "In contrast, seven of the ten programs here have no full MLOps module."],
    ["Software engineers take the SDE Master Program with DSA and system design.", "So software engineers take the SDE Master Program with DSA and system design."],
    ["Domain specialisation runs across BFSI", "Domain specialisation also runs across BFSI"],
    [
        "Training starts from scratch with Python, machine learning, deep learning and NLP, so learners from non-IT roles get the foundations before GenAI and agents.",
        "Training starts from scratch with Python, machine learning, deep learning and NLP. So learners from non-IT roles get the foundations before GenAI and agents.",
    ],
    // #2 TalentSprint + IISc Bangalore
    [
        "Practical GenAI foundations, building GenAI applications, large language models taught at the level of masked multi-head attention and layer normalisation, multimodal AI, agentic AI including Model Context Protocol, scientific ML, foundation model fine-tuning with supervised fine-tuning and reward models, AI safety with guardrails, LLMOps with quantisation and serving, and federated learning.",
        "It starts with practical GenAI foundations and building GenAI applications. Next, it teaches large language models at the level of masked multi-head attention and layer normalisation. Then come multimodal AI, agentic AI including Model Context Protocol, and scientific ML. After that, it covers foundation model fine-tuning with supervised fine-tuning and reward models, and AI safety with guardrails. Finally, it adds LLMOps with quantisation and serving, and federated learning.",
    ],
    ["Two campus visits of two days each happen at IISc.", "There are also two campus visits of two days each at IISc."],
    [
        "Classical machine learning is assumed rather than taught, and MLOps for traditional models is not in the syllabus.",
        "The course assumes classical machine learning rather than teaching it. Also, MLOps for traditional models is not in the syllabus.",
    ],
    // #3 upGrad + IIIT Bangalore
    [
        "Weeks 1 to 15 cover foundations and data engineering, machine learning and deep learning, then MLOps and production systems with AWS, Docker, SageMaker and MLflow.",
        "Weeks 1 to 15 cover foundations and data engineering, then machine learning and deep learning. After that come MLOps and production systems with AWS, Docker, SageMaker and MLflow.",
    ],
    [
        "Weeks 16 to 30 cover LLM foundations and RAG systems, agent frameworks including LangChain, LlamaIndex, LangGraph, AutoGen and CrewAI, then fine-tuning with LoRA, scale and security.",
        "Next, weeks 16 to 30 cover LLM foundations and RAG systems. They also cover agent frameworks including LangChain, LlamaIndex, LangGraph, AutoGen and CrewAI. Finally, they teach fine-tuning with LoRA, scale and security.",
    ],
    [
        "At INR 1,40,000 inclusive of taxes it is the price outlier among university-branded programs, and it includes a Microsoft immersion in Bengaluru.",
        "At INR 1,40,000 inclusive of taxes, it is the price outlier among university-branded programs. It also includes a Microsoft immersion in Bengaluru.",
    ],
    ["Twelve domain specialisations are offered.", "In addition, it offers twelve domain specialisations."],
    [
        "Classical ML covers regression and boosting, without SVM or clustering depth, and MCP is not in the syllabus.",
        "Classical ML covers regression and boosting, but without SVM or clustering depth. Also, MCP is not in the syllabus.",
    ],
    // #4 Edureka + Illinois Tech
    [
        "Modern Python with AI-assisted development, GenAI and context engineering with DSPy, building and shipping LLM applications with advanced RAG and GraphRAG, autonomous agents with LangGraph, CrewAI and AutoGen, then a full module on MCP, A2A and guardrails, no-code automation with n8n, and LLMOps with monitoring and governance.",
        "It starts with modern Python and AI-assisted development, then GenAI and context engineering with DSPy. Next, it covers building and shipping LLM applications with advanced RAG and GraphRAG. After that come autonomous agents with LangGraph, CrewAI and AutoGen, then a full module on MCP, A2A and guardrails. Finally, it adds no-code automation with n8n, and LLMOps with monitoring and governance.",
    ],
    [
        "The program assumes you already know classical machine learning and deep learning, and has no engineering or system design content.",
        "The program assumes you already know classical machine learning and deep learning. It also has no engineering or system design content.",
    ],
    // #5 AnalytixLabs
    [
        "Stage 2 codes self-attention in PyTorch, builds a GPT from scratch, then covers PEFT and LoRA, LangChain, vector databases with FAISS, Pinecone and Weaviate, RAG with chunking and re-ranking, CrewAI and AutoGen, then LangGraph with MCP and A2A protocols.",
        "Stage 2 then codes self-attention in PyTorch and builds a GPT from scratch. Next, it covers PEFT and LoRA, LangChain, and vector databases with FAISS, Pinecone and Weaviate. After that come RAG with chunking and re-ranking, CrewAI and AutoGen, then LangGraph with MCP and A2A protocols.",
    ],
    ["Stage 3 is self-paced deep learning and computer vision.", "Finally, Stage 3 is self-paced deep learning and computer vision."],
    ["This course is taught online; classroom batches run in Gurgaon and Noida.", "This course is taught online, though classroom batches run in Gurgaon and Noida."],
    ["Statistics, SQL, classical ML and MLOps sit outside the core, and LMS access is one year.", "Statistics, SQL, classical ML and MLOps sit outside the core. Also, LMS access is one year."],
    // #6 Great Learning + UT Austin
    [
        "Python for AI solutions, predictive modelling with regression, decision trees, K-means and ensembles, GenAI for NLP with LLMs, prompt engineering, RAG and responsible AI, then agentic AI for automation with single and multi-agent systems, then deploying AI solutions.",
        "It starts with Python for AI solutions, then predictive modelling with regression, decision trees, K-means and ensembles. Next comes GenAI for NLP with LLMs, prompt engineering, RAG and responsible AI. Then it covers agentic AI for automation with single and multi-agent systems. Finally, it teaches deploying AI solutions.",
    ],
    ["A UT Austin McCombs certificate with 9 continuing education units, and no prior programming required.", "A UT Austin McCombs certificate with 9 continuing education units. Also, it needs no prior programming."],
    ["The program is online; its Bangalore classroom program has been discontinued.", "The program is online only. Great Learning has also discontinued its Bangalore classroom program."],
    // #7 DataMites
    [
        "Python, statistics and probability, core and advanced machine learning with SVM, PCA, random forest, XGBoost and ARIMA, deep learning with Keras and TensorFlow, computer vision with YOLO and Faster R-CNN, NLP through BERT, a dedicated prompt engineering module, reinforcement learning, GANs and autoencoders.",
        "It covers Python, statistics and probability first. Then it teaches core and advanced machine learning with SVM, PCA, random forest, XGBoost and ARIMA. Next come deep learning with Keras and TensorFlow, computer vision with YOLO and Faster R-CNN, and NLP through BERT. After that, it has a dedicated prompt engineering module, reinforcement learning, GANs and autoencoders.",
    ],
    [
        "Three genuine Bangalore classrooms at BTM Layout, Marathahalli and Kudlu Gate, and broad classical tool coverage.",
        "Three real Bangalore classrooms at BTM Layout, Marathahalli and Kudlu Gate. It also covers a broad range of classical tools.",
    ],
    ["IABAC and NASSCOM FutureSkills accreditation are included.", "It also includes IABAC and NASSCOM FutureSkills accreditation."],
    ["RAG, fine-tuning, agents, MCP, MLOps and vector databases are not in the syllabus.", "However, RAG, fine-tuning, agents, MCP, MLOps and vector databases are not in the syllabus."],
    // #8 Simplilearn
    [
        "Python refresher, applied data science, machine learning with TensorFlow, Keras and PyTorch, deep learning with CNN, transfer learning, object detection and RNN, then GenAI literacy covering transformers, GANs and LLMs, plus two IBM GenAI modules and a capstone. Electives add",
        "It starts with a Python refresher and applied data science. Then it covers machine learning with TensorFlow, Keras and PyTorch. After that comes deep learning with CNN, transfer learning, object detection and RNN. Next is GenAI literacy covering transformers, GANs and LLMs, plus two IBM GenAI modules and a capstone. Electives also add",
    ],
    [
        "RAG, MLOps and responsible AI are not taught by name, agents sit in an elective, and the fee is quoted in USD.",
        "The syllabus does not teach RAG, MLOps or responsible AI by name. Also, agents sit in an elective, and the published fee is in USD.",
    ],
    // #9 Intellipaat + IIT Indore
    [
        "SQL, Python with OOP and preprocessing, statistics for ML, machine learning with regression, classification and clustering, NLP with NLTK and sentiment analysis, then GenAI and prompt engineering covering transformers, BERT, GPT, LLMs, RLHF, LangChain fundamentals and Gradio.",
        "It starts with SQL, Python with OOP and preprocessing, and statistics for ML. Then comes machine learning with regression, classification and clustering. Next, it covers NLP with NLTK and sentiment analysis. Finally, GenAI and prompt engineering cover transformers, BERT, GPT, LLMs, RLHF, LangChain fundamentals and Gradio.",
    ],
    ["Detailed transformer teaching, with BERT and GPT each getting architecture-level coverage.", "Deep transformer teaching, with BERT and GPT each covered down to the architecture."],
    ["Nine tiered projects include fine-tuning a custom GPT.", "Also, nine tiered projects include fine-tuning a custom GPT."],
    [
        "The fee is not published, and RAG, agents, MLOps, vector databases, responsible AI and MCP are not in this syllabus.",
        "The fee is not published. Also, RAG, agents, MLOps, vector databases, responsible AI and MCP are not in this syllabus.",
    ],
    // #10 Besant Technologies
    [
        "taught in a classroom at Besant’s Bangalore branches or live online, on weekday batches of 1 to 1.5 hours a day or 3-hour weekend batches.",
        "taught in a classroom at Besant’s Bangalore branches or live online. Weekday batches run 1 to 1.5 hours a day, while weekend batches run 3 hours.",
    ],
    [
        "Python and its data packages, 11 hours of statistics, supervised and unsupervised machine learning with SVM, KNN, Naive Bayes, decision trees and random forests, an AI module on perceptrons, Markov decision processes and first-order logic, deep learning with CNN, RNN and ANN in TensorFlow and Keras, and an introduction to NLP.",
        "It covers Python and its data packages, then 11 hours of statistics. Next comes supervised and unsupervised machine learning with SVM, KNN, Naive Bayes, decision trees and random forests. After that, an AI module covers perceptrons, Markov decision processes and first-order logic. Then it teaches deep learning with CNN, RNN and ANN in TensorFlow and Keras. Finally, it gives an introduction to NLP.",
    ],
    [
        "Eight Bangalore branches, including Marathahalli, BTM Layout, Rajajinagar, Jayanagar, Kalyan Nagar, Indiranagar, HSR Layout and Electronic City, with weekday and weekend batches.",
        "It also has eight Bangalore branches, including Marathahalli, BTM Layout, Rajajinagar, Jayanagar, Kalyan Nagar, Indiranagar, HSR Layout and Electronic City. Batches run on weekdays and weekends.",
    ],
    [
        "In practice this is a data science foundations course under an AI title: Python, statistics and classical machine learning, with introductions to deep learning and NLP.",
        "In practice, this is a data science foundations course under an AI title. It covers Python, statistics and classical machine learning, with introductions to deep learning and NLP.",
    ],
    [
        "The published syllabus is labelled “Updated Syllabus 2021” and lists no Generative AI, agent or MLOps modules.",
        "The published syllabus carries the label “Updated Syllabus 2021”. It also lists no Generative AI, agent or MLOps modules.",
    ],
    // GenAI picks
    ["Four of the ten programs teach RAG, fine-tuning and AI agents together: Learnbay,", "Four of the ten programs teach RAG, fine-tuning and AI agents together. They are Learnbay,"],
    [
        "If GenAI and agents are the reason you are switching, these are the five to shortlist, ranked from the syllabus table above:",
        "So if GenAI and agents are the reason you are switching, shortlist these five. We ranked them from the syllabus table above:",
    ],
    // job market
    [
        "Hiring has shifted from model building to shipping and operating agents in production, and the syllabus you pick has to reflect that.",
        "Hiring has also shifted from model building to shipping and operating agents in production. So the syllabus you pick has to reflect that.",
    ],
    [
        "up 10% year on year, and 64% of new GCC roles require AI, data science or intelligent automation skills.",
        "up 10% year on year. Also, 64% of new GCC roles require AI, data science or intelligent automation skills.",
    ],
    ["Hence, the city is not short of AI jobs. It is short of people", "So the city is not short of AI jobs. Instead, it is short of people"],
    [
        "puts India’s AI workforce at 920,000, of which only 257,600 sit in core AI roles. The same study found",
        "puts India’s AI workforce at 920,000. Yet only 257,600 of them sit in core AI roles. The same study also found",
    ],
    ["Indeed, that last number is the whole reason", "In fact, that last number is the whole reason"],
    ["The demand growth they recorded tells you exactly what to look for in a syllabus:", "So the demand growth they recorded shows exactly what to look for in a syllabus:"],
    [
        "LinkedIn’s Skills on the Rise 2026 list for India names prompt engineering",
        "LinkedIn also publishes a Skills on the Rise 2026 list for India. It names prompt engineering",
    ],
    ["Hence, any Bangalore AI program", "So any Bangalore AI program"],
    // method
    ["Every program was scored on its published module list, not its landing page claims.", "We scored every program on its published module list, not its landing page claims."],
    [
        "Fees, duration and career-support wording were taken verbatim from official pages",
        "We also took fees, duration and career-support wording verbatim from official pages",
    ],
    ["What third-party reviewers actually said.", "What third-party reviewers said."],
    ["No other program fully meets more than", "In contrast, no other program fully meets more than"],
    ["Every cell is taken from the syllabus", "Every cell comes from the syllabus"],
    ["for the course reviewed here; the placement section has what each one includes.", "for the course reviewed here. But the placement section has what each one includes."],
    // budget, ratings, salaries
    ["start at INR 86,440 with AnalytixLabs, and Learnbay covers them with a Bangalore classroom.", "start at INR 86,440 with AnalytixLabs. Learnbay also covers them, with a Bangalore classroom."],
    ["at INR 45,000 plus taxes across 53 modules, ending at transformers and BERT.", "at INR 45,000 plus taxes. It spans 53 modules, then ends at transformers and BERT."],
    ["4.69 on SwitchUp, and reviewers single out its 1:1 training support.", "4.69 on SwitchUp. Reviewers also single out its 1:1 training support."],
    [
        "Entry-level AI roles in India pay INR 8.87 to 15.41 LPA, and senior AI roles in Bengaluru INR 61.70 to 91.25 LPA, the highest bands in the country (foundit, September 2026).",
        "Entry-level AI roles in India pay INR 8.87 to 15.41 LPA. Senior AI roles in Bengaluru, though, pay INR 61.70 to 91.25 LPA. These are the highest bands in the country (foundit, September 2026).",
    ],
    ["and have compounded 22% since 2024, while IT services salaries moved", "and have compounded 22% since 2024. In contrast, IT services salaries moved"],
    ["pay a salary premium for AI-skilled roles, and 40% now prioritise", "pay a salary premium for AI-skilled roles. Also, 40% now prioritise"],
    ["Hence, the certificate matters less", "So the certificate matters less"],
    // classroom, roles
    ["Choose classroom if you have stalled on self-study before; choose online", "Choose classroom if you have stalled on self-study before. But choose online"],
    ["Pick the track that matches your current job title.", "So pick the track that matches your current job title."],
    // how to choose, mistakes
    ["names RAG, agents and LLMOps in its module list, ends in deployed projects and fits your role.", "names RAG, agents and LLMOps in its module list. It also ends in deployed projects and fits your role."],
    ["for yourself takes about twenty minutes with the module list open in front of you.", "for yourself takes about twenty minutes. Just keep the module list open in front of you."],
    [
        "You will sit through weeks of statistics and still not learn to build an LLM service or clear a system design round.",
        "So you will sit through weeks of statistics. But you still will not learn to build an LLM service or clear a system design round.",
    ],
    ["Look at what the placement support includes:", "Instead, look at what the placement support includes:"],
    ["A rating means little without the review count behind it, and it says nothing about the syllabus.", "A rating means little without the review count behind it. It also says nothing about the syllabus."],
    // bottom line
    [
        "If you are a working professional who wants that full path plus a Bangalore classroom, pick the ",
        "Are you a working professional who wants that full path plus a Bangalore classroom? Then pick the ",
    ],
    [
        "It runs Python for GenAI, Foundation for GenAI, Advanced Generative AI, Agentic AI and Automation, and LLMOps and Production Deployment, then a graded module on Ethics, Guardrails and Responsible AI. Certification comes from Microsoft, IBM and IIT Patna, with domain tracks across",
        "It first runs Python for GenAI, Foundation for GenAI, Advanced Generative AI, and Agentic AI and Automation. Then come LLMOps and Production Deployment, and finally a graded module on Ethics, Guardrails and Responsible AI. Certification comes from Microsoft, IBM and IIT Patna. There are also domain tracks across",
    ],
    [
        " adds Data Structures and Algorithms and System Design, plus electives in backend engineering for RAG microservices, distributed systems and LLM infrastructure.",
        " adds Data Structures and Algorithms and System Design. It also adds electives in backend engineering for RAG microservices, distributed systems and LLM infrastructure.",
    ],
    ["If your budget is under INR 1 lakh, AnalytixLabs covers agent tooling at that price.", "Finally, if your budget is under INR 1 lakh, AnalytixLabs covers agent tooling at that price."],
    [
        "Choosing the <strong>best AI courses in Bangalore</strong> is less about ranking and more about matching",
        "In the end, choosing the <strong>best AI courses in Bangalore</strong> is less about ranking. It is more about matching",
    ],
    [
        "Pick the program that teaches what your target role tests, ship three deployed projects, and start applying while you learn.",
        "So pick the program that teaches what your target role tests. Then ship three deployed projects, and start applying while you learn.",
    ],
    // FAQ
    [
        "It has end-to-end Agentic AI coverage and the strongest project tracks: GenAI, Agentic AI, LLMOps and production deployment in one track, Microsoft, IBM and IIT Patna certification, and a classroom at BTM Layout.",
        "It has end-to-end Agentic AI coverage and the strongest project tracks. It also puts GenAI, Agentic AI, LLMOps and production deployment in one track. In addition, it offers Microsoft, IBM and IIT Patna certification and a classroom at BTM Layout.",
    ],
    [" is the alternative; for a budget under INR 1 lakh, AnalytixLabs.", " is the alternative. Meanwhile, AnalytixLabs suits a budget under INR 1 lakh."],
    [
        "The Learnbay SDE Master Program in GenAI and Agentic AI is the only program in this comparison that combines Generative AI, Agentic AI, LLMOps, Data Structures and Algorithms and System Design in one 7 to 8 month track, with electives in backend engineering for RAG microservices, distributed systems, and cloud and LLM infrastructure.",
        "Only the Learnbay SDE Master Program in GenAI and Agentic AI combines all of these in one track. It covers Generative AI, Agentic AI and LLMOps, plus Data Structures and Algorithms and System Design. The track runs 7 to 8 months. It also offers electives in backend engineering for RAG microservices, distributed systems, and cloud and LLM infrastructure.",
    ],
    ["upGrad + IIIT Bangalore is INR 1,40,000 inclusive of taxes.", "Meanwhile, upGrad + IIIT Bangalore costs INR 1,40,000 inclusive of taxes."],
    ["Simplilearn and Great Learning publish only USD prices, and Intellipaat does not publish a fee.", "Simplilearn and Great Learning publish only USD prices. Intellipaat, however, does not publish a fee."],
    ["have no full MLOps module, and only three run a named LLMOps module.", "have no full MLOps module. Also, only three run a named LLMOps module."],
    [
        "as a graded month-long module across every track, and its AI Engineering Master Program adds AI System Architecture and Platform Engineering as a separate 1.5-month module covering vector databases, MLOps and CI/CD for AI.",
        "as a graded month-long module across every track. Its AI Engineering Master Program also adds AI System Architecture and Platform Engineering as a separate 1.5-month module. That module covers vector databases, MLOps and CI/CD for AI.",
    ],
    [
        "AnalytixLabs runs placement guarantee courses with a 50% fee refund if you do not land a qualifying role within six months of certification, but its page does not say this course is one of them.",
        "However, AnalytixLabs does run placement guarantee courses. They offer a 50% fee refund if you do not land a qualifying role within six months of certification. But its page does not say this course is one of them.",
    ],
    ["Learnbay’s Career Services Pro adds job referrals", "Learnbay’s Career Services Pro also adds job referrals"],
    [
        "career support, each with its own conditions, compared in the placement section above.",
        "career support, each with its own conditions. The placement section above compares them.",
    ],
    [
        "If you have started self-paced courses before and not finished them, a classroom adds",
        "Have you started self-paced courses before and not finished them? Then a classroom adds",
    ],
    [
        "Look for RAG, fine-tuning with LoRA or PEFT, agent frameworks and multi-agent orchestration, vector databases, Model Context Protocol, evaluation and guardrails, and LLMOps or MLOps for deployment and monitoring.",
        "Look for RAG, fine-tuning with LoRA or PEFT, agent frameworks and multi-agent orchestration, and vector databases. Next, check for Model Context Protocol, evaluation and guardrails. Finally, look for LLMOps or MLOps for deployment and monitoring.",
    ],
    [
        "CIEL HR recorded 260% demand growth for agentic AI engineers and 82.2% for MLOps engineers between March 2024 and May 2026.",
        "CIEL HR recorded 260% demand growth for agentic AI engineers between March 2024 and May 2026. MLOps engineer demand also grew 82.2%.",
    ],
    ["A syllabus that stops at CNN and LSTM is teaching a 2021 stack.", "So a syllabus that stops at CNN and LSTM is teaching a 2021 stack."],
    [
        "foundation modules, so learners from non-IT roles can join with 1+ years of work experience, and its Applied AI",
        "foundation modules. So learners from non-IT roles can join with 1+ years of work experience. Also, its Applied AI",
    ],
    ["also state that no prior programming is required.", "also state that you need no prior programming."],
    ["TalentSprint + IISc Bangalore requires existing programming knowledge.", "However, TalentSprint + IISc Bangalore needs you to know how to code."],
    [
        "Five options in this comparison have Bangalore classroom time: Learnbay with hybrid classroom project sessions at BTM 1st Stage, DataMites at BTM Layout, Marathahalli and Kudlu Gate, Besant Technologies across eight branches, IISc for four campus days, and upGrad + IIIT Bangalore through its Microsoft immersion.",
        "Five options here have Bangalore classroom time. Learnbay runs hybrid classroom project sessions at BTM 1st Stage. DataMites teaches at BTM Layout, Marathahalli and Kudlu Gate, and Besant Technologies across eight branches. IISc also has four campus days, and upGrad + IIIT Bangalore has its Microsoft immersion.",
    ],
    ["Great Learning has discontinued its Bangalore classroom.", "However, Great Learning has discontinued its Bangalore classroom."],
    [
        "Most working professionals need 6 to 12 months to cover Python, GenAI, agents and production deployment while holding a full-time job.",
        "Yet most working professionals need 6 to 12 months for Python, GenAI, agents and production deployment, alongside a full-time job.",
    ],
    [
        "Anyone eager to switch roles should budget an extra 2 months after the course to ship and deploy three portfolio projects, because 40% of Indian employers",
        "Switching roles? Budget an extra 2 months after the course to ship and deploy three portfolio projects. That is because 40% of Indian employers",
    ],
    ["What gets interviews is a deployed system", "Instead, what gets interviews is a deployed system"],
    [
        "Certifications from Microsoft, IBM, IISc or a university help at the resume screening stage, especially for career switchers with no AI on their CV.",
        "Still, certifications from Microsoft, IBM, IISc or a university help at the resume screening stage. That is especially true for career switchers with no AI on their CV.",
    ],
    ["Hence, treat certification", "So treat certification"],
    [
        "Agentic AI engineer demand grew 260% between March 2024 and May 2026, followed by GenAI solutions architects and AI product owners at 120% each, LLM engineers at 86.5% and MLOps engineers at 82.2%, per CIEL HR.",
        "Agentic AI engineer demand grew 260% between March 2024 and May 2026, per CIEL HR. Next came GenAI solutions architects and AI product owners at 120% each. After that, LLM engineers grew 86.5% and MLOps engineers 82.2%.",
    ],
    [
        "GCCs are the largest employer group, with 64% of new GCC roles requiring AI, data or automation skills.",
        "GCCs are the largest employer group. Also, 64% of new GCC roles require AI, data or automation skills.",
    ],
    [
        "Entry-level AI roles in India pay INR 8.87 to 15.41 LPA and senior roles in Bengaluru reach INR 61.70 to 91.25 LPA, per foundit data from September 2026.",
        "Entry-level AI roles in India pay INR 8.87 to 15.41 LPA. Senior roles in Bengaluru, though, reach INR 61.70 to 91.25 LPA, per foundit data from September 2026.",
    ],
    ["AI roles pay around INR 12 LPA against INR 9 LPA in traditional IT.", "AI roles pay around INR 12 LPA. Traditional IT, in contrast, pays INR 9 LPA."],
    [
        "Your actual offer depends on your existing experience, your domain, and what you can demonstrate in the interview.",
        "Still, your actual offer depends on your existing experience, your domain, and what you can show in the interview.",
    ],
    [
        "Five of the ten: Learnbay (hybrid classroom), Besant Technologies (eight branches, including BTM Layout, Marathahalli and HSR Layout), DataMites (BTM, Marathahalli and Kudlu Gate), TalentSprint + IISc Bangalore (4-day campus visits) and upGrad + IIIT Bangalore (Microsoft immersion).",
        "Five of the ten do. Learnbay runs a hybrid classroom. Besant Technologies has eight branches, including BTM Layout, Marathahalli and HSR Layout. DataMites teaches at BTM, Marathahalli and Kudlu Gate. TalentSprint + IISc Bangalore also has 4-day campus visits, and upGrad + IIIT Bangalore a Microsoft immersion.",
    ],
    [
        "Learnbay (a 1.5-month agents module with MCP, ACP and A2A), TalentSprint + IISc Bangalore (a full agents module), upGrad + IIIT Bangalore (15 weeks), Great Learning (a full agents course), AnalytixLabs (CrewAI and AutoGen) and Edureka + Illinois Tech.",
        "Learnbay does, with a 1.5-month agents module covering MCP, ACP and A2A. TalentSprint + IISc Bangalore also has a full agents module, and upGrad + IIIT Bangalore gives agents 15 weeks. Then there are Great Learning (a full agents course), AnalytixLabs (CrewAI and AutoGen) and Edureka + Illinois Tech.",
    ],
    ["Simplilearn offers agents only as an elective, and DataMites", "However, Simplilearn offers agents only as an elective. DataMites"],
    [
        "Learnbay’s Career Services Pro: it is the only support in this comparison that names job referrals and interview calls from a partner network, with 350+ industry partners, alongside 1:1 mock interviews and resume build-up sessions.",
        "Learnbay’s Career Services Pro. It is the only support here that names job referrals and interview calls from a partner network. That network has 350+ industry partners. It also offers 1:1 mock interviews and resume build-up sessions.",
    ],
    ["Most of the other nine offer mock interviews", "Most of the other nine also offer mock interviews"],
    [
        "Placement assistance helps you reach interviews: mock interviews, resume help, a job portal and, at Learnbay, referrals and interview calls from 350+ industry partners.",
        "Placement assistance helps you reach interviews through mock interviews, resume help and a job portal. At Learnbay, it also includes referrals and interview calls from 350+ industry partners.",
    ],
    ["A job guarantee would promise an offer, and none of the ten publishes one", "A job guarantee would promise an offer. However, none of the ten publishes one"],
    // FAQ answers just over 60 words (10 Dec 2026): tighter wording, same facts
    ["Meanwhile, upGrad + IIIT Bangalore costs INR 1,40,000 inclusive of taxes.", "upGrad + IIIT Bangalore costs INR 1,40,000 including taxes."],
    ["Intellipaat, however, does not publish a fee.", "Intellipaat publishes no fee."],
    ["Seven of the ten programs compared here have no full MLOps module. Also, only three run a named LLMOps module.", "Seven of the ten have no full MLOps module. Only three run a named LLMOps module."],
    ["1.5-month module. That module covers vector databases, MLOps and CI/CD for AI.", "1.5-month module. It covers vector databases, MLOps and CI/CD for AI."],
    ["Business Analytics program needs no coding at all.", "Business Analytics program needs no coding."],
    ["However, TalentSprint + IISc Bangalore needs you to know how to code.", "However, TalentSprint + IISc Bangalore requires coding."],
    [
        "A certificate alone does not get interviews. Instead, what gets interviews is a deployed system you can walk a panel through.",
        "A certificate alone does not get interviews. A deployed system you can walk a panel through does.",
    ],
];
/**
 * Paragraphs over 60 words (10 Dec 2026), split after the readability pass and before the interlinks. Body
 * paragraphs become two paragraphs at the sentence named here (same words, same order). FAQ answers render as one
 * paragraph plus an optional list (components/v9/faq.tsx), so a long answer keeps its opening sentences as the
 * answer and its later sentences become list items; the FAQ schema joins them back into the same text. A split
 * whose sentence is not found is skipped (and reported in development), never thrown.
 */
const SPLIT_BEFORE = [
    "Next, Advanced Generative AI runs over 2 months",
    "Also, the sibling AI Engineering Master Program adds",
    "Then come multimodal AI, agentic AI",
    "Next, weeks 16 to 30 cover",
    "After that come autonomous agents with LangGraph",
    "Next, it covers PEFT and LoRA",
    "Next come deep learning with Keras",
    "After that comes deep learning with CNN",
    "Next, it covers NLP with NLTK",
    "Next comes supervised and unsupervised machine learning",
    "Certification comes from Microsoft, IBM and IIT Patna.",
];
const FAQ_SPLITS = [
    ["It also puts GenAI, Agentic AI, LLMOps", "If you already know ML and want research depth"],
    ["Only the Learnbay SDE Master Program", "The track runs 7 to 8 months."],
    ["The rest offer placement assistance", "Learnbay’s Career Services Pro also adds"],
    ["Next, check for Model Context Protocol", "CIEL HR recorded"],
    ["Learnbay runs hybrid classroom project sessions", "DataMites teaches at BTM Layout", "IISc also has four campus days", "Outside the ten, 360DigiTMG"],
    ["Switching roles?"],
    ["At 3 to 5 years of experience", "Still, your actual offer"],
    ["TalentSprint + IISc Bangalore also has a full agents module", "Then there are Great Learning", "However, Simplilearn offers agents"],
];
function splitLong(art) {
    const used = new Set();
    const blocks = art.blocks.flatMap((b) => {
        if (b.type !== "p")
            return [b];
        const at = SPLIT_BEFORE.find((s) => b.html.includes(` ${s}`));
        if (!at)
            return [b];
        used.add(at);
        const k = b.html.indexOf(` ${at}`);
        return [{ ...b, html: b.html.slice(0, k) }, { ...b, html: b.html.slice(k + 1) }];
    });
    const items = (art.faq?.items ?? []).map((it) => {
        const marks = FAQ_SPLITS.find((m) => it.a.includes(` ${m[0]}`));
        if (!marks)
            return it;
        const cuts = marks.map((m) => it.a.indexOf(` ${m}`)).filter((k) => k > 0);
        if (cuts.length !== marks.length || cuts.some((k, i) => i > 0 && k <= cuts[i - 1]))
            return it;
        marks.forEach((m) => used.add(m));
        const parts = [0, ...cuts].map((k, i) => it.a.slice(i === 0 ? 0 : k + 1, cuts[i] ?? undefined).trim());
        return { ...it, a: parts[0], list: [...parts.slice(1), ...(it.list ?? [])] };
    });
    if (process.env.NODE_ENV !== "production") {
        const missed = [...SPLIT_BEFORE, ...FAQ_SPLITS.flat()].filter((s) => !used.has(s));
        if (missed.length)
            console.warn(`bangalore-ai-blog-copy: paragraph splits not found: ${missed.join(" | ")}`);
    }
    return { ...art, blocks, faq: art.faq ? { ...art.faq, items } : art.faq };
}
/** keys the readability pass never rewrites (anchors, links, images, the live headings kept for reference) */
const KEEP = new Set(["type", "id", "href", "src", "live", "slug"]);
function readable(a) {
    const hits = new Set();
    const fix = (v) => {
        if (typeof v === "string") {
            let s = v;
            for (const [from, to] of READABLE) {
                if (s.includes(from)) {
                    s = s.split(from).join(to);
                    hits.add(from);
                }
            }
            return s;
        }
        if (Array.isArray(v))
            return v.map(fix);
        if (v && typeof v === "object")
            return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, KEEP.has(k) ? x : fix(x)]));
        return v;
    };
    const out = {
        ...a,
        standfirst: fix(a.standfirst),
        disclosure: fix(a.disclosure),
        blocks: fix(a.blocks),
        faq: fix(a.faq),
        itemList: fix(a.itemList),
    };
    if (process.env.NODE_ENV !== "production") {
        const missed = READABLE.filter(([from]) => !hits.has(from)).map(([from]) => from.slice(0, 60));
        if (missed.length)
            console.warn(`bangalore-ai-blog-copy: readability lines not found: ${missed.join(" | ")}`);
    }
    return out;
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
