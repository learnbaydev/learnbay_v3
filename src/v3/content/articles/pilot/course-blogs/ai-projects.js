import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * /blogs/ai-projects (new, 9 Dec 2026). Owns "ai projects" (6,600 a month, KD 44; Keyword Owners sheet). Siblings:
 * /blogs/data-science-projects (analysis and industry datasets), /blogs/machine-learning-projects (classic ML to
 * MLOps). The agents track here is kept short and links to /blogs/agentic-ai-projects-that-get-you-hired, which owns
 * "agentic ai projects". No project is presented as built by Learnbay learners (/student-projects, read on
 * localhost:3110 on 9 Dec 2026, lists only two test entries).
 *
 * Every dataset, benchmark, model page, API doc and framework link was opened on 9 Dec 2026 (HTTP 200, title
 * checked). GAIA and IDD need sign-up or gated access, as noted in the copy. Program facts: course-city/course-ai.ts
 * and the brief (GenAI and Agentic AI Master Program).
 */
const SLUG = "ai-projects";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/genai-and-agentic-ai-master-program";
const AI_HUB = "/datascience/india/artificial-intelligence-ai-course-training-india";
const COVER = `${ASSET}/images/blog/best-genai-agentic-courses-2027-thumb-1200.webp`;
const COVER_ALT = "A professional working with floating generative and agentic AI panels, illustrating the AI projects in this guide";
// GitHub Octoverse 2025 (published 28 Oct 2025, updated 28 Feb 2026), read 9 Dec 2026
const OCTOVERSE = "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/";
// Stack Overflow Developer Survey 2025, AI section (results published 29 Jul 2025), read 10 Dec 2026
const SO_AI = "https://survey.stackoverflow.co/2025/ai";
const HF = (path, label) => ext(`https://huggingface.co/${path}`, label);
const KG = (path, label) => ext(`https://www.kaggle.com/${path}`, label);
const BUILDS = [
    /* ---------- GenAI ---------- */
    {
        title: "Text-to-SQL Analyst With Guardrails",
        track: "GenAI",
        level: "Starter",
        brief: "Let a business user ask a database questions in plain English. The LLM writes SQL and a validator blocks anything that changes data. Then the answer comes back as a table and a sentence.",
        data: `${HF("datasets/xlangai/spider", "Spider")} on Hugging Face for training-style questions, then ${ext("https://bird-bench.github.io/", "BIRD-SQL")} for messier, real-world databases.`,
        stack: "An open instruct model from Qwen or Llama, or a hosted API; SQLite or Postgres; a read-only connection; sqlglot-style parsing to reject writes.",
        proof: "Execution accuracy on 100 held-out questions, the refusal rate for unsafe queries, and a short demo video.",
    },
    {
        title: "Support Assistant Fine-Tuned With LoRA",
        track: "GenAI",
        level: "Builder",
        brief: "Teach a small open model a company's support tone and intents with parameter-efficient fine-tuning, then prove it beats prompting alone on replies it has never seen.",
        data: `${HF("datasets/bitext/Bitext-customer-support-llm-chatbot-training-dataset", "Bitext customer support dataset")}: instruction and response pairs labelled by intent and category.`,
        stack: `${ext("https://huggingface.co/docs/peft/index", "Hugging Face PEFT")} for LoRA or QLoRA, a 7B to 8B open model, one cloud GPU or Colab.`,
        proof: "Before-and-after scores on a held-out intent set, judged by rubric, plus cost per 1,000 replies for each option.",
    },
    {
        title: "Receipt and Invoice Extraction to JSON",
        track: "GenAI",
        level: "Builder",
        brief: "Turn photos of receipts into clean JSON: merchant, items, totals, tax. Then compare a document model with a vision-language model and validate every output against a schema.",
        data: `${HF("datasets/naver-clova-ix/cord-v2", "CORD v2")} receipts with field labels; ${HF("datasets/nielsr/funsd", "FUNSD")} for scanned forms.`,
        stack: `${HF("microsoft/layoutlmv3-base", "LayoutLMv3")} or an open vision-language model; Pydantic for schema checks.`,
        proof: "Field-level F1, the share of outputs that pass the schema, and the fields that fail most often.",
    },
    {
        title: "Review-Grounded Product Copy Generator",
        track: "GenAI",
        level: "Starter",
        brief: "Write product descriptions that only say what buyers actually reported. Retrieve the product's reviews, generate copy, then check every claim against the reviews it came from.",
        data: `${HF("datasets/McAuley-Lab/Amazon-Reviews-2023", "Amazon Reviews 2023")} from the McAuley Lab: reviews and item metadata across categories.`,
        stack: "Any instruct model, an embedding model for review retrieval, a claim-checking prompt.",
        proof: "A faithfulness score (claims supported by reviews) and side-by-side samples against an ungrounded prompt.",
    },
    {
        title: "LLM-as-Judge Evaluation Harness",
        track: "GenAI",
        level: "Production",
        brief: "Every team shipping GenAI needs automatic evaluation they can trust. Build a judge prompt, then measure how often it agrees with human raters and where it is biased.",
        data: `${HF("datasets/lmsys/mt_bench_human_judgments", "MT-Bench human judgments")} from LMSYS: model answers with expert pairwise preferences.`,
        stack: "Two or three judge models, a position-swap test, Pandas for agreement statistics.",
        proof: "Agreement with humans per category, position and length bias results, and when you would not trust the judge.",
    },
    /* ---------- RAG ---------- */
    {
        title: "RBI Circulars Assistant With Citations",
        track: "RAG",
        level: "Builder",
        brief: "Answer compliance questions from Reserve Bank of India notifications, citing the circular number and date. The hard part, however, is that newer circulars supersede older ones.",
        data: `The public ${ext("https://www.rbi.org.in/Scripts/NotificationUser.aspx", "RBI notifications page")}; first collect a few hundred circulars as PDFs or HTML.`,
        stack: `Hybrid search (BM25 plus ${HF("BAAI/bge-m3", "bge-m3")} embeddings), a reranker, ${ext("https://docs.llamaindex.ai/", "LlamaIndex")} or plain Python, date-aware filtering.`,
        proof: "A 50-question test set written by you, answer accuracy, citation accuracy and how often it cites a superseded circular.",
    },
    {
        title: "Financial Filings Q&A",
        track: "RAG",
        level: "Production",
        brief: "Answer numeric questions about company filings, where the answer sits in a table on page 87. So parsing tables well matters more than the choice of LLM.",
        data: `${HF("datasets/PatronusAI/financebench", "FinanceBench")}: questions with gold answers and evidence pages from public filings.`,
        stack: "A PDF parser that keeps tables, chunking by section, a calculator tool for arithmetic.",
        proof: "Accuracy against FinanceBench answers, split by questions needing one hop and several hops.",
    },
    {
        title: "Multi-Hop Research Retriever",
        track: "RAG",
        level: "Builder",
        brief: "Some questions need two documents to answer. So break the question into steps and retrieve for each. Then show where retrieval fails instead of blaming the model.",
        data: `${HF("datasets/hotpotqa/hotpot_qa", "HotpotQA")}: multi-hop questions with supporting facts marked.`,
        stack: `Query decomposition, a reranker, ${ext("https://docs.ragas.io/", "Ragas")} for faithfulness and context recall.`,
        proof: "Recall at k for each hop, answer accuracy, and a table of failure types found by reading 30 misses.",
    },
    {
        title: "Contract Clause Finder",
        track: "RAG",
        level: "Builder",
        brief: "Legal teams search contracts for clauses such as termination, non-compete or governing law. So retrieve and highlight the exact clause span, not a paraphrase.",
        data: `${HF("datasets/theatticusproject/cuad", "CUAD")} from The Atticus Project: 510 commercial contracts with 13,000+ labels across 41 clause categories (see the ${ext("https://www.atticusprojectai.org/cuad", "CUAD project page")}).`,
        stack: "Clause-level chunking, a span extraction model or prompt, a review screen in Streamlit.",
        proof: "Precision and recall per clause type and a side panel showing the highlighted source text.",
    },
    {
        title: "Medical Literature Q&A That Can Abstain",
        track: "RAG",
        level: "Production",
        brief: "Answer research questions from PubMed abstracts with yes, no or maybe, and say “not enough evidence” when retrieval is weak. In other words, knowing when to stop is the skill.",
        data: `${HF("datasets/qiaojin/PubMedQA", "PubMedQA")}: biomedical questions with abstracts and labelled answers.`,
        stack: "A retrieval confidence score, an abstain threshold, a clear not-medical-advice notice in the app.",
        proof: "Accuracy at different abstain rates, plotted as a curve, and examples of correct abstentions.",
    },
    /* ---------- agents ---------- */
    {
        title: "Policy-Following Customer Service Agent",
        track: "Agents",
        level: "Production",
        brief: "An agent that books, changes and refunds orders through tools while obeying a written policy. In practice, real support agents fail on policy, not on language.",
        data: `${ext("https://github.com/sierra-research/tau-bench", "tau-bench")} from Sierra: simulated retail and airline tasks with tools and policies.`,
        stack: `${ext("https://www.langchain.com/langgraph", "LangGraph")} or a hand-written tool loop, function calling from any major API.`,
        proof: "Task pass rate over repeated runs, the policy violations you logged, and one annotated trace.",
    },
    {
        title: "Issue-Fixing Coding Agent",
        track: "Agents",
        level: "Production",
        brief: "Point an agent at a real GitHub issue and a repository, and let it edit code. Then count how many issues end with the project's tests passing.",
        data: `${HF("datasets/princeton-nlp/SWE-bench_Lite", "SWE-bench Lite")}: real Python issues with test-verified fixes.`,
        stack: "A sandboxed container, file and shell tools, a step budget, cost logging per issue.",
        proof: "Resolved rate on a fixed subset, average cost and steps per issue, and two failure post-mortems.",
    },
    {
        title: "MCP Server for Your Own Data",
        track: "Agents",
        level: "Builder",
        brief: "Expose a database or internal API to any MCP-compatible assistant. Then define tools with clear schemas, add authentication and log every call.",
        data: `The ${ext("https://modelcontextprotocol.io/", "Model Context Protocol")} specification, plus any dataset you have already used, such as Spider's SQLite databases.`,
        stack: "An official MCP SDK in Python or TypeScript, read-only scopes, structured logs.",
        proof: "The tool list with schemas, an auth note, and a recording of an assistant using your server.",
    },
    {
        title: "Constraint-Aware Travel Planner",
        track: "Agents",
        level: "Builder",
        brief: "Plan a multi-day trip that respects budget, dates and preferences. Most agents produce a plausible plan that quietly breaks one constraint, so check every one.",
        data: `${HF("datasets/osunlp/TravelPlanner", "TravelPlanner")} from OSU NLP: planning queries with hard and common-sense constraints.`,
        stack: "A planner and a checker step, tool calls for search, a constraint validator in code.",
        proof: "Constraint pass rates before and after adding the checker step.",
    },
    {
        title: "Web Research Agent on GAIA",
        track: "Agents",
        level: "Production",
        brief: "Answer questions that need browsing, file reading and arithmetic. GAIA's answers are short and exact, so scoring is honest and partial credit does not exist.",
        data: `${HF("datasets/gaia-benchmark/GAIA", "GAIA")} on Hugging Face (gated: accept the dataset terms to download).`,
        stack: "Search and fetch tools, a code tool for maths, tracing for every step.",
        proof: "Accuracy by GAIA level and a trace viewer link. Also keep the test answers out of your public repository.",
    },
    /* ---------- vision ---------- */
    {
        title: "Crop Disease Detector for Field Photos",
        track: "Vision",
        level: "Starter",
        brief: "Classify leaf diseases from photos, then test on pictures taken in a real field. Lab images on plain backgrounds flatter every model, so the field test is the project.",
        data: `${KG("datasets/abdallahalidev/plantvillage-dataset", "PlantVillage Dataset")} on Kaggle, plus 50 to 100 field photos you label yourself.`,
        stack: "Transfer learning with a pretrained CNN or ViT, Grad-CAM, export to ONNX or TFLite for phones.",
        proof: "Accuracy on lab images against field photos, Grad-CAM overlays, and model size and speed on a phone.",
    },
    {
        title: "Industrial Visual Anomaly Detection",
        track: "Vision",
        level: "Builder",
        brief: "Factories rarely have many photos of defects. So train only on good parts and flag anything that looks different, with a heatmap showing where.",
        data: `${ext("https://www.mvtec.com/company/research/datasets/mvtec-ad", "MVTec AD")}: 15 object and texture categories with pixel-level defect masks (non-commercial licence).`,
        stack: "PatchCore or a similar feature-memory method, an anomaly library, OpenCV.",
        proof: "Image and pixel AUROC per category and a grid of heatmaps on real defects.",
    },
    {
        title: "PCB Defect Detection With YOLO",
        track: "Vision",
        level: "Starter",
        brief: "Find missing holes, shorts and spurs on printed circuit boards with an object detector. Then check it runs fast enough for an inspection line on a CPU.",
        data: `${KG("datasets/akhatova/pcb-defects", "PCB Defects")} on Kaggle, or ${HF("datasets/keremberke/pcb-defect-segmentation", "a PCB defect segmentation set")} on Hugging Face.`,
        stack: `${ext("https://docs.ultralytics.com/", "Ultralytics YOLO")}, data augmentation, ONNX Runtime for CPU timing.`,
        proof: "mAP at 0.5 by defect type, frames per second on a laptop CPU, and missed-defect examples.",
    },
    {
        title: "Indian Road Scene Segmentation",
        track: "Vision",
        level: "Production",
        brief: "Most driving datasets come from orderly roads. Indian roads, however, have autorickshaws, cattle and unmarked lanes. So segment them and compare with a model trained elsewhere.",
        data: `${ext("https://idd.insaan.iiit.ac.in/", "India Driving Dataset (IDD)")} from IIIT Hyderabad; registration is needed to download.`,
        stack: "A segmentation model such as SegFormer or DeepLab, mixed-precision training on one GPU.",
        proof: "Per-class IoU, with the classes unique to Indian roads called out, and a short video of predictions.",
    },
    {
        title: "Chest X-Ray Pneumonia Screen",
        track: "Vision",
        level: "Builder",
        brief: "Classify chest X-rays as normal or pneumonia, then do what most notebooks skip: split by patient, calibrate scores and report sensitivity at a fixed specificity.",
        data: `${KG("datasets/paultimothymooney/chest-xray-pneumonia", "Chest X-Ray Images (Pneumonia)")} on Kaggle.`,
        stack: "A pretrained CNN, patient-level splits, temperature scaling, Grad-CAM.",
        proof: "Sensitivity and specificity with intervals, a calibration plot, and a clear note that it is not a diagnostic device.",
    },
    /* ---------- NLP and speech ---------- */
    {
        title: "Sentiment Across Indian Languages",
        track: "NLP and speech",
        level: "Starter",
        brief: "Build one sentiment model for product reviews in several Indian languages and find which languages it handles worst. In practice, multilingual models are rarely equal across scripts.",
        data: `${HF("datasets/ai4bharat/IndicSentiment", "IndicSentiment")} from AI4Bharat: parallel product reviews across Indian languages.`,
        stack: "A multilingual encoder fine-tuned with Transformers, or an LLM with few-shot prompts as a comparison.",
        proof: "F1 per language in one chart and the cost of the LLM option against the fine-tuned one.",
    },
    {
        title: "English-to-Indic Translation Quality Study",
        track: "NLP and speech",
        level: "Builder",
        brief: "Compare a specialist Indic translation model with a general LLM on the same sentences. Then find where each breaks: names, numbers, idioms or long sentences.",
        data: `${HF("datasets/ai4bharat/samanantar", "Samanantar")} parallel corpus, with ${ext("https://github.com/AI4Bharat/IndicTrans2", "IndicTrans2")} as the specialist model.`,
        stack: "chrF and BLEU scoring, a small human review with native speakers.",
        proof: "Automatic scores by language, human ratings on 50 sentences, and a table of error types.",
    },
    {
        title: "Indic Speech-to-Text Benchmark",
        track: "NLP and speech",
        level: "Builder",
        brief: "Measure how well open speech models transcribe Indian languages, then fine-tune one for a single language and report the word error rate gain.",
        data: `${HF("datasets/ai4bharat/kathbath", "Kathbath")} from AI4Bharat: 1,684 hours of human-labelled speech across 12 Indian languages.`,
        stack: `${HF("openai/whisper-large-v3", "Whisper large-v3")} as the baseline, Transformers for fine-tuning, jiwer for WER.`,
        proof: "WER per language before and after fine-tuning, and audio samples with both transcripts.",
    },
    {
        title: "Toxic Comment Moderation With a Bias Check",
        track: "NLP and speech",
        level: "Starter",
        brief: "Flag toxic comments across six labels, then test whether harmless sentences that mention an identity group get flagged unfairly.",
        data: `${KG("competitions/jigsaw-toxic-comment-classification-challenge", "Toxic Comment Classification Challenge")} on Kaggle.`,
        stack: "A TF-IDF baseline, a fine-tuned transformer, a hand-written identity-term test set.",
        proof: "Precision and recall per label and the false-positive rate on your identity test sentences.",
    },
    {
        title: "Resume-to-Job Matcher",
        track: "NLP and speech",
        level: "Builder",
        brief: "First, remove names and other details that should not affect a decision. Then rank resumes against a job description with embeddings and a reranker.",
        data: `${KG("datasets/snehaanbhawal/resume-dataset", "Resume Dataset")} on Kaggle, with job descriptions you write or collect.`,
        stack: `${HF("sentence-transformers/all-MiniLM-L6-v2", "all-MiniLM-L6-v2")} or bge-m3 embeddings, a cross-encoder reranker, PII masking.`,
        proof: "Ranking quality on 100 labelled pairs and a written note on fairness risks and what you masked.",
    },
];
const TRACKS = [
    {
        track: "GenAI",
        h: "Generative AI Projects (1-5)",
        toc: "Generative AI",
        answer: "Generative AI projects should do one job reliably: write SQL, extract fields, draft grounded copy or judge outputs. So each one here ends with a measured score, not just a chat screen.",
    },
    {
        track: "RAG",
        h: "RAG Projects (6-10)",
        toc: "RAG",
        answer: "Retrieval-augmented generation answers questions from your documents with citations. The projects below test the parts that break in practice: tables, multi-hop questions, superseded documents and knowing when to abstain.",
    },
    {
        track: "Agents",
        h: "AI Agent Projects (11-15)",
        toc: "Agents",
        answer: "Agent projects let a model call tools over several steps. Build them against a benchmark with fixed tasks, so you can report a pass rate instead of a demo that worked once.",
    },
    {
        track: "Vision",
        h: "Computer Vision Projects (16-20)",
        toc: "Computer vision",
        answer: "Computer vision projects stand out when they leave the clean benchmark: field photos, factory parts, Indian roads, patient-level splits. So each one names the real-world test it needs to pass.",
    },
    {
        track: "NLP and speech",
        h: "NLP and Speech Projects (21-25)",
        toc: "NLP and speech",
        answer: "NLP and speech projects carry extra weight in India, where users write and speak in many languages. So several here use AI4Bharat's open Indian-language data and models.",
    },
];
const n = (b) => BUILDS.indexOf(b) + 1;
const head = (b) => `${n(b)}. ${b.title}`;
const anchor = (b) => `#${slug(head(b))}`;
function buildBlocks(b) {
    return [
        h3(head(b)),
        p(`<strong>${b.track} · ${b.level} level.</strong> ${b.brief}`),
        {
            type: "ul",
            items: [`<strong>Data or API:</strong> ${b.data}`, `<strong>Model and stack:</strong> ${b.stack}`, `<strong>Proof to ship:</strong> ${b.proof}`],
        },
    ];
}
const trackBlocks = (i) => [h2(TRACKS[i].h, TRACKS[i].toc), quick(TRACKS[i].answer), ...BUILDS.filter((b) => b.track === TRACKS[i].track).flatMap(buildBlocks)];
/* ---------- body ---------- */
const H_WHAT = "What Makes AI Projects Worth Building in 2027";
const H_STACK = "The Starter Stack: Open Models, APIs and Frameworks";
const H_LEVEL = "AI Projects by Level: Where to Start";
const H_SHIP = "Shipping an AI Project: Evals, Cost, Latency and Safety";
const H_RECRUIT = "How Recruiters Judge AI Projects";
const intro = [
    quick("Good AI projects solve a narrow task with a real dataset or API and prove it with an evaluation: accuracy, cost per request and failure cases. This guide gives 25 across generative AI, RAG, agents, computer vision and NLP, each with linked data, an open model or API to start from, and what to ship."),
    {
        type: "table",
        head: ["Track", "Projects", "Start with", "Metric to report"],
        rows: [
            ["Generative AI", "1-5", "An open instruct model or a hosted LLM API", "Task accuracy, schema pass rate, cost"],
            ["RAG", "6-10", "Embeddings, a reranker, your documents", "Answer and citation accuracy, recall at k"],
            ["Agents", "11-15", "Function calling and a tool loop", "Task pass rate, policy violations, cost per task"],
            ["Computer vision", "16-20", "A pretrained CNN, ViT or YOLO", "mAP, IoU, AUROC, speed on CPU"],
            ["NLP and speech", "21-25", "Multilingual encoders, Whisper, IndicTrans2", "F1, chrF, WER by language"],
        ],
        caption: "Quick facts: the 25 AI projects in this guide by track. Every linked dataset and tool was checked on 9 Dec 2026.",
    },
    p("A chatbot wrapped around an API was impressive in 2023. Today, anyone can build one in an afternoon, so it proves very little on its own."),
    p(`What still stands out is evidence: a test set you wrote, a number you measured and a failure you explained. GitHub's ${ext(OCTOVERSE, "Octoverse 2025")} counts more than 4.3 million AI-related repositories, so that evidence is what separates yours.`),
    p(`The same report finds more than 1.1 million public repositories now use an LLM SDK (${ext(OCTOVERSE, "GitHub Octoverse, Oct 2025")}). So the field is crowded with LLM apps.`),
    p(`Trust is the gap you can fill. In the 2025 Stack Overflow Developer Survey, 84% of respondents use or plan to use AI tools. Yet 46% distrust the accuracy of those tools (${ext(SO_AI, "Stack Overflow, Jul 2025")}). An evaluation table answers that doubt.`),
    {
        type: "chips",
        label: "Jump to a track",
        items: TRACKS.map((t) => ({ label: t.toc, href: `#${slug(t.h)}` })),
    },
];
const what = [
    h2(H_WHAT, "What makes them count"),
    p("AI projects are worth building when they handle a messy input, call a model for a defined job and measure the result. In short, four properties separate portfolio projects from demos."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "A narrow job.", html: "“Extract totals from receipts” can be scored. But “an AI assistant” cannot.", cross: false },
            { title: "A test set you own.", html: "Even 50 hand-checked examples turn opinions into numbers.", cross: false },
            { title: "Cost and latency.", html: "Rupees per 1,000 requests and seconds per answer, measured, not guessed.", cross: false },
            { title: "Failure analysis.", html: "Read the misses, group them and say what you would fix next.", cross: false },
        ],
    },
    p(`How is this list different? ${a("/blogs/data-science-projects", "Data science project ideas")} answer business questions with tabular data. The ${a("/blogs/machine-learning-projects", "machine learning project list")} goes deep on classic algorithms and MLOps. This page, however, is about building with foundation models, vision and language.`),
];
const stack = [
    h2(H_STACK, "Starter stack"),
    p("You can build every project here with open models, or swap in a hosted API. Starting open teaches you what happens under the hood; an API, however, gets you to a demo faster."),
    {
        type: "table",
        head: ["Need", "Open option", "Hosted option"],
        rows: [
            [
                "LLM",
                `${ext("https://huggingface.co/meta-llama", "Llama")}, ${ext("https://huggingface.co/Qwen", "Qwen")}, ${ext("https://huggingface.co/mistralai", "Mistral")} or ${ext("https://huggingface.co/google", "Gemma")} models on Hugging Face`,
                `${ext("https://platform.openai.com/docs/overview", "OpenAI API")}, ${ext("https://docs.anthropic.com/", "Claude API")}, ${ext("https://ai.google.dev/gemini-api/docs", "Gemini API")}`,
            ],
            ["Embeddings", `${ext("https://huggingface.co/BAAI/bge-m3", "bge-m3")} (multilingual), ${ext("https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2", "all-MiniLM-L6-v2")} (small and fast)`, "Embedding endpoints from the same API providers"],
            ["RAG and agent frameworks", `${ext("https://docs.llamaindex.ai/", "LlamaIndex")}, ${ext("https://www.langchain.com/langgraph", "LangGraph")}, the ${ext("https://modelcontextprotocol.io/", "Model Context Protocol")}`, "Managed agent and vector-search services on the major clouds"],
            ["Fine-tuning", `${ext("https://huggingface.co/docs/peft/index", "PEFT")} for LoRA and QLoRA`, "Fine-tuning endpoints offered by API providers"],
            ["Evaluation", `${ext("https://docs.ragas.io/", "Ragas")} for RAG, your own judge prompts and test sets`, "The same tools, pointed at API outputs"],
            ["Vision", `${ext("https://docs.ultralytics.com/", "Ultralytics YOLO")}, pretrained CNNs and ViTs`, "Vision-capable multimodal APIs"],
            ["Speech and Indian languages", `${ext("https://huggingface.co/openai/whisper-large-v3", "Whisper large-v3")}, ${ext("https://github.com/AI4Bharat/IndicTrans2", "IndicTrans2")}, ${ext("https://huggingface.co/sarvamai", "Sarvam AI models")}`, "Speech and translation APIs"],
        ],
        caption: "Every model, API and framework page linked here was opened on 9 Dec 2026. Check each model's licence before commercial use.",
    },
    note("Budget tip", "A 7B to 8B open model quantised to 4 bits runs on one consumer GPU or a cloud notebook. Also keep a log of API spend per project; it becomes a line in your README."),
];
const afterGenai = {
    type: "demoCta",
    title: "Want feedback on your first GenAI build?",
    text: "Book a live demo of the GenAI and Agentic AI Master Program and see how mentors review RAG, agent and fine-tuning projects.",
    points: ["400+ live hours", "Mentor code reviews", "AI Co-Lab startup projects"],
    cta: "Book a Live Demo",
    formLocation: "blog_ai_projects_demo",
};
const afterAgents = {
    type: "skillGapCta",
    title: "Ready for agents, or still on prompts?",
    text: "Take a 10-minute online test to see where your Python, LLM, RAG and agent skills stand against an AI engineer role.",
    cta: "Check Your AI Skill Gap",
    formLocation: "blog_ai_projects_skillgap",
};
const level = [
    h2(H_LEVEL, "By level"),
    p("Start where your skills are today. Starter projects need Python and API calls; Builder projects then add retrieval, training or evaluation; Production projects add scale, safety and benchmarks."),
    {
        type: "table",
        head: ["Level", "Projects", "You need first", "Time at 8-10 hrs a week"],
        rows: [
            ["Starter", BUILDS.filter((b) => b.level === "Starter").map((b) => a(anchor(b), String(n(b)))).join(", "), "Python, REST APIs, basic prompting, one ML course", "1-2 weeks"],
            ["Builder", BUILDS.filter((b) => b.level === "Builder").map((b) => a(anchor(b), String(n(b)))).join(", "), "Embeddings, PyTorch basics, writing test sets", "2-4 weeks"],
            ["Production", BUILDS.filter((b) => b.level === "Production").map((b) => a(anchor(b), String(n(b)))).join(", "), "Docker, tracing, cost tracking, benchmark discipline", "4-6 weeks"],
        ],
    },
    p("A sensible first portfolio: one Starter project to show range, one Builder project in RAG and one Production project in your target domain. In short, three finished projects with evaluations beat ten notebooks."),
];
const ship = [
    h2(H_SHIP, "Shipping checklist"),
    p("An AI project is shipped when someone else can run it, see its numbers and understand its limits. So run through this list before you share the link."),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Evaluation set.", html: "Held out from anything you tuned on, with the scoring script in the repository.", cross: false },
            { title: "Baseline.", html: "A simpler approach scored the same way: keyword search, a small model or a plain prompt.", cross: false },
            { title: "Cost and latency table.", html: "Per request, for each model you tried, with the hardware or API named.", cross: false },
            { title: "Guardrails.", html: "Input checks, output schema validation, prompt-injection tests for anything that reads external text.", cross: false },
            { title: "Tracing.", html: "Logs of prompts, retrieved chunks and tool calls, so a reviewer can follow one answer end to end.", cross: false },
            { title: "A running demo.", html: "A Streamlit or Gradio app, a FastAPI endpoint, or a two-minute screen recording.", cross: false },
            { title: "A model card.", html: "What it is for, what it is not for, the data it saw and known failure modes.", cross: false },
        ],
    },
    p("Keep secrets out of the repository. Instead, load API keys from environment variables, add a sample .env file without values, and never commit a key, even briefly."),
];
const recruit = [
    h2(H_RECRUIT, "How recruiters judge"),
    p("Recruiters and AI leads open three things: the demo, the evaluation table and one trace. Then, if those convince them, they read the code. But if they cannot find them, they move on."),
    {
        type: "table",
        head: ["What they look for", "What convinces them", "What loses them"],
        rows: [
            ["Problem choice", "A narrow task with a named user", "“An AI assistant for everything”"],
            ["Evidence", "A test set, scores and a baseline", "Screenshots of one good answer"],
            ["Engineering", "Clean repo, config, tracing, tests", "One giant notebook with keys in it"],
            ["Judgement", "Trade-offs between models, cost and latency explained", "The largest model used everywhere without a reason"],
            ["Honesty", "Failure cases and limits written up", "Claims of near-perfect accuracy"],
        ],
    },
    h3("Turning an AI Project Into a Resume Line"),
    p("Lead with the task and the measured result, then the stack: “Built a RAG assistant over 300 RBI circulars; [your accuracy]% citation accuracy on a 50-question test set; hybrid search, reranker, FastAPI.” Fill the brackets with what you measured."),
    p("In interviews, expect to defend each choice: why that chunk size, why that model, what happens when retrieval returns nothing. So practise explaining one trace from input to answer."),
];
const learnbay = [
    h2("Building AI Projects With Mentors at Learnbay", "Learn with mentors"),
    p(`Want structured review while you build? Learnbay's ${a(PROGRAM, "GenAI and Agentic AI Master Program")} (Learnbay + IIT Patna + IBM) is designed around project work in generative AI, RAG and agents. It is built for working professionals.`),
    p("So what does it add to building alone? The table answers with program facts only, set against self-study with this guide."),
    {
        type: "table",
        head: ["What you get", "Self-study with this guide", "Learnbay + IIT Patna + IBM: GenAI and Agentic AI Master Program"],
        rows: [
            ["Duration and teaching", "Your own pace, from docs and videos", "9 months, 400+ live hours of mentor-led classes; 25 seats per batch"],
            ["Projects", "The 25 builds above, reviewed only if you find a reviewer", "Domain projects and a capstone, with mentor code reviews"],
            ["Startup problems", "Rare", "AI Co-Lab problem statements from 30+ AI startups"],
            ["Certificates", "None, or a platform badge", "IBM, Microsoft, IIT Patna (Applied AI course completion certification) and a capstone project certificate"],
            ["Placement support", "Your own applications", "Portfolio review, resume rebuild, mock interviews, referrals to 350+ hiring partners and assured AI job interviews, for 1 year after the course"],
            ["Fee", "API and GPU spend only", "₹1,59,000 + GST, with no-cost EMI from ₹7,999 a month"],
            ["Access", "Open-ended", "3-year Flexi Pass"],
        ],
        caption: "Program facts from the program page and Learnbay's AI course pages, read 10 Dec 2026. No course can guarantee a job. The self-study column describes building alone, not a named provider.",
    },
    p("At ₹1,59,000 + GST for 400+ live hours, the fee works out to under ₹400 per live hour before GST."),
    p(`Through ${a("/ai-co-lab", "AI Co-Lab")}, learners take live case studies and problem statements from 30+ AI startups, with 1:1 code reviews from founders and mentors. Learners can then publish finished work on ${a("https://student-projects.lbayms.in/", "Learnbay Projects")}.`),
    p("Learnbay has trained 35,000+ learners since 2015, holds a 4.7 rating on Google and works with 350+ hiring partners. Learners also report a 129%* average salary hike."),
    note("*Salary hike", "self-reported by learners and indicative only; not a promised result."),
    p("Who should skip it? If you already ship LLM features at work and get code reviews there, the 25 builds above may be enough. However, the program fits if you want live classes, reviewed projects and placement support together."),
    p(`Still comparing? See the ${a(AI_HUB, "AI course in India")} page, the ${a("/genai-agentic-ai-program", "GenAI and Agentic AI Program")} or the ${a("/ai-engineering-master-program", "AI Engineering Master Program")}.`),
    {
        type: "demoCta",
        title: "Want a project plan built around your current role?",
        text: "In a live demo, a counsellor maps these 25 projects to the program's modules and to the AI roles you are aiming for.",
        points: ["400+ live hours", "IBM, Microsoft and IIT Patna certification", "No-cost EMI from ₹7,999 a month"],
        cta: "Book a Live Demo",
        formLocation: "blog_ai_projects_program",
    },
];
const next = [
    h2("Where to Go After These AI Projects", "Next steps"),
    p(`Agents, though, deserve a portfolio of their own. Our ${a("/blogs/agentic-ai-projects-that-get-you-hired", "guide to agentic AI projects that get you hired")} covers agent portfolio structure and a 90-day plan in depth.`),
    p(`Next, plan the learning order with ${a("/blogs/how-to-become-an-ai-engineer", "how to become an AI engineer")}, check pay bands in the ${a("/blogs/ai-engineer-salary-in-india", "AI engineer salary guide")}, and compare costs in ${a("/blogs/ai-course-fees-in-india", "AI course fees in India")}.`),
    p(`Need stronger foundations first? Work through the ${a("/blogs/machine-learning-projects", "classic ML builds from regression to deployment")} or the ${a("/blogs/data-science-projects", "35 industry data science projects")}, then return here.`),
];
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Project guides",
            items: [
                { label: "Data Science Projects", href: "/blogs/data-science-projects" },
                { label: "Machine Learning Projects", href: "/blogs/machine-learning-projects" },
                { label: "Agentic AI Projects That Get You Hired", href: "/blogs/agentic-ai-projects-that-get-you-hired" },
                { label: "Learnbay Projects", href: "https://student-projects.lbayms.in/", external: true },
            ],
        },
        {
            title: "AI career guides",
            items: [
                { label: "How to Become an AI Engineer", href: "/blogs/how-to-become-an-ai-engineer" },
                { label: "AI Engineer Salary in India", href: "/blogs/ai-engineer-salary-in-india" },
                { label: "AI Course Fees in India", href: "/blogs/ai-course-fees-in-india" },
                { label: "Agentic AI vs Generative AI", href: "/blogs/agentic-ai-vs-generative-ai" },
                { label: "Generative AI Learning Path", href: "/blogs/step-by-step-generative-ai-learning-path" },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI and Agentic AI Master Program", href: PROGRAM },
                { label: "AI Course in India", href: AI_HUB },
                { label: "AI Co-Lab", href: "/ai-co-lab" },
            ],
        },
    ],
};
const body = [
    ...intro,
    ...what,
    ...stack,
    ...trackBlocks(0),
    afterGenai,
    ...trackBlocks(1),
    ...trackBlocks(2),
    afterAgents,
    ...trackBlocks(3),
    ...trackBlocks(4),
    ...level,
    ...ship,
    ...recruit,
    ...learnbay,
    ...next,
    panel,
];
if (BUILDS.length !== 25)
    throw new Error("ai-projects: the copy says 25 projects");
