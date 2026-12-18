import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime } from "../fde-blog-kit";

/**
 * /blogs/agentic-ai-vs-generative-ai (new, 9 Dec 2026; course-city plan, Blogs sheet row 48).
 *
 * Keyword this URL owns (Keyword Owners sheet): "agentic ai vs generative ai" (320; a strong AI-answer query). It
 * links to the two "what is" guides and never targets their keywords ("what is generative ai" ->
 * /blogs/generative-ai-complete-guide; "what is agentic ai" ->
 * /blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics), nor the program page's course terms
 * ("generative ai course", "agentic ai course"). Program: the Generative AI and Agentic AI Program
 * (/genai-agentic-ai-program; facts from content/programs/genai-agentic-ai-program.ts).
 *
 * Sources, all read 9 Dec 2026:
 * - IBM Think, "Agentic AI vs. generative AI"
 * - Anthropic, "Building effective agents" (19 Dec 2024)
 * - Model Context Protocol blog, "MCP joins the Agentic AI Foundation" (9 Dec 2025)
 * - LangGraph docs (overview) and CrewAI docs (introduction)
 * - github.com/microsoft/autogen (archived by Microsoft on 20 Nov 2026; points to Microsoft Agent Framework)
 * - OWASP GenAI Security Project, Top 10 for Agentic Applications for 2026 (9 Dec 2025); risk names as listed by Cycode
 * - Gartner prediction (25 Jun 2025) as reported by SD Times (30 Jun 2025); gartner.com refused automated reading
 * - Taggd, "AI Engineer Salary in India (2026)" (21 Apr 2026)
 */

const SLUG = "agentic-ai-vs-generative-ai";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/genai-agentic-ai-program";
const MASTER = "/genai-and-agentic-ai-master-program";
const WHAT_GENAI = "/blogs/generative-ai-complete-guide";
const WHAT_AGENTIC = "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics";
const COVER = `${ASSET}/images/blog/agentic-ai-vs-generative-ai-cover-1200.webp`;
const COVER_ALT = "Agentic AI vs generative AI: generative AI turns a prompt into content, while agentic AI sets a goal, plans, uses tools and acts";

/* sources (read 9 Dec 2026) */
const IBM = "https://www.ibm.com/think/topics/agentic-ai-vs-generative-ai";
const ANTHROPIC = "https://www.anthropic.com/engineering/building-effective-agents";
const MCP = "https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/";
const LANGGRAPH = "https://docs.langchain.com/oss/python/langgraph/overview";
const CREWAI = "https://docs.crewai.com/en/introduction";
const AUTOGEN = "https://github.com/microsoft/autogen";
const OWASP = "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/";
const CYCODE = "https://cycode.com/blog/owasp-top-10-agentic-applications/";
const GARTNER = "https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/";
const TAGGD = "https://www.taggd.in/blogs/ai-engineer-salary/";

const H_DIFF = "Agentic AI vs Generative AI: The Core Difference";
const H_ARCH = "Architecture: One Model Call vs an Agent Loop";
const H_FW = "Agentic AI Frameworks: LangGraph, CrewAI, AutoGen and MCP";
const H_RISK = "Risks: What Changes When AI Can Act";
const H_USE = "Use Cases: When a GenAI Feature Is Enough, and When You Need an Agent";

/* ---------- intro ---------- */

