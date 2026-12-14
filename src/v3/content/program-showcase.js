import { ASSET } from "@/v3/lib/asset";
/**
 * Program hero showcase, per program (client: every program hero as high-standard as the GenAI one,
 * and it must justify the program). Each track has its own portrait in the GenAI style, the hair
 * dissolving into that track's idea in light; the orbit streams and chips run on top. Chips float around it; every chip term appears in that program's
 * own syllabus or page copy (checked against the data files, 2026-11-26).
 */
/** The GenAI artwork (AI-generated, illustrative only; see public/images/genai/MANIFEST.md). */
export const GENAI_ART = {
    src: `${ASSET}/images/genai/hero-profile-960.webp`,
    srcSet: `${ASSET}/images/genai/hero-profile-640.webp 640w, ${ASSET}/images/genai/hero-profile-960.webp 960w, ${ASSET}/images/genai/hero-profile-1254.webp 1254w`,
    alt: "",
    emitter: { x: 0.5, y: 0.25, rx: 0.17, ry: 0.08 },
    orbit: { x: 0.58, y: 0.42, r: 0.4 },
};
/** Track portraits (AI-generated in Figma, 2026-11-26, illustrative only; see public/images/tracks/MANIFEST.md).
 *  emitter / orbit are placed on each portrait's head so the streams flow into it. */
