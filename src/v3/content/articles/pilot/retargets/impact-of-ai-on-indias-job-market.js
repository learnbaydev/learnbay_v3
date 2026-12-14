import { splitPara } from "./best-data-science-course-in-pune";
import { quick, retargeted } from "./kit";
/**
 * /blogs/impact-of-ai-on-indias-job-market: 10 Dec 2026 standards pass on a kept blog (Blogs sheet: "Job market",
 * existing - live; no new keyword). H1 and every published section, table, figure and source stay. Title and meta
 * keep their wording with the backticks made apostrophes; a quick answer built from the published figures goes on
 * top. Published text: long dashes become hyphens, long sentences are split and plainer words used (same facts),
 * one internal link points at the final URL instead of a redirect, and the named AI program gets its partners
 * (client rule, 10 Dec 2026: Learnbay + IIT Patna + IBM). No new outside facts, so no new sources.
 */
export function retarget(art) {
    const r = retargeted(art, {
        title: "Impact of AI on India’s Job Market: Jobs, Skills & Careers",
        h1: art.h1,
        description: "Explore AI’s impact on India’s job market, hiring trends, layoffs, in-demand AI skills, and career opportunities for professionals across industries.",
        keywords: art.keywords ?? "",
        standfirst: "AI is not wiping out India's jobs, but it is re-sorting them. See the latest figures on layoffs and AI hiring, who is most exposed, and the skills that keep you in demand.",
        lead: [
            quick("AI has not caused mass job losses in India so far, and unemployment sits at 3.1%. But it is re-sorting tech work. Net new tech jobs fell to about 60,000 in FY24, while AI hiring grew 59.5%. So routine IT roles face the most risk, and people with AI skills see the most demand."),
            ...art.blocks,
        ],
        body: [],
        faqAdd: [
            {
                q: "Which jobs in India are most at risk from AI?",
                a: "Routine, high-exposure roles face the most risk: manual QA testing, routine documentation, data entry and basic customer support. Also, entry-level IT roles feel the most pressure. In contrast, AI engineering, AI governance and judgment-heavy roles are growing.",
            },
            {
                q: "How can I protect my job from AI?",
                a: "First, use AI tools in your daily work. Then build one specific AI skill, such as GenAI, agentic AI or MLOps. Finally, prove it with real projects, because most employers now hire for AI skills over degrees.",
            },
            // 10 Dec 2026 on-page pass: three more questions, answered only with figures already in this article
            {
                q: "Is AI hiring still growing in India?",
                a: "Yes. AI-focused hiring in India grew 59.5%, and Naukri reported over 82,000 AI job postings in July 2026. Also, NASSCOM's Strategic Review 2026 estimates the tech industry added a net 1.35 lakh jobs in FY2026.",
            },
            {
                q: "How much of India's IT workforce is AI-skilled?",
                a: "Only about 16% of India's IT workforce is AI-skilled as of 2026, as per NASSCOM. The AI-exposed IT and ITeS workforce is about 5.8 million people, roughly 1% of India's labour force. So structured upskilling has a clear payoff.",
            },
            {
                q: "Which sectors in India are least exposed to AI?",
                a: "Agriculture, construction and transport have low AI exposure. Agriculture alone holds 43% of employment. In such sectors, chatbots and AI agents cannot generate wins. By contrast, IT and ITeS, about 1% of jobs, face high exposure.",
            },
        ],
        fix: [
            ['href="/blogs/best-ai-courses-in-india"', 'href="/blogs/best-ai-courses-in-india-compared"'],
            // readability: the same facts in shorter sentences and plainer words
            [
                "In short, AI is redefining the workforce and associated operations instead of completely replacing them.",
                "In short, AI is reshaping the workforce and how it works, not replacing it outright.",
            ],
            [
                "over 45.2% of India’s AI usage goes to IT development operations and engineering tasks compared to other uses. However, many professionals are failing to secure their jobs or make relevant decisions due to AI-specific headlines.",
                "over 45.2% of India’s AI use goes to IT development and engineering tasks. However, scary AI headlines leave many professionals unsure how to protect their jobs or what to decide.",
            ],
            [
                "The country’s economy is not discarding IT professionals; instead, AI is redefining those roles and introducing more specialized career paths.",
                "The economy is not throwing out IT professionals. Instead, AI is reshaping those roles and opening more specialized career paths.",
            ],
            ["If you are involved with AI-exposed work in your company, mastering", "If your work is exposed to AI, then mastering"],
            [
                "The industry data does not state that tech jobs are dead or that AI is replacing them; instead, it emphasizes AI literacy rather than competing with it.",
                "The data does not say tech jobs are dead or that AI is replacing them. Instead, it shows the value of AI literacy over competing with AI.",
            ],
            [" sectors where chatbots or AI agents cannot generate wins.", ". In these sectors, chatbots and AI agents cannot generate wins."],
            [
                "AI adoption in India is creating history and bringing productive results to some industries, not for all.",
                "AI adoption in India is making history and lifting results in some industries, but not all.",
            ],
            ["use GenAI tools to accomplish their tasks. But skills gaps are there.", "use GenAI tools in their work. But skills gaps remain."],
            [
                "Coming to the sector-wise analysis, the AI impact on Indian IT jobs is at a higher risk compared to other sectors.",
                "Sector by sector, Indian IT jobs face a higher AI risk than other sectors.",
            ],
            [
                "This 1% share of employment exposed to AI dominance is at greater career risk.",
                "This 1% of workers, the most exposed to AI, faces the greatest career risk.",
            ],
            [
                "This is the context that is actually buzzing across India. AI adoption in India has cut the workforce into two segments - one that sees growing hiring trends and the other that is facing massive layoffs.",
                "This is the story buzzing across India. AI adoption has split the workforce in two: one side sees rising hiring, while the other faces massive layoffs.",
            ],
            [
                "</a> states India’s 2nd worst hit comes with the tech layoffs in the 1st half of 2026 accounting for roughly 7.16% of the 1.28 lakh global tech jobs.",
                "</a> says India was the 2nd worst hit by tech layoffs in the first half of 2026. It accounts for roughly 7.16% of the 1.28 lakh global tech jobs.",
            ],
            [
                "</a> reflects a worst-case scenario where the tech workforce may be reduced to 6 million by 2031 due to AI dominance.",
                "</a> sets out a worst case where the tech workforce may shrink to 6 million by 2031 because of AI.",
            ],
            [
                "As AI takes supremacy over IT companies in India, more than 35K jobs are at risk of layoffs in the upcoming months of 2026, as stated by an",
                "As AI takes hold in Indian IT companies, more than 35K jobs are at risk of layoffs in the coming months of 2026, says an",
            ],
            [
                "AI dominance is seen across the fintech, software, and automobile sectors as work automation takes place in 2026. - <a",
                "AI is spreading across the fintech, software and automobile sectors as work is automated in 2026 (<a",
            ],
            [
                "India Today 2026</a>. AI is automating tax, financial tasks, coding, and automobile operations without human intervention.",
                "India Today 2026</a>). For example, AI is automating tax, financial tasks, coding and automobile operations without human input.",
            ],
            [
                "Indeed, tech layoffs are getting severe, affecting the economic and psychological well-being of professionals. Hence, upskilling has become crucial to survive tech layoffs and the AI’s impact on employment.",
                "Indeed, tech layoffs are getting severe, and they hurt people's finances and mental health. So upskilling is now crucial to survive layoffs and AI's impact on jobs.",
            ],
            ["This reflects an aggressive hiring trend to optimize work productivity in the long run.", "That points to strong hiring aimed at long-term productivity."],
            [
                "</a> on AI hiring specifications state that 6 million professionals have already been hired in the tech and AI ecosystem, and it is expected to increase India’s economy by $1.7 trillion in revenue by 2035 through AI-driven operations.",
                "</a> on AI hiring say 6 million professionals have already been hired in the tech and AI ecosystem. AI-driven operations are also expected to add $1.7 trillion to India’s economy by 2035.",
            ],
            [
                "However, AI literacy in India is still a concern for many professionals and career roles. Various big firms in India report that Generative AI adoption across functional teams has increased their productivity gains.",
                "However, AI literacy in India is still a concern for many professionals. Even so, many big firms in India say Generative AI across their teams has raised productivity.",
            ],
            ["Skills matter more than educational degrees, as around <a", "Skills now matter more than degrees, because around <a"],
            ["73% of employers demand to hire AI-skilled experts</a> rather than generic ones.", "73% of employers want to hire AI-skilled experts</a> over generic ones."],
            [
                "Indeed, AI layoffs are increasing, and AI hiring is simultaneously pacing up in India. And the main reason is that many companies are aggressively restructuring their workforce for AI readiness. Professionals in routine roles and resistant to AI literacy are losing their jobs to highly-skilled AI experts who can build, manage, and deploy AI models.",
                "Indeed, AI layoffs are rising in India, and at the same time AI hiring is speeding up. The main reason is that many companies are fast reshaping their teams for AI. As a result, people in routine roles who resist AI are losing jobs to skilled AI experts. These experts can build, manage and deploy AI models.",
            ],
            [
                "The fact does not indicate a growing unemployment trend in India; instead, it shows that professionals are not getting hired for trending roles.",
                "This does not point to rising unemployment in India. Instead, it shows that many professionals are not getting hired for trending roles.",
            ],
            ["This shows AI’s supremacy over crucial IT tasks that may affect regular jobs.", "So AI already reaches crucial IT tasks, and that may affect regular jobs."],
            [
                "In a workforce where only 4.2% of people have any formal vocational or technical training, this is precisely the slice with the most to gain from AI fluency and the most to lose from standing still.",
                "Only 4.2% of India's workforce has any formal vocational or technical training. So this slice has the most to gain from AI fluency, and the most to lose from standing still.",
            ],
            [
                "AI’s impact on career roles and job tasks classifies them into two categories: high exposure and low exposure.",
                "AI's impact splits roles and tasks into two groups: high exposure and low exposure.",
            ],
            [
                "High-exposed AI roles and tasks do not mean replacing jobs. It implies that the majority of tasks are now AI-driven.",
                "High exposure does not mean the job is replaced. It means most of its tasks are now AI-driven.",
            ],
            [
                "On the other hand, low-exposed roles are basically the traditional ones that still require human judgment and intervention to accomplish tasks.",
                "On the other hand, low-exposure roles are mostly traditional ones that still need human judgment to get tasks done.",
            ],
            [
                "Further supporting this, Anthropic data reflects the high AI-exposed roles, such as IT developers, customer service representatives, data-entry experts, and programmers across the industry.",
                "Anthropic data backs this up. Its most AI-exposed roles include IT developers, customer service staff, data-entry experts and programmers.",
            ],
            [
                "On the contrary, marketing, content, BFSI, and investment professionals are at moderate risk levels.",
                "In contrast, marketing, content, BFSI and investment professionals face moderate risk.",
            ],
            [
                "The career roles and responsibilities that require human instincts, good judgment, client trust, novelty, system design, and accountability will always need humans.",
                "Roles that need instinct, judgment, client trust, new ideas, system design and accountability will always need people.",
            ],
            [
                "Professionals in the tech sector fear AI dominance as it has started doing core technical tasks, such as coding, debugging, etc. However, you must note that work augmentation has now taken over work automation.",
                "Tech professionals fear AI because it now does core technical tasks, such as coding and debugging. However, note that work augmentation has now overtaken work automation.",
            ],
            [
                "Hence, professionals with proven AI knowledge can work collaboratively with such agents and models.",
                "So professionals with proven AI knowledge can work alongside such agents and models.",
            ],
            [
                "AI is introducing a two-track labor market where professionals should have both AI technical skills and leadership traits to tackle intricacies.",
                "AI is creating a two-track labor market. In it, professionals need both AI technical skills and leadership traits to handle complex work.",
            ],
            [
                "Following a Generative AI learning roadmap can help tech professionals gain essential skills and work collaboratively with AI models for various tasks.",
                "Following a Generative AI learning roadmap can help tech professionals gain key skills and work with AI models on many tasks.",
            ],
            [
                "</a> reflects on four typical scenarios that are expected to redefine AI and talent strategies by 2030.",
                "</a> sets out four scenarios that could reshape AI and talent strategies by 2030.",
            ],
            [
                "AI evolution and dominance in the past few years have made groundbreaking progress, but governance and social safety remain concerns.",
                "AI has made groundbreaking progress in the past few years, but governance and social safety remain concerns.",
            ],
            [
                "It encourages professionals to develop AI-driven skills to stay competitive and secure their jobs, as AI may displace a few major tasks.",
                "AI may displace a few major tasks, so professionals need AI skills to stay competitive and keep their jobs.",
            ],
            [
                "AI progress and readiness gradually shift focus toward AI augmentation (52%), reshaping business models.",
                "As AI matures, the focus slowly shifts to AI augmentation (52%), and that reshapes business models.",
            ],
            [
                "Despite AI readiness, talent gaps are widely seen across sectors that need to be addressed.",
                "Even with AI ready, talent gaps across sectors still need to be closed.",
            ],
            ["This table shows how AI has revamped traditional roles to accelerate productivity and success.", "This table shows how AI has reshaped traditional roles to lift productivity."],
            [
                "Professionals involved in easily-automatable tasks with no supportive AI skills are at higher risk.",
                "People whose tasks are easy to automate, and who lack AI skills, face higher risk.",
            ],
            [
                "They are now comfortable working with machine learning, GenAI tooling, data pipelines, and increasingly, agentic AI frameworks.",
                "They now work comfortably with machine learning, GenAI tools, data pipelines and, more and more, agentic AI frameworks.",
            ],
            [
                "</strong> - traditional fresher hiring in IT/BPO is being revamped, so entry-level professionals face the most pressure to differentiate their skills in applied AI and data rather than routine technical skills.",
                "</strong>: fresher hiring in IT and BPO is being reshaped. So entry-level professionals face the most pressure to stand out with applied AI and data skills, not routine technical ones.",
            ],
            [
                "</strong> - with only an estimated 16% of India's IT workforce currently AI-skilled against demand. Hence, structured upskilling has a measurable payoff against AI dominance.",
                "</strong>: only an estimated 16% of India's IT workforce is AI-skilled today. So structured upskilling has a measurable payoff.",
            ],
            [
                "</strong> - ML engineering, applied data science, AI governance, and domain-expert consulting roles are growing even as routine coding roles shrink.",
                "</strong>: ML engineering, applied data science, AI governance and domain-expert consulting roles are growing. Meanwhile, routine coding roles shrink.",
            ],
            [
                "AI agents are handling essential tasks on behalf of human experts. Hence, freshers with little or no real-time AI knowledge can be at risk.",
                "AI agents now handle key tasks for human experts. So freshers with little or no hands-on AI knowledge can be at risk.",
            ],
            [
                "Experts who do not use AI tools and are not willing to gain AI literacy may get replaced sooner.",
                "Those who skip AI tools and resist AI literacy may be replaced sooner.",
            ],
            [
                "Such IT professionals are at risk due to AI-generated code. If they fail to upgrade their skills on time, AI may replace them.",
                "AI-generated code puts them at risk too. So if they do not upgrade their skills in time, AI may replace them.",
            ],
            [
                "Senior managers with routine tasks, documentation, coordination, and status update responsibilities are at high risk.",
                "Senior managers whose work is routine, such as documents, coordination and status updates, are at high risk.",
            ],
            [
                "No wonder career upskilling is the only solution to survive AI-driven layoffs or industry restructuring.",
                "No wonder upskilling is the only way to survive AI-driven layoffs and restructuring.",
            ],
            ["It empowers professionals to stay ahead of AI developments and shift themselves from", "That helps them stay ahead of AI and move from"],
            [
                "In the upcoming 3 - 5 years, AI will take over everything that will remain incapable of handling, building, and deploying AI models. By 2030, most likely agentic models will autonomously perform crucial tasks, replacing the underskilled professionals.",
                "In the next 3 - 5 years, AI will take over work from anyone who cannot handle, build or deploy AI models. By 2030, agentic models will most likely do crucial tasks on their own, replacing under-skilled professionals.",
            ],
            ["you will see -", "you will see:"],
            ["AI as an active lab assistant making groundbreaking success in medical science.", "AI as an active lab assistant, driving breakthroughs in medical science."],
            [
                "</strong> in India speaks to a fact that many professionals are missing in 2026. It's not a tale of job displacement or employment; instead, it’s how AI is redefining tech tasks.",
                "</strong> in India points to a fact that many professionals miss in 2026. It is not just a tale of jobs lost or gained. Instead, it is about how AI is reshaping tech tasks.",
            ],
            [
                "AI developments and expansive presence across the Indian IT sector state the essence of upskilling.",
                "AI's fast spread across the Indian IT sector shows why upskilling matters.",
            ],
            ["</a> are designed to help such professionals", "</a> is designed to help such professionals"],
            [
                "If you’re someone who is highly engaged with routine tasks, coding, or documentation-like roles, it’s a good time to build real-time AI skills.",
                "If your work is mostly routine tasks, coding or documentation, now is a good time to build hands-on AI skills.",
            ],
            // partner naming (client rule, 10 Dec 2026): AI program = Learnbay + IIT Patna + IBM
            [
                "Master’s Program</a> with working on AI projects can help you build, manage, and deploy AI models.",
                "Master’s Program</a> (Learnbay + IIT Patna + IBM), and working on its AI projects, can help you build, manage and deploy AI models.",
            ],
            // FAQ
            [
                "According to Anthropic's survey report, 45.2% of India's AI usage is tied to software development and related occupations, the highest share of any country globally.",
                "According to Anthropic's report, 45.2% of India's AI use is tied to software development and related jobs. That is the highest share of any country.",
            ],
            [
                "However, NITI Aayog and NASSCOM data show the sector is still adding new AI-driven jobs overall, with hiring shifting toward AI-specific skills rather than shrinking entirely.",
                "However, NITI Aayog and NASSCOM data show the sector is still adding new AI-driven jobs overall. So hiring is shifting toward AI skills rather than shrinking.",
            ],
            [
                "estimate India's AI talent pool was around 4.2 lakh professionals in 2024 against demand already exceeding 6 lakh, roughly a 50% talent gap.",
                "estimate India's AI talent pool at about 4.2 lakh professionals in 2024. Demand already topped 6 lakh, so the talent gap is roughly 50%.",
            ],
        ],
    });
    // the opening paragraph ran over 60 words: split at two sentence breaks (same words, same order)
    let blocks = splitPara(r.blocks, "On the other hand, AI itself has created");
    blocks = splitPara(blocks, "In short, AI is reshaping the workforce");
    return {
        ...r,
        blocks,
        modified: "2026-12-10T00:00:00+05:30",
        related: ["ai-jobs-in-india", "will-ai-replace-data-scientists", "master-tech-layoffs-survival-skills"],
        leads: {
            program: "GenAI and Agentic AI Master Program",
            compared: 1,
            heroTitle: "Want to know how exposed your role is to AI?",
            emiLead: "A counsellor calls you with the fee broken down in full and a no-cost EMI plan from ₹7,999 a month.",
            roi: {
                submit: "Get My AI Salary & ROI",
                intent: "ai-salary-roi",
                formLocation: "blog_ai_job_market_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI salary band for your experience and the course ROI.",
                title: "Get your AI salary band and course ROI",
            },
        },
    };
}