const intro = [
    quick("Generative AI creates content, such as text, code or images, when you prompt it. Agentic AI, by contrast, pursues a goal. It plans steps, calls tools and APIs, keeps memory and acts with little supervision. Most agents use a generative model to reason, so agentic AI is generative AI placed inside a loop."),
    p("<strong>Agentic AI vs generative AI</strong> is not old tech against new. Instead, it is one model answering once against a system that works until the job is done. One writes the email. The other sends it and logs the reply."),
    p("The table below covers the twelve differences that matter when you build, buy or learn either one."),
    {
        type: "table",
        head: ["", "Generative AI", "Agentic AI"],
        rows: [
            ["Core job", "Create content", "Complete a goal"],
            ["Starts from", "A prompt", "An objective, plus rules and permissions"],
            ["Output", "Text, code, images, audio", "Actions and results: tickets raised, records updated, reports filed"],
            ["Autonomy", "Reactive: one response per request", "Proactive: many steps with little prompting"],
            ["Control flow", "Fixed by the app", "Chosen by the model at run time, within limits"],
            ["Tools", "Optional (search, RAG)", "Essential: APIs, databases, code, other agents"],
            ["Memory", "The current conversation window", "Short-term state plus long-term memory across sessions"],
            ["Planning", "None, or a single chain of prompts", "Breaks goals into steps and re-plans on feedback"],
            ["Typical frameworks", "LLM APIs, LangChain, LlamaIndex", "LangGraph, CrewAI, Microsoft Agent Framework, MCP"],
            ["Main risk", "Wrong or invented content", "Wrong actions, taken at machine speed"],
            ["How you test it", "Output quality and accuracy", "Task success, safety, cost per task, every step traced"],
            ["Example", "Draft a reply to a customer complaint", "Resolve the complaint: check the order, issue the refund, reply, close the ticket"],
        ],
        caption: "Built from IBM's and Anthropic's descriptions of the two kinds of system, both read 9 Dec 2026.",
    },
    p(`New to either term? First read our explainers on ${a(WHAT_GENAI, "generative AI")} and ${a(WHAT_AGENTIC, "agentic AI frameworks, use cases and ethics")}. Then come back for the comparison.`),
];

/* ---------- the difference ---------- */

const diff = [
    h2(H_DIFF, "The core difference"),
    p("Generative AI produces, while agentic AI pursues. A generative model maps an input to an output and stops. An agent, however, uses that model to pick the next step. It then acts through a tool, checks the result and repeats."),
    p(`IBM frames it the same way. Generative AI creates new content from a prompt. Agentic AI, instead, works towards goals by planning, deciding and running multi-step workflows (${ext(IBM, "IBM Think, read Dec 2026")}).`),
    p("IBM also stresses that the two usually work together. The generative model reads requests and writes results. Meanwhile, the agentic layer plans, retrieves, uses tools and decides the next step."),
    h3("A Worked Example: Month-End Vendor Reconciliation"),
    p("A finance team in Pune closes the books every month. So watch the same task done two ways."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            {
                title: "With generative AI.",
                html: "An analyst pastes a mismatch list into a chat assistant. It explains likely causes and drafts emails to three vendors. The analyst then checks each, sends them and updates the ledger by hand.",
                cross: false,
            },
            {
                title: "With an agent.",
                html: "First, the agent pulls the ledger and bank feed and matches entries. Next, it drafts vendor emails for the gaps and waits for an approval click. Then it sends them and books replies as they arrive. A person reviews the exceptions.",
                cross: false,
            },
        ],
    },
    p("The model doing the writing is the same in both. What changed is everything around it: system access, a plan, memory of what was sent, and a rule for when to ask a human."),
    h3("Is Agentic AI a Type of Generative AI?"),
    p("Not exactly. Agentic AI is a way of building systems, and almost all of them today use a generative model to reason. So most agentic AI contains generative AI. Still, a generative model alone is not an agent."),
];

/* ---------- architecture ---------- */

const arch = [
    h2(H_ARCH, "Architecture"),
    p("A generative AI app is a pipeline that runs once. An agent, by contrast, is a loop that runs until it meets a goal or a stop condition. That one change then brings in tools, memory, planning and guardrails."),
    h3("The Generative AI Pipeline"),
    {
        type: "ol",
        items: [
            "<strong>Input.</strong> First comes a user prompt, plus a system prompt that sets tone and rules.",
            "<strong>Context.</strong> Next, retrieval (RAG) can add relevant passages from your documents.",
            "<strong>Generation.</strong> Then the model produces one response.",
            "<strong>Output.</strong> Finally, the app shows it, perhaps after a safety filter. The run ends.",
        ],
    },
    h3("The Agent Loop"),
    {
        type: "ol",
        items: [
            "<strong>Goal.</strong> First, the agent gets an objective and the tools it may use.",
            "<strong>Plan.</strong> Next, the model decides the next step, or a full plan it may revise.",
            "<strong>Act.</strong> Then it calls a tool: an API, a database query, a code runner, a browser, another agent.",
            "<strong>Observe.</strong> After that, it reads the result, which becomes new context.",
            "<strong>Remember.</strong> Useful facts go to short-term state or long-term memory.",
            "<strong>Repeat or stop.</strong> Finally, it loops until the goal is met, a step limit is hit, or a human must approve.",
        ],
    },
    p(`In short, Anthropic's engineering guide describes agents as ${ext(ANTHROPIC, "LLMs using tools based on environmental feedback in a loop")} (Dec 2024). It also calls the base unit an augmented LLM: a model given retrieval, tools and memory.`),
    h3("The Four Building Blocks of an Agent"),
    {
        type: "table",
        head: ["Building block", "What it does", "In a plain GenAI app", "In an agent"],
        rows: [
            ["Model (LLM)", "Understands, reasons, writes", "The whole app", "The decision-maker inside the loop"],
            ["Tools", "Let the model act on real systems", "Rare, read-only search at most", "Central: APIs, SQL, code, browsers, other agents"],
            ["Memory", "Keeps context over time", "The chat window only", "Run state plus long-term memory across sessions"],
            ["Planning and control", "Decide the next step and when to stop", "Fixed by the developer", "Chosen by the model, bounded by rules and limits"],
        ],
    },
    h3("Workflows vs Agents: a Distinction Builders Use"),
    p("Not every multi-step system is a true agent. Anthropic separates workflows from agents. In a workflow, code fixes the path between model calls. In an agent, however, the model directs its own steps and tool use."),
    p("Common workflow patterns include prompt chaining, routing, parallel calls, orchestrator-workers and evaluator-optimizer loops. In fact, many systems sold as agents are well-built workflows. That is often the safer choice."),
];

