import { ASSET } from "@/v3/lib/asset";
import { Award, Briefcase, Cloud, Code2, Cpu, Headset, Infinity as InfinityIcon, Layers, Network, Rocket, Sparkles, Users, Wrench } from "@/v3/components/icons";
import { mastersCopy } from "./ai-powered-cloud-devops-masters-certification";

/**
 * AI Powered Cloud and DevOps Engineering Masters page, copy V2 (client, 18 Dec 2026: "make the copies 10 times better
 * ... Projects shall be hot and shall look as per the course, its depth and level of projects ... SEO, AEO, AIO, DEO,
 * GEO optimized ... Same for cloud and devops too ... page design remains same ... Make V2 of the same, place it as a
 * toggle"). The V2 design (cloud-v2-page) in these words; shown at ...-masters-certification-v3 for review.
 *
 * Rules kept: every claim, figure and feature of the live page stays (reworded, or added to); ₹1,59,000 + 18% GST, 1 year
 * of work experience; no long dashes, no "free".
 *
 * Final brochure (Cloud_DevOps_Masters_Brochure_2027_v16, client 18 Dec 2026: "This is our final brochure ... Make changes
 * accordingly on the web page (AI Platform Engineer is not optional in term 5 ... rest all is correct)"): 9 months, 5 terms,
 * 12 modules plus an optional Google Cloud module (2027 brochure, 22 Dec 2026: Azure core in Term 2, MLOps Engineering added in
 * Term 5, Google Cloud optional; was 11 modules plus optional Azure, brochure v17, 18 Dec 2026), 360+ live hours (AI Platform Engineering counted in Term 5), 10+ projects, 40k+ professionals upskilled,
 * Microsoft and AWS exam vouchers (no IBM, client's answer the same day), 3+ years of live class access. The six flagship
 * capstone drafts stay as they are (client: "Keep the 6 drafts"); only their syllabus labels name the new modules.
 * Market facts carry their source (research-cloud.md, 18 Dec 2026).
 *
 * TO CONFIRM WITH THE ACADEMIC TEAM: the six flagship capstones and the board's AI-in-operations and elective briefs are
 * new. Each is built only from this program's own syllabus modules (named on each), but the briefs, stacks and targets
 * are proposals until the academic team signs them off.
 *
 * Keyword plan (GSC 90 days, research-cloud.md): this page already ranks 3-13 for "devops with ai course", "cloud with
 * ai course", "ai devops course" and "ai cloud and devops engineering"; the plain "cloud and devops course" belongs to
 * the sibling certification page, so this page leans into AI-powered DevOps, AIOps, MLOps, DevSecOps, platform
 * engineering and the role tracks.
 */

const T = `${ASSET}/images/tools/`;

/* ---------------------------------------------------------------------------------------------------------------- */
/* Six flagship capstones, one per advanced area of the syllabus                                                    */
/* ---------------------------------------------------------------------------------------------------------------- */

