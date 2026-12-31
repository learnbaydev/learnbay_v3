const week = (n, title, topics, practice) => ({
    no: "",
    title: `Week ${n}: ${title}`,
    topics: topics.map(([a, b]) => (b ? `${a}: ${b}` : a)),
    points: topics.map(([a, b]) => ({ title: a, body: b })),
    practice,
});
const prompting = (p) => [
    week(1, "How AI models work", [
        ["How modern AI models process, predict and reason", "The evolution of AI from rule-based systems to transformers, attention, and today's multimodal, tool-using models."],
        ["Parameters, tokens and token IDs", "What they are and why they drive cost, context length and speed."],
        ["Inference and sampling controls", "Next-token prediction, temperature, top-p and top-k."],
        ["The three stages of an LLM", "Pretraining, instruction-tuning and fine-tuning, and when to choose fine-tuning or RAG."],
    ], `Run ${p.prompt} at three temperature settings and compare the answers.`),
    week(2, "Writing prompts that work", [
        ["The model landscape", "GPT, Claude, Gemini, Llama and Perplexity, apps versus LLMs, consumer and business leaders, and comparing one prompt across models."],
        ["Prompt engineering for task control", "The R-T-C-F framework (role, task, context, format), few-shot and chain-of-thought prompting."],
        ["Industry prompt frameworks", "RTF, CO-STAR, RISEN and CRISPE, plus prompting advice from OpenAI, Anthropic and Google."],
        ["The prompt control library", "Clarity, tone, accuracy, actionability, reasoning and output quality controls."],
    ]),
];
const TOKENS = ["Tokenization, embeddings and contextual memory", "Vectors, how context changes a word's meaning, similarity search and vector databases."];
const SEARCH = ["Keyword search versus meaning search", "When each one finds the right passage, and when it misses."];
const RAG = ["Retrieval-Augmented Generation (RAG)", "Connecting private data to LLMs, the RAG flow, and why answers stay grounded."];
const PREPARE = ["Preparing documents for AI", "Removing old versions, and fixing scanned pages and messy tables before the AI reads them."];
const CHUNKS = ["Chunking strategies", "Fixed-size, semantic, overlapping and recursive text splitting."];
const PIPELINE = ["LangChain, LangGraph and LangSmith", "A RAG pipeline built in Google Colab with Hugging Face embeddings, Pinecone and Groq."];
const ETHICS = ["Ethics, safety and bias mitigation in AI responses", "Safe use of company data in prompts."];
const SOURCE = ["Answers that show their source", "Pointing to the exact section, and saying \"I don't know\" when the documents have no answer."];
const EVALUATE = ["Evaluating AI outputs using qualitative and quantitative metrics"];
const documents = (p) => [
    week(3, "How AI finds the right passage", [TOKENS, SEARCH, RAG], p.find),
    week(4, "Building the document pipeline", [PREPARE, CHUNKS, PIPELINE], `Split the ${p.doc} in two ways and see which one gives the better answers.`),
    week(5, "Safe answers that you can check", [ETHICS, SOURCE, EVALUATE, ["Improving weak answers", "Clearer instructions, better chunks, or a corrected document."]], `Write 20 test questions with their correct answers, including some that the ${p.doc} cannot answer.`),
];
/** Marketing: two weeks of classes, then the project in Week 5 */
const documentsShort = (p) => [
    week(3, "How AI finds the right passage", [TOKENS, SEARCH, RAG, PREPARE], p.find),
    week(4, "Building it and checking its answers", [CHUNKS, PIPELINE, ETHICS, SOURCE, EVALUATE], `Split the ${p.doc} in two ways, then compare the answers to 20 test questions.`),
];
const voice = (p) => [
    week(7, "Designing a voice agent", [
        ["How a voice agent works", "Listening, thinking and speaking in real time, and why response delay matters."],
        ["Building a voice agent with Ultravox", "Its instructions, voice, knowledge and tools."],
        ["Designing the conversation", "Greeting, questions, guardrails, and handing over to a person."],
        ["Platform versus your own pipeline", "When to use each, and what each costs."],
    ], `Write the script for ${p.call}: the greeting, the questions, and when to hand over to a person.`),
    week(8, "Testing it on practice calls", [
        ["Testing a voice agent", "Test calls, reading transcripts, and fixing instructions."],
        ["Handling difficult calls", "Silence, background noise, interruptions, and a caller who changes the subject."],
    ]),
];
const strategy = () => [
    week(7, "Choosing AI use cases", [
        ["Breaking a team's work into tasks", "Because AI fits tasks, not whole jobs."],
        ["Where AI fits and where it does not", "Repetitive, document-based, easy-to-check work versus exact calculation and final decisions about people."],
        ["Three levels of use", "Assisting a person, automating a step, and acting as an agent."],
        ["Scoring ideas on value, effort and risk", "Picking one pilot with a clear success measure."],
    ], "Score a sample list of ten tasks on value, effort and risk, then compare your pick with the class."),
    week(7, "Readiness", [
        ["Data readiness", "Whether the information exists, is accurate, and may be used."],
        ["Process readiness", "Why a stable, written process comes before automation."],
        ["People readiness", "Who uses it, who checks the output, and who owns it."],
        ["Tools, budget and running cost"],
        ["The readiness verdict", "Go, fix first, or stop."],
    ]),
    week(8, "Regulation", [
        ["The Digital Personal Data Protection (DPDP) Act", "What it means when a team puts personal data into an AI tool, the duties that begin on 13 May 2027, and the penalties."],
        ["Sector rules", "RBI's 2026 guidance on responsible AI adoption in financial services, and how to find the rules that apply in your own sector."],
    ]),
];
const content = () => [
    week(6, "Creating images", [
        ["Multimodal AI", "Working across text, image, audio and video in one system."],
        ["Understanding diffusion and multimodal creativity", "How AI builds an image from noise, guided by your prompt."],
        ["Text-to-image generation with the P.R.O.M.P.T. framework", "Perspective, result, objects, modality and style, palette, technical specs."],
        ["Negative prompts", "Telling the model what to leave out, in ChatGPT, Gemini and Stable Diffusion tools."],
    ], "Write one product image prompt with the P.R.O.M.P.T. framework, then improve it three times."),
    week(7, "Editing images", [
        ["Image-to-image", "Style transfer, content transformation and sketch to reality from a reference image."],
        ["Inpainting", "Background replacement, clothing changes, object removal, added elements and expression changes."],
        ["Consistency across images", "Character descriptions, reference images, same-chat editing and seed numbers."],
    ], "Change the background of one product photo, and keep the product the same in three pictures."),
    week(8, "Sound, video and presentations", [
        ["Text-to-audio generation", "Text-to-speech, voice cloning and speech-to-speech, and how AI turns text into a natural voice."],
        ["Text-to-video generation", "The five-part video prompt of subject, action, setting, style, and camera and quality."],
        ["Presentations with AI", "Generating and refining a deck from a brief."],
        ["Building content workflows", "Ideation, generation, feedback and iteration."],
    ], "Turn one campaign brief into a voice-over, a short video and a short deck."),
    week(9, "Responsible brand content", [
        ["Using AI for brand assets, marketing visuals and learning design"],
        ["Applying AI ethics in synthetic media and responsible creation", "Bias and representation, copyright, harm prevention, and consent for voice cloning."],
    ]),
];
/** `from`: the module's first week */
const agents = (p, from) => [
    week(from, "Your first AI agent", [
        ["Generative AI versus agentic AI", "From answering a prompt to completing a goal."],
        ["Fundamentals of autonomous agents", "The observe-think-act loop, tools, the context window and the four types of memory."],
        ["Building your first AI agent in a no-code tool", "Its instructions, its knowledge and the actions it can take."],
    ], `Give a practice agent one small job, sorting ${p.sort}, and follow each step it takes.`),
    week(from + 1, "Safe agents and agent teams", [
        ["Task decomposition and tool calling for business workflows"],
        ["Trust and safety in agent systems", "Least privilege, human approval for irreversible actions, trust hierarchy and prompt injection."],
        ["Multi-agent reasoning", "The orchestrator, specialist subagents, and when one agent is enough."],
        ["Choosing the shape of a team", "Agents that work one after another, side by side, or under one lead agent."],
    ], `Break ${p.split} into small steps, and mark where a person must approve.`),
    week(from + 2, "Agents that work with your tools", [
        ["Hands-on multi-agent orchestration", "Building a team of agents with clear roles, hand-offs and a human approval step."],
        ["Connecting CRMs, spreadsheets and communication platforms"],
        ["AI task chaining and feedback loop automation"],
        ["Integrating AI insights into daily business processes"],
    ], `Connect a practice agent to ${p.connect}, and let it change an entry only after you approve.`),
];
const LAUNCH = [
    ["AI in production", "What goes wrong after launch, including wrong answers, slow responses, rising cost and inconsistent output."],
    ["LLMOps essentials", "Monitoring, observability and self-healing pipelines, and how LLMOps differs from MLOps and AIOps."],
    ["Defining KPIs for AI performance", "Accuracy, latency, cost and drift."],
];
const MEASURE = [
    ["Observability with logs, metrics and traces", "Using tools such as LangSmith."],
    ["Measuring correctness", "Test sets, human feedback, rule-based checks and AI evaluators."],
];
const HYBRID = ["The hybrid evaluation approach", "Rules on every reply, AI evaluation on the rest, human review on a sample."];
const RULES = [
    ["Automating alerts, testing and continuous improvement", "With retry, backup model and rollback."],
    ["Visualizing AI usage and cost with BI dashboards"],
    ["Fixing what you find", "Correcting the document, the instructions or the model, then testing again."],
    ["AI governance and compliance considerations in production"],
];
const kpis = (p) => `Choose the numbers to watch for the ${p.watch} you built in Module 2, and set a target for each.`;
const MARK = "Mark 20 sample answers by hand, then compare your marks with an AI evaluator.";
const aiops = (p) => [
    week(13, "What can go wrong after launch", LAUNCH, kpis(p)),
    week(14, "Measuring the answers", [...MEASURE, HYBRID], MARK),
    week(15, "Alerts, dashboards and rules", RULES, "Read a sample dashboard, find the day quality dropped, and decide what to fix first."),
];
const aiopsShort = (p) => [
    week(14, "Watching AI after launch", [...LAUNCH, ...MEASURE], kpis(p)),
    week(15, "Checking and fixing answers", [HYBRID, ...RULES], MARK),
];
/** each module's "Outcome", which is also its line on "What you will be able to do" */
export const OUTCOME = {
    prompting: "Understand how AI models work, and write prompts that give reliable results.",
    documents: "Confidently build and tune LLM-based assistants and foundation-model workflows using natural language.",
    voice: "Build a voice agent that handles a real business conversation and hands over to a person when it should.",
    strategy: "Identify where AI will pay off in your own team, judge whether the team is ready, and take a compliant pilot proposal to your management.",
    content: "Create consistent, high-quality visual content using GenAI tools, and judge whether it is safe to publish.",
    agents: "Build a multi-agent team that completes a real business task, with a person in control of the final step.",
    aiops: "Understand how to monitor, optimize and maintain AI solutions in real-world environments.",
};
const THIRD = {
    voice: { title: "Voice Agents", modules: voice },
    strategy: { title: "AI Strategy, Readiness & Compliance", modules: strategy },
    content: { title: "AI for Content", modules: content },
};
/** `third`: what Module 3 is. Marketing's ("content") runs four weeks, so its Modules 2 and 5 are a week shorter. The last week of
 *  Modules 2 to 5 is the module's project week. */