/* ---------- frameworks ---------- */

const frameworks = [
    h2(H_FW, "Frameworks"),
    p("Agent frameworks manage the loop, state, tools and handoffs between agents. MCP, on the other hand, is a protocol that sets one way for agents to reach tools and data. So you usually pick one framework and use MCP with it."),
    {
        type: "table",
        head: ["Name", "What it is", "Best for", "Status, read 9 Dec 2026"],
        rows: [
            ["LangGraph", "Low-level orchestration framework and runtime for long-running, stateful agents, from the LangChain team", "Custom control flow, durable runs, human-in-the-loop steps", "Active; docs stress durable execution, streaming and memory"],
            ["CrewAI", "Open-source framework for teams of role-playing agents (Crews) inside structured Flows", "Fast multi-agent prototypes with clear roles and tasks", "Active"],
            ["AutoGen", "Microsoft's multi-agent conversation framework", "Learning multi-agent patterns; existing AutoGen code", "Repository archived by Microsoft on 20 Nov 2026; new users pointed to Microsoft Agent Framework"],
            ["Microsoft Agent Framework", "Microsoft's successor to AutoGen", "New agent projects in the Microsoft and Azure stack", "Active"],
            ["MCP (Model Context Protocol)", "Open protocol connecting AI apps and agents to tools and data", "Reusable tool connections across any framework", "Donated to the Agentic AI Foundation (Linux Foundation) in Dec 2025"],
        ],
    },
    p(`Sources: ${ext(LANGGRAPH, "LangGraph docs")}, ${ext(CREWAI, "CrewAI docs")}, ${ext(AUTOGEN, "microsoft/autogen on GitHub")} and ${ext(MCP, "MCP blog, Dec 2025")}, all read 9 Dec 2026.`),
    h3("Why MCP Matters"),
    p("Before MCP, every agent needed custom code for every tool. MCP instead defines one standard way for an AI app to find and call a tool server. So a CRM or database connector written once works with any compliant agent."),
    {
        type: "stats",
        cols: 2,
        items: [
            { value: "97M+", text: "monthly MCP SDK downloads when it joined the Agentic AI Foundation.", source: ext(MCP, "MCP blog, 9 Dec 2025") },
            { value: "~10,000", text: "active MCP servers at the same point.", source: ext(MCP, "MCP blog, 9 Dec 2025") },
        ],
    },
    p("Agent-to-agent protocols such as A2A then tackle the next problem: how agents from different teams hand work to each other. So expect enterprise agents to combine a framework, MCP for tools and an agent-to-agent protocol."),
    note("Learning tip", "Frameworks change fast, as AutoGen's archiving shows. So learn the patterns (state, tools, memory, handoffs, evaluation). Then you can move between frameworks in days."),
];

/* ---------- use cases ---------- */

