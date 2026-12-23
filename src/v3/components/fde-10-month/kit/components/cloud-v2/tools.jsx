import { ASSET } from "@/v3/lib/asset";
// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/cloud-v2/tools.tsx: this branch's own copy serves its other pages unchanged.
import { SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { PhoneFoldToggle } from "@/v3/components/fde-10-month/kit/components/fde-v4/phone-fold";
const GROUPS = [
    {
        label: "Cloud platforms",
        items: [
            { name: "AWS", logo: "aws" },
            { name: "Microsoft Azure", logo: "azure" },
            { name: "Google Cloud (GCP)", logo: "googlecloud" },
        ],
    },
    {
        label: "AWS services",
        items: [
            { name: "Amazon EC2", logo: "aws" },
            { name: "Amazon S3", logo: "aws" },
            { name: "Amazon EBS", logo: "aws" },
            { name: "Amazon VPC", logo: "aws" },
            { name: "AWS IAM", logo: "aws" },
            { name: "IAM Identity Center", logo: "aws" },
            { name: "Elastic Load Balancing", logo: "aws" },
            { name: "EC2 Auto Scaling", logo: "aws" },
            { name: "Amazon Route 53", logo: "aws" },
            { name: "Amazon CloudFront", logo: "aws" },
            { name: "AWS Lambda", logo: "aws" },
            { name: "Amazon API Gateway", logo: "aws" },
            { name: "Amazon RDS", logo: "aws" },
            { name: "Amazon Aurora", match: /\bAurora\b/, logo: "aws" },
            { name: "Amazon DynamoDB", logo: "aws" },
            { name: "Amazon Redshift", logo: "aws" },
            { name: "Amazon Kinesis", logo: "aws" },
            { name: "Amazon EKS", logo: "aws" },
        ],
    },
    {
        label: "Azure and Google Cloud services",
        items: [
            { name: "Azure Virtual Machines", logo: "azure" },
            { name: "Azure Active Directory", logo: "azure" },
            { name: "Azure SQL", logo: "azure" },
            { name: "Azure Cosmos DB", logo: "azure" },
            { name: "Azure Synapse Analytics", logo: "azure" },
            { name: "Azure Blob Storage", logo: "azure" },
            { name: "Azure Data Lake", logo: "azure" },
            { name: "Azure ExpressRoute", logo: "azure" },
            { name: "Azure DNS", logo: "azure" },
            { name: "Azure AKS", logo: "azure" },
            { name: "Azure Functions", match: /Azure Functions/, logo: "azure" },
            { name: "Google Cloud IAM", logo: "googlecloud" },
            { name: "Google Cloud Functions", match: /Google Cloud Functions/, logo: "googlecloud" },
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
            { name: "Maven", logo: "apachemaven" },
            { name: "Gradle", logo: "gradle" },
            { name: "Nexus", logo: "sonatype" },
            { name: "JFrog Artifactory", logo: "jfrog" },
        ],
    },
    {
        label: "Testing and code quality",
        items: [
            { name: "SonarQube", logo: "sonarqube" },
            { name: "Selenium Grid", logo: "selenium" },
            { name: "Pytest", logo: "pytest" },
            { name: "Allure", mono: "Al" },
        ],
    },
    {
        label: "Containers and service mesh",
        items: [
            { name: "Docker", logo: "docker" },
            { name: "Docker Hub", logo: "docker" },
            { name: "Docker Compose", match: /Docker Compose/, logo: "docker" },
            { name: "Kubernetes", logo: "kubernetes" },
            { name: "Helm", logo: "helm" },
            { name: "Istio", logo: "istio" },
            { name: "Linkerd", logo: "linkerd" },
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
            { name: "Pulumi", logo: "pulumi" },
            { name: "Crossplane", mono: "Cp" },
            { name: "AWS CloudFormation", match: /CloudFormation/, logo: "aws" },
            { name: "Azure Resource Manager", match: /Azure Resource Manager/, logo: "azure" },
            { name: "Puppet", match: /\bPuppet\b/, logo: "puppet" },
        ],
    },
    {
        label: "Cloud security (DevSecOps)",
        items: [
            { name: "Trivy", logo: "trivy" },
            { name: "HashiCorp Vault", logo: "vault" },
            { name: "HashiCorp Sentinel", logo: "hashicorp" },
            { name: "Open Policy Agent (OPA)", mono: "OPA" },
            { name: "OPA Gatekeeper", mono: "GK" },
            { name: "SOPS", mono: "SO" },
            { name: "Syft", mono: "Sy" },
            { name: "Grype", mono: "Gr" },
            { name: "Cosign", mono: "Co" },
            { name: "Sigstore", mono: "Si" },
            { name: "AWS Secrets Manager", logo: "aws" },
            { name: "AWS KMS", logo: "aws" },
            { name: "Amazon GuardDuty", logo: "aws" },
            { name: "Amazon Inspector", logo: "aws" },
            { name: "AWS Security Hub", logo: "aws" },
            { name: "Microsoft Defender for Cloud", logo: "azure" },
            { name: "Azure Key Vault", logo: "azure" },
            { name: "Google Cloud Armor", logo: "googlecloud" },
        ],
    },
    {
        label: "Monitoring and logs",
        items: [
            { name: "AWS CloudWatch", logo: "aws" },
            { name: "Prometheus", logo: "prometheus" },
            { name: "Grafana", logo: "grafana" },
            { name: "ELK Stack", logo: "elasticstack" },
            { name: "Elasticsearch", logo: "elasticsearch" },
            { name: "Logstash", logo: "logstash" },
            { name: "Kibana", logo: "kibana" },
            { name: "OpenTelemetry", logo: "opentelemetry" },
        ],
    },
    {
        label: "Data and streaming",
        items: [
            { name: "Apache Kafka", logo: "apachekafka" },
            { name: "Apache Spark", logo: "apachespark" },
            { name: "Redis", logo: "redis" },
            { name: "Memcached", mono: "Mc" },
            { name: "CockroachDB", logo: "cockroachlabs" },
            { name: "YugabyteDB", mono: "YB" },
        ],
    },
    {
        label: "Architecture design",
        items: [
            { name: "Draw.io", logo: "diagramsdotnet" },
            { name: "Lucidchart", logo: "lucid" },
        ],
    },
    {
        label: "AI and MLOps",
        items: [
            { name: "OpenAI API", logo: "openai" },
            { name: "ChatGPT", logo: "openai" },
            { name: "MLflow", logo: "mlflow" },
            { name: "KServe", mono: "KS" },
            { name: "WhyLabs", mono: "WL" },
        ],
    },
];
const CLOUD_LEDE = "tools and platforms from Learnbay's Cloud & DevOps curriculum, from Linux and Python to containers, cloud security and AI operations.";
/** `groups` and `span` (the end of "tools and platforms from the syllabus and projects, ..."): set by the GenAI courses (components/genai-course-v2) */
/** `title`: the H2 with the page's own search terms (Cloud masters V3, 18 Dec 2026); left out, "Tools You Will Use" */
/** `fold`: on phones the first 3 groups show and the rest wait behind a "Show all" row (Cloud masters V3, 18 Dec 2026) */
export function CloudV2Tools({ data, groups: all = GROUPS, span, from = "the syllabus and projects", title = "Tools You Will Use", fold, compact: small }) {
    const text = JSON.stringify([data.syllabus, data.projects]);
    const groups = all.map((g) => ({ ...g, items: g.items.filter((t) => !t.match || t.match.test(text)) })).filter((g) => g.items.length);
    const count = groups.reduce((n, g) => n + g.items.length, 0);
    // the cloud list runs past 100 tools: smaller chips on phones keep the section short (the GenAI tables stay as they were)
    const compact = small ?? !span;
    return (<section aria-labelledby="tools-title" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <SectionHead id="tools-title" tag="Stack you'll use" title={title} lede={`${count} ${span ? `tools and platforms from ${from}, ${span}.` : CLOUD_LEDE}`}/>
        <div className={cn("mt-10 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_1rem_2.5rem_-1.75rem_rgb(0_0_0/0.18)] ring-1 ring-[#e5e5ea]", fold && "pfold")}>
          {groups.map((g, i) => (<div key={g.label} className={cn("grid gap-3 border-b border-[#ececf0] px-5 py-5 last:border-b-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6 sm:px-8", fold && "[&:nth-last-child(2)]:border-b-0", fold && i >= 3 && "pfold-more")}>
              <h3 className="text-[0.75rem] font-bold tracking-[0.08em] text-[#6e6e73] uppercase">{g.label}</h3>
              <ul className={cn("flex flex-wrap gap-2", compact && "max-sm:gap-1.5")}>
                {g.items.map((t) => (<li key={t.name} className={cn("inline-flex items-center gap-2.5 rounded-[0.875rem] border border-[#e5e5ea] bg-[#fafafa] py-[0.3125rem] pr-3.5 pl-[0.3125rem] text-[0.875rem] leading-tight font-semibold text-[#1d1d1f] transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-[#d2d2d7] hover:bg-white", compact && "max-sm:gap-1.5 max-sm:rounded-[0.625rem] max-sm:py-[0.1875rem] max-sm:pr-2 max-sm:pl-[0.1875rem] max-sm:text-[0.8125rem]")}>
                    <span aria-hidden className={cn("inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-[0.5625rem]", compact && "max-sm:size-6 max-sm:rounded-[0.4375rem]", t.logo ? "bg-white shadow-[inset_0_0_0_1px_#ececf0]" : "bg-[#dfe8ff] text-[0.6875rem] font-extrabold tracking-[-0.02em] text-[#1f4fe0]")}>
                      {t.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`${ASSET}/images/tools/${t.logo.includes(".") ? t.logo : `${t.logo}.svg`}`} alt="" width={24} height={24} loading="lazy" decoding="async" className={cn("size-5 object-contain", compact && "max-sm:size-4")}/>) : (t.mono)}
                    </span>
                    {t.name}
                  </li>))}
              </ul>
            </div>))}
          {fold && groups.length > 3 ? (<PhoneFoldToggle label={`Show all ${count} tools`} className="px-5 py-4 text-[0.9375rem] text-[#1f4fe0]"/>) : null}
        </div>
      </div>
    </section>);
}