const FLAGSHIP = [
    {
        // replaces ForgeIDP (18 Dec 2026 review): Backstage and developer portals are not in the syllabus, while migration is
        // (Module 4 "High Availability, DR, and Migration", Module 7 "Data Migration in DevOps and Multi-Cloud Environments",
        // "Continuous Delivery", "Container Orchestration Basics"); ForgeIDP's GitOps and canary delivery carry over
        short: "Migration",
        video: `${ASSET}/videos/cloud/shiftpath-teaser.mp4`, // teaser, videos/cloud-shiftpath (18 Dec 2026)
        videoLength: "0:44",
        thumb: `${ASSET}/images/cloud-flagship/shiftpath`,
        name: "ShiftPath: Cloud Migration and Modernisation",
        title: "ShiftPath: Move a Live App to AWS With No Data Lost",
        modality: "Cloud migration + GitOps",
        signature: "A zero-data-loss cutover with a rehearsed rollback",
        lead: "IT services firms and enterprises leaving data centres",
        also: "BFSI, insurance, retail, manufacturing, government",
        oneLiner: "Assess an on-premise application, land it on AWS as code, move its database with live replication, deliver it through GitOps on Kubernetes, and cut over with a tested rollback.",
        meta: [{ label: "Level", value: "Advanced" }, { label: "Syllabus", value: "AWS Cloud Mastery + Data Migration and Resilience" }, { label: "Cloud", value: "AWS (EKS, RDS)" }],
        brief: "An insurer's claims application runs on ageing virtual machines and a PostgreSQL database in a data centre whose lease ends in six months. The business allows a 30-minute cutover window and no lost claims. You plan the move, build the target on AWS and run the cutover.",
        description: "Learners start with discovery: they map the app's servers, dependencies and data, and decide for each part whether to rehost, replatform or refactor. Terraform builds the AWS foundation, the app is containerised and delivered to EKS through Helm and Argo CD, and the database moves to Amazon RDS with full load and continuous replication through AWS Database Migration Service. Cutover shifts traffic in weighted steps with Route 53, with data checks at every step and a rehearsed rollback.",
        pipeline: [
            { step: "Assess", text: "map servers, dependencies and data, and pick rehost, replatform or refactor for each part" },
            { step: "Land", text: "Terraform for the VPC, EKS, RDS and IAM, with plan checks in CI" },
            { step: "Replicate", text: "AWS DMS full load and continuous replication from the on-premise database" },
            { step: "Modernise", text: "the app in containers, Helm charts and Argo CD syncing every environment from Git" },
            { step: "Cut over", text: "weighted Route 53 traffic shift with data checks and a rehearsed rollback" },
        ],
        tools: [
            { layer: "Discovery and planning", tools: ["AWS Application Discovery Service", "AWS Migration Hub", "Dependency map"] },
            { layer: "Infrastructure as code", tools: ["Terraform", "AWS EKS", "Amazon RDS"] },
            { layer: "Data migration", tools: ["AWS DMS", "PostgreSQL"] },
            { layer: "Delivery", tools: ["Docker", "Helm", "Argo CD", "GitHub Actions"] },
            { layer: "Cutover and observability", tools: ["Route 53", "Prometheus", "Grafana"] },
        ],
        stack: {
            "Discovery and planning": [{ n: "AWS Application Discovery Service", l: `${T}aws.svg` }, { n: "AWS Migration Hub", l: `${T}aws.svg` }, { n: "Dependency map", i: "network" }],
            "Infrastructure as code": [{ n: "Terraform", l: `${T}terraform.svg` }, { n: "AWS EKS", l: `${T}aws.svg` }, { n: "Amazon RDS", l: `${T}aws.svg` }],
            "Data migration": [{ n: "AWS DMS", l: `${T}aws.svg`, d: "full load + replication" }, { n: "PostgreSQL", l: `${T}postgresql.svg` }],
            Delivery: [{ n: "Docker", l: `${T}docker.svg` }, { n: "Helm", l: `${T}helm.svg` }, { n: "Argo CD", l: `${T}argo.svg` }, { n: "GitHub Actions", l: `${T}githubactions.svg` }],
            "Cutover and observability": [{ n: "Route 53", l: `${T}aws.svg`, d: "weighted routing" }, { n: "Prometheus", l: `${T}prometheus.svg` }, { n: "Grafana", l: `${T}grafana.svg` }],
        },
        journey: [
            { title: "Discover", text: "inventory the servers, map dependencies, agree the cutover window and the data-loss target" },
            { title: "Plan", text: "a strategy for each component and a migration plan in waves" },
            { title: "Land", text: "the AWS foundation as code" },
            { title: "Move the data", text: "DMS replication with row-count and checksum checks" },
            { title: "Modernise", text: "containers, Helm and GitOps for every environment" },
            { title: "Rehearse", text: "a full dress rehearsal, rollback included" },
            { title: "Cut over", text: "the live cutover, then a handover pack for the operations team" },
        ],
        caseHead: "Migration",
        cases: [
            { industry: "IT services", use: "Data-centre exit for a client's application portfolio", kpi: "Applications moved per wave" },
            { industry: "BFSI", use: "Customer-facing apps moved with no lost transactions", kpi: "Data mismatches at cutover" },
            { industry: "Insurance", use: "Claims and policy apps off ageing hardware", kpi: "Downtime at cutover" },
            { industry: "Retail", use: "E-commerce backend replatformed before peak season", kpi: "Hosting cost per order" },
        ],
        deliverables: ["Discovery report and migration wave plan", "Terraform and GitOps repos for the AWS target", "Database replication with validation checks", "A rehearsed cutover runbook with rollback, and the live cutover demo"],
        why: "courses often stop at deploying a new app, while real cloud work often means moving an old one safely. Here learners plan, rehearse and run that cutover, with data checks that prove nothing was lost.",
    },
    {
        short: "Supply chain",
        video: `${ASSET}/videos/cloud/shieldpipe-teaser.mp4`, // teaser, videos/cloud-shieldpipe (18 Dec 2026)
        videoLength: "0:39",
        thumb: `${ASSET}/images/cloud-flagship/shieldpipe`,
        name: "ShieldPipe: Secure Software Supply Chain",
        title: "ShieldPipe: Ship Only What You Can Prove Is Safe",
        modality: "DevSecOps + zero trust",
        signature: "Signed builds and policy as code",
        lead: "Banking and regulated industries",
        also: "Insurance, healthcare, government, SaaS",
        oneLiner: "Turn a plain pipeline into one that scans, signs and attests every build, and lets the cluster run only signed, policy-approved images.",
        meta: [{ label: "Level", value: "Advanced" }, { label: "Syllabus", value: "Advanced Security and DevSecOps" }, { label: "Cloud", value: "AWS or Azure" }],
        brief: "A bank's auditors want proof of what is running in production, who built it and from which code. Today nobody can say. You rebuild the delivery path so every image is scanned, signed and traceable, and anything else is blocked.",
        description: "Learners add security to every stage of delivery. Code is scanned for bugs and secrets, images are scanned for vulnerabilities, an SBOM lists every component, and each image is signed with an attestation of how it was built. At the cluster, admission policies refuse unsigned or vulnerable images, secrets come from a vault, and runtime alerts catch unexpected behaviour.",
        pipeline: [
            { step: "Scan code", text: "SonarQube quality gate and secret scanning on every pull request" },
            { step: "Build and scan", text: "container build, Trivy image scan, SBOM generated with Syft" },
            { step: "Sign", text: "Cosign signature and build provenance attached to the image" },
            { step: "Admit", text: "Kyverno or OPA policies allow only signed, approved images" },
            { step: "Run safely", text: "secrets from Vault, least-privilege identity, runtime alerts" },
        ],
        tools: [
            { layer: "Code and pipeline", tools: ["GitHub Actions", "SonarQube", "Secret scanning"] },
            { layer: "Image security", tools: ["Trivy", "Syft (SBOM)", "Cosign"] },
            { layer: "Policy and admission", tools: ["Kyverno", "OPA Gatekeeper"] },
            { layer: "Secrets and identity", tools: ["HashiCorp Vault", "Workload identity"] },
        ],
        stack: {
            "Code and pipeline": [{ n: "GitHub Actions", l: `${T}githubactions.svg` }, { n: "SonarQube", l: `${T}sonarqube.svg` }, { n: "Secret scanning", i: "scan" }],
            "Image security": [{ n: "Trivy", l: `${T}trivy.svg` }, { n: "Syft", i: "file", d: "SBOM" }, { n: "Cosign", i: "lock", d: "signing" }],
            "Policy and admission": [{ n: "Kyverno", i: "shield" }, { n: "OPA Gatekeeper", i: "shield" }],
            "Secrets and identity": [{ n: "Vault", l: `${T}vault.svg` }, { n: "Workload identity", i: "users" }],
        },
        journey: [
            { title: "Threat model", text: "map the delivery path and list where code, images and secrets can be tampered with" },
            { title: "Shift left", text: "quality gates and secret scanning that fail the build, not the audit" },
            { title: "Know your build", text: "SBOM and provenance for every image" },
            { title: "Sign and verify", text: "signed images, verified at the cluster door" },
            { title: "Zero trust runtime", text: "Vault secrets, least privilege and runtime alerts" },
            { title: "Audit day", text: "an evidence pack and a live walkthrough for an audit panel" },
        ],
        caseHead: "Use",
        cases: [
            { industry: "BFSI", use: "Audit-ready release evidence", kpi: "Audit findings closed" },
            { industry: "Healthcare", use: "Only approved images near patient data", kpi: "Critical vulnerabilities in production" },
            { industry: "SaaS", use: "Security sign-off for enterprise customers", kpi: "Time to pass a security review" },
            { industry: "Government", use: "Traceable builds from code to cluster", kpi: "Unsigned images blocked" },
        ],
        deliverables: ["A pipeline that scans, signs and attests", "Admission policies that block unsigned images", "SBOM and provenance for every release", "An audit evidence pack"],
        why: "supply-chain security is rare on cloud and DevOps course pages. Here learners sign, verify and enforce, the way regulated teams must.",
    },
    {
        short: "Multicloud",
        video: `${ASSET}/videos/cloud/skybridge-teaser.mp4`, // teaser, videos/cloud-skybridge (18 Dec 2026)
        videoLength: "0:47",
        thumb: `${ASSET}/images/cloud-flagship/skybridge`,
        name: "SkyBridge: Multicloud Landing Zone",
        title: "SkyBridge: One Codebase, Two Clouds, a Tested Failover",
        modality: "Multicloud + disaster recovery",
        signature: "Failover you have actually drilled",
        lead: "Enterprises running on AWS and Azure",
        also: "BFSI, retail, telecom, manufacturing",
        oneLiner: "Build a governed landing zone on AWS and Azure from one Terraform codebase, then fail a live app over between clouds and measure it.",
        meta: [{ label: "Level", value: "Advanced" }, { label: "Syllabus", value: "Electives and Specialized Cloud Projects" }, { label: "Cloud", value: "AWS + Azure" }],
        brief: "A retailer runs on AWS, its new acquisition runs on Azure, and the board wants one set of guardrails and a recovery plan that works. You build both landing zones as code and prove the failover.",
        description: "Learners design accounts and subscriptions, hub-and-spoke networks, identity and tagging policies on both clouds from modular Terraform. Policy checks run on every plan. A sample app runs on AWS with a warm standby on Azure and its data replicated, and a scheduled drill fails it over, with recovery time and data loss measured against the targets.",
        pipeline: [
            { step: "Design", text: "accounts, subscriptions, network ranges, identity and tagging rules" },
            { step: "Codify", text: "Terraform modules for AWS and Azure with remote state" },
            { step: "Guard", text: "policy checks on every plan, cost tags enforced" },
            { step: "Replicate", text: "the app on AWS, a warm standby on Azure, data replicated" },
            { step: "Drill", text: "planned failover with recovery time and data loss measured" },
        ],
        tools: [
            { layer: "Infrastructure as code", tools: ["Terraform", "Terraform Cloud or remote state", "Checkov"] },
            { layer: "AWS", tools: ["Organizations", "VPC", "IAM", "Route 53"] },
            { layer: "Azure", tools: ["Management groups", "VNet", "Entra ID", "Azure Policy"] },
            { layer: "Delivery", tools: ["GitHub Actions"] },
        ],
        stack: {
            "Infrastructure as code": [{ n: "Terraform", l: `${T}terraform.svg` }, { n: "Remote state", i: "database" }, { n: "Checkov", i: "shield", d: "policy checks" }],
            AWS: [{ n: "AWS Organizations", l: `${T}aws.svg` }, { n: "VPC and IAM", l: `${T}aws.svg` }, { n: "Route 53", l: `${T}aws.svg`, d: "failover DNS" }],
            Azure: [{ n: "Management groups", l: `${T}azure.svg` }, { n: "VNet", l: `${T}azure.svg` }, { n: "Azure Policy", l: `${T}azure.svg` }],
            Delivery: [{ n: "GitHub Actions", l: `${T}githubactions.svg` }],
        },
        journey: [
            { title: "Scope", text: "agree recovery time and data-loss targets with the business" },
            { title: "Landing zones", text: "AWS and Azure foundations from one Terraform codebase" },
            { title: "Guardrails", text: "identity, network and tagging policies checked in CI" },
            { title: "Warm standby", text: "the app on AWS, a standby on Azure, data replicated across clouds" },
            { title: "Drill", text: "fail over, measure, fix, fail over again" },
            { title: "Report", text: "a DR report and a live drill for a client panel" },
        ],
        caseHead: "Use",
        cases: [
            { industry: "Retail", use: "One set of guardrails after an acquisition", kpi: "Policy violations per month" },
            { industry: "BFSI", use: "Regulator-ready disaster recovery", kpi: "Measured recovery time" },
            { industry: "Telecom", use: "Workloads placed by cost and region", kpi: "Cost per workload" },
            { industry: "Manufacturing", use: "Plant systems that survive a regional outage", kpi: "Downtime per incident" },
        ],
        deliverables: ["Terraform for AWS and Azure landing zones", "Policy checks in CI", "A recorded failover drill", "DR report with measured recovery time"],
        why: "most programs teach one cloud at a time. Here learners govern two from one codebase and prove the recovery plan with a real drill.",
    },
    {
        short: "AIOps",
        video: `${ASSET}/videos/cloud/pulseops-teaser.mp4`, // teaser, videos/cloud-pulseops (18 Dec 2026)
        videoLength: "0:45",
        thumb: `${ASSET}/images/cloud-flagship/pulseops`,
        name: "PulseOps: AIOps Incident Copilot",
        title: "PulseOps: From 2 a.m. Alert to Root Cause in Minutes",
        modality: "AIOps + GenAI",
        signature: "An incident copilot with a human approval gate",
        lead: "SRE and IT operations teams",
        also: "E-commerce, fintech, telecom, SaaS",
        oneLiner: "Instrument a live system end to end, detect anomalies before users do, and build a GenAI copilot that drafts the root cause and the fix for an engineer to approve.",
        meta: [{ label: "Level", value: "Advanced" }, { label: "Syllabus", value: "GenAI Essentials + DevOps Mastery and Tooling" }, { label: "Cloud", value: "Kubernetes on AWS" }],
        brief: "An e-commerce platform gets hundreds of alerts a night, and on-call engineers spend most of an incident just finding the cause. You make the alerts smarter and give on-call an assistant that does the digging.",
        description: "Learners instrument microservices with OpenTelemetry and send metrics, logs and traces to one stack. Anomaly detection flags unusual latency and errors, and related alerts are grouped into one incident. A GenAI copilot reads the incident, recent deployments and the team's runbooks through RAG, then drafts a root-cause summary and a remediation, which runs only after an engineer approves it.",
        pipeline: [
            { step: "Instrument", text: "OpenTelemetry traces, metrics and logs from every service" },
            { step: "Detect", text: "anomaly detection on latency, errors and saturation" },
            { step: "Correlate", text: "related alerts grouped into one incident with recent changes" },
            { step: "Diagnose", text: "LLM copilot with RAG over runbooks drafts root cause and fix" },
            { step: "Act", text: "remediation runs only after an engineer approves it in chat" },
        ],
        tools: [
            { layer: "Telemetry", tools: ["OpenTelemetry", "Prometheus", "Loki", "Grafana"] },
            { layer: "Detection", tools: ["Python", "scikit-learn", "Alertmanager"] },
            { layer: "GenAI copilot", tools: ["LLM API", "LangGraph", "Qdrant (runbook search)"] },
            { layer: "Action", tools: ["Slack or Teams approvals", "GitHub Actions", "Kubernetes"] },
        ],
        stack: {
            Telemetry: [{ n: "OpenTelemetry", l: `${T}opentelemetry.svg` }, { n: "Prometheus", l: `${T}prometheus.svg` }, { n: "Loki", i: "file", d: "logs" }, { n: "Grafana", l: `${T}grafana.svg` }],
            Detection: [{ n: "Python", l: `${T}python.svg` }, { n: "scikit-learn", l: `${T}scikitlearn.svg` }, { n: "Alertmanager", l: `${T}prometheus.svg` }],
            "GenAI copilot": [{ n: "LLM API", l: `${T}openai.svg` }, { n: "LangGraph", l: `${T}langgraph.svg` }, { n: "Qdrant", l: `${T}qdrant.svg`, d: "runbook search" }],
            Action: [{ n: "Chat approvals", i: "users" }, { n: "GitHub Actions", l: `${T}githubactions.svg` }, { n: "Kubernetes", l: `${T}kubernetes.svg` }],
        },
        journey: [
            { title: "Baseline", text: "measure alert volume and time to resolve today" },
            { title: "See everything", text: "OpenTelemetry across services, one place for metrics, logs and traces" },
            { title: "Fewer, better alerts", text: "anomaly detection and alert grouping" },
            { title: "The copilot", text: "RAG over runbooks and recent deploys, with cited sources" },
            { title: "Human in the loop", text: "approval gate, audit log and safe rollback" },
            { title: "Game day", text: "inject failures live and compare time to resolve, before and after" },
        ],
        caseHead: "Use",
        cases: [
            { industry: "E-commerce", use: "Checkout latency caught before a sale peak", kpi: "Mean time to resolve" },
            { industry: "Fintech", use: "Payment failures traced to the bad deploy", kpi: "Incidents caught before users" },
            { industry: "Telecom", use: "Alert storms folded into one incident", kpi: "Alerts per incident" },
            { industry: "SaaS", use: "On-call assistant for a small SRE team", kpi: "Pages per on-call week" },
        ],
        deliverables: ["Instrumented services and dashboards", "Anomaly detection with grouped alerts", "A working incident copilot with an approval gate", "Game-day report: time to resolve before and after"],
        why: "AWS DevOps Agent and Azure SRE Agent made AI-assisted incident response mainstream in 2026. Here learners build one themselves and keep a human in charge.",
        note: "The copilot only suggests. Every change runs after an engineer approves it.",
    },
    {
        short: "FinOps",
        video: `${ASSET}/videos/cloud/costpilot-teaser.mp4`, // teaser, videos/cloud-costpilot (18 Dec 2026)
        videoLength: "0:46",
        thumb: `${ASSET}/images/cloud-flagship/costpilot`,
        name: "CostPilot: AI FinOps Agent",
        title: "CostPilot: Cut the Cloud Bill Without Breaking Anything",
        modality: "FinOps + agentic AI",
        signature: "Savings shipped as pull requests",
        lead: "Cloud-heavy product companies",
        also: "SaaS, media, gaming, AI startups",
        oneLiner: "Show every team what it spends, find the waste, and build an agent that proposes each saving as a reviewed Terraform pull request.",
        meta: [{ label: "Level", value: "Advanced" }, { label: "Syllabus", value: "GenAI Essentials for Cloud and DevOps" }, { label: "Cloud", value: "AWS + Kubernetes" }],
        brief: "A SaaS company's cloud bill grew faster than its revenue, GPU spend is a mystery, and no team knows its own share. You give every team its numbers and make savings safe to apply.",
        description: "Learners tag and allocate cost by team and service, including Kubernetes namespaces and GPU workloads. Rightsizing and idle-resource checks find waste, and Karpenter consolidation and spot capacity cut compute cost. An AI agent reads the findings, explains them in plain words and opens Terraform pull requests for each saving, which a human reviews and merges.",
        pipeline: [
            { step: "Allocate", text: "cost by team, service and namespace, GPU spend included" },
            { step: "Find waste", text: "idle resources, oversized nodes and unused volumes" },
            { step: "Optimise", text: "Karpenter consolidation, spot capacity and schedules" },
            { step: "Propose", text: "an agent drafts each saving as a Terraform pull request" },
            { step: "Track", text: "weekly savings report per team" },
        ],
        tools: [
            { layer: "Cost data", tools: ["AWS Cost Explorer", "OpenCost", "Cost tags"] },
            { layer: "Optimisation", tools: ["Karpenter", "Kubernetes", "Terraform"] },
            { layer: "AI agent", tools: ["LLM API", "LangGraph", "GitHub pull requests"] },
            { layer: "Reporting", tools: ["Grafana"] },
        ],
        stack: {
            "Cost data": [{ n: "AWS Cost Explorer", l: `${T}aws.svg` }, { n: "OpenCost", i: "chart" }, { n: "Cost tags", i: "target" }],
            Optimisation: [{ n: "Karpenter", i: "zap" }, { n: "Kubernetes", l: `${T}kubernetes.svg` }, { n: "Terraform", l: `${T}terraform.svg` }],
            "AI agent": [{ n: "LLM API", l: `${T}openai.svg` }, { n: "LangGraph", l: `${T}langgraph.svg` }, { n: "Pull requests", l: `${T}github.svg` }],
            Reporting: [{ n: "Grafana", l: `${T}grafana.svg` }],
        },
        journey: [
            { title: "Show the bill", text: "allocate every rupee to a team and a service" },
            { title: "Find waste", text: "rightsizing and idle checks with estimated savings" },
            { title: "Cut safely", text: "consolidation and spot capacity with rollback" },
            { title: "The agent", text: "plain-language findings and Terraform pull requests" },
            { title: "Prove it", text: "a before and after savings report for a finance panel" },
        ],
        caseHead: "Use",
        cases: [
            { industry: "SaaS", use: "Cost per customer by team", kpi: "Cloud cost as a share of revenue" },
            { industry: "AI startups", use: "GPU spend tracked per model", kpi: "Cost per 1,000 requests" },
            { industry: "Media", use: "Off-hours scaling for batch jobs", kpi: "Idle spend removed" },
            { industry: "Gaming", use: "Spot capacity for non-critical workloads", kpi: "Compute cost per player" },
        ],
        deliverables: ["Cost allocation dashboards", "Rightsizing and idle-resource findings", "A FinOps agent that opens Terraform pull requests", "Savings report with before and after numbers"],
        why: "the State of FinOps 2026 report found 98% of teams now manage AI spend. Here learners build the tooling that keeps it in check.",
    },
    {
        short: "LLM infra",
        video: `${ASSET}/videos/cloud/inferx-teaser.mp4`, // teaser, videos/cloud-inferx (18 Dec 2026)
        videoLength: "0:45",
        thumb: `${ASSET}/images/cloud-flagship/inferx`,
        name: "InferX: GPU Platform for LLM Inference",
        title: "InferX: Serve Open LLMs on Kubernetes, at a Known Cost",
        modality: "MLOps + AI platform engineering",
        signature: "Autoscaling LLM serving with cost per token",
        lead: "Enterprises bringing GenAI in-house",
        also: "BFSI, healthcare, SaaS, IT services",
        oneLiner: "Run open-weights LLMs on a Kubernetes GPU platform with autoscaling, a gateway with team budgets, tracing and an evaluation gate before every model release.",
        meta: [{ label: "Level", value: "Advanced" }, { label: "Syllabus", value: "AI Platform Engineering" }, { label: "Cloud", value: "AWS (EKS GPU)" }],
        brief: "A bank wants GenAI for 20 internal teams, but customer data cannot leave its cloud and nobody knows what each team will spend. You build the shared platform that serves the models, meters every team and blocks a bad model release.",
        description: "Learners serve an open LLM with vLLM on GPU nodes in Kubernetes and scale it on queue depth with KEDA. An LLM gateway gives each team a key, a rate limit and a budget. Every request is traced, and model versions move through MLflow with an evaluation gate in CI, so a model that answers worse is never promoted. The project ends with a load test and a cost-per-token report.",
        pipeline: [
            { step: "Serve", text: "an open LLM on vLLM, on GPU nodes in EKS" },
            { step: "Scale", text: "KEDA autoscaling on queue depth, scale to zero off-hours" },
            { step: "Meter", text: "gateway with team keys, rate limits and budgets" },
            { step: "Observe", text: "tracing, latency and token spend per team" },
            { step: "Release", text: "MLflow registry with an evaluation gate in CI" },
        ],
        tools: [
            { layer: "Serving", tools: ["vLLM", "Kubernetes (EKS)", "NVIDIA GPUs"] },
            { layer: "Scaling and gateway", tools: ["KEDA", "Karpenter", "LLM gateway"] },
            { layer: "MLOps", tools: ["MLflow", "GitHub Actions", "Evaluation suite"] },
            { layer: "Observability", tools: ["Langfuse", "Prometheus", "Grafana"] },
        ],
        stack: {
            Serving: [{ n: "vLLM", l: `${T}vllm.svg` }, { n: "Kubernetes", l: `${T}kubernetes.svg`, d: "EKS" }, { n: "NVIDIA GPUs", l: `${T}nvidia.svg` }],
            "Scaling and gateway": [{ n: "KEDA", i: "zap" }, { n: "Karpenter", i: "cpu" }, { n: "LLM gateway", i: "route", d: "keys, limits, budgets" }],
            MLOps: [{ n: "MLflow", l: `${T}mlflow.svg` }, { n: "GitHub Actions", l: `${T}githubactions.svg` }, { n: "Evaluation suite", i: "flask" }],
            Observability: [{ n: "Langfuse", l: `${T}langfuse.svg` }, { n: "Prometheus", l: `${T}prometheus.svg` }, { n: "Grafana", l: `${T}grafana.svg` }],
        },
        journey: [
            { title: "Size it", text: "pick the model and GPU, estimate cost per 1,000 tokens" },
            { title: "Serve", text: "vLLM on GPU nodes with health checks" },
            { title: "Scale", text: "queue-based autoscaling and scale to zero" },
            { title: "Share safely", text: "gateway keys, limits and budgets per team" },
            { title: "Release with evals", text: "MLflow versions promoted only when evals pass" },
            { title: "Load test", text: "latency and cost report presented to a client panel" },
        ],
        caseHead: "Use",
        cases: [
            { industry: "BFSI", use: "Private GenAI for internal teams", kpi: "Cost per 1,000 tokens" },
            { industry: "Healthcare", use: "Clinical summaries with no data leaving the cloud", kpi: "Latency at peak load" },
            { industry: "SaaS", use: "Shared model platform for product teams", kpi: "GPU utilisation" },
            { industry: "IT services", use: "One GenAI platform reused across clients", kpi: "Spend per team within budget" },
        ],
        deliverables: ["Helm charts and Terraform for the GPU platform", "Gateway with per-team budgets", "Evaluation gate in the model release pipeline", "Load-test and cost-per-token report"],
        why: "the CNCF 2025 survey found 66% of organisations hosting GenAI models run inference on Kubernetes. Here learners build that platform end to end.",
        note: "GPU work runs in short, time-boxed labs, with small models where a large one is not needed.",
    },
];