const uses = [
    h2(H_USE, "Use cases"),
    p("Use generative AI when the job ends with content a person will check. Use an agent, however, when the job needs several steps across systems, and the path changes with what it finds."),
    {
        type: "table",
        head: ["Task", "Generative AI is enough when...", "An agent fits when..."],
        rows: [
            ["Customer support", "Drafting replies an agent reviews", "Resolving tickets end to end: look up order, refund, reply, close"],
            ["Software development", "Suggesting code in the editor", "Taking an issue, editing files, running tests and opening a pull request"],
            ["IT operations", "Summarising an incident log", "Triaging alerts, running diagnostics, restarting a service, paging a human"],
            ["Banking and insurance", "Summarising KYC documents or claims", "Checking documents against rules, requesting what is missing, routing for approval"],
            ["Marketing", "Writing ad copy and images", "Running a campaign test, reading results and reallocating budget within limits"],
            ["Research and analysis", "Summarising a report", "Searching sources, extracting figures, building a comparison and citing it"],
        ],
    },
    p(`IBM's examples follow the same split. Generative AI handles content, summaries and code. Agents, by contrast, handle requests end to end, fraud response, IT incidents and supply chain work (${ext(IBM, "IBM Think")}).`),
    h3("Five Questions Before You Build an Agent"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Can the steps be written down in advance?", html: "If yes, a workflow is cheaper and easier to test than an open-ended agent.", cross: false },
            { title: "Does the task need to change real systems?", html: "If it only needs text a person will read, then generative AI is enough.", cross: false },
            { title: "What does a wrong action cost?", html: "High-cost actions need human approval steps, whatever the framework.", cross: false },
            { title: "Can you measure success per task?", html: "Without a clear pass or fail, you cannot test or improve an agent.", cross: false },
            { title: "Is the cost per task worth it?", html: "Agents make many model calls. So price a full run before you scale it.", cross: false },
        ],
    },
    p(`Anthropic's advice is blunt. Find the simplest solution possible, and add complexity only when it pays off (${ext(ANTHROPIC, "Anthropic, Dec 2024")}).`),
    {
        type: "skillGapCta",
        title: "Could you build the agent version today?",
        text: "Our 10-minute online test checks your Python, LLM, RAG and agent skills. Then it shows how they compare with GenAI and agentic AI roles.",
        cta: "Check Your AI Skill Gap",
        formLocation: "blog_agentic_skillgap",
    },
];

/* ---------- risks ---------- */

const risks = [
    h2(H_RISK, "Risks"),
    p("Generative AI's main risk is wrong content. Agentic AI, however, adds wrong actions. Once a model can call tools, a bad output stops being a typo. Instead, it becomes a refund, a deleted record or a leaked file."),
    h3("Risks Both Share"),
    {
        type: "ul",
        items: [
            "<strong>Hallucination:</strong> confident, invented facts.",
            "<strong>Prompt injection:</strong> hidden instructions in a document, page or email that hijack the model.",
            "<strong>Data leakage:</strong> sensitive data sent to the model or exposed in its answers.",
            "<strong>Bias and IP questions:</strong> skewed outputs and unclear rights over training data and generated content.",
        ],
    },
    h3("Risks Agents Add: the OWASP Agentic Top 10"),
    p(`In December 2025, the OWASP GenAI Security Project published its first ${ext(OWASP, "Top 10 for Agentic Applications")}, aimed at systems that plan and act. Here are the ten risks, as listed in ${ext(CYCODE, "Cycode's summary")}:`),
    {
        type: "table",
        head: ["ID", "Risk", "In plain words"],
        rows: [
            ["ASI01", "Agent Goal Hijack", "An attacker redirects what the agent is trying to do"],
            ["ASI02", "Tool Misuse and Exploitation", "Legitimate tools used in harmful ways"],
            ["ASI03", "Identity and Privilege Abuse", "The agent acts with more access than it should have"],
            ["ASI04", "Agentic Supply Chain Vulnerabilities", "Compromised tools, plugins, models or MCP servers"],
            ["ASI05", "Unexpected Code Execution", "The agent runs code it should not"],
            ["ASI06", "Memory and Context Poisoning", "Bad data planted in memory steers later runs"],
            ["ASI07", "Insecure Inter-Agent Communication", "Agents trust or leak messages between each other"],
            ["ASI08", "Cascading Failures", "One agent's error spreads through a chain"],
            ["ASI09", "Human-Agent Trust Exploitation", "People approve actions they should have questioned"],
            ["ASI10", "Rogue Agents", "Agents acting outside their intended limits"],
        ],
    },
    h3("The Business Risk: Projects That Never Pay Off"),
    {
        type: "stats",
        cols: 3,
        items: [
            { value: "40%+", text: "of agentic AI projects will be cancelled by the end of 2027, Gartner predicts, citing costs, unclear value and weak risk controls.", source: ext(GARTNER, "Gartner via SD Times, Jun 2025") },
            { value: "~130", text: "of thousands of agentic AI vendors are real, by Gartner's estimate; the rest is 'agent washing'.", source: ext(GARTNER, "Gartner via SD Times, Jun 2025") },
            { value: "33%", text: "of enterprise software applications will include agentic AI by 2028, Gartner expects.", source: ext(GARTNER, "Gartner via SD Times, Jun 2025") },
        ],
    },
    p("Read together, the numbers say agents will spread, but badly scoped ones will be cut. The guard rails, though, are well known. They include least-privilege tool access, human approval for costly actions, step limits, full tracing and testing before launch."),
];