const track = (k, head) => ({
    src: `${ASSET}/images/tracks/${k}-profile-1024.webp`,
    srcSet: `${ASSET}/images/tracks/${k}-profile-640.webp 640w, ${ASSET}/images/tracks/${k}-profile-1024.webp 1024w`,
    alt: "",
    emitter: { x: head.ex, y: head.ey, rx: 0.17, ry: 0.08 },
    orbit: { x: head.ox, y: head.oy, r: 0.38 },
});
const ART = {
    cloud: track("cloud", { ex: 0.6, ey: 0.32, ox: 0.64, oy: 0.42 }), // hair dissolving into cloud volumes and network nodes
    data: track("data", { ex: 0.6, ey: 0.36, ox: 0.64, oy: 0.44 }), // data points gathering into clusters and a rising curve
    code: track("code", { ex: 0.62, ey: 0.3, ox: 0.66, oy: 0.42 }), // a tree / system-architecture structure of light
    leaders: track("leaders", { ex: 0.58, ey: 0.3, ox: 0.62, oy: 0.4 }), // a roadmap constellation converging on a goal
    analytics: track("analytics", { ex: 0.66, ey: 0.34, ox: 0.68, oy: 0.44 }), // bars and a trend line rising from the head
};
const genai = (chips) => ({ art: GENAI_ART, chips });
const scene = (k, chips) => ({ art: ART[k], chips });
export const showcases = {
    // ---- GenAI / AI engineering (artwork)
    "genai-agentic-ai-program": genai(["RAG", "LangChain", "Fine-tuning", "Hugging Face", "Vector DB", "MCP"]),
    "genai-software-developers": genai(["RAG", "LangChain", "Microservices", "Fine-tuning", "Vector DB", "MCP"]),
    "genai-agentic-ai-for-cloud-devops": genai(["AWS", "RAG", "LangChain", "Hugging Face", "Fine-tuning", "MCP"]),
    "ai-engineering-master-program": genai(["RAG", "LangChain", "Fine-tuning", "Hugging Face", "Vector DB", "MCP"]),
    // FDE: the open-brain portrait (head open to the ear, particle brain) with code streaming out into the orbit
    "forward-deployed-engineer-course": {
        // dark cinematic variant: hair dissolving into a particle brain (no seam), brain at ~(0.36, 0.22);
        // rings centred on the whole figure, passing behind it (mask)
        art: {
            ...track("fde-dark", { ex: 0.38, ey: 0.17, ox: 0.6, oy: 0.42 }),
            orbit: { x: 0.6, y: 0.42, r: 0.48 },
            // phones take an 800px file (58 KB vs 101 KB) so the hero shows in under 2.5s on 3G; 266px x 3 DPR = 800
            srcSet: `${ASSET}/images/tracks/fde-dark-profile-640.webp 640w, ${ASSET}/images/tracks/fde-dark-profile-800.webp 800w, ${ASSET}/images/tracks/fde-dark-profile-1024.webp 1024w`,
            sizes: "(min-width: 1024px) 38rem, (min-width: 640px) 100vw, 266px",
        },
        dark: true,
        mask: `${ASSET}/images/tracks/fde-dark-mask.png`,
        // client reference: a glowing geodesic globe in a sharp wireframe polyhedron, enclosing the brain
        // she is the centre: the globe is centred on her head and turns all around her
        geo: { center: { x: 0.6, y: 0.38 }, r: 0.36, outer: 1.32, face: { x: 0.85, y: 0.42, rx: 0.12, ry: 0.19 } },
        chips: ["RAG", "MCP", "LangGraph", "LLMOps"],
        code: true,
        // live hero point: "Scope, Build and Deploy AI Inside Client Systems"
        deploy: { title: "Inside client systems", steps: ["Scope", "Build", "Deploy"] },
    },
    "applied-ai-practitioner-program": genai(["RAG", "Copilot", "Prompt Engineering", "Power BI"]),
    // ---- Cloud & DevOps (servers deploying into a cloud)
    "advanced-cloud-computing-and-devops-program": scene("cloud", ["AWS", "Azure", "Kubernetes", "Terraform", "CI/CD", "MLOps"]),
    "ai-powered-cloud-devops-masters-certification": scene("cloud", ["AWS", "Azure", "Kubernetes", "Terraform", "CI/CD", "DevSecOps"]),
    "cloud-computing-and-devops-for-database-administrators": scene("cloud", ["AWS", "Azure", "Terraform", "Kubernetes", "CI/CD", "MLOps"]),
    "cloud-computing-and-devops-for-it-support-and-it-operations": scene("cloud", ["AWS", "Azure", "Linux", "Kubernetes", "CI/CD", "MLOps"]),
    "cloud-computing-and-devops-for-network-professionals": scene("cloud", ["AWS", "Azure", "Terraform", "Kubernetes", "CI/CD", "Microservices"]),
    "cloud-computing-and-devops-for-qa-and-software-test-engineers": scene("cloud", ["AWS", "Kubernetes", "Docker", "Jenkins", "CI/CD", "Azure"]),
    "cloud-computing-and-devops-for-system-administrators": scene("cloud", ["AWS", "Linux", "Terraform", "Docker", "CI/CD", "Prometheus"]),
    "aws-cloud-computing-and-devops": scene("cloud", ["AWS", "Kubernetes", "Terraform", "Docker", "Jenkins", "Ansible"]),
    "cloud-computing-and-devops-certification-program": scene("cloud", ["AWS", "Azure", "GCP", "Terraform", "CI/CD", "Kubernetes"]),
    // ---- Data science / ML (clustering point cloud)
    "data-science-and-ai-master-certification-program": scene("data", ["SQL", "Spark", "RAG", "Fine-tuning", "Statistics", "MongoDB"]),
    "data-science-genai-program": scene("data", ["Python", "SQL", "Spark", "Machine Learning", "RAG", "Vector DB"]),
    "advance-data-science-certification-courses": scene("data", ["Python", "Machine Learning", "SQL", "Power BI", "Time Series", "MongoDB"]),
    "artificial-intelligence-certification-course": scene("data", ["Python", "Machine Learning", "Deep Learning", "NLP", "Power BI", "Spark"]),
    "data-science-certification-courses": scene("data", ["Python", "Statistics", "SQL", "Machine Learning", "Tableau", "Pandas"]),
    "data-science-course-training-in-india": scene("data", ["Python", "Statistics", "Deep Learning", "Machine Learning", "SQL", "Excel"]),
    "data-science-for-bfsi-professional": scene("data", ["Python", "Machine Learning", "Time Series", "SQL", "Power BI", "NLP"]),
    "data-science-and-ai-masters-in-cs": scene("data", ["Deep Learning", "Machine Learning", "Python", "SQL", "Statistics", "Tableau"]),
    // ---- Software engineering (tree traversal + editor)
    "sde-master-program-genai-agentic-ai": scene("code", ["Data Structures", "System Design", "Microservices", "RAG", "LangChain", "Copilot"]),
    "dsa-system-design": scene("code", ["DSA", "System Design", "LLD", "HLD", "Microservices", "Git"]),
    // ---- Managers & leaders (roadmap to a goal)
    "genai-agentic-ai-managers-leaders": scene("leaders", ["Agile", "Scrum", "Project Management", "RAG", "LangChain", "Hugging Face"]),
    "data-science-ai-for-managers": scene("leaders", ["Machine Learning", "Deep Learning", "Power BI", "Python", "Statistics", "RAG"]),
    // ---- Analytics (live 3D dashboard)
    "business-analytics-certification-course": scene("analytics", ["Statistics", "Excel", "SQL", "MongoDB", "Machine Learning", "Power BI"]),
    "data-analytics-certification-course": scene("analytics", ["Python", "Statistics", "SQL", "Excel", "Power BI", "Tableau"]),
    "hr-analytics": scene("analytics", ["Tableau", "Power BI", "SQL", "Excel", "Statistics", "MongoDB"]),
    "marketing-analytics": scene("analytics", ["Tableau", "Power BI", "SQL", "Excel", "Statistics", "Machine Learning"]),
    "generative-ai-analytics-course": scene("analytics", ["Excel", "SQL", "Tableau", "RAG", "LangChain", "CrewAI"]),
};
/** accepts a bare slug or a route path (some data files store "area/slug") */
export const showcaseFor = (slug) => showcases[slug.replace(/\/$/, "").split("/").pop() ?? slug];