/* ---------------------------------------------------------------------------------------------------------------- */
/* Industry board, from the final brochure (Cloud_DevOps_Masters_Brochure_2027_v16, client 18 Dec 2026): the 5      */
/* industry projects, the 4 GenAI projects, the 2 AI Platform Engineering projects and each elective's 2 capstones.  */
/* Builds and stacks are the brochure's; each brief is an illustration of the problem, as before.                   */
/* ---------------------------------------------------------------------------------------------------------------- */

const P = (industry, brands, title, brief, build, result, stack, proves) => ({ industry, brands, title, brief, build, result, stack, proves });

const INDUSTRY = {
    h2: "Industry Projects: 10+ Projects, Built Like Client Work",
    lede: "Each brief starts with a real problem and ends running in the cloud. Everyone builds the 5 industry, 4 GenAI and 2 AI Platform Engineering projects; your elective adds 2 capstones for your role.",
    summary: [],
    footnote: "Want more on your portfolio? In the AI Co-Lab your team deploys LLMs for a real client in the Client Room, and with BYOP (Bring Your Own Project) mentors guide you through a project of your own.",
    stages: [
        {
            id: "core",
            label: "Industry projects",
            theme: "Cloud, DevOps and DevSecOps",
            pick: "You build all 5",
            items: [
                P("E-commerce", ["flipkart", "amazon", "walmart"], "CI/CD Pipeline for a Microservices Application", "A retailer's microservices are released by hand once a fortnight, and every release night ends in a rollback.", "A multistage CI/CD pipeline that builds, tests and deploys a microservices-based application to a cloud platform, with Helm on Kubernetes and the infrastructure from Terraform and Ansible.", "Every service deployable on demand, through the same tested pipeline.", ["Jenkins", "GitLab CI/CD", "Docker", "Kubernetes", "Helm", "Terraform", "Ansible"], ["CI/CD design", "Container delivery"]),
                P("IT services", ["infosys", "wipro", "tcs"], "Cloud Infrastructure Automation with Terraform", "An IT services team builds every client environment by hand, and no two environments match.", "An automated setup that creates and manages virtual machines, databases and storage from code, with Terraform alongside AWS CloudFormation and Azure Resource Manager templates.", "A full environment created or torn down from code in one run, identical every time.", ["Terraform", "AWS CloudFormation", "Azure Resource Manager"], ["Infrastructure as code", "Multi-cloud"]),
                P("Fintech", ["razorpay", "paypal", "phonepe"], "Monitoring and Logging Solution on the Cloud", "A payments team hears about failed transactions from customers before its own dashboards show anything.", "Monitoring and logging infrastructure for real-time data analysis and alerting: metrics, dashboards, central logs and alerts.", "Failures alerted as they happen, with the logs to trace them in one place.", ["Prometheus", "Grafana", "ELK Stack", "AWS CloudWatch", "Datadog"], ["Observability", "Alerting"]),
                P("Media", ["netflix", "spotify"], "Serverless Application Deployment", "A media company pays for servers that sit idle between traffic spikes.", "A serverless application built and deployed with cloud functions, with the whole process following a DevOps workflow.", "Scales with traffic, with nothing to run while it is idle.", ["AWS Lambda", "GitHub Actions", "Serverless Framework"], ["Serverless design", "Release automation"]),
                P("BFSI", ["hsbc", "barclays", "visa"], "DevSecOps Pipeline with Security Integration", "A bank ships releases fast, but security checks happen after release, so vulnerabilities reach production.", "A secure DevOps pipeline that builds security practices into the development and deployment cycle, with code scanning and security testing on every build.", "No release goes out without passing its code and security scans.", ["Jenkins", "Azure DevOps", "GitLab CI/CD", "Docker", "OWASP ZAP", "SonarQube"], ["DevSecOps", "Secure delivery"]),
            ],
        },
        {
            id: "genai",
            label: "GenAI projects",
            theme: "GenAI Essentials for Cloud and DevOps",
            pick: "You build all 4",
            items: [
                P("IT services", ["accenture", "sap"], "Automate Infrastructure Setup with Generative AI", "An infrastructure team writes the same Terraform and Ansible by hand for every new environment request.", "An AI-powered tool that generates Terraform or Ansible scripts to provision resources dynamically.", "A described environment turned into infrastructure code for an engineer to review.", ["Terraform", "Ansible", "OpenAI APIs", "Python"], ["GenAI for infrastructure as code", "Automation"]),
                P("Telecom", ["airtel"], "Real-Time Incident Detection and Resolution System", "On-call engineers read thousands of log lines to find out why a service slowed down.", "A system that uses generative AI to analyse server logs, detect anomalies and suggest resolution steps.", "Anomalies flagged as they happen, with suggested next steps for the engineer.", ["ELK Stack", "Prometheus", "Python", "OpenAI APIs"], ["AI-powered monitoring", "Incident resolution"]),
                P("SaaS", ["stripe", "spotify"], "AI-Enhanced Cloud Cost Optimization Tool", "A SaaS company's cloud bill keeps rising, and nobody knows which resources to cut.", "A dashboard that analyses cloud billing data and suggests cost-saving actions using generative AI.", "Waste found and explained, with a saving suggested for each item.", ["AWS Cost Explorer", "Python", "OpenAI APIs", "Grafana"], ["Cost optimization", "GenAI for FinOps"]),
                P("BFSI", ["goldmansachs", "metlife"], "Disaster Recovery Automation with AI", "A bank's recovery plan lives in a document nobody has tested in a year.", "An AI-powered tool to design, test and automate disaster recovery strategies for cloud environments.", "A recovery plan that is generated, tested and repeatable.", ["AWS", "Terraform", "Python", "OpenAI APIs"], ["Disaster recovery", "Security automation"]),
            ],
        },
        {
            id: "ai-platform",
            label: "AI Platform Engineering",
            theme: "Running LLMs in production",
            pick: "You build both",
            items: [
                P("IT services", ["infosys", "wipro"], "Multi-Team LLM Gateway", "Several teams in one company each buy their own LLM access, and nobody tracks the cost.", "One LLM gateway that every team uses, on a managed model, with fallback and caching, tracing of every request and a cost dashboard.", "Every team on one gateway, with its usage and spend visible.", ["LiteLLM", "AWS Bedrock", "Langfuse", "Grafana"], ["LLM gateway", "AI platform engineering"]),
                P("Healthcare", ["medtronic", "pfizer"], "Self-Hosted Model Serving on Kubernetes", "A regulated company needs an LLM whose data never leaves its own cloud.", "A self-hosted model served with vLLM on AWS EKS, autoscaled with KEDA and monitored with Prometheus.", "The model scales up under load and down when idle, with its health in view.", ["AWS EKS", "vLLM", "KEDA", "Prometheus"], ["Model serving", "LLMOps"]),
            ],
        },
        {
            id: "elective",
            label: "Your elective",
            theme: "Built for the job you have today",
            pick: "You build 2, for your track",
            items: [
                P("Network", ["airtel", "siemens"], "Cloud Network Foundation and Architecture", "A network team is moving its routing, load balancing and access rules from the data centre to the cloud.", "Two capstones: a secure cloud network with public and private subnets, routing rules and controlled access; then load balancing, traffic routing and failover, with network performance analysed.", "Every route and access rule defined and tested, with failover proven.", ["AWS VPC", "EC2", "Security Groups", "AWS ALB/NLB", "Route 53", "VPC Flow Logs"], ["Cloud networking", "Network security"]),
                P("System admin", ["bosch", "toyota"], "Cloud Server Hardening and Infrastructure Migration", "Admins patch servers by hand each month, and a legacy estate still has to move to the cloud.", "Two capstones: automated hardening, patching and access management for cloud servers; then legacy infrastructure migrated to the cloud with secure access and recovery planning.", "Every server hardened and patched on schedule, and the legacy estate moved with a recovery plan.", ["Linux", "AWS EC2", "Ansible", "IAM"], ["Automation", "Cloud migration"]),
                P("IT support and ops", ["accenture", "infosys"], "Cloud Monitoring and Automated Incident Response", "A support desk hears about problems from users and fixes the same issues by hand every week.", "Two capstones: monitoring dashboards and alerts that track infrastructure health; then automated detection and remediation workflows for cloud incidents.", "Problems caught by alerts first, and common ones fixed automatically.", ["AWS CloudWatch", "Linux", "Python", "AWS Lambda"], ["Cloud operations", "Incident handling"]),
                P("Database", ["goldmansachs", "metlife"], "Cloud Database Deployment and High Availability", "A DBA team runs databases that must not lose data or go down when a server fails.", "Two capstones: managed databases deployed with automated backup and recovery; then a resilient, highly available database system with monitoring and performance tuning.", "Backups restored in tests, and failover proven with monitoring in place.", ["AWS RDS", "IAM", "RDS Multi-AZ", "Monitoring tools"], ["Cloud databases", "Backup and recovery"]),
                P("QA", ["walmart", "ikea"], "CI/CD Quality Gates and Cloud Test Infrastructure", "Testers get builds days late and find bugs after release.", "Two capstones: a test suite inside a CI/CD pipeline with quality gates, parallel execution, S3 storage and Allure reports; then test environments provisioned with Terraform and Selenium Grid on Kubernetes for parallel runs.", "Every build tested in parallel before it merges, with the reports kept.", ["Jenkins", "Docker", "S3", "Allure", "Pytest", "Terraform", "Selenium Grid", "Kubernetes"], ["Shift-left testing", "Test infrastructure"]),
            ],
        },
    ],
};

