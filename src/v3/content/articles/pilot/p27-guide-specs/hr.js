import { ln } from "../blog-interlinks";
/**
 * "HR analytics course" guide (31 Dec 2026): answers the HR analytics searches, then shows AI for HR Professionals as the next
 * step up. Facts from content/programs/program-2027/copy/hr.ts and data/hr.ts; reviews word for word from content/reviews-real.ts.
 */
export const spec = {
    slug: "hr-analytics-course-vs-ai-course-for-hr-professionals",
    program: {
        key: "hr",
        label: "AI for HR Professionals",
        href: "/ai-course-for-hr-professionals",
        fee: "₹90,000 + GST",
        emi: "Pay at once, or in no-cost EMIs.",
        adds: [
            "16 weeks of live, instructor-led classes in 5 modules, with no coding needed",
            "4 HR projects: a policy helpdesk, a screening voice agent, a shortlisting agent team and a quality review of your helpdesk",
            "1:1 mentorship and doubt sessions",
            "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna",
            "Resume and LinkedIn reviews, 3 mock interviews and 1 year of job and placement support",
        ],
    },
    ids: {
        fit: "which-course-should-you-choose-for-your-hr-career",
        compare: "how-does-an-hr-analytics-course-compare-with-an-ai-course-for-hr",
        syllabus: "what-do-you-learn-in-an-ai-course-for-hr-professionals",
        demo: "what-will-you-build-in-an-ai-course-for-hr",
        cost: "how-much-does-an-hr-analytics-or-ai-for-hr-course-cost",
        course: "why-choose-learnbays-ai-for-hr-professionals-program",
    },
    heroTitle: "Not sure whether HR analytics or AI fits your HR career?",
    skillGap: {
        title: "Where do your HR skills stand today?",
        text: "Take a short online skill test, then a counsellor maps your result to the right next step for your HR role.",
    },
    compare: {
        title: "Weighing HR analytics against AI for HR?",
        text: "A counsellor lays out both paths for your HR role: what each course teaches, what you build and how each one helps your next move.",
    },
    demo: {
        title: "See an AI for HR class before you decide",
        text: "Join a live demo class of AI for HR Professionals and see how the policy helpdesk and the screening voice agent are taught.",
    },
    reviews: [
        { quote: "I had a really good learning experience with Learnbay during my AI course.", by: "transformedbrain, AI course learner, on MouthShut" },
        {
            quote: "This is super helpful for people who are working jobs because of the flexibility of the batch timings.",
            by: "Haritha M A, student of the Advance Data Science and GenAI Master Program, on Course Report",
        },
    ],
    about: [
        { "@type": "Thing", name: "HR analytics" },
        { "@type": "Thing", name: "Artificial intelligence in human resources" },
        { "@type": "Occupation", name: "HR Professional" },
    ],
    mentions: [{ "@type": "CollegeOrUniversity", name: "IIT Patna", sameAs: "https://www.iitp.ac.in/" }],
    factLinks: {
        "AI uses HR teams now build: helpdesk, screening, shortlisting": "why-do-hr-teams-now-need-ai-skills-too",
        "HR projects you build in AI for HR Professionals": "what-will-you-build-in-an-ai-course-for-hr",
        "weeks of live classes, with no coding needed": "why-choose-learnbays-ai-for-hr-professionals-program",
    },
    jump: [
        { label: "What it teaches", href: "#what-is-an-hr-analytics-course" },
        { label: "Comparison", href: "#how-does-an-hr-analytics-course-compare-with-an-ai-course-for-hr" },
        { label: "Fees", href: "#how-much-does-an-hr-analytics-or-ai-for-hr-course-cost" },
        { label: "Which to choose", href: "#which-course-should-you-choose-for-your-hr-career" },
    ],
    toc: {
        "what-is-an-hr-analytics-course": "What HR analytics is",
        "who-should-take-an-hr-analytics-course": "Who it suits",
        "why-do-hr-teams-now-need-ai-skills-too": "Why HR needs AI",
        "how-does-an-hr-analytics-course-compare-with-an-ai-course-for-hr": "Side-by-side comparison",
        "what-do-you-learn-in-an-ai-course-for-hr-professionals": "What you learn in AI for HR",
        "what-will-you-build-in-an-ai-course-for-hr": "Projects you build",
        "is-an-hr-analytics-certification-with-placement-worth-it": "Certification and placement",
        "how-much-does-an-hr-analytics-or-ai-for-hr-course-cost": "Fees and duration",
        "which-course-should-you-choose-for-your-hr-career": "Which one fits you",
        "why-choose-learnbays-ai-for-hr-professionals-program": "The Learnbay program",
    },
    links: {
        "who-should-take-an-hr-analytics-course": `Lead an HR team and plan where AI fits across it? See ${ln("/genai-agentic-ai-managers-leaders", "AI for Managers &amp; Leaders")}.`,
        "how-does-an-hr-analytics-course-compare-with-an-ai-course-for-hr": `Marketers face the same choice; the ${ln("/blogs/marketing-analytics-course-vs-ai-course-for-marketing", "marketing analytics or AI for marketing guide")} compares it for their work.`,
        "is-an-hr-analytics-certification-with-placement-worth-it": `Want to know more about IIT Patna certification? Read the ${ln("/blogs/iit-patna-ai-course-guide", "IIT Patna AI course guide")}.`,
    },
};