/* ---------- FAQ (People Also Ask, 9 Dec 2026) ---------- */
const FAQ = [
    {
        q: "What are some good AI projects for beginners?",
        a: "Pick a narrow task you can score, for example text-to-SQL on Spider, crop disease detection on PlantVillage, PCB defect detection with YOLO, or Indian-language sentiment on IndicSentiment. Each takes Python, a pretrained model or API, and one to two weeks.",
    },
    {
        q: "Which AI projects look best on a resume in 2027?",
        a: "Projects that show evaluation and production thinking: RAG with citation accuracy, an agent scored on a benchmark such as tau-bench, a fine-tuned model compared with prompting, or vision that works on real-world photos. Above all, include the measured result.",
    },
    {
        q: "Do I need a GPU to build AI projects?",
        a: "Not for most. API-based GenAI, RAG and agent projects run on a laptop. However, fine-tuning, vision and speech training need a GPU, which a cloud notebook rents by the hour.",
    },
    {
        q: "Where can I find datasets for AI projects?",
        a: "Hugging Face Datasets for language, speech and multimodal data; Kaggle for vision and classic competitions; AI4Bharat for Indian languages; public sources such as RBI notifications for RAG. Also, benchmarks like SWE-bench and tau-bench suit agents.",
    },
    {
        q: "Should I use open-source models or paid APIs?",
        a: "Compare both in at least one project on accuracy, cost and latency. Open models such as Llama, Qwen or Gemma show you can host and tune; APIs show you ship fast. In fact, the comparison itself impresses reviewers.",
    },
    {
        q: "What is the difference between AI projects and machine learning projects?",
        a: "Machine learning projects usually train models on tabular or time series data with algorithms such as gradient boosting. In contrast, AI projects in today's usage build on foundation models: LLMs, RAG, agents, vision and speech. Still, many careers need both.",
    },
    {
        q: "How long does it take to build an AI project?",
        a: "At 8 to 10 hours a week: one to two weeks for a Starter project, two to four for a Builder project and four to six for a Production project with benchmarks, tracing and a demo.",
    },
    {
        q: "How do I show an AI project to recruiters?",
        a: "Give them a live demo or a two-minute video, an evaluation table against a baseline, one annotated trace and a clean repository with a model card. Then lead your resume line with the measured result.",
    },
];
const itemList = {
    "@type": "ItemList",
    "@id": `${URL}#projects`,
    name: "25 AI Projects With Real Data and Open Models",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: BUILDS.length,
    itemListElement: BUILDS.map((b) => ({ "@type": "ListItem", position: n(b), name: b.title, url: `${URL}${anchor(b)}` })),
};
const programLinks = JSON.stringify(body).split(`${PROGRAM}\\"`).length - 1;
export const article = {
    slug: SLUG,
    layout: "v2",
    // 53 characters
    title: "AI Projects: 25 Builds With Real Data and Open Models",
    description: "25 AI projects across GenAI, RAG, agents, computer vision and NLP, each with a real dataset or API, an open model to start from and the proof to ship.",
    canonical: URL,
    ogImage: COVER,
    keywords: "ai projects",
    h1: "AI Projects for 2027: 25 GenAI, RAG, Agent, Vision and NLP Builds",
    h1Highlight: "25 GenAI, RAG, Agent, Vision and NLP Builds",
    eyebrow: "AI · Projects · 2027",
    category: "AI careers, Projects",
    standfirst: "Twenty-five AI projects in five tracks, each with linked data or an API, an open model or hosted API to start from, and the evaluation to publish. Then: the starter stack, a shipping checklist and how recruiters judge AI work.",
    caption: null,
    facts: [
        { value: "25", label: "AI projects with linked data, benchmarks or APIs", href: `#${slug(TRACKS[0].h)}` },
        { value: "5", label: "tracks: GenAI, RAG, agents, vision, NLP", href: `#${slug(H_STACK)}` },
        { value: "7", label: "checks before you ship an AI project", href: `#${slug(H_SHIP)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-17T00:00:00+05:30",
    modified: "2026-12-17T00:00:00+05:30",
    readTime: readTime(body),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "GenAI and Agentic AI Master Program",
        meta: "9 months · 400+ live hours · IBM, Microsoft and IIT Patna certification · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: programLinks }],
    finalCta: {
        title: "Not sure which AI project fits your background?",
        text: "Tell a counsellor what you work on today. You get two or three projects to start with and how the program's mentors would review them.",
        primaryCta: "Talk to a counsellor",
    },
    breadcrumbName: "AI Projects",
    disclosure: "Learnbay publishes this guide. The projects are ideas for you to build; none is presented as work by Learnbay learners.",
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Starter stack", href: `#${slug(H_STACK)}` },
        { label: "RAG", href: `#${slug(TRACKS[1].h)}` },
        { label: "Vision", href: `#${slug(TRACKS[3].h)}` },
        { label: "Shipping checklist", href: `#${slug(H_SHIP)}` },
    ],
    itemList,
    liveLdTypes: [],
    related: ["agentic-ai-projects-that-get-you-hired", "step-by-step-generative-ai-learning-path", "top-generative-ai-skills-to-get-hired"],
    next: null,
    blocks: body,
    leads: {
        program: "GenAI and Agentic AI Master Program",
        compared: 1,
        heroTitle: "Want help choosing your first AI project?",
        emiLead: "A counsellor calls you with the fee broken down in full and a no-cost EMI plan from ₹7,999 a month.",
        roi: {
            submit: "Get My AI Salary & ROI",
            intent: "ai-salary-roi",
            formLocation: "blog_ai_projects_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI salary band for your experience and the course ROI.",
            title: "Get your AI salary band and course ROI",
        },
    },
    faq: { heading: "AI Projects: Your Questions Answered", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
