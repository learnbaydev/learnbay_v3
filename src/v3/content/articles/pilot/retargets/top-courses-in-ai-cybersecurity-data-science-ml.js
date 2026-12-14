import { splitPara } from "./best-data-science-course-in-pune";
import { a, cite, h2, h3, p, quick, retargeted, scrub, table, ul } from "./kit";
/**
 * /blogs/top-courses-in-ai-cybersecurity-data-science-ml, retargeted to "AI in cybersecurity courses" (Blogs sheet
 * #38) so it stops brushing "best AI and data science courses". Every published course list and section stays.
 * Sources read 9 Dec 2026: ISC2 India workforce research (24 Sep 2026, 524 respondents) and the 2025 ISC2
 * Cybersecurity Workforce Study (4 Dec 2025, 16,029 respondents); CompTIA SecAI+ certification page (exam
 * CY0-001, launched 17 Feb 2026); SANS and GIAC AI certification announcement (2026); OWASP Top 10 for LLM
 * Applications 2025; World Economic Forum, Future of Jobs Report 2025 (skills outlook).
 * 10 Dec 2026 audit pass: meta cut to 153 characters; the added sections rewritten in shorter, plainer sentences
 * (same facts and sources), plus a short "how to pick" list and two FAQs built from the same facts, so the page
 * reads at Flesch 55+ with 25%+ transition sentences. The published text never tied the data science program to
 * IIT Patna (checked in the live JSON and the rendered page), so nothing was removed for that rule.
 */
