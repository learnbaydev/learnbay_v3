
const s = (name, icon) => ({ name, icon });

/** Home and pages without a program: the original story. */
export const defaultJump = {
    from: "IT Support / Non-tech role",
    to: "Data Scientist",
    skills: [s("Python", "code"), s("SQL", "database"), s("Machine Learning", "brain"), s("GenAI & Agents", "sparkles")],
};

const genai = (from, to, last = s("LLMOps", "rocket")) => ({
    from,
    to,
    skills: [s("Python for GenAI", "code"), s("Generative AI", "sparkles"), s("Agentic AI", "brain"), last],
});
const cloud = (from, to = "Cloud & DevOps Engineer", last = s("MLOps", "rocket")) => ({
    from,
    to,
    skills: [s("Linux & Cloud", "cloud"), s("AWS Architecture", "layers"), s("DevOps Automation", "wrench"), last],
});

export const skillJumps = {
    // ---- program template pages
    "genai-and-agentic-ai-master-program": genai("Software professional", "GenAI Engineer"),
    "genai-agentic-ai-program": genai("Working professional", "GenAI Engineer"),
    "ai-engineering-master-program": genai("Working professional", "AI Engineer", s("AI Platforms", "layers")),
    "genai-software-developers": genai("Software Developer", "GenAI Developer"),
    "genai-agentic-ai-for-cloud-devops": genai("Cloud / DevOps Engineer", "AI Cloud & DevOps Engineer"),
    "genai-agentic-ai-managers-leaders": {
        from: "Manager / Leader",
        to: "AI-ready Leader",
        skills: [s("GenAI for Managers", "sparkles"), s("Agentic AI", "brain"), s("Digital Transformation", "rocket"), s("AI Project Management", "target")],
    },
    "sde-master-program-genai-agentic-ai": {
        from: "Software Developer",
        to: "AI-ready SDE",
        skills: [s("DSA", "code"), s("System Design", "network"), s("Generative AI", "sparkles"), s("Agentic AI", "brain")],
    },
    // FDE needs 1+ year of IT experience (live FAQ), so the story starts from an IT role, as on the city page
    "forward-deployed-engineer-course": {
        from: "IT professional",
        to: "Forward Deployed Engineer",
        skills: [s("Python for AI", "code"), s("LLM Engineering", "sparkles"), s("Enterprise RAG", "database"), s("Agentic AI", "brain")],
    },
    "data-science-and-ai-master-certification-program": {
        from: "Working professional",
        to: "Data Scientist",
        skills: [s("Statistics & DS", "chart"), s("Generative AI", "sparkles"), s("Agentic AI", "brain"), s("MLOps", "rocket")],
    },
    "data-science-genai-program": {
        from: "Working professional",
        to: "Data Scientist",
        skills: [s("Python", "code"), s("Machine Learning", "brain"), s("Generative AI", "sparkles"), s("Agentic AI", "zap")],
    },
    "advanced-cloud-computing-and-devops-program": cloud("IT professional", "Cloud & DevOps Engineer", s("Multicloud", "globe")),
    "ai-powered-cloud-devops-masters-certification": {
        from: "IT professional",
        to: "Cloud & DevOps Engineer",
        skills: [s("AWS Architecture", "layers"), s("DevOps Automation", "wrench"), s("DevSecOps", "shield"), s("Multicloud", "globe")],
    },
    "cloud-computing-and-devops-for-database-administrators": cloud("Database Administrator"),
    "cloud-computing-and-devops-for-it-support-and-it-operations": cloud("IT Support / Operations"),
    "cloud-computing-and-devops-for-network-professionals": cloud("Network professional"),
    "cloud-computing-and-devops-for-qa-and-software-test-engineers": cloud("QA / Test Engineer"),
    "cloud-computing-and-devops-for-system-administrators": cloud("System Administrator"),

    // ---- classic program pages ("Next" = first live job role)
    "advance-data-science-certification-courses": {
        from: "Working professional",
        to: "Sr. Data Scientist",
        skills: [s("Python", "code"), s("Machine Learning", "brain"), s("Generative AI", "sparkles"), s("AI Deployment", "rocket")],
    },
    "applied-ai-practitioner-program": {
        from: "Working professional",
        to: "Applied AI Practitioner",
        skills: [s("LLM Workflows", "brain"), s("Multimodal AI", "sparkles"), s("Agentic Automation", "zap"), s("No-code AI Apps", "layers")],
    },
    "artificial-intelligence-certification-course": {
        from: "Tech professional",
        to: "Sr. ML Engineer",
        skills: [s("Python", "code"), s("Machine Learning", "brain"), s("Generative AI", "sparkles"), s("AI Deployment", "rocket")],
    },
    "aws-cloud-computing-and-devops": {
        from: "IT professional",
        to: "Cloud Engineer",
        skills: [s("Linux", "cpu"), s("Python", "code"), s("AWS Cloud", "cloud"), s("DevOps", "wrench")],
    },
    "business-analytics-certification-course": {
        from: "Working professional",
        to: "Business Analyst",
        skills: [s("Excel & Statistics", "chart"), s("Data Science & AI", "brain"), s("Big Data & Viz", "trend"), s("Deployment", "rocket")],
    },
    "cloud-computing-and-devops-certification-program": {
        from: "IT professional",
        to: "Cloud Engineer",
        skills: [s("Linux & Cloud", "cloud"), s("AWS", "layers"), s("Virtualization", "cpu"), s("DevOps", "wrench")],
    },
    "data-analytics-certification-course": {
        from: "Non-tech role",
        to: "Sr. Data Analyst",
        skills: [s("Python", "code"), s("Statistics & ML", "brain"), s("Analytics Tools", "chart"), s("Excel", "layers")],
    },
    "data-science-ai-for-managers": {
        from: "Manager / Leader",
        to: "Data Science Manager",
        skills: [s("Python for DS", "code"), s("Machine Learning", "brain"), s("Generative AI", "sparkles"), s("Project Management", "target")],
    },
    "data-science-and-ai-masters-in-cs": {
        from: "Working professional",
        to: "Sr. Data Scientist",
        skills: [s("Statistics & ML", "brain"), s("Data Analytics", "chart"), s("Deep Learning", "cpu"), s("Deployment & GenAI", "sparkles")],
    },
    "data-science-certification-courses": {
        from: "Working professional",
        to: "Data Scientist",
        skills: [s("Python", "code"), s("Statistics", "chart"), s("Machine Learning", "brain"), s("Data Science Tools", "layers")],
    },
    "data-science-course-training-in-india": defaultJump,
    "data-science-for-bfsi-professional": {
        from: "BFSI professional",
        to: "Data Scientist (BFSI)",
        skills: [s("Python", "code"), s("ML + GenAI", "brain"), s("Agentic AI", "sparkles"), s("BFSI Specialization", "briefcase")],
    },
    "dsa-system-design": {
        from: "Software professional",
        to: "Full Stack Developer",
        skills: [s("DSA", "code"), s("Computer Fundamentals", "cpu"), s("System Design", "network"), s("GenAI for Developers", "sparkles")],
    },
    "generative-ai-analytics-course": {
        from: "Working professional",
        to: "Business Analyst",
        skills: [s("LLM Workflows", "brain"), s("Agentic Automation", "zap"), s("SQL", "database"), s("Power BI", "chart")],
    },
    "hr-analytics": {
        from: "HR professional",
        to: "HR Analyst",
        skills: [s("Excel & SQL", "database"), s("Tableau & Power BI", "chart"), s("Data Science & AI", "brain"), s("GenAI Tools", "sparkles")],
    },
    "marketing-analytics": {
        from: "Marketing professional",
        to: "Marketing Analyst",
        skills: [s("Marketing Analytics", "trend"), s("Excel & SQL", "database"), s("Tableau & Power BI", "chart"), s("Data Science & AI", "brain")],
    },

    // ---- city pages, by track
    "loc-datascience": defaultJump,
    // Bangalore AI city page (GenAI & Agentic AI Master Program): same word count as the default story
    "loc-bangalore-ai": {
        from: "Working professional",
        to: "GenAI Engineer",
        skills: [s("Python for GenAI", "code"), s("RAG & LLMs", "database"), s("Agentic AI", "brain"), s("AI Automation", "zap")],
    },
    // the Bangalore FDE city page: FDE needs 1+ year of IT experience, so it starts from an IT role
    "loc-bangalore-fde": {
        from: "IT professional",
        to: "Forward Deployed Engineer",
        skills: [s("Python for AI", "code"), s("Enterprise RAG", "database"), s("Agentic AI", "brain"), s("Client Deployment", "zap")],
    },
    // FDE course V4 (client, 7 Dec 2026): the city page's skills, starting from a software developer instead of an IT role
    "fde-v4": {
        from: "Software Developer",
        to: "Forward Deployed Engineer",
        skills: [s("Python for AI", "code"), s("Enterprise RAG", "database"), s("Agentic AI", "brain"), s("Client Deployment", "zap")],
    },
    "loc-cloud-and-devops": cloud("IT professional"),
    "loc-fullstack": {
        from: "Software professional",
        to: "Full Stack Developer",
        skills: [s("DSA", "code"), s("Computer Fundamentals", "cpu"), s("System Design", "network"), s("GenAI for Developers", "sparkles")],
    },
};

export const skillJumpFor = (program) => (program && skillJumps[program]) || defaultJump;
