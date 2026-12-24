import { ASSET } from "@/v3/lib/asset";
import { fdeProgram } from "@/v3/content/programs/forward-deployed-engineer-course";
import { FDE10_FAQ } from "./faq";
import { FDE10_ADMISSION, FDE10_ANSWER, FDE10_CERTIFICATION, FDE10_COMPARISON, FDE10_FEE, FDE10_PLACEMENT } from "./sections";
import { FDE10_SYLLABUS } from "./syllabus";
/**
 * /artificial-intelligence/forward-deployed-engineer-course-fde-career-transition: the 10-month FDE program for people new to
 * coding (client, 22 Dec 2026: "this is the brochure of FDe 10 month course program use this and create the webpage for it").
 * Source of every fact: Learnbay_FDE_Career_Transition_Brochure_2027 (68 pages). The fee is on p. 67 since its
 * 24 Dec 2026 version. It names Microsoft only, and live online classes only: no IIT Patna, IBM, hybrid, Flexi Pass or scholarship here.
 * Learnbay-wide data (company logos, mentors) is the main FDE page's.
 */
// final address (client, 22 Dec 2026); the first review address redirects (next.config.ts)
const SLUG = "artificial-intelligence/forward-deployed-engineer-course-fde-career-transition";
export const FDE10_PATH = `/${SLUG}`;
export const FDE10_NAME = "FDE Career Transition Program";
export const fde10Program = {
    slug: SLUG,
    interest: "Generative AI",
    meta: {
        // search (22 Dec 2026): "for Beginners" is the search no FDE rival page targets; every one asks for coding first
        title: "FDE Career Transition Program for Beginners | Learnbay",
        description: "New to coding? Become a Forward Deployed AI Engineer in 10 months: Python from zero, GenAI, AI agents, 35 projects and placement support.",
        canonical: `https://www.learnbay.co/${SLUG}`,
        ogImage: fdeProgram.meta.ogImage,
    },
    breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Programs", href: "/#programs" },
        { label: FDE10_NAME, href: FDE10_PATH },
    ],
    hero: {
        h1: "Forward Deployed Engineer (FDE) Course",
        tagline: "Integrated with AI Co-Lab Experience and BYOP",
        points: [],
        certLabel: "Get certified with",
        certLogos: fdeProgram.hero.certLogos.filter((l) => l.alt === "Microsoft"),
        facts: [
            { label: "Duration", value: "10 months + 6 weeks" },
            { label: "Training format", value: "Live online" },
            { label: "Eligibility", value: "No coding background needed" },
            { label: "Certification", value: "Microsoft" },
        ],
    },
    alumni: fdeProgram.alumni,
    // the "From Learning to Placement" section is off on this page (noStory), but the page component still reads these
    overview: {
        h3: "From Learning to Placement",
        sub: "We've got you covered",
        stats: [
            { value: "22 Modules", label: "in two phases" },
            { value: "35 Projects", label: "4 of them for clients", body: "From your first line of Python to systems a client runs." },
            { value: "10 Months", label: "of live online classes", body: "Then 6 weeks of client delivery." },
            { value: "1:1", label: "doubt clearing", body: "And a project mentor, all the way." },
        ],
        h4: "",
        cards: [
            { kicker: "Phase 1", title: "Foundations", body: "Python, software engineering, GenAI, AI agents and system design." },
            { kicker: "Phase 2", title: "FDE track", body: "The full 6-month FDE Accelerator track." },
            { kicker: "Term 5", title: "Client delivery", body: "Your capstone, AI Co-Lab and your own project." },
            { kicker: "Placement", title: "Placement support", body: "Resume, portfolio and 5+ mock interviews." },
        ],
    },
    answer: FDE10_ANSWER,
    why: { h2: "Why Switch to FDE With Learnbay?", items: [] },
    placement: FDE10_PLACEMENT,
    stories: { ...fdeProgram.stories, sub: "Learners who moved into AI, data and engineering roles, in their own words" },
    mentors: { ...fdeProgram.mentors, sub: "Industry experts who mentor you through your projects" },
    projects: { h2: "", sub: "", note: "", items: [] },
    comparison: FDE10_COMPARISON,
    syllabus: FDE10_SYLLABUS,
    certification: {
        ...FDE10_CERTIFICATION,
        deck: [
            { src: "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/learnbayMain/new-project-cer-s.webp", alt: "Sample project certificate", width: 300, height: 270 },
            { src: `${ASSET}/images/figma/cert-ai-colab.webp`, alt: "Sample AI Co-Lab dual certificate", width: 360, height: 509 },
            { src: `${ASSET}/images/certs/fde-microsoft-azure-ai.webp`, alt: "Sample Microsoft certificate", width: 415, height: 320 },
        ],
    },
    fee: {
        h2: "FDE Career Transition Program Fee",
        mode: "Live online",
        benefits: [],
        // p. 67 (24 Dec 2026); the brochure names no EMI tenures, so the page shows none
        fee: "₹1,59,000",
        gst: "+ GST",
        emi: "No-cost EMI from ₹7,999/month",
        emiDetail: FDE10_FEE.intro,
        included: FDE10_FEE.covers,
        emiTiles: [],
    },
    admission: FDE10_ADMISSION,
    faq: FDE10_FAQ,
    jsonLd: {
        name: "Forward Deployed AI Engineer - Career Transition Program",
        alternateName: ["FDE Career Transition Program", "10-month FDE program"],
        description: "A 10-month live online program that takes people new to coding from their first line of Python to a Forward Deployed AI Engineer role: 22 modules, 35 projects with 4 for clients, the full 6-month FDE Accelerator track, 6 weeks of client delivery, certification with Microsoft and placement support.",
        // 17 weeks of foundations + 32 of the FDE track (syllabus below). No live-hours figure is published, so weeks, not hours
        workload: "P49W",
        schedule: { repeatFrequency: "Weekly", repeatCount: 49 },
        price: "159000",
        modes: ["Online"],
        prerequisites: "No coding background is needed. The program teaches Python and software basics from zero.",
        // tells search and AI answers who the page is for; the FDE Accelerator is the page for engineers with 3+ years
        level: "Beginner",
        category: "Paid",
        audience: "Fresh graduates, engineers from other branches, support and operations staff, manual testers, analysts and career restarters who are new to coding",
        teaches: ["Python for AI", "Software engineering", "Machine learning, deep learning and NLP", "Generative AI and LLM engineering", "RAG and voice AI", "Fine-tuning", "AI agents and MCP", "Cloud, MLOps and LLMOps", "AI governance", "AI system design", "Client engineering"],
        credential: "Program certification in collaboration with Microsoft, project certificates and the AI Co-Lab dual certificate",
        language: "en",
        syllabus: [
            { name: "Phase 1: Foundations", description: "Python, software engineering, machine learning, generative AI, AI agents and system design. 12 foundation projects.", timeRequired: "P17W" },
            { name: "Term 1: FDE Essentials", description: "Python and backend for AI, frontend, AI foundations. Client project: DeskPilot.", timeRequired: "P6W" },
            { name: "Term 2: Generative AI", description: "LLMs, RAG, voice AI and fine-tuning on GPUs. Client project: VaaniOS.", timeRequired: "P6W" },
            { name: "Term 3: Agentic AI", description: "AI agents, MCP and agent reliability. Client project: ShelfSense.", timeRequired: "P6W" },
            { name: "Term 4: Deploy and Enterprise AI", description: "Cloud, MLOps and LLMOps, AIOps, governance and client work. Client project: CareScribe.", timeRequired: "P8W" },
            { name: "Term 5: Client Delivery", description: "Industry elective, capstone defended in the Client Room, AI Co-Lab and your own project.", timeRequired: "P6W" },
        ],
    },
};