/* ---------- careers ---------- */

const careers = [
    h2("Careers: Generative AI Skills vs Agentic AI Skills", "Careers"),
    p("Generative AI roles centre on models, prompts, retrieval and evaluation. Agentic roles then add orchestration, tool integration, security and cost control. In practice, most job descriptions now ask for both under one AI engineer title."),
    {
        type: "table",
        head: ["Skill area", "Generative AI work", "Agentic AI work"],
        rows: [
            ["Core", "Prompting, LLM APIs, embeddings", "All of that, plus tool calling and control flow"],
            ["Knowledge", "RAG over documents, chunking, re-ranking", "RAG as one tool among many; memory design"],
            ["Customisation", "Fine-tuning (LoRA, QLoRA), model choice", "Choosing which steps need a bigger or smaller model"],
            ["Frameworks", "LangChain, LlamaIndex, Hugging Face", "LangGraph, CrewAI, Microsoft Agent Framework, MCP servers"],
            ["Quality", "Output evaluation, hallucination checks", "Task-success evaluation, traces, regression tests per step"],
            ["Production", "Serving, latency, token cost", "Permissions, approval steps, step limits, cost per task"],
        ],
    },
    p(`On pay, Taggd's 2026 India report puts generative AI / LLM engineers at ₹18-35 LPA mid-level and ₹35-60 LPA senior (${ext(TAGGD, "Taggd, Apr 2026")}).`),
    p("The same report also lists emerging RAG engineer roles at ₹18-50 LPA for 2026 to 2028. These are market figures, not course outcomes."),
    p(`For skills employers list, see ${a("/blogs/top-generative-ai-skills-to-get-hired", "GenAI skills that get you hired")}. For portfolio ideas, then, read ${a("/blogs/agentic-ai-projects-that-get-you-hired", "agentic AI projects that get you hired")}.`),
];

/* ---------- learn order ---------- */

const order = [
    h2("Which Should You Learn First: Generative AI or Agentic AI?", "What to learn first"),
    p("Learn generative AI first, then agents. An agent is only as good as the model calls inside it. So prompting, RAG and evaluation come before orchestration. Otherwise, you build agents that loop, stall or cost too much."),
    {
        type: "ol",
        items: [
            "<strong>Python and APIs:</strong> first, enough to call a model, parse JSON and handle errors.",
            "<strong>GenAI core:</strong> next, prompting, embeddings, RAG, then evaluation of outputs.",
            "<strong>Single agent:</strong> then one model, two or three tools, a step limit and logging.",
            "<strong>Orchestration:</strong> LangGraph or CrewAI for state, branching and multi-agent handoffs; MCP for tools.",
            "<strong>Production:</strong> finally, deployment, monitoring, guardrails, approval steps and cost control.",
        ],
    },
    p(`Our ${a("/blogs/step-by-step-generative-ai-learning-path", "generative AI learning path")} covers stages 1 and 2 in detail. Comparing training options? Then read the ${a("/blogs/best-generative-ai-agentic-ai-courses", "best generative AI and agentic AI courses")} review.`),
    {
        type: "demoCta",
        title: "See an agent built live, step by step",
        text: "Book a live demo class. A mentor first builds a GenAI feature, then the agent version. After that, a counsellor maps the learning order for your profile.",
        points: ["Live class", "Agent build walkthrough", "Learning plan for you"],
        cta: "Book a Live Demo",
        formLocation: "blog_agentic_demo",
    },
];

/* ---------- program ---------- */