const MOD = (n, name, duration, learn, labs, projects) => ({
    title: `Module ${n} - ${name}`,
    duration,
    subtitle: name,
    chapters: [
        { title: "What you learn", topics: learn },
        ...(labs.length ? [{ title: "Lab exercises", topics: labs }] : []),
        { title: projects.head, topics: projects.items },
    ],
});

const ELECTIVE_MOD = (letter, name, duration, who, weeks, capstones) => ({
    title: `Elective ${letter} - ${name}`,
    duration,
    subtitle: name,
    chapters: [
        { title: "What you learn", topics: [who, ...weeks] },
        { title: "Capstone projects", topics: capstones },
    ],
});

const SYLLABUS = {
    h2: "Explore our Syllabus",
    sub: "5 terms, 12 modules and 360+ live hours, plus an optional Google Cloud module, from Linux basics to deploying AI on cloud.",
    prerequisite: "",
    modules: [
        MOD(1, "Linux Fundamentals", "25 Hours · Term 1", [
            "Linux basics and system administration: Linux architecture, kernel and shell, key commands, file permissions",
            "Users, access and monitoring: users and groups, sudo configuration, system monitoring with top and df",
            "Networking, SSH and shell scripting: static IPs, SSH keys, shell scripts, while and for loops",
            "Introduction to cloud computing: a first look at AWS, Azure and Google Cloud",
        ], ["Add and manage users and groups", "Configure sudo access", "Monitor a system with top and df", "Generate SSH keys", "Set up a static IP"], {
            head: "Project: real use case",
            items: ["Server health-check script: a shell script that checks disk, CPU and memory on a server and reports problems, the way a system administrator does every day"],
        }),
        MOD(2, "Python Programming", "40 Hours · Term 1", [
            "Python basics and environment setup: variables, data types, operators, setting up PyCharm and Jupyter",
            "Programming foundations: if-else, loops, functions, default arguments, *args and **kwargs",
            "Data handling and structures: lists, dictionaries, reading and writing files",
            "Advanced Python concepts: comprehensions, lambda expressions, exception handling",
            "Python for cloud and DevOps: cloud automation scripts, cloud libraries, deployment, monitoring APIs",
        ], ["Set up PyCharm and Jupyter", "Write functions with *args and **kwargs", "Read and write files safely", "Handle errors with try-except", "Automate a cloud task with a script"], {
            head: "Project: real use case",
            items: ["Cloud log analysis script: a Python script that pulls logs through a cloud monitoring API and flags the errors, so problems are found without reading logs by hand"],
        }),
        MOD(3, "AWS Cloud Mastery", "40 Hours · Term 2", [
            "AWS fundamentals: EC2, S3, RDS and Lambda, regions and availability zones, IAM, security groups, MFA",
            "AWS solution architecting: EC2 instance types and AMIs, Lambda triggers, S3 lifecycle and policies, EBS and Glacier",
            "Advanced AWS: RDS and DynamoDB, Redshift clusters, serverless with Lambda and API Gateway",
            "AWS certification preparation: scalable and fault-tolerant design, disaster recovery, migration tools, practice scenarios",
        ], ["Secure a root account with MFA", "Launch EC2 with security groups", "Create a Lambda function and trigger", "Manage S3 buckets and lifecycle", "Set up RDS backups and multi-AZ"], {
            head: "Industry project",
            items: ["Serverless application deployment: build and deploy a serverless application using cloud functions, with the whole process following a DevOps workflow (AWS Lambda, GitHub Actions, Serverless Framework)"],
        }),
        // brochure 2027 (22 Dec 2026): Azure is a core module in Term 2, in place of Google Cloud
        MOD(4, "Microsoft Azure Proficiency", "40 Hours · Term 2", [
            "The second major cloud: with AWS and Microsoft Azure you are ready to work in a multi-cloud setup, with preparation for Azure certification",
            "Azure administration and identity: portal and CLI, resource groups, billing alerts, role-based access, Active Directory",
            "Architecting solutions on Azure: load balancing, VPN, ExpressRoute, Azure SQL, Cosmos DB, microservices, serverless",
            "Advanced Azure specializations: Azure DevOps CI/CD pipelines, application modernization, governance, Blob tiers, Data Lake",
            "Azure certification preparation: Solutions Architect Expert exam readiness, core domains, study resources",
        ], ["Use the portal and basic CLI commands", "Set up resource groups and billing alerts", "Configure role-based access control", "Set up load balancing and VPN", "Build a CI/CD pipeline in Azure DevOps"], {
            head: "Case studies: real use case",
            items: ["Real-world cloud scenarios on Azure: work through real-world cloud scenarios and best practices as part of your Solutions Architect exam preparation"],
        }),
        MOD(5, "Server and Application Virtualization", "30 Hours · Term 3", [
            "Fundamentals of virtualization: Type 1 and Type 2 hypervisors, full and para-virtualization, VMware, KVM, Hyper-V",
            "Server and application virtualization: VM lifecycle, CPU, RAM, storage and network allocation, ThinApp and XenApp",
            "Containerization and orchestration: VMs and containers compared, unikernels, virtualization in hybrid and multi-cloud setups",
        ], ["Create, configure and clone a VM", "Allocate CPU, RAM, storage and network", "Package an app with ThinApp or XenApp", "Compare a VM with a container"], {
            head: "Project: real use case",
            items: ["Virtualized environment for an application: set up virtual machines with the right CPU, memory, storage and network for an application, then compare it with a container setup"],
        }),
        MOD(6, "Data Migration and Resilience", "25 Hours · Term 3", [
            "Data migration in multi-cloud: lift-and-shift, re-architecting, rollback planning, data integrity, less downtime",
            "Resilience and high availability: redundancy across availability zones, disaster recovery, RPO and RTO, automated backups",
            "Data migration with DevOps: CI/CD pipelines for migration, automated data handling and compliance, monitoring",
            "Case studies and real-world projects: enterprise migration projects, multi-cloud availability setups, securing cloud data",
        ], ["Plan a lift-and-shift with rollback", "Set up redundancy across zones", "Define RPO and RTO for recovery", "Automate incremental backups"], {
            head: "Real-world project",
            items: ["Resilient enterprise data migration: implement resilience in a data migration, with a multi-cloud high-availability setup and secured cloud data"],
        }),
        MOD(7, "DevOps Mastery and Tooling", "60 Hours · Term 4", [
            "Introduction to DevOps: DevOps lifecycle, key principles, culture and team roles",
            "Version control: Git workflow, branching, merging, tagging, GitHub and GitLab, pull requests",
            "Continuous integration: Jenkins, GitLab CI configuration, YAML syntax, runners, CI/CD pipelines",
            "Build and release management: Maven and Gradle, Nexus and JFrog Artifactory, release strategies, versioning",
            "Continuous delivery and deployment automation: Infrastructure as Code, Ansible playbooks and roles, Terraform configuration and state",
            "Container orchestration: Kubernetes pods, services, deployments, ConfigMaps and secrets, Helm charts",
            "Continuous monitoring: metrics and logging, Prometheus, Grafana dashboards, ELK Stack",
        ], ["Branch, merge and raise pull requests", "Build a CI pipeline in Jenkins", "Write Ansible playbooks", "Write Terraform configuration files", "Deploy on Kubernetes with Helm", "Build Grafana dashboards"], {
            head: "3 industry projects",
            items: [
                "CI/CD pipeline for a microservices application: a multistage CI/CD pipeline that deploys a microservices-based application to a cloud platform (Jenkins, GitLab CI/CD, Docker, Kubernetes, Helm, Terraform, Ansible)",
                "Cloud infrastructure automation with Terraform: an automated setup that creates and manages virtual machines, databases and storage (Terraform, AWS CloudFormation, Azure Resource Manager templates)",
                "Monitoring and logging solution on the cloud: monitoring and logging infrastructure for real-time data analysis and alerting (Prometheus, Grafana, ELK Stack, AWS CloudWatch, Datadog)",
            ],
        }),
        MOD(8, "Advanced Security and DevSecOps", "30 Hours · Term 4", [
            "Security in DevOps: shift-left security, SonarQube code scanning, container security, Vault secrets",
            "Site Reliability Engineering: SRE principles, SLOs, SLIs and SLAs, incident management, monitoring, alerting",
            "Advanced topics and best practices: GitOps with Flux and ArgoCD, CI/CD best practices, reducing build times, case studies",
        ], ["Scan code with SonarQube", "Manage secrets with Vault", "Define SLOs and SLIs", "Set up alerting for incidents", "Deploy with GitOps using ArgoCD"], {
            head: "Industry project",
            items: ["DevSecOps pipeline with security integration: a secure DevOps pipeline that builds security practices into the development and deployment cycle (Jenkins, Azure DevOps, GitLab CI/CD, Docker, OWASP ZAP, SonarQube)"],
        }),
        MOD(9, "GenAI Essentials for Cloud and DevOps", "30 Hours · Term 5", [
            "Generative AI in DevOps: GenAI overview, use cases in DevOps automation, Large Language Models like GPT",
            "Automating DevOps workflows: AI for Infrastructure as Code, CI/CD pipeline optimization, script generation",
            "AI-powered monitoring and incident resolution: real-time log analysis, incident detection, automated root cause analysis",
            "Cost optimization and resource management: resource forecasting, automated scaling, cost-saving strategies",
        ], [], {
            head: "4 hands-on GenAI projects",
            items: [
                "Automate infrastructure setup with Generative AI: AI-generated Terraform or Ansible scripts",
                "Real-time incident detection and resolution system: log analysis, anomaly detection, suggested fixes",
                "AI-enhanced cloud cost optimization tool: billing analysis with cost-saving actions",
                "Disaster recovery automation with AI: design, test and automate recovery plans",
            ],
        }),
        // new in the 2027 brochure (22 Dec 2026): MLOps Engineering, 20 hours in Term 5
        MOD(10, "MLOps Engineering", "20 Hours · Term 5", [
            "ML systems fail in production without engineering around them: you learn to deploy and monitor them, not to build algorithms",
            "Foundations of MLOps and production ML systems: ML lifecycle, the role of DevOps in ML systems, model packaging, inference services",
            "Cloud and Kubernetes-based ML deployment: ML inference on cloud, Kubernetes-based model deployment, CPU vs GPU",
            "Monitoring, observability and reliability: latency and error tracking, data drift and model drift, logging for AI services",
            "Model governance, CI/CD and production MLOps: model versioning, CI/CD for ML models, rollback strategies, securing AI APIs",
        ], [], {
            head: "In your work: cloud and DevOps",
            items: ["Operating ML in production: monitoring, versioning and CI/CD apply to ML models the way they apply to the applications you run"],
        }),
        MOD(11, "AI Platform Engineering", "20 Hours · Term 5", [
            "From Cloud and DevOps Engineer to AI Platform Engineer: run, serve and monitor LLMs in production",
            "Running LLMs on Kubernetes: tokens and context windows, Bedrock and self-hosted models, vLLM on EKS, KEDA",
            "LLM gateway and shared AI services: LiteLLM gateway, fallback and caching, RAG primer, pgvector, MCP",
            "Observability, cost and AI security: Langfuse tracing, promptfoo evals, cost dashboards, OWASP Top 10 for LLM apps",
            "Roles it prepares you for: AI Platform Engineer, LLMOps Engineer, ML Platform Engineer, AI Infrastructure Engineer",
        ], [], {
            head: "2 projects",
            items: [
                "Multi-team LLM gateway (LiteLLM, AWS Bedrock, Langfuse, Grafana)",
                "Self-hosted model serving on Kubernetes (AWS EKS, vLLM, KEDA, Prometheus)",
            ],
        }),
        // the optional add-on, outside the 12 modules and the 360+ hours (brochure 2027, 22 Dec 2026: Google Cloud moves
        // here from Term 2 as the optional module); the syllabus marks it "+" in place of a module number
        {
            ...MOD(0, "Google Cloud Platform (Optional)", "40 Hours · Term 5 · Optional", [
                "This optional module takes your cloud skills to Google Cloud, for work in a multi-cloud setup",
                "GCP basics and core services: accounts, projects, IAM roles, VMs, GKE clusters, buckets, Firestore, Bigtable",
                "Advanced architecting and networking: VPCs, subnets and peering, HTTP(S) load balancing, multi-region and hybrid cloud design",
                "Database management and big data: BigQuery, Dataproc, data migration tools, Cloud Monitoring and Cloud Logging",
            ], ["Create projects and IAM roles", "Manage VMs and GKE clusters", "Create VPCs, subnets and peering", "Set up HTTP(S) load balancing", "Set up alerts and Cloud Logging"], {
                head: "Project: real use case",
                items: ["Multi-region setup on Google Cloud: design a multi-region solution with VPCs, load balancing and monitoring, the way a production application is set up"],
            }),
            title: "Optional Module - Google Cloud Platform",
        },
        MOD(12, "Electives and Specialized Cloud Projects", "20 Hours · Term 5", [
            "Big data integration for cloud: big data services on AWS, Azure and GCP, real-time analytics, data lakes",
            "Advanced networking in multi-cloud: network design, load balancing, VPN, Direct Connect, peering, secure architectures",
            "Project-based learning and case studies: healthcare, e-commerce and finance scenarios, multi-cloud deployment projects",
            "Certification pathways and exam preparation: exam preparation for AWS, Azure and GCP certifications",
            "Your elective for your current role: network, system administration, IT support and operations, database or QA (Electives A-E below)",
        ], ["Use big data services on cloud", "Design a multi-cloud network", "Set up VPN and peering", "Practise certification exams"], {
            head: "Project: real use case",
            items: ["Multi-cloud deployment project: deploy and manage a real-world multi-cloud setup for an industry scenario: healthcare, e-commerce or finance"],
        }),
        ELECTIVE_MOD("A", "Cloud & DevOps for Network Professionals", "4 weeks", "For CCNA and network engineers moving to cloud: from Network Engineer to Cloud Engineer", [
            "Week 1: Cloud networking architecture, VPC design principles, CIDR planning, subnets, routing tables, gateways, and end-to-end traffic flow",
            "Week 2: Load balancing concepts, DNS routing strategies, traffic distribution, auto-scaling integration, and hybrid connectivity fundamentals",
            "Week 3: Network security controls, security groups vs NACLs, access rules, flow logs, monitoring, and network-level troubleshooting",
        ], [
            "Cloud Network Foundation Setup: design and deploy a secure cloud network with public and private subnets, routing rules and controlled access (AWS VPC, EC2, Security Groups)",
            "Cloud Network Architecture: implement load balancing, traffic routing and failover strategies, and analyze network performance (AWS ALB/NLB, Route 53, VPC Flow Logs)",
        ]),
        ELECTIVE_MOD("B", "Cloud & DevOps for System Administrators", "4 weeks", "For Windows and Linux admins moving to cloud infrastructure: from System Admin to Cloud Engineer", [
            "Week 1: Cloud-based system administration, OS hardening practices, user and access control, VM lifecycle management",
            "Week 2: Infrastructure automation concepts, configuration management, environment consistency, repeatable provisioning",
            "Week 3: Backup strategies, disaster recovery planning, high availability models, incident handling basics",
        ], [
            "Cloud Server Hardening & Automation: automate server hardening, patching and access management for cloud servers (Linux, AWS EC2, Ansible)",
            "Enterprise Infrastructure Migration to Cloud: migrate legacy infrastructure to the cloud with secure access and recovery planning (AWS EC2, IAM)",
        ]),
        ELECTIVE_MOD("C", "Cloud & DevOps for IT Support & IT Operations", "4 weeks", "For IT support teams moving to cloud operations: from IT Support to Cloud Ops Engineer", [
            "Week 1: Cloud operations fundamentals, shared responsibility model, SLAs, monitoring basics, understanding production systems",
            "Week 2: Alert handling workflows, incident management lifecycle, root cause analysis, operational automation concepts",
            "Week 3: AIOps foundations, AI-assisted monitoring, log analysis workflows, proactive operations mindset",
        ], [
            "Cloud Monitoring & Alerting System: configure monitoring dashboards and alerts to track infrastructure health (AWS CloudWatch, Linux)",
            "Automated Incident Response Workflow: build automated detection and remediation workflows for cloud incidents (Python, Lambda, CloudWatch)",
        ]),
        ELECTIVE_MOD("D", "Cloud & DevOps for Database Administrators", "3 weeks", "For DBAs moving to cloud data engineering: from Database Admin to Cloud Data Engineer", [
            "Week 1: Cloud database services, managed databases, backup strategies, recovery planning, HA concepts",
            "Week 2: Database deployment, scaling strategies, performance optimization, access control and security basics",
            "Week 3: Resilient database architectures, monitoring, failover planning, operational best practices",
        ], [
            "Cloud Database Deployment & Backup Automation: deploy managed databases with automated backup and recovery (AWS RDS, IAM)",
            "Scalable & Highly Available Database Architecture: design a resilient database system with monitoring and performance tuning (RDS Multi-AZ, monitoring tools)",
        ]),
        ELECTIVE_MOD("E", "Cloud & DevOps for QA Engineers", "3 weeks", "For QA engineers moving to cloud infrastructure: from QA Engineer to Cloud Engineer", [
            "Week 1: CI/CD pipeline integration, test suites into Jenkins and GitLab, quality gates, parallel execution, artifact storage",
            "Week 2: Infrastructure automation with Terraform, immutable test environment patterns, Selenium Grid on Kubernetes, container security",
            "Week 3: Cloud monitoring for QA, log aggregation for test results, alerting pipelines with CloudWatch and Prometheus, GitOps test governance",
        ], [
            "CI/CD Quality Gate Pipeline: integrate a test suite into a CI/CD pipeline with quality gates, parallel execution, S3 storage and Allure reporting (Jenkins, Docker, S3, Allure, Pytest)",
            "Cloud Test Infrastructure: provision test environments with Terraform and deploy Selenium Grid for parallel execution (Terraform, AWS EC2, Selenium Grid, Kubernetes, IAM)",
        ]),
    ],
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Tools: every tool, platform and cloud service the final brochure's modules, electives and projects name, plus the */
/* six kept capstones' own stacks (client, 18 Dec 2026: "Match the brochure"). Tools of the old syllabus that the    */
/* brochure no longer teaches are left out (Istio, Linkerd, Pulumi, Crossplane, KServe, WhyLabs...); MLflow stays for InferX */
/* ---------------------------------------------------------------------------------------------------------------- */

const TOOLS_V3 = [
    { label: "Cloud platforms", items: [{ name: "AWS", logo: "aws" }, { name: "Google Cloud (GCP)", logo: "googlecloud" }, { name: "Microsoft Azure", logo: "azure" }] },
    {
        label: "AWS services",
        items: [
            { name: "Amazon EC2", logo: "aws" },
            { name: "Amazon S3", logo: "aws" },
            { name: "Amazon S3 Glacier", logo: "aws" },
            { name: "Amazon EBS", logo: "aws" },
            { name: "Amazon VPC", logo: "aws" },
            { name: "AWS IAM", logo: "aws" },
            { name: "Elastic Load Balancing (ALB/NLB)", logo: "aws" },
            { name: "Amazon Route 53", logo: "aws" },
            { name: "VPC Flow Logs", logo: "aws" },
            { name: "AWS Lambda", logo: "aws" },
            { name: "Amazon API Gateway", logo: "aws" },
            { name: "Amazon RDS", logo: "aws" },
            { name: "Amazon DynamoDB", logo: "aws" },
            { name: "Amazon Redshift", logo: "aws" },
            { name: "Amazon EKS", logo: "aws" },
            { name: "AWS Organizations", logo: "aws" },
        ],
    },
    {
        label: "Google Cloud and Azure services",
        items: [
            { name: "Google Kubernetes Engine (GKE)", logo: "googlecloud" },
            { name: "BigQuery", logo: "googlecloud" },
            { name: "Dataproc", logo: "googlecloud" },
            { name: "Firestore", logo: "googlecloud" },
            { name: "Bigtable", logo: "googlecloud" },
            { name: "Google Cloud IAM", logo: "googlecloud" },
            { name: "Cloud Monitoring and Logging", logo: "googlecloud" },
            { name: "Azure Active Directory", logo: "azure" },
            { name: "Azure SQL", logo: "azure" },
            { name: "Azure Cosmos DB", logo: "azure" },
            { name: "Azure Blob Storage", logo: "azure" },
            { name: "Azure Data Lake", logo: "azure" },
            { name: "Azure ExpressRoute", logo: "azure" },
            { name: "Azure Policy", logo: "azure" },
        ],
    },
    {
        label: "Linux and coding",
        items: [
            { name: "Linux", logo: "linux" },
            { name: "Shell scripting", logo: "gnubash" },
            { name: "Python", logo: "python" },
            { name: "PyCharm", logo: "pycharm" },
            { name: "Jupyter", logo: "jupyter" },
            { name: "Git", logo: "git" },
            { name: "GitHub", logo: "github" },
            { name: "GitLab", logo: "gitlab" },
        ],
    },
    {
        label: "CI/CD and builds",
        items: [
            { name: "Jenkins", logo: "jenkins" },
            { name: "GitLab CI/CD", logo: "gitlab" },
            { name: "GitHub Actions", logo: "githubactions" },
            { name: "Azure DevOps", logo: "azure" },
            { name: "Argo CD", logo: "argo" },
            { name: "Flux", logo: "flux" },
            { name: "Maven", logo: "apachemaven" },
            { name: "Gradle", logo: "gradle" },
            { name: "Nexus", logo: "sonatype" },
            { name: "JFrog Artifactory", logo: "jfrog" },
            { name: "Serverless Framework", mono: "SF" },
        ],
    },
    {
        label: "Testing and code quality",
        items: [
            { name: "SonarQube", logo: "sonarqube" },
            { name: "OWASP ZAP", mono: "ZAP" },
            { name: "Selenium Grid", logo: "selenium" },
            { name: "Pytest", logo: "pytest" },
            { name: "Allure", mono: "Al" },
        ],
    },
    {
        label: "Containers and orchestration",
        items: [
            { name: "Docker", logo: "docker" },
            { name: "Kubernetes", logo: "kubernetes" },
            { name: "Helm", logo: "helm" },
            { name: "KEDA", mono: "KE" },
            { name: "Karpenter", mono: "Ka" },
        ],
    },
    {
        label: "Virtualization",
        items: [
            { name: "VMware", logo: "vmware" },
            { name: "VMware ThinApp", logo: "vmware" },
            { name: "KVM", mono: "KVM" },
            { name: "Hyper-V", mono: "HV" },
            { name: "Citrix XenApp", logo: "citrix" },
        ],
    },
    {
        label: "Infrastructure as code",
        items: [
            { name: "Terraform", logo: "terraform" },
            { name: "Ansible", logo: "ansible" },
            { name: "AWS CloudFormation", logo: "aws" },
            { name: "Azure Resource Manager", logo: "azure" },
            { name: "Checkov", mono: "Ck" },
        ],
    },
    {
        label: "Data migration",
        items: [
            { name: "AWS DMS", logo: "aws" },
            { name: "AWS Application Discovery Service", logo: "aws" },
            { name: "AWS Migration Hub", logo: "aws" },
            { name: "PostgreSQL", logo: "postgresql" },
        ],
    },
    {
        label: "Cloud security (DevSecOps)",
        items: [
            { name: "HashiCorp Vault", logo: "vault" },
            { name: "Trivy", logo: "trivy" },
            { name: "Syft", mono: "Sy" },
            { name: "Cosign", mono: "Co" },
            { name: "Kyverno", mono: "Ky" },
            { name: "OPA Gatekeeper", mono: "GK" },
        ],
    },
    {
        label: "Monitoring and logs",
        items: [
            { name: "AWS CloudWatch", logo: "aws" },
            { name: "Prometheus", logo: "prometheus" },
            { name: "Alertmanager", logo: "prometheus" },
            { name: "Grafana", logo: "grafana" },
            { name: "Loki", logo: "grafana" },
            { name: "ELK Stack", logo: "elasticstack" },
            { name: "Elasticsearch", logo: "elasticsearch" },
            { name: "Logstash", logo: "logstash" },
            { name: "Kibana", logo: "kibana" },
            { name: "Datadog", mono: "DD" },
            { name: "OpenTelemetry", logo: "opentelemetry" },
        ],
    },
    {
        label: "Cloud cost",
        items: [
            { name: "AWS Cost Explorer", logo: "aws" },
            { name: "OpenCost", mono: "OC" },
        ],
    },
    {
        label: "GenAI and AI platform",
        items: [
            { name: "OpenAI APIs", logo: "openai" },
            { name: "Amazon Bedrock", logo: "bedrock" },
            { name: "vLLM", logo: "vllm" },
            { name: "LiteLLM", mono: "LL" },
            { name: "Langfuse", logo: "langfuse" },
            { name: "promptfoo", mono: "pf" },
            { name: "pgvector", logo: "postgresql" },
            { name: "MCP", logo: "mcp" },
            { name: "LangGraph", logo: "langgraph" },
            { name: "Qdrant", logo: "qdrant" },
            { name: "scikit-learn", logo: "scikitlearn" },
            { name: "MLflow", logo: "mlflow" },
        ],
    },
];

/* ---------------------------------------------------------------------------------------------------------------- */
/* The copy object                                                                                                    */
/* ---------------------------------------------------------------------------------------------------------------- */

export const mastersCopyV2 = {
    ...mastersCopy,
    /* SEO pass (18 Dec 2026): "AI DevOps course" and "cloud engineer course", the page's top queries, were only in the
       title tag; now in the hero line, four H2s and the FAQ */
    // 3 lines on phones from 360px to 430px (the hero rule)
    intro: "An AI DevOps and cloud engineer course for IT professionals: 360+ live hours, a role-based elective and dedicated placement support.",
    // the final brochure's figures (18 Dec 2026): 40k+ professionals upskilled, 360+ live hours, 10+ projects
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "360+ hours of live classes", "10+ projects"],
    roadmap: {
        skills: ["Linux & Python", "AWS & Azure", "Virtualization & Migration", "DevOps & DevSecOps", "GenAI & MLOps", "AI Platform Engineering"],
        icons: [Code2, Cloud, Layers, Wrench, Sparkles, Cpu],
        from: "IT Professional",
        goal: "Cloud & DevOps Professional",
        duration: "9 months",
    },
    feeTitle: "AI DevOps Course Fees and Batch Details",
    phoneCompact: true,
    // cloud and DevOps learners only (client, 18 Dec 2026): the 6 real cloud reviews + 2 on mentors and support,
    // and the 2 real DevOps alumni first in the photo strip
    stories: {
        reviews: ["Kumod", "Pihu Mallik", "Nikhil R", "Ashok Naagar", "Venkatramana Munsif", "Jogindra Kumar", "Brunda M", "athreyaahuja"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
    },
    tools: { ...mastersCopy.tools, title: "DevOps, Cloud and AIOps Tools You Will Use", groups: TOOLS_V3 },
    answer: {
        tag: "What this program teaches",
        h2: "What Is AI DevOps and Cloud Engineering?",
        // 40-60 words, definition first, so answer engines can lift it whole
        // tightened for phones (client, 18 Dec 2026: "looks too much verbose"); still a whole answer engines can lift
        lead: "AI DevOps is cloud and DevOps engineering with AI built into operations. Engineers build and run software on AWS, Azure and Google Cloud, automate delivery with CI/CD and infrastructure as code, and use GenAI and AI platforms to catch incidents, find root causes, serve LLMs and control cost.",
        points: [
            { title: "Build on AWS and Azure", body: "Linux, Python, AWS, Microsoft Azure, virtualization and data migration, with Google Cloud as an option." },
            { title: "Automate and secure delivery", body: "CI/CD, Terraform, Ansible, Kubernetes, GitOps, DevSecOps and SRE." },
            { title: "Bring AI into operations", body: "GenAI for incidents, scaling, cost and recovery, and LLMs served on Kubernetes." },
        ],
        source: {
            text: "82% of container users now run Kubernetes in production, and 66% of organisations hosting GenAI models use it for inference.",
            label: "CNCF Annual Survey 2025",
            href: "https://www.cncf.io/announcements/2026/01/20/kubernetes-established-as-the-de-facto-operating-system-for-ai-as-production-use-hits-82-in-2025-cncf-annual-cloud-native-survey/",
        },
    },
    why: {
        ...mastersCopy.why,
        title: "Why This AI DevOps Course Works for IT Professionals",
        lede: "Cloud and DevOps careers are built on what you have run, not watched: 360+ live hours, 10+ projects, two real deployments and an elective for your current role.",
        why: [
            { Icon: Briefcase, title: "360+ hours, all live", body: "100% live online or hybrid classes with industry mentors, around your job." },
            { Icon: Rocket, title: "10+ projects, 2 deployments", body: "Labs, industry, GenAI and AI platform projects, your app live on cloud, and LLMs deployed for an AI Co-Lab client." },
            { Icon: Layers, title: "Your track, your way", body: "Electives for network, sysadmin, IT support, database and QA. Add more AI, swap modules or bring your own project." },
            { Icon: Users, title: "1:1 mentor support", body: "1:1 doubt sessions, and your own mentor on the Learnbay app, replying in 10-15 minutes." },
            { Icon: InfinityIcon, title: "3+ years of live classes", body: "Pause and resume, or change your batch. 3 years of placement support for eligible learners." },
            { Icon: Award, title: "Microsoft and AWS", body: "Microsoft and AWS exam vouchers in the fee, plus Learnbay and AI Co-Lab startup certificates." },
        ],
        who: [
            { Icon: Cpu, title: "System admins and IT operations", body: "Add cloud, automation and Kubernetes, and run your systems as code." },
            { Icon: Headset, title: "Technical and IT support", body: "Move from closing tickets to building pipelines, monitoring and automated fixes." },
            { Icon: Network, title: "Network, database and QA", body: "1+ year in IT, with an elective that starts from the job you do now." },
        ],
        yes: [
            "You have 1+ year of work experience in IT",
            "You want AI inside your cloud and DevOps work, not beside it",
            "You want live classes that fit around your job",
            "You want a portfolio of running systems, not just a certificate",
        ],
    },
    // the final brochure's (v17) pages 4, 5, 9, 10 and 11 in its own words (client, 18 Dec 2026: "Are features like BYOP
    // and Project etc highlighted ... make the required corrections on page"); see ../way.tsx
    way: {
        tag: "The Learnbay way",
        title: "Cloud and DevOps Training Your Way: Your Track, Your Project, a Real Client",
        lede: "Modern roles need a modern way to learn. In 2027, learning the traditional way will not get you there.",
        traditional: { head: "The traditional way", items: ["Recorded videos", "A fixed syllabus", "Practice labs", "A certificate alone"] },
        learnbay: {
            head: "The Learnbay way",
            items: [
                { title: "AI-integrated modern curriculum", body: "Cloud and DevOps, taught with AI built in." },
                { title: "Project-based learning", body: "Every skill you learn, you use on a real project." },
                { title: "Customise your own track", body: "Add more AI, choose other modules or skip a few." },
                { title: "Bring Your Own Project (BYOP)", body: "Your project and use case, guided by our mentors." },
            ],
        },
        track: {
            title: "Customise your own track",
            line: "Every learner is different. Your track should be too.",
            body: "We believe every learner has a different requirement, so you can customise your track. Your Program Advisor helps you plan it.",
            options: ["Add more AI", "Choose other modules", "Skip a few"],
            note: "For example, skip Microsoft Azure and add AI Platform Engineering. Yours will look different.",
        },
        byop: {
            title: "Bring Your Own Project (BYOP)",
            line: "Bring your own project. Our mentors guide you.",
            body: "Have a project or a use case of your own? Bring it. Our mentors and industry experts guide you through it.",
            rows: [
                { label: "You bring", items: ["Your project", "Your use case"] },
                { label: "We bring", items: ["Our mentors", "Industry experts"] },
                { label: "You build", items: ["A project tailored to your needs"] },
            ],
            note: "Not a project we picked. The one you need. Your Program Advisor helps you plan it.",
        },
        colab: {
            title: "AI Co-Lab Experience",
            line: "A real client. A real brief. A real deployment.",
            body: "You join a small team, take a brief from a client and deploy LLMs to solve their problem, with mentors beside you.",
            steps: [
                { title: "Join a project team", body: "A small learner team, the way a company staffs a project." },
                { title: "Take the client brief", body: "An actual business problem from an AI-first company." },
                { title: "Build with mentors beside you", body: "Industry experts and mentors review your work." },
                { title: "Deploy in the Client Room", body: "Your team deploys LLMs for the client and presents the result." },
            ],
            gainHead: "What you gain: real work experience",
            gains: ["A client deployment you can walk any interviewer through", "Experience of working to a real brief, in a real team", "Business outcomes to talk about, not just tools"],
            partners: "AI project partners: Elevon AI, Outspokn, Fermion, CodeMYX and more.",
        },
        included: {
            head: "Also included",
            items: [
                "3+ years of live class access",
                "Pause and resume",
                "Change your batch",
                "Two real deployments: your app on cloud, LLMs for a client",
                "Client Room for deployments",
                "1:1 doubt sessions",
                "Microsoft and AWS exam vouchers",
                "AI Platform Engineering, now part of the program",
            ],
        },
    },
    skillCheck: {
        title: "See what stands between you and a cloud and DevOps role.",
        // the lede no longer repeats the panel's line word for word (18 Dec 2026)
        lede: "Find out how AI-ready you are before you start.",
        points: ["Takes 10 minutes, online", "Shows how AI-ready you are", "Your result opens right after you submit"],
        panelTitle: "Check Your AI Skill Gap",
        panelLede: "A 10-minute online AI skill gap test that shows how AI-ready you are, based on your background.",
    },
    flagship: {
        projects: FLAGSHIP,
        // thumbnails only, no videos (client, 18 Dec 2026: "remove videos from both pages keep just the thumbnail as image")
        imageOnly: true,
        tag: "Capstone projects",
        title: "6 Flagship Capstones. Automated, Secured, Shipped.",
        lede: "Six advanced capstones: cloud migration, DevSecOps, multicloud, AIOps, FinOps and LLM infrastructure. Each starts as a client brief and ends in a measured result and a live demo to a panel.",
        proofs: ["Infrastructure and pipelines as code", "A live demo", "A measured before and after report", "A panel presentation"],
    },
    industry: INDUSTRY,
    projectCounts: [
        { value: "10+", label: "Projects on the roadmap" },
        { value: "11", label: "Industry, GenAI and AI platform projects, built by everyone" },
        { value: "2", label: "Capstones in your elective, matched to your role" },
    ],
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* The data file's own fields in V2 words                                                                             */
/* ---------------------------------------------------------------------------------------------------------------- */

export function mastersDataV2(d) {
    return {
        ...d,
        meta: {
            ...d.meta,
            /* 18 Dec 2026, from the client team's Semrush + Search Console export: the page's biggest queries are "cloud engineer
               course(s)" (~400 impressions, position 58), "ai devops course" (175, position 16), "ai devops certification" (135),
               "devops with ai course" (position 5) and "devops master course / program" (position 7-9). Title carries "AI DevOps
               Course", "Cloud Engineer" and "Masters Program" in under 60 characters. */
            title: "AI DevOps Course & Cloud Engineer Masters Program | Learnbay",
            description: "AI DevOps and Cloud Engineer course: 9 months, 360+ live hours, AWS, Azure, DevSecOps, GenAI, MLOps and AI platform engineering training.",
        },
        hero: {
            ...d.hero,
            points: ["Work on startup-driven GenAI and agentic AI projects for cloud and DevOps.", "Get directly certified by the startups you build for"],
            // the final brochure: 9 months, Microsoft and AWS exam vouchers, no IBM (client, 18 Dec 2026)
            certLogos: d.hero.certLogos.filter((l) => l.alt !== "IBM"),
            facts: d.hero.facts.map((f) => f.label === "Duration" ? { ...f, value: "9 months" } : f.label === "Certification" ? { ...f, value: "Microsoft and AWS" } : f),
        },
        overview: {
            ...d.overview,
            stats: [
                { value: "360+ Hours", label: "of Live Instructor-Led Classes" },
                { value: "10+ Guided", label: "Hands-On Projects", body: "Labs, module, industry, GenAI and AI Platform Engineering projects, and a real client deployment in the AI Co-Lab." },
                { value: "3+ Years", label: "Live Class Access", body: "New modules and tools get added, and you can attend those too." },
                d.overview.stats[3],
            ],
        },
        placement: {
            h2Before: "Cloud and DevOps Course with ",
            h2Key: "Placement Support",
            cards: [
                // the client's phrases (18 Dec 2026): "dedicated placement support" and "interview calls from partner companies";
                // the brochure's Career Services Pro: 3 years, 100% job assistance, six 1:1 mocks, resume, 1:1 LinkedIn profiling
                { title: "Placement Support", body: "3 years of dedicated placement support and 100% job assistance for cloud, DevOps, SRE and architect roles.", icon: "briefcase" },
                { title: "Mock Interviews", body: "Six 1:1 mock interviews with industry experts on system design, Kubernetes, CI/CD and troubleshooting.", icon: "interview" },
                { title: "Resume BuildUp", body: "A resume rebuilt around your new skills and two deployments, plus 1:1 LinkedIn profiling.", icon: "resume" },
                { title: "Interview Calls", body: "Guaranteed interview calls from partner companies, with feedback after every round.", icon: "calls" },
            ],
        },
        comparison: {
            h2: "Learnbay vs Other Cloud and DevOps Courses",
            columns: ["Feature", "Learnbay", "Other Program"],
            rows: [
                { feature: "Live teaching", ours: "360+ hours of live classes", others: "Often fewer live hours, or mostly recorded" },
                { feature: "Capstone projects", ours: "6 advanced capstones", others: "One final project, if any" },
                { feature: "Real deployments", ours: "Your app on cloud, and LLMs deployed for an AI Co-Lab client", others: "Practice labs only" },
                { feature: "Exam vouchers", ours: "Microsoft and AWS, in the fee", others: "Usually paid separately" },
                { feature: "Access to Live Classes", ours: "3+ years, with pause and resume and batch change", others: "Usually Limited (6-12 months)" },
                { feature: "Built for", ours: "IT professionals with 1+ year of experience", others: "Mixed batches, often freshers" },
                { feature: "Role-based electives", ours: "Network, system admin, IT support and ops, database, QA", others: "One track for everyone" },
                { feature: "Your own track", ours: "Customise your track, or bring your own project (BYOP)", others: "A fixed syllabus" },
                { feature: "AI in the syllabus", ours: "GenAI and AI Platform Engineering as full modules", others: "An AI add-on, if any" },
                { feature: "Clouds", ours: "AWS, Azure and Google Cloud", others: "Usually one cloud" },
                { feature: "Project Certificates", ours: "AI Co-Lab live startup project certificate", others: "No project certificate" },
                { feature: "Learning Mode", ours: "Live Online / Hybrid", others: "Primarily online, large batches" },
            ],
        },
        /* the final brochure's "Certification and Exam Vouchers" (no IBM, client 18 Dec 2026): the IBM GenAI and IBM Cloud &
           DevOps certificates and their sample images are left out; Microsoft, AWS and Learnbay stay, plus the AI Co-Lab
           startup certificate the page already promises */
        certification: {
            ...d.certification,
            h2: "Cloud and DevOps Certification: Microsoft and AWS",
            points: [
                "Microsoft and AWS certification exam vouchers are part of the course.",
                "Prepare for Azure Fundamentals, Azure Administrator Associate and Azure Solutions Architect.",
                "Exam preparation for AWS Solutions Architect, SysOps and DevOps.",
            ],
            others: [
                { title: "Certification in Collaboration with Microsoft", points: ["Microsoft certification exam voucher included.", "Azure Fundamentals, Azure Administrator Associate and Azure Solutions Architect."] },
                { title: "AWS Certifications", points: ["AWS certification exam voucher included.", "Exam preparation for AWS Solutions Architect, SysOps and DevOps."] },
                ...d.certification.others
                    .filter((o) => /Learnbay/.test(o.title))
                    .map((o) => ({ ...o, points: ["Awarded when you complete the program.", ...o.points] })),
                { title: "AI Co-Lab Startup Project Certificate", points: ["Certified directly by the AI startup you build for in the AI Co-Lab."] },
            ],
            deck: d.certification.deck.filter((c) => !/IBM|Cloud & DevOps Certification/.test(c.alt)),
        },
        admission: {
            ...d.admission,
            body: "Three steps from first call to first class.",
            steps: [
                { title: "Evaluation Call", line: "Share your role and goal; we confirm the 1 year of work experience." },
                { title: "Screening Call", line: "A counsellor maps your skills to the syllabus and suggests your elective." },
                { title: "Block your seat", line: "Pay in one go or in installments, and get your onboarding plan." },
            ],
        },
        // the 2027 brochure's 5 terms and 12 modules (plus optional Google Cloud), then Electives A-E (V3 no longer adds the old Elective A)
        syllabus: SYLLABUS,
        faq: { ...d.faq, h2: "AI DevOps and Cloud Engineer Course FAQs", groups: FAQ_V2 },
        /* Course schema (18 Dec 2026): the course's own name in place of the title tag, the live hours as the workload (was
           "P8M", the duration), "Paid" as Google's course category, and what it teaches and awards */
        jsonLd: {
            ...d.jsonLd,
            name: "AI Powered Cloud and DevOps Engineering Masters Certification Program",
            workload: "PT360H",
            category: "Paid",
            teaches: ["Linux and Python", "AWS and Microsoft Azure", "Virtualization and data migration", "DevOps and DevSecOps", "GenAI for cloud and DevOps", "MLOps engineering", "AI platform engineering", "Google Cloud (optional)"],
            credential: "Microsoft and AWS certification exam vouchers, a Learnbay course completion certificate and an AI Co-Lab startup project certificate",
            language: "en",
        },
    };
}

/* The FAQ: every live answer's facts kept (the "Google Cloud Course" naming slip fixed to this program's name), plus the
   questions learners search, answered first in 40-60 words. */
const FAQ_V2 = [
    {
        id: "about",
        label: "About the Field",
        items: [
            {
                q: "What is AI-powered DevOps?",
                a: "AI-powered DevOps uses AI across software delivery and operations: copilots that explain failed builds, anomaly detection that spots incidents early, assistants that draft root causes and fixes, predictive autoscaling and cost optimisation. Engineers stay in charge and approve the changes. This program teaches it through its GenAI Essentials for Cloud and DevOps and AI Platform Engineering modules.",
            },
            {
                q: "What is AIOps?",
                a: "AIOps (AI for IT operations) uses machine learning and GenAI on monitoring data, such as metrics, logs, traces and alerts, to spot anomalies, group related alerts into one incident, suggest the root cause and speed up the fix. In this program you build it hands-on, including an AIOps incident copilot with a human approval gate.",
            },
            {
                q: "What is the difference between DevOps, AIOps and MLOps?",
                a: "DevOps builds and automates the path from code to production. AIOps applies AI to operations data to detect, group and resolve incidents faster. MLOps applies DevOps practices to machine learning models: training, versioning, deploying and monitoring them. This program covers DevOps and AIOps in depth, and its AI Platform Engineering module brings the same practices to LLMs: serving, tracing, evaluating and releasing them.",
            },
            {
                q: "What is AI platform engineering?",
                a: "AI platform engineering builds and runs the shared platform a company's teams use for LLMs: model serving on Kubernetes, an LLM gateway with fallback and caching, tracing, evaluations, cost dashboards and AI security. In this program it is a core Term 5 module, with a multi-team LLM gateway and self-hosted model serving on Kubernetes as its projects.",
            },
            {
                q: "Will AI replace DevOps engineers?",
                a: "AI is changing the job, not removing it. AWS DevOps Agent and Azure SRE Agent both became generally available in March 2026 to investigate incidents, and humans still approve production changes. Engineers who can build, run and supervise these AI systems are the ones teams now look for.",
            },
            {
                q: "AWS or Azure: which is better for a DevOps career in India?",
                a: "Learn both. AWS is widely used across Indian product companies and startups, while Azure is strong in enterprises and Microsoft-stack firms. This program covers AWS and Microsoft Azure in depth, with an optional Google Cloud module and multi-cloud projects, so you can work with any of them.",
            },
            {
                q: "DevOps vs SRE vs platform engineering: what is the difference?",
                a: "DevOps is the practice of joining development and operations through automation. Site reliability engineering (SRE) applies engineering to keep systems reliable, with SLOs and incident response. Platform engineering builds the internal platform developers self-serve from. The skills overlap, and this program's projects cover all three.",
            },
            {
                q: "What is the DevOps engineer salary in India?",
                a: "Glassdoor puts the average DevOps engineer salary in India at about ₹9.65 lakh a year, from 15,000+ reported salaries (June 2026), and Payscale reports about ₹14.8 lakh for mid-career DevOps engineers. Pay rises with cloud certifications, Kubernetes and automation depth, and AI skills such as AIOps and MLOps.",
            },
            {
                q: "Is DevOps a good career in India?",
                a: "Yes, for IT professionals who like automation and running systems. Every company moving to the cloud needs people to build pipelines, run Kubernetes and keep production reliable, and AI is adding AIOps and MLOps work on top. DevOps also leads into SRE, platform engineering, cloud architect and MLOps roles.",
            },
            {
                q: "How to become a DevOps engineer or cloud engineer?",
                a: "Learn Linux and scripting, then one cloud deeply (AWS or Azure), then CI/CD, containers, Kubernetes and infrastructure as code with Terraform, then security and monitoring. Prove it with projects that run in the cloud. This program follows that path over 9 months and adds GenAI and AI platform engineering.",
            },
            {
                q: "What skills does a DevOps engineer need?",
                a: "Linux and networking, Python or shell scripting, Git, CI/CD pipelines, Docker and Kubernetes, infrastructure as code (Terraform), at least one cloud (AWS or Azure), monitoring and incident response, and security basics. Today, AIOps, MLOps and using GenAI in operations are fast becoming part of the job too.",
            },
        ],
    },
    {
        id: "course-related",
        label: "Course Related",
        items: [
            // the page's top search terms, answered first (18 Dec 2026)
            {
                q: "What is an AI DevOps course?",
                a: "An AI DevOps course teaches cloud and DevOps engineering with AI built into operations: CI/CD, Kubernetes, infrastructure as code and cloud platforms, plus GenAI, AIOps and AI platform engineering for monitoring, incidents, cost and LLMs. Learnbay's AI DevOps course is a 9-month live program with 360+ hours, 10+ projects and Microsoft and AWS certification exam vouchers.",
            },
            {
                q: "Is this a good cloud engineer course for IT professionals?",
                a: "Yes. This cloud engineer course takes IT professionals with 1+ year of experience from Linux and Python to AWS, Microsoft Azure, virtualization and data migration, then adds DevOps, DevSecOps, GenAI, MLOps and AI platform engineering, with Google Cloud as an option. An elective starts from your current role: network, system admin, IT support, database or QA.",
            },
            {
                q: "Which AI DevOps certification will I get?",
                a: "Microsoft and AWS certification exam vouchers are included in the course fee, with preparation for Azure Fundamentals, Azure Administrator Associate and Azure Solutions Architect, and for AWS Solutions Architect, SysOps and DevOps. You also earn the Learnbay course completion certificate and an AI Co-Lab startup project certificate.",
            },
            {
                q: "Is this a cloud computing course or a DevOps course?",
                a: "Both. It is a cloud computing and DevOps course in one masters program: Linux and Python first, then AWS and Microsoft Azure, virtualization and data migration, then DevOps and DevSecOps, then GenAI, MLOps and AI platform engineering, with Google Cloud as an option. It suits IT professionals who want to become cloud engineers, DevOps engineers or both.",
            },
            {
                q: "What is the duration of the Cloud and DevOps Engineering Masters Program?",
                a: "9 months of live online sessions in 5 terms, after which you are a certified DevOps and cloud professional, and you are job ready for cloud and DevOps roles by month 6. The training is instructor-led, with flexible sessions, and you can keep attending live classes for 3+ years.",
            },
            {
                q: "What is the DevOps course syllabus?",
                a: "5 terms, 12 modules and 360+ live hours, plus an optional Google Cloud module. Term 1: Linux Fundamentals and Python Programming. Term 2: AWS Cloud Mastery and Microsoft Azure Proficiency. Term 3: Server and Application Virtualization, and Data Migration and Resilience. Term 4: DevOps Mastery and Tooling, and Advanced Security and DevSecOps. Term 5: GenAI Essentials for Cloud and DevOps, MLOps Engineering, AI Platform Engineering, the optional Google Cloud Platform module, and Electives and Specialized Cloud Projects, with one elective for your current role. The full syllabus is on this page.",
            },
            {
                q: "What is the AI Co-Lab experience?",
                a: "You join a small learner team, take a brief from an AI-first company and deploy LLMs to solve its problem, with mentors and industry experts reviewing your work. Your team deploys in the Client Room and presents the result, so you have a real client deployment to walk any interviewer through. AI project partners include Elevon AI, Outspokn, Fermion and CodeMYX.",
            },
            {
                q: "Can I customise my track or bring my own project?",
                a: "Yes. You can add more AI, choose other modules or skip a few, and your Program Advisor helps you plan your track. With BYOP (Bring Your Own Project), you bring a project or use case of your own and our mentors and industry experts guide you through it.",
            },
            {
                q: "Can I take this DevOps course online while working?",
                a: "Yes. It is a live online DevOps course built for working professionals, with flexible instructor-led sessions and a hybrid option. If a busy month at work gets in the way, you can pause and resume where you left off or change your batch, and you can keep attending live classes for 3+ years.",
            },
            {
                q: "Which is the best AI DevOps and cloud course for working professionals?",
                a: "Look at live hours, projects, AI depth and support. This program gives 360+ hours of live classes over 9 months, 10+ projects including two real deployments, GenAI and AI Platform Engineering modules, role-based electives, Microsoft and AWS exam vouchers and 3+ years of live class access, at ₹1,59,000 + 18% GST.",
            },
            {
                q: "What prerequisites are required to enroll in this AI DevOps course?",
                a: "At least 1 year of work experience in IT. The program suits entry to mid-level IT professionals: system administrators, solution architects, technical and IT support engineers, database administrators, network engineers, QA and test engineers, IT operations and infrastructure teams and other IT experts are most welcome.",
            },
            {
                q: "Is this cloud computing course suitable for beginners in IT?",
                a: "No. It is not a match for freshers, whatever their domain, because it needs at least 1 year of work experience in IT. It is a DevOps training for working professionals.",
            },
            {
                q: "Do I need coding experience to learn DevOps?",
                a: "Basic scripting helps, but you do not need to be a developer. The program teaches Linux and Python for automation in its first modules, before CI/CD, infrastructure as code and Kubernetes.",
            },
            {
                q: "Can I switch from IT support, system administration or testing to DevOps?",
                a: "Yes, and this program is built for that move. Each role has its own elective: IT support and operations, system administration, network, database and QA. You start from the work you already know and add cloud, automation and AI on top.",
            },
            {
                q: "What cloud platforms are covered in the Cloud and DevOps Engineering Masters Program?",
                a: "Amazon AWS and Microsoft Azure in depth, and Google Cloud in an optional module, with hands-on labs in their concepts and tools, plus multi-cloud networking, data migration, high availability and disaster recovery.",
            },
            {
                q: "How do I stay updated on course content and any changes?",
                a: "Through Learnbay's own app. It keeps you updated on recent developments, lets you chat with your groups and mentors to clear doubts, and carries every update on course content, alongside the live sessions.",
            },
            {
                q: "How does the program get updated with the recent developments in cloud technology and DevOps practices?",
                a: "Learnbay tracks major industry developments worldwide and their effect on job roles, through industry research, networking with industry experts and tie-ups with industry partners. The syllabus is updated continuously to match, including AWS, Microsoft Azure and GCP.",
            },
            {
                q: "How does this program prepare students for real-world cloud and DevOps challenges?",
                a: "Through capstone projects and trainer-led sessions by industry professionals, who bring real-time issues from cloud and DevOps work into class. You also gain insight into your domain specialization and generative AI, which prepares you for where the field is going.",
            },
        ],
    },
    {
        id: "payments-scholarships",
        label: "Payments & Scholarships",
        items: [
            { q: "What are the DevOps course fees?", a: "The AI-powered cloud and DevOps course fee is INR 1,59,000 plus 18% GST. No-cost EMI is available, and the fee includes the Microsoft and AWS certification exam vouchers." },
            { q: "Are there any payment installment options available?", a: "Yes. You can pay in installments through a credit card, UPI or internet banking, and no-cost EMI is available." },
            { q: "Can I pay for the course using credit cards, and are there other payment methods accepted?", a: "Yes, you can pay by credit card. UPI and internet banking are also accepted." },
            { q: "Is there a refund policy in case I need to withdraw from the program?", a: "Yes. There is a simple refund and cancellation policy for learners who need to withdraw. For details, see Learnbay's Refund/Cancellation Policy." },
            {
                q: "Are there any additional costs for course materials, textbooks, or certification exams?",
                a: "No. The course fee covers course materials, textbooks and certification exams, so there is nothing more to pay to get started.",
            },
        ],
    },
    {
        id: "capstone-and-real-time-projects",
        label: "Capstone and Real-Time Projects",
        items: [
            {
                q: "How many DevOps projects will I build?",
                a: "10+ projects across the 5 terms: lab exercises and module projects, five real-time industry projects (a CI/CD pipeline for microservices, Terraform infrastructure automation, monitoring and logging on the cloud, a serverless application deployment and a DevSecOps pipeline), 4 GenAI projects, 2 AI Platform Engineering projects and a real client deployment in the AI Co-Lab, plus 2 capstones in your elective.",
            },
            {
                q: "Could you elaborate on the capstone project and its significance in the program?",
                a: "Capstone projects put you through real business scenarios, so you solve them with tools employers value. They let you practise in-demand tools, show where you can improve, and build a portfolio that proves your skills to recruiters, which helps your earning potential.",
            },
            {
                q: "What kind of AI projects will I build?",
                a: "Projects that put AI inside operations: infrastructure setup with GenAI, real-time incident detection and resolution, a cloud cost optimization tool and disaster recovery automation with AI; then a multi-team LLM gateway and self-hosted model serving on Kubernetes. The capstones add an AIOps incident copilot with a human approval gate, a FinOps agent and an LLM inference platform, and in the AI Co-Lab your team deploys LLMs for a real client, with startup-driven GenAI and agentic AI projects.",
            },
        ],
    },
    {
        id: "certification",
        label: "Certification",
        items: [
            { q: "Is there any accredited certification after course completion?", a: "Yes. With the Microsoft and AWS certification exam vouchers in the fee you can earn globally accredited Microsoft and AWS certifications, and you receive the Learnbay certificate once you complete the course and projects." },
            { q: "Which cloud and DevOps certifications do I receive?", a: "Along with the Microsoft and AWS certification exam vouchers and the Learnbay course completion certificate, you will receive:", list: ["One AI Co-Lab live start up project certificate"] },
            {
                q: "Are there any additional costs associated with AWS and Azure certification?",
                a: "No. The course fee includes the AWS and Microsoft Azure certification voucher costs, so there are no extra expenses for the certification exams covered under the program.",
            },
        ],
    },
    {
        id: "job-assistance",
        label: "Job Assistance",
        items: [
            {
                q: "Does this AI DevOps course come with placement support?",
                a: "Yes. Eligible learners get 3 years of dedicated placement support and 100% job assistance: resume building, 1:1 LinkedIn profiling, six 1:1 mock interviews, interview support, and interview calls from partner companies, with feedback after every round. To be eligible, score at least 70% in program tasks and assignments.",
            },
            {
                q: "Which roles does this program prepare me for?",
                a: "Cloud Engineer, DevOps Engineer, Site Reliability Engineer, Cloud Architect, Automation Engineer, Cloud Security Specialist and Infrastructure Engineer. The AI Platform Engineering module adds AI Platform Engineer, LLMOps Engineer, ML Platform Engineer and AI Infrastructure Engineer roles.",
            },
            {
                q: "How does this program help me become a DevOps engineer?",
                a: "Working professionals get uninterrupted training and hands-on practice with the tools, which future-proofs their skills with assured job offers. The program's 100% dedicated placement support helps you crack job offers across MNCs and other reputed companies.",
            },
            {
                q: "What distinguishes this course from others in the market?",
                a: "It upgrades the skills you already have, for real career results. It differs in four ways:",
                list: ["Industry-driven syllabus with AWS, Microsoft Azure, and GCP", "Guaranteed calls for Interviews from Industry partners", "Microsoft and AWS certification exam vouchers in the fee", "Domain-specific training, AI Co-Lab experience, and 1:1 doubt-clearing"],
            },
            {
                q: "What job assistance do I get after completing the program?",
                a: "End-to-end job assistance after mock-interview training. Eligible learners get a 3-year flexi pass with:",
                list: ["Uninterrupted Job and Placement Support", "1:1 Mock Interviews with 350+ Industry Experts", "Resume Building and LinkedIn Review Sessions", "24/7 contact with Mentors and soft skills training"],
            },
            {
                q: "What resources help graduates secure cloud and DevOps roles?",
                a: "Industry-paced training, with:",
                list: ["Comprehensive knowledge-building and live projects", "Training on in-demand Cloud & DevOps tools", "100% placement support", "Microsoft and AWS certification exam vouchers"],
            },
            {
                q: "What is Learnbay's flexi pass, and can I opt for it?",
                a: "The flexi pass supports a successful move into your preferred role. It includes:",
                list: ["3 years of Job and Placement Support", "1:1 Mock Interviews with Industry Experts", "Resume Preparation and LinkedIn Review Sessions", "Dedicated Placement Team assistance"],
            },
        ],
    },
    {
        id: "mentorships",
        label: "Mentorships",
        items: [
            {
                q: "Is there any support or mentorship provided during the course?",
                a: "Yes. Faculty from leading MNCs mentor every learner. Once you enroll, you are assigned a mentor or instructor who guides you through the coursework with real-world experience, so you can solve problems with proven methods.",
            },
            {
                q: "Are there mentors available to help with coursework and projects?",
                a: "Yes. Mentors help with coursework, case studies, practical exercises and capstone projects, through 1:1 doubt-clearing and project guidance, so you see how cloud and DevOps practices apply in real work.",
            },
            { q: "How can I connect with a mentor?", a: "Every learner is assigned an industry-specific mentor. You can reach your mentor 24/7 on the Learnbay app, by phone or in app chat." },
            { q: "What is the typical response time for mentor support?", a: "10-15 minutes. Mentors support your queries at any time, during and after the training sessions, on coursework and live projects." },
        ],
    },
    {
        id: "support",
        label: "Support",
        items: [
            {
                q: "Are there dedicated support channels for addressing technical issues during the course?",
                a: "Yes. A central technical support team is available 24/7 for problems with login, logout, training sessions, attendance or anything else on the platform.",
            },
            {
                q: "What kind of support is available for students enrolled in the program?",
                a: "Support for technical and non-technical issues, mentor contact, 1:1 clarification, course materials, coursework, project handling and job assistance.",
            },
            {
                q: "How can students get help with course materials or concepts?",
                a: "Through dedicated mentorship. You can reach your mentor directly whenever you need a cloud or DevOps concept explained.",
            },
            {
                q: "Are there specific support options for those preparing for DevOps certification exams?",
                a: "Yes. The placement service is designed for learners preparing for certification exams or placement: 1:1 doubt clearing, mock interviews, mentorship, resume building and soft skills training, with mentors reachable at any time.",
            },
        ],
    },
];
