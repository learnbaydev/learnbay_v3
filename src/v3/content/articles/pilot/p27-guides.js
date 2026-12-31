import { P27_GUIDE_SPECS } from "./p27-guide-specs";
/** the guides, for the link panel (slug -> label) */
export const P27_GUIDES = [
    { slug: "hr-analytics-course-vs-ai-course-for-hr-professionals", label: "HR Analytics Course or AI for HR?" },
    { slug: "marketing-analytics-course-vs-ai-course-for-marketing", label: "Marketing Analytics Course or AI for Marketing?" },
    { slug: "bfsi-analytics-vs-ai-course-for-banking-and-finance", label: "BFSI Analytics or AI for Banking and Finance?" },
    { slug: "advanced-cyber-security-course-vs-ai-security-course", label: "Advanced Cyber Security or AI Security?" },
    { slug: "masters-in-generative-ai-vs-genai-master-certification", label: "Masters in Generative AI or a Master Certification?" },
    { slug: "best-dsa-course-for-ai-engineers-in-india", label: "DSA for AI Engineering Roles" },
    { slug: "iit-patna-ai-course-guide", label: "IIT Patna AI Course Guide" },
];
/** the 13 program pages live from 31 Dec 2026 */
const PROGRAMS = {
    field: [
        { label: "AI for HR Professionals", href: "/ai-course-for-hr-professionals" },
        { label: "AI for Marketing Professionals", href: "/ai-course-for-marketing-professionals" },
        { label: "AI for Banking and Finance", href: "/ai-course-for-bfsi-professionals" },
        { label: "AI for Healthcare Professionals", href: "/ai-course-for-healthcare-professionals" },
        { label: "AI for Manufacturing & Supply Chain", href: "/ai-course-for-manufacturing-and-supply-chain" },
    ],
    ai: [
        { label: "GenAI and Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
        { label: "AI Engineering with GenAI & Agentic AI", href: "/ai-engineering-master-program" },
        { label: "AI for Managers & Leaders", href: "/genai-agentic-ai-managers-leaders" },
        { label: "AI Practitioner Master Certification", href: "/artificial-intelligence/applied-ai-practitioner-program" },
        { label: "AI Security & Governance", href: "/ai-security-and-governance-course" },
    ],
    data: [
        { label: "AI for Data Professionals", href: "/datascience/advance-data-science-certification-courses" },
        { label: "Advanced Data Science and GenAI Master Certification", href: "/datascience/data-science-and-ai-master-certification-program" },
        { label: "Data & Business Analytics with GenAI", href: "/artificial-intelligence/generative-ai-analytics-course" },
    ],
};
function guide(g) {
    const p = g.program;
    const one = (b) => [b];
    return {
        slug: g.slug,
        layout: "v2",
        noItemList: true,
        reviewer: false,
        leads: {
            program: p.label,
            compared: 1,
            heroTitle: g.heroTitle,
            emiLead: "A counsellor calls you with the full fee breakdown and the payment plan that fits you.",
            roi: {
                submit: "Get My Career Plan",
                intent: "career-plan",
                formLocation: `blog_p27_${p.key}_plan`,
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with a career plan for your experience.",
                title: "Get your career plan",
            },
        },
        inserts: [
            { at: { after: { type: "p", nth: 0 } }, blocks: [{ type: "mobileCover", src: "", alt: "" }] },
            {
                at: { endOf: g.ids.fit },
                blocks: one({ type: "skillGapCta", title: g.skillGap.title, text: g.skillGap.text, cta: "Check Your Skill Gap", formLocation: `blog_p27_${p.key}_skillgap` }),
            },
            {
                at: { before: { heading: g.ids.compare } },
                blocks: one({
                    type: "demoCta",
                    lead: "compare",
                    title: g.compare.title,
                    text: g.compare.text,
                    points: ["Your goal and background", "Both options side by side", "Around 15 minutes"],
                    cta: "Compare My Options",
                }),
            },
            {
                at: { endOf: g.ids.syllabus },
                blocks: one({ type: "report", kind: "PDF", title: `${p.label}: the 2027 syllabus`, text: "Every term, every project and the certification, in one PDF.", cta: "Download syllabus" }),
            },
            { at: { endOf: g.ids.demo }, blocks: one({ type: "demoCta", title: g.demo.title, text: g.demo.text, cta: "Book Live Demo Session" }) },
            {
                at: { endOf: g.ids.cost },
                blocks: one({
                    type: "demoCta",
                    lead: "emi",
                    title: "Planning the fee around your salary?",
                    text: `${p.label} is ${p.fee}. ${p.emi} A counsellor shares the plan that fits your budget.`,
                    points: ["Every fee item listed", "Payment plan options", "Quick call"],
                    cta: "Get My Fee Plan",
                }),
            },
            { at: { endOf: g.ids.course }, blocks: one({ type: "takeaways", title: `What ${p.label} gives you`, items: p.adds }) },
            {
                at: { endOf: g.ids.course },
                blocks: [
                    { type: "p", html: "What Learnbay learners say, quoted word for word from public review sites:" },
                    ...g.reviews.map((r) => ({ type: "quote", html: `&ldquo;${r.quote}&rdquo;<br>- ${r.by}` })),
                ],
            },
        ],
        about: g.about,
        mentions: [...(g.mentions ?? []), { "@type": "Course", name: p.label, url: `https://www.learnbay.co${p.href}` }],
        factLinks: g.factLinks,
        jump: g.jump,
        toc: g.toc,
        disclosure: `Disclosure: Learnbay runs the ${p.label} program this guide links to. The advice on choosing a course applies whichever way you learn.`,
        links: Object.entries(g.links).map(([section, html]) => ({ section, html })),
        panel: {
            type: "linkPanel",
            label: "More guides and programs",
            rows: [
                { title: "Course guides", items: P27_GUIDES.filter((x) => x.slug !== g.slug).map((x) => ({ label: x.label, href: `/blogs/${x.slug}` })) },
                { title: "AI for your field", items: PROGRAMS.field },
                { title: "AI and GenAI programs", items: PROGRAMS.ai },
                { title: "Data science and analytics programs", items: PROGRAMS.data },
            ],
        },
        finalCta: {},
    };
}
export const P27_GUIDE_CONFIGS = Object.fromEntries(P27_GUIDE_SPECS.map((s) => [s.slug, guide(s)]));
