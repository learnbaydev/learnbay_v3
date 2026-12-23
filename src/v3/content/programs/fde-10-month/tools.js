import { ASSET } from "@/v3/lib/asset";
/** `file`: a name in public/images/tools (.svg unless it carries its own ending) or an absolute path */
const T = (name, file) => ({
    name,
    logo: /^(\/|https?:)/.test(file) ? file : `${ASSET}/images/tools/${file}${/\.(png|webp)$/.test(file) ? "" : ".svg"}`,
});
const L = (name, mono) => ({ name, logo: null, mono });
const MS = `${ASSET}/images/figma/logo-strip-microsoft.svg`;
export const FDE10_TOOLS = [
    { label: "Python & data", items: [T("Python", "python"), T("NumPy", "numpy"), T("pandas", "pandas"), T("Matplotlib", "matplotlib.webp"), T("Seaborn", "seaborn.webp"), T("Pydantic", "pydantic"), T("Jupyter", "jupyter")] },
    { label: "Databases & search", items: [T("PostgreSQL", "postgresql"), L("SQLAlchemy", "SA"), T("MongoDB", "mongodb"), T("Redis", "redis"), T("Elasticsearch", "elasticsearch"), L("TimescaleDB", "Ts")] },
    { label: "Code quality & workflow", items: [T("Git", "git"), T("pytest", "pytest"), L("ruff", "Ru"), L("mypy", "My"), T("Claude Code", "claude"), L("Cursor", "Cu")] },
    { label: "Backend & access", items: [T("FastAPI", "fastapi"), T("OpenAPI", "openapi"), L("Celery", "Ce"), T("Docker", "docker"), T("Azure AD", MS), L("Okta", "Ok")] },
    { label: "Frontend & demos", items: [L("React", "Re"), T("Next.js", "nextjs"), T("Streamlit", "streamlit"), T("Gradio", "gradio"), L("Figma", "Fi")] },
    { label: "Voice AI", items: [T("Whisper", "openai"), T("LiveKit", "livekit"), L("Sarvam AI", "Sa"), L("ElevenLabs", "11")] },
    { label: "ML & models", items: [T("scikit-learn", "scikitlearn"), L("BERT", "Be"), T("Hugging Face", "huggingface"), L("Unsloth", "Un"), T("vLLM", "vllm"), T("Ollama", "ollama")] },
    { label: "LLMs & image models", items: [T("OpenAI", "openai"), T("Azure OpenAI", "azure"), T("Claude", "claude"), T("Gemini", "gemini"), T("Llama", "meta"), T("Stable Diffusion", "stability"), T("Flux", "flux")] },
    { label: "RAG & vector databases", items: [T("LangChain", "langchain"), T("LlamaIndex", "llamaindex"), T("FAISS", "meta"), T("Pinecone", "pinecone.webp"), T("ChromaDB", "chroma.webp"), T("Qdrant", "qdrant"), T("pgvector", "postgresql"), T("Document Intelligence", "azure")] },
    { label: "Agents & integration", items: [T("LangGraph", "langgraph"), { ...T("AutoGen", "autogen.webp"), fill: 1 }, T("CrewAI", "crewai"), T("OpenAI Agents SDK", "openai"), T("MCP", "mcp"), T("n8n", "n8n"), T("Copilot Studio", MS), T("Bedrock Agents", "bedrock")] },
    { label: "Cloud & LLMOps", items: [T("AWS", "aws"), T("Azure", "azure"), T("AWS Bedrock", "bedrock"), T("Azure AI Foundry", "azure"), T("Google Vertex AI", "googlecloud"), T("Kubernetes", "kubernetes"), T("Helm", "helm"), T("Terraform", "terraform"), T("GitHub Actions", "githubactions")] },
    { label: "Observability & governance", items: [T("OpenTelemetry", "opentelemetry"), T("Prometheus", "prometheus"), T("Grafana", "grafana"), T("Presidio", MS), L("Guardrails AI", "GA"), T("NeMo Guardrails", "nvidia")] },
    { label: "Evals & reliability", items: [L("RAGAS", "Ra"), T("LangSmith", "langsmith"), T("Langfuse", "langfuse"), L("DeepEval", "DE"), L("Promptfoo", "Pf")] },
    { label: "Architecture", items: [L("C4", "C4"), L("Structurizr", "St"), T("draw.io", "diagramsdotnet")] },
];