const program = [
    h2("Learnbay's Generative AI and Agentic AI Program", "Learnbay program"),
    p(`The ${a(PROGRAM, "Generative AI and Agentic AI Program")} teaches in the order above. Generative AI comes first, then agents, then production. It runs 5 months with 150+ hours of live instructor-led classes, online or hybrid.`),
    {
        type: "ul",
        items: [
            "<strong>Module 1, Python for GenAI:</strong> core and advanced Python, NumPy, Pandas and charts.",
            "<strong>Module 2, Foundation for GenAI:</strong> ML, deep learning and NLP fundamentals, transformers and BERT.",
            "<strong>Module 3, Advanced Generative AI:</strong> prompting, LLMs, Hugging Face, RAG, LangChain and LlamaIndex, fine-tuning, Azure OpenAI.",
            "<strong>Module 4, Agentic AI and Automation:</strong> AutoGen, CrewAI, LangGraph, MCP, ACP and A2A, no-code agents, ethics and safety, AWS Bedrock.",
            "<strong>Module 5, LLMOps and Production Deployment:</strong> serving, RAG and agent pipelines, monitoring, cost and reliability.",
        ],
    },
    p("You build 10+ guided projects, earn IBM and Microsoft certification, and keep a 3-year Flexi Pass. The fee is ₹1,20,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. Batches are also capped at 25 seats."),
    p("Learnbay is rated 4.7 on Google, has trained 35,000+ learners since 2015 and works with 350+ hiring partners. Its learners also report a 129%* average salary hike."),
    p(`Want more depth? The ${a(MASTER, "GenAI and Agentic AI Master Program")} offers 400+ live hours. However, if you only use AI tools at work and never build them, a short GenAI tools course may be enough.`),
    note("*Salary hike", "self-reported by learners and indicative only; not a guarantee of any individual outcome."),
    {
        type: "demoCta",
        lead: "emi",
        title: "Want the exact fee and EMI for your profile?",
        text: "The program costs ₹1,20,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. So get the total and your EMI plan on a quick call.",
        points: ["No-cost EMI", "Full fee breakdown", "Total with GST"],
        cta: "Get My EMI Plan",
        formLocation: "blog_agentic_emi",
    },
];

const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "GenAI and agentic AI guides",
            items: [
                { label: "Generative AI explained", href: WHAT_GENAI },
                { label: "Agentic AI frameworks and ethics", href: WHAT_AGENTIC },
                { label: "Generative AI learning path", href: "/blogs/step-by-step-generative-ai-learning-path" },
                { label: "Agentic AI projects", href: "/blogs/agentic-ai-projects-that-get-you-hired" },
                { label: "GenAI skills to get hired", href: "/blogs/top-generative-ai-skills-to-get-hired" },
            ],
        },
        {
            title: "Related comparisons",
            items: [
                { label: "AI vs machine learning", href: "/blogs/ai-vs-machine-learning" },
                { label: "Best GenAI and agentic AI courses", href: "/blogs/best-generative-ai-agentic-ai-courses" },
                { label: "Best FDE courses in India", href: "/blogs/best-forward-deployed-engineer-courses-in-india" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Generative AI and Agentic AI Program", href: PROGRAM },
                { label: "GenAI and Agentic AI Master Program", href: MASTER },
                { label: "Forward Deployed AI Engineer Program", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            ],
        },
    ],
};

const FAQ = [
    {
        q: "What is the difference between agentic AI and generative AI?",
        a: "Generative AI creates content such as text, code or images when prompted. Agentic AI, by contrast, pursues a goal over many steps. It plans, calls tools, remembers context and acts with little supervision, usually with a generative model to reason.",
    },
    {
        q: "Is ChatGPT generative AI or agentic AI?",
        a: "At its core, ChatGPT is generative AI: it responds to prompts with content. However, features that let it browse, run code or finish tasks on its own add agentic behaviour on top of the same model.",
    },
    {
        q: "Is agentic AI better than generative AI?",
        a: "Neither is better in general. Generative AI is simpler, cheaper and easier to test for content tasks. Agentic AI, though, is worth its extra cost and risk only when a task needs several steps across real systems.",
    },
    {
        q: "Will agentic AI replace generative AI?",
        a: "No. Agents are built on generative models, so agentic AI extends generative AI instead of replacing it. Also, Gartner expects 33% of enterprise software apps to include agentic AI by 2028, still alongside generative features.",
    },
    {
        q: "What are examples of agentic AI?",
        a: "For example, a support agent resolves a ticket end to end, and a coding agent fixes an issue and opens a pull request. Similarly, an IT agent triages alerts and restarts services. A finance agent reconciles accounts and chases vendors.",
    },
    {
        q: "Which frameworks are used to build AI agents?",
        a: "LangGraph and CrewAI are widely used open-source frameworks. Microsoft archived AutoGen in November 2026, so it now points new users to Microsoft Agent Framework. MCP, meanwhile, is the common protocol linking agents to tools and data.",
    },
    {
        q: "What are the main risks of agentic AI?",
        a: "Beyond hallucination and prompt injection, agents can take wrong actions. For instance, OWASP's agentic Top 10 lists goal hijack, tool misuse, privilege abuse, memory poisoning, cascading failures and rogue agents.",
    },
    {
        q: "Should I learn generative AI or agentic AI first?",
        a: "Generative AI first. Prompting, RAG and output evaluation are the base every agent depends on. Then add one agent with a few tools. After that, move to orchestration frameworks, MCP and production guardrails.",
    },
];