export function fiveModules({ third, practice: p, exercise, projects }) {
    const long = third === "content";
    const weeks = long ? ["weeks 3-5", "weeks 6-9", "weeks 10-13", "weeks 14-16"] : ["weeks 3-6", "weeks 7-8", "weeks 9-12", "weeks 13-16"];
    const own = (k) => [{ ...projects[k], week: `week ${weeks[k].match(/\d+$/)[0]}` }];
    return [
        { n: 1, title: "How AI Works and Prompting", weeks: "weeks 1-2", line: OUTCOME.prompting, modules: prompting(p), projects: [], exercise, exerciseWeek: "week 2" },
        { n: 2, title: "AI on Your Own Documents", weeks: weeks[0], line: OUTCOME.documents, modules: (long ? documentsShort : documents)(p), projects: own(0) },
        { n: 3, title: THIRD[third].title, weeks: weeks[1], line: OUTCOME[third], modules: THIRD[third].modules(p), projects: own(1) },
        { n: 4, title: "AI Agents for Your Function", weeks: weeks[2], line: OUTCOME.agents, modules: agents(p, long ? 10 : 9), projects: own(2) },
        { n: 5, title: "AIOps: Keeping AI Reliable", weeks: weeks[3], line: OUTCOME.aiops, modules: (long ? aiopsShort : aiops)(p), projects: own(3) },
    ];
}
export const fiveOutcomes = (third) => [OUTCOME.prompting, OUTCOME.documents, OUTCOME[third], OUTCOME.agents, OUTCOME.aiops];
/** the pilot brief of Managers, Banking and Finance, and Manufacturing: the same project in all three brochures; `team` is the learner's own */
export const pilotBrief = (team) => ({
    title: "AI pilot brief for your organisation",
    body: `A research project, with nothing to build. You study your own ${team} and produce a brief your management could approve. If you cannot share details of your employer, you work on a sample company case.`,
    gets: "A one-page AI pilot brief for your own team, which you present in five minutes.",
    tools: [],
    board: {
        does: [`Study your own ${team}.`, "Write a brief your management could approve.", "Can't share employer details? Work on a sample company case."],
        note: "Research project, nothing to build",
        gets: "A one-page AI pilot brief for your own team, presented in five minutes.",
    },
    detail: [
        "Step 1: List at least 10 tasks your team does and score each on value, effort and risk.",
        "Step 2: Choose one task as the pilot and define how success will be measured.",
        "Step 3: Check readiness on data, process, people and tools.",
        "Step 4: Check the rules: whether it uses personal data, and which sector rules apply.",
        "Step 5: Combine everything into a one-page brief and present it in five minutes.",
    ],
    flow: { title: "What you hand in", steps: ["Scored task list", "Pilot choice with its success measure", "Readiness checklist with a verdict", "Compliance note", "Pilot brief and presentation"] },
});
/** Module 5's project, the same in every brochure but for the assistant's name */
export const qualityReview = (name, short) => ({
    title: `Quality review of your ${name}`,
    body: `You collect the conversations people had with the ${short} you built in Module 2. Then you have a second AI act as an examiner and score every answer.`,
    gets: `A scored report showing how often your ${short} answers correctly and which questions it gets wrong.`,
    board: {
        does: [`Collect the conversations people had with the ${short} you built in Module 2.`, "Let a second AI act as the examiner."],
        gets: "A scored report: how often it answers correctly, and which questions it gets wrong.",
    },
    tools: [],
    flow: { title: "How it works", steps: [`Conversations with your ${short}`, "A second AI scores every answer", "Scored report"] },
});
/** Module 4's project: three agents that work like three colleagues, and the person who has the final step; `jobs` is what each
 *  agent does and `short` what you get, in a few words, for the project board */
export const agentTeam = (title, does, gets, team, approves, jobs, short) => ({
    title,
    body: `In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three AI agents that work like three colleagues. ${does}`,
    gets,
    board: { does: ["In a no-code tool, build one AI agent and give it one job.", "Grow it into a team of three that work like three colleagues."], gets: short },
    tools: [],
    flow: { title: "Three AI agents, and a person at the final step", steps: [...team, approves], notes: jobs },
});
