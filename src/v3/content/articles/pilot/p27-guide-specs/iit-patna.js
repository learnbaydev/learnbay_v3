import { ln } from "../blog-interlinks";
/**
 * "iit patna ai course" (also "iit patna ai ml course", "iit patna ai certification", "iit patna ai course for working
 * professionals"): what to check before joining an AI course with an IIT Patna certificate, and how the AI Practitioner
 * Master Certification meets each check. Program facts from content/programs/program-2027/copy/applied-ai.ts and
 * data/applied-ai.ts; IIT Patna's role exactly as the page states it (in collaboration with Vishlesan i-Hub Foundation, IIT Patna).
 * Reviews: the program page's own Applied AI reviews (content/reviews-pages.ts, newReviews), word for word.
 */
const PROGRAM = "/artificial-intelligence/applied-ai-practitioner-program";
export const spec = {
    slug: "iit-patna-ai-course-guide",
    program: {
        key: "applied-ai",
        label: "AI Practitioner Master Certification",
        href: PROGRAM,
        fee: "₹1,20,000 + GST",
        emi: "Pay at once, or in no-cost EMIs over 3, 6 or 9 months.",
        adds: [
            "24 weeks of live, mentor-led classes, 100% online or hybrid, in weekday or weekend batches",
            "Offered in collaboration with Vishlesan i-Hub Foundation, IIT Patna: IIT Patna, Microsoft and Industry Project certifications",
            "6 career tracks, a project in every term and a complete, working AI product as your capstone",
            "You write no code by hand: you build by describing what you want to an AI coding tool",
            "1:1 doubt-clearing, a 3-year flexible subscription and unlimited job calls from 350+ partner companies once you score 70% or more",
        ],
    },
    ids: {
        fit: "which-iit-patna-ai-course-fits-you",
        compare: "live-or-recorded-which-ai-course-format-should-you-choose",
        syllabus: "what-should-an-iit-patna-ai-ml-course-teach-in-2027",
        demo: "what-projects-will-you-build-on-your-career-track",
        cost: "how-much-does-an-iit-patna-ai-course-cost-and-how-long-is-it",
        course: "how-does-learnbays-ai-practitioner-master-certification-meet-every-check",
    },
    heroTitle: "Checking an IIT Patna AI course before you join?",
    skillGap: {
        title: "Where do your AI skills stand today?",
        text: "Take a short online skill test, then a counsellor maps your result to the career track that fits your work.",
    },
    compare: {
        title: "Comparing AI courses with an IIT Patna certificate?",
        text: "A counsellor walks you through the six checks for your role: certificate, live classes, projects, duration, eligibility and support, with the AI Practitioner Master Certification side by side.",
    },
    demo: {
        title: "See a live applied AI class before you decide",
        text: "Join a live demo session and see how learners build assistants, agents and apps by describing what they want to an AI coding tool.",
    },
    reviews: [
        {
            quote: "I had great experience with Learnbay's Applied AI Practitioner Program, the sessions were informative, engaging, &amp; easy to understand. Trainers explained complex concepts clearly &amp; made learning enjoyable.",
            by: "rajhanskumarpande, Applied AI Practitioner Program learner, on MouthShut",
        },
        {
            quote: "It focuses on functional AI workflows, orchestrating automation tools, and no-code app ecosystems rather than forcing you to write dry technical code from scratch.",
            by: "riyaseth87569, Applied AI Engineering / Practitioner Program learner, on MouthShut",
        },
    ],
    about: [
        { "@type": "Thing", name: "Applied artificial intelligence" },
        { "@type": "EducationalOccupationalCredential", name: "IIT Patna AI certification" },
    ],
    mentions: [
        { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Patna", sameAs: "https://www.iitp.ac.in/" },
        { "@type": "Organization", name: "Microsoft", sameAs: "https://www.microsoft.com/" },
    ],
    factLinks: {
        "weeks of live, mentor-led classes in eight terms": "how-much-does-an-iit-patna-ai-course-cost-and-how-long-is-it",
        "career tracks, each with its own projects and capstone": "what-projects-will-you-build-on-your-career-track",
        "certificates: IIT Patna, Microsoft and Industry Project": "who-issues-the-certificate-in-an-iit-patna-ai-course",
    },
    jump: [
        { label: "Six checks", href: "#what-should-you-check-before-you-join" },
        { label: "Live or recorded", href: "#live-or-recorded-which-ai-course-format-should-you-choose" },
        { label: "Syllabus", href: "#what-should-an-iit-patna-ai-ml-course-teach-in-2027" },
        { label: "Fee and duration", href: "#how-much-does-an-iit-patna-ai-course-cost-and-how-long-is-it" },
    ],
    toc: {
        "what-is-an-iit-patna-ai-course": "What the search means",
        "who-issues-the-certificate-in-an-iit-patna-ai-course": "Who issues the certificate",
        "which-iit-patna-ai-course-fits-you": "Who it fits",
        "what-should-you-check-before-you-join": "Six checks before you join",
        "live-or-recorded-which-ai-course-format-should-you-choose": "Live or recorded",
        "what-should-an-iit-patna-ai-ml-course-teach-in-2027": "What to learn in 2027",
        "what-projects-will-you-build-on-your-career-track": "Projects and career tracks",
        "what-support-should-you-expect-during-and-after-the-course": "Support and careers",
        "how-much-does-an-iit-patna-ai-course-cost-and-how-long-is-it": "Fee and duration",
        "how-does-learnbays-ai-practitioner-master-certification-meet-every-check": "The Learnbay program",
    },
    links: {
        "what-is-an-iit-patna-ai-course": `Weighing a master-level GenAI program as well? See ${ln("/blogs/masters-in-generative-ai-vs-genai-master-certification", "masters in generative AI or a master certification")}.`,
        "what-projects-will-you-build-on-your-career-track": `Working in banking or finance? The ${ln("/blogs/bfsi-analytics-vs-ai-course-for-banking-and-finance", "BFSI analytics or AI guide")} looks at both paths for your field.`,
        "what-support-should-you-expect-during-and-after-the-course": `In HR or marketing? Read ${ln("/blogs/hr-analytics-course-vs-ai-course-for-hr-professionals", "HR analytics course or AI for HR")} and ${ln("/blogs/marketing-analytics-course-vs-ai-course-for-marketing", "marketing analytics course or AI for marketing")}.`,
    },
};