const blocks = [...intro, ...diff, ...arch, ...frameworks, ...uses, ...risks, ...careers, ...order, ...program, panel];

export const article = {
    slug: SLUG,
    layout: "v2",
    // 53 characters
    title: "Agentic AI vs Generative AI: Differences, Uses, Risks",
    // 153 characters
    description: "Agentic AI vs generative AI: how an LLM call differs from an agent loop with tools, memory and planning, plus LangGraph, CrewAI, MCP, use cases and risks.",
    canonical: URL,
    ogImage: COVER,
    keywords: "agentic ai vs generative ai, generative ai vs agentic ai, difference between agentic ai and generative ai, agentic ai vs genai, ai agents vs generative ai",
    h1: "Agentic AI vs Generative AI: How They Differ and Work Together",
    h1Highlight: "Agentic AI vs Generative AI",
    eyebrow: "GenAI and agentic AI · Guide · 2027",
    category: "Generative AI, Agentic AI",
    standfirst: "One creates content when asked. The other plans, uses tools and acts until a goal is met. So we compare the two side by side: architecture, frameworks, use cases, risks, careers and the order to learn them in.",
    caption: null,
    facts: [
        { value: "40%+", label: "agentic AI projects Gartner expects to be cancelled by end-2027", href: "#risks-what-changes-when-ai-can-act" },
        { value: "97M+", label: "monthly MCP SDK downloads (Dec 2025)", href: "#agentic-ai-frameworks-langgraph-crewai-autogen-and-mcp" },
        { value: "10", label: "agent-specific risks in the OWASP Agentic Top 10", href: "#risks-what-changes-when-ai-can-act" },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-17T00:00:00+05:30",
    modified: "2026-12-17T00:00:00+05:30",
    readTime: readTime(blocks),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Generative AI and Agentic AI Program",
        meta: "5 months · 150+ live hours · IBM and Microsoft certified · ₹1,20,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 1 }],
    finalCta: {
        title: "Ready to build beyond the prompt?",
        text: "Talk to a counsellor about your role and goals. Then get a learning order, from generative AI to production agents, that fits around your job.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Agentic AI vs Generative AI",
    disclosure: "Learnbay publishes this guide. Market and pay figures come from the named sources, not from Learnbay outcomes.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Architecture", href: "#architecture-one-model-call-vs-an-agent-loop" },
        { label: "Frameworks", href: "#agentic-ai-frameworks-langgraph-crewai-autogen-and-mcp" },
        { label: "Use cases", href: "#use-cases-when-a-genai-feature-is-enough-and-when-you-need-an-agent" },
        { label: "Risks", href: "#risks-what-changes-when-ai-can-act" },
    ],
    itemList: null,
    liveLdTypes: [],
    related: ["agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "generative-ai-complete-guide", "agentic-ai-projects-that-get-you-hired"],
    next: null,
    blocks,
    leads: {
        program: "Generative AI and Agentic AI Program",
        compared: 1,
        heroTitle: "GenAI or agentic AI: which should you learn first?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My GenAI Salary & ROI",
            intent: "genai-salary-roi",
            formLocation: "blog_agentic_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the GenAI and agentic AI pay band for your experience and the course ROI.",
            title: "Get your GenAI salary band & course ROI",
        },
    },
    faq: { heading: "Agentic AI vs Generative AI: FAQs", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