export function retarget(art) {
    const r = retargeted(art, {
        title: "AI in Cybersecurity Courses: Skills and Certifications",
        h1: "AI in Cybersecurity Courses: What to Learn, Plus Top AI, Data Science and ML Courses",
        description: "AI in cybersecurity courses explained: the skills employers want, CompTIA SecAI+ and SANS AI certifications, and how they compare with AI and ML courses.",
        keywords: "ai in cybersecurity courses, ai in cybersecurity course, ai cybersecurity certification, ai for cybersecurity, ai security course, cybersecurity certification, machine learning certification, advanced data analytics training, Artificial Intelligence (AI) training",
        standfirst: "What AI in cybersecurity courses teach, which certifications exist, who should take one, and how they sit beside AI, data science and machine learning courses.",
        lead: [
            quick("AI in cybersecurity courses teach two things. First, how to use AI to defend, such as spotting threats and sorting alerts. Second, how to protect AI systems from attacks like prompt injection. Most expect security basics first. CompTIA SecAI+ and SANS AI courses are known options."),
            table(["Question", "Short answer"], [
                ["What they teach", "AI-assisted defence, securing AI and LLM systems, AI governance and risk"],
                ["Demand in India", `AI is the most in-demand security skill, cited by 52% of respondents ${cite("isc2India")}`],
                ["Global demand", `AI was the top skills need, cited by 41% ${cite("isc2")}`],
                ["Known certifications", `CompTIA SecAI+ ${cite("comptia")}; SANS courses mapped to GIAC AI certifications ${cite("giac")}`],
                ["Prerequisites", "Usually networking and security basics; SecAI+ suggests 3 to 4 years in IT"],
            ], "AI in cybersecurity courses: quick facts"),
            h2("What Are AI in Cybersecurity Courses?", "What they are"),
            p("These courses train security staff to use AI in defence. They also teach how to guard AI systems from attack. So they sit between a classic security course and an AI or machine learning course."),
            p("On the defence side, you learn to spot odd activity, sort phishing and malware, rank alerts and automate the response. On the protection side, by contrast, you learn the threats to models and LLM apps. For example, prompt injection, data poisoning and leaks of private data."),
            h3("Why demand is rising"),
            p(`In India, 97% of the security staff surveyed have at least one skills gap. In fact, AI is the most wanted skill at 52%, ahead of cloud security at 43% ${cite("isc2India")}.`),
            p(`Also, in the same research, 77% said their firms use, test or review AI security tools. And 41% faced social engineering attacks driven by AI in the past year ${cite("isc2India")}.`),
            p(`Around the world, too, 73% of security staff say AI will create more special security skills ${cite("isc2")}. Meanwhile, the World Economic Forum ranks networks and cybersecurity just behind AI and big data among the fastest-growing skills ${cite("wef")}.`),
            h2("AI in Cybersecurity Certifications and Courses", "Certifications"),
            p("Today, the best-known AI security credentials come from CompTIA, and from SANS with GIAC. But both expect you to know security before you add AI."),
            table(["Course or certification", "Provider", "Focus", "Level"], [
                ["SecAI+ (exam CY0-001)", "CompTIA", "Securing AI systems, AI-assisted security, AI governance", "Intermediate: 3 to 4 years in IT, 2+ in security"],
                ["SEC595: Applied Data Science and AI/ML for Cybersecurity Professionals", "SANS", "Using data science and ML in defence", "Intermediate to advanced"],
                ["SEC545: GenAI and LLM Application Security", "SANS", "Securing GenAI and LLM applications", "Intermediate to advanced"],
                ["SEC535: Offensive AI, Attack Tools and Techniques", "SANS", "How attackers use AI", "Advanced"],
                ["SEC598: Automate Security with Generative AI", "SANS", "Security automation with GenAI", "Intermediate to advanced"],
            ], "AI in cybersecurity certifications"),
            p(`CompTIA's SecAI+ launched on 17 February 2026. Its exam gives 40% weight to securing AI systems and 24% to AI-assisted security. Then governance, risk and compliance take 19%, and basic AI ideas take 17% ${cite("comptia")}.`),
            p(`Also, SANS and GIAC plan four AI certifications by the end of 2026. They map to SEC535, SEC545, SEC595 and SEC598 ${cite("giac")}.`),
            h2("What You Learn in an AI in Cybersecurity Course", "Syllabus"),
            p("A good course covers both sides, AI for security and security for AI. So it should have hands-on labs for each."),
            table(["Module", "What it covers"], [
                ["AI and ML basics for security", "Supervised and unsupervised models, features from logs, false positives"],
                ["AI-assisted detection", "Anomaly detection, phishing and malware classification, alert triage"],
                ["Security automation", "LLM assistants for SOC work, playbooks and automated response"],
                ["Securing LLM apps", `The OWASP LLM Top 10: prompt injection, data leakage, excessive agency ${cite("owasp")}`],
                ["Attacks on models", "Data and model poisoning, model theft, adversarial inputs"],
                ["AI governance", "Risk assessment, policy, audit trails and compliance"],
            ], "AI in cybersecurity course syllabus"),
            h2("Who Should Take an AI in Cybersecurity Course?", "Who it is for"),
            p("These courses suit security analysts, SOC engineers, cloud security engineers and the developers who build AI features. But beginners should first learn networking and security basics."),
            ul([
                "<strong>New to security:</strong> first learn networking and take a basic security course. Then add AI.",
                "<strong>Security analyst or SOC engineer:</strong> AI-assisted detection and automation pay off fastest, so start there.",
                "<strong>Developer or ML engineer:</strong> focus on keeping LLM apps and agents safe.",
                "<strong>Manager or risk lead:</strong> focus on AI rules, risk and compliance instead.",
            ]),
            p(`If AI itself is your main goal, see ${a("/blogs/how-to-choose-best-ai-course-in-india-with-placement", "how to choose an AI course")}. Also read ${a("/blogs/generative-ai-complete-guide", "what generative AI is")} and ${a("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "what agentic AI is")}, because those are the systems you will guard.`),
            h2("How to Pick an AI in Cybersecurity Course", "How to pick"),
            p("Before you enrol, run each course past these five points. They come straight from the facts above."),
            ul([
                "<strong>Both sides:</strong> does it teach AI for defence and also how to guard AI systems?",
                "<strong>Labs:</strong> do you work on real logs, alerts and LLM apps, or only watch slides?",
                "<strong>OWASP LLM Top 10:</strong> is prompt injection covered, since OWASP ranks it first?",
                "<strong>Level:</strong> does it match your years in IT, as SecAI+ asks for 3 to 4?",
                "<strong>Credential:</strong> does it prepare you for a known exam, such as SecAI+ or a GIAC AI cert?",
            ]),
            p("So if a course misses two or more of these, keep looking. The published guide below then compares upskilling routes across AI, cybersecurity, data science and machine learning."),
        ],
        faqAdd: [
            {
                q: "What is AI in cybersecurity?",
                a: "It has two sides. First, AI and machine learning help find threats, sort alerts and automate the response. Second, teams must also guard AI systems from attacks, such as prompt injection, data poisoning and data leaks.",
            },
            {
                q: "Which AI in cybersecurity course suits a beginner?",
                a: "Beginners should first learn networking and take a basic security course. That is because AI security certs such as CompTIA SecAI+ suggest 3 to 4 years in IT. They also ask for about 2 years of hands-on security work first.",
            },
            {
                q: "Is AI a required skill for cybersecurity jobs?",
                a: "It is becoming one. In ISC2's 2025 research, AI was the most cited skills need: 41% of people chose it worldwide, and 52% in India. So teams now use AI tools, and they also must defend the AI systems their firms launch.",
            },
            {
                q: "What is CompTIA SecAI+?",
                a: "CompTIA SecAI+ (exam CY0-001) is an AI security cert launched on 17 February 2026. It covers basic AI ideas for security and securing AI systems. It also covers AI-assisted security, and AI governance, risk and compliance.",
            },
            {
                q: "Can AI replace cybersecurity professionals?",
                a: "Current research points the other way. In fact, in ISC2's 2025 study, 73% said AI will create more special security skills. So AI takes on the repeated triage work, while people handle judgement, probing and accountability.",
            },
            {
                q: "Should I learn AI or cybersecurity first?",
                a: "If you are new to both, start with security basics, because most AI security courses expect them. Then add AI. But if you already build AI apps, start with the OWASP LLM Top 10, so you learn to keep those apps safe.",
            },
            {
                q: "How long does it take to get an AI security certification?",
                a: "It depends on your start point. For example, SecAI+ suggests 3 to 4 years in IT, with 2 or more in security. So a beginner should plan for security basics first, and then the AI layer.",
            },
        ],
    });
    // Woolf wording guide (Woolf to Learnbay, 31 Oct 2026; client, 10 Dec 2026): Woolf awards the MSc; never "accredited" or "Woolf University"
    const woolf = scrub(r, [[/a globally accredited master[’']s degree \(Woolf University\)/g, "an online MSc awarded by Woolf"],
        // readability (10 Dec 2026 final audit): two live sentences split into plain words, same meaning
        ["Yet, our skill gaps are dragging us back from the success point of the current competitive digital age.Thus, upskilling or re-skilling becomes vital for redefining a slow-paced career.", "Yet skill gaps hold many of us back in a fast, competitive job market. So upskilling or reskilling is vital to restart a slow career."],
        ["Emerging digital creations trigger hacking and breaching-like unethical activities.", "New digital tools also bring more hacking and data breaches."],
        // final audit (10 Dec 2026): live typo
        ["that one can master to one increase growth chances", "that one can master to increase growth chances"],
        ["Experts can undergo predictive analytics training to refine algorithmic skills and decode complex data patterns.", "Experts can take predictive analytics training to sharpen their skills and read complex data patterns."],
    ]);
    // two published intro paragraphs ran over 100 words: each split at two sentence breaks (same words, same order)
    let blocks = splitPara(woolf.blocks, "Yet skill gaps hold many of us back");
    blocks = splitPara(blocks, "Constant upskilling with a");
    blocks = splitPara(blocks, "This blog discusses four exclusive courses");
    blocks = splitPara(blocks, "One must be skilled enough");
    return {
        ...woolf,
        blocks,
        modified: "2026-12-10T00:00:00+05:30",
        related: ["top-generative-ai-skills-to-get-hired", "master-tech-layoffs-survival-skills", "top-ai-trends"],
        leads: {
            program: "GenAI and Agentic AI Master Program",
            compared: 1,
            heroTitle: "Not sure if an AI or security course fits you?",
            emiLead: "A counsellor calls you with the fee broken down in full and a no-cost EMI plan from ₹7,999 a month.",
            roi: {
                submit: "Get My AI Salary & ROI",
                intent: "ai-salary-roi",
                formLocation: "blog_ai_cybersecurity_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI salary band for your experience and the course ROI.",
                title: "Get your AI salary band and course ROI",
            },
        },
    };
}
