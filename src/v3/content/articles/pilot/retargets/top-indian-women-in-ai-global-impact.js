import { splitPara } from "./best-data-science-course-in-pune";
import { a, at, h2, p, quick, retargeted, table, ul } from "./kit";
/**
 * /blogs/top-indian-women-in-ai-global-impact: 10 Dec 2026 standards pass on a kept blog (Blogs sheet: "Women in
 * AI", existing - live; no new keyword). Title, H1, meta and every published profile, figure and source stay.
 * Added: a quick answer, an at-a-glance table and two short sections built only from the published profiles.
 * Published text: long dashes become hyphens, "radiation-free" is reworded, a few long sentences are split for
 * readability (same facts), "Nirmai" is corrected to NIRAMAI, and the named AI program gets its partners
 * (client rule, 10 Dec 2026: AI = Learnbay + IIT Patna + IBM). No new outside facts, so no new sources.
 */
const PROGRAM = "/genai-and-agentic-ai-master-program";
export function retarget(art) {
    const r = retargeted(art, {
        title: art.title,
        h1: art.h1,
        description: art.description,
        keywords: art.keywords ?? "",
        standfirst: "Nine Indian women who lead AI in policy, research, health, retail and business. See who they are, what each one built, and what their paths can teach you.",
        lead: [
            quick("The top Indian women in AI include Debjani Ghosh in AI policy and Anima Anandkumar in AI research. Kalika Bali, Sunita Sarawagi, Sanghamitra Bandyopadhyay and Richa Singh lead work in language AI, ML, medicine and fair AI. Then Geetha Manjunath, Ashwini Asokan and Ipsita Dasgupta build and scale AI in industry."),
            table(["Leader", "Role", "Area of AI"], [
                ["Debjani Ghosh", "Distinguished Fellow, NITI Aayog; first woman to lead NASSCOM (2018-2024)", "AI policy and governance"],
                ["Anima Anandkumar", "Bren Professor, Caltech; earlier Senior Director of AI Research, NVIDIA", "AI research, neural operators, weather models"],
                ["Kalika Bali", "Senior Principal Researcher, Microsoft Research India; TIME100 AI (2023)", "Multilingual AI, NLP and speech"],
                ["Sunita Sarawagi", "Professor, IIT Bombay; Infosys Prize winner", "Machine learning research"],
                ["Sanghamitra Bandyopadhyay", "Distinguished scientist and former Director, Indian Statistical Institute; Padma Shri", "AI for bioinformatics and medicine"],
                ["Richa Singh", "Professor, IIT Jodhpur; IAPR Fellow", "Fair, robust AI and biometrics"],
                ["Geetha Manjunath", "CEO and CTO, NIRAMAI Health Analytix", "AI for breast cancer screening"],
                ["Ashwini Asokan", "Co-founder, Mad Street Den (Vue.ai), Chennai", "Computer vision and enterprise AI"],
                ["Ipsita Dasgupta", "SVP and MD, HP India; Chairperson, CII-HP Centre for AI", "AI adoption in small and mid-size firms"],
            ], "Top Indian women in AI at a glance"),
            ...art.blocks.slice(0, at(art.blocks, "conclusion")),
            h2("What These Nine Careers Have in Common", "Common threads"),
            p("Their paths differ, but a few habits repeat. So the list is more than a roll of names; it is a map you can use."),
            p("First, each one went deep in one field before she led in it. For example, Kalika Bali has spent two decades on language tech. Sunita Sarawagi built her name on core ML research."),
            p("Second, most of them tie AI to a real problem. Geetha Manjunath built NIRAMAI after breast cancer took close family members. Richa Singh works on fair biometric AI as it spreads across India."),
            p("Third, many move between labs and industry. Anima Anandkumar led AI research at NVIDIA and now teaches at Caltech. Ashwini Asokan, in turn, took computer vision from research into a retail product."),
            p("Finally, several use their roles to bring others in. Debjani Ghosh speaks for human-centric AI at national forums. Also, Ipsita Dasgupta helps take basic AI training to small firms."),
            table(["Common thread", "Who shows it", "What you can do now"], [
                ["Depth before breadth", "Kalika Bali, Sunita Sarawagi", "Pick one field, such as NLP or vision, and go deep for a year"],
                ["A real problem to solve", "Geetha Manjunath, Richa Singh", "Choose projects that fix a problem you have seen at work"],
                ["Research meets product", "Anima Anandkumar, Ashwini Asokan", "Turn a model into something people can use, even a small app"],
                ["Lifting others", "Debjani Ghosh, Ipsita Dasgupta", "Share what you learn: a post, a talk or a mentoring hour"],
            ], "What the nine careers teach"),
            h2("Starting Your Own Career in AI: A Simple Path", "Start your AI career"),
            p("There is no separate AI track for women, so the path is the same for everyone. Still, a clear order of steps makes it easier to keep going."),
            ul([
                "<strong>First,</strong> learn Python and basic statistics. Then add SQL, so you can pull your own data.",
                "<strong>Next,</strong> learn machine learning: how models learn, how to test them and why they fail.",
                "<strong>Then</strong> move to generative AI: LLMs, prompts, RAG and AI agents.",
                "<strong>After that,</strong> build three or four projects in a field you know well, such as health, finance or retail.",
                "<strong>Finally,</strong> share your work on GitHub and LinkedIn, and ask a mentor to review it.",
            ]),
            p(`For a full plan, read ${a("/blogs/how-to-become-an-ai-engineer", "how to become an AI engineer")}, pick ideas from these ${a("/blogs/ai-projects", "AI projects")}, and see the ${a("/blogs/impact-of-ai-on-indias-job-market", "impact of AI on India's job market")}.`),
            p(`Want live classes and a mentor? Learnbay's ${a(PROGRAM, "GenAI and Agentic AI Master Program")} (Learnbay + IIT Patna + IBM) offers 400+ live hours, 25 seats per batch and a 3-year Flexi Pass. But if you only want to explore AI, a short self-paced course is the better first step.`),
            ...art.blocks.slice(at(art.blocks, "conclusion")),
        ],
        body: [],
        faqAdd: [
            {
                q: "Which Indian women lead AI research?",
                a: "In this list, five lead AI research. Anima Anandkumar is at Caltech and Kalika Bali at Microsoft Research India. Sunita Sarawagi is at IIT Bombay, and Richa Singh is at IIT Jodhpur. Sanghamitra Bandyopadhyay is at the Indian Statistical Institute. So their work spans weather models, language tech, core ML, medicine and fair AI.",
            },
            {
                q: "Which Indian women have built AI companies?",
                a: "Geetha Manjunath founded NIRAMAI Health Analytix. It uses AI and thermal imaging to screen for breast cancer. Also, Ashwini Asokan co-founded Mad Street Den. Its Vue.ai platform first served retail, and then grew into enterprise AI.",
            },
            // 10 Dec 2026 on-page pass: answered only with facts already in the profiles above
            {
                q: "Who was the first woman to lead NASSCOM?",
                a: "Debjani Ghosh. She led NASSCOM from 2018 to 2024 and has 28+ years of leadership experience. Today she is a Distinguished Fellow at NITI Aayog and Chief Architect of the NITI Frontier Tech Hub, and a steady voice for human-centric AI.",
            },
            {
                q: "What does NIRAMAI do?",
                a: "NIRAMAI Health Analytix, led by CEO and CTO Geetha Manjunath, screens for breast cancer. Its Thermalytix technology pairs AI with thermal imaging, so the screening is low-cost and uses no radiation. It is now FDA-cleared and used across hundreds of hospitals.",
            },
        ],
        fix: [
            // FAQ answers, same facts in plainer words
            [
                "India’s AI progress states significant success stories of many women who are behind the AI adoption, AI scalability, and deployments.",
                "India’s AI story includes many women who drive AI adoption, scale and deployment.",
            ],
            [
                "It was developed to address learning queries where Iris interacts with learners through voice assistance features in multiple languages.",
                "It was built to answer learners' questions, and Iris talks with them by voice in many languages.",
            ],
            ["This denotes a smaller portion of women in leadership in AI.", "So women still hold a small share of AI leadership."],
            [
                "Gender diversity in AI teams matters a lot as AI models generate responses following the creator’s queries or prompts. Having diversified groups in AI teams can help AI models reduce hallucinations and bias.",
                "Gender diversity in AI teams matters a lot, because AI models respond to the prompts and choices of the people who build them. So diverse AI teams can help models cut hallucinations and bias.",
            ],
            [
                "The female learners can follow the proven AI learning paths, starting from basic Python to LLMs and model deployments.",
                "So women can follow the same proven AI learning paths, from basic Python to LLMs and model deployment.",
            ],
            // body
            [
                "in India create a historic technological change that brings massive transformation to several industries.",
                "in India are driving a historic tech shift that is changing many industries.",
            ],
            ["justify the essence of AI capability, governance, and leadership.", "show what strong AI skill, governance and leadership look like."],
            ["This corporate gender gap immensely affects women's leadership in AI.", "This gap also holds women back from leading in AI."],
            [
                "The only way to remove this gender barrier in AI is to encourage women to apply for a career in the technology sector.",
                "So the only way to remove this barrier in AI is to encourage more women to build careers in tech.",
            ],
            [
                "Here are the top Indian women in artificial intelligence, or better to say, the top Indian women leaders in AI, to address.",
                "Here are the top Indian women in AI, or, better put, the top Indian women leaders in AI.",
            ],
            [
                "In 2026, she became a member of the UN Secretary-General's Scientific Advisory Board, a reminder of how far Indian AI talent reaches.",
                "In 2026, she also joined the UN Secretary-General's Scientific Advisory Board. That shows how far Indian AI talent reaches.",
            ],
            [
                "Vue.ai provides one universal platform to secure data, automate workflows, visualize real-time data, and predict future trends.",
                "Vue.ai offers one platform to secure data, automate workflows, show real-time data and predict trends.",
            ],
            ["Her visionary thoughts have helped many enterprises excel in the AI age.", "Her ideas have also helped many firms do well in the AI age."],
            // readability: same facts, shorter sentences
            [
                ", with only 29% of candidates getting into entry-level tech roles and just 14% succeed to get into C-suite seats.",
                ". Still, women hold only about 29% of entry-level tech roles and just 14% of C-suite seats.",
            ],
            [
                "This blog will reflect on the best 9 successful Indian women with breakthroughs in establishing, scaling, and deploying AI, breaking stereotypes.",
                "This blog looks at 9 Indian women whose breakthroughs helped build, scale and deploy AI, breaking stereotypes on the way.",
            ],
            [
                "With the evolution of AI, women in leadership positions have become significant across diverse industries.",
                "As AI has grown, women in leadership roles have become key across many fields.",
            ],
            [
                "Science, Technology, and Engineering have gender issues with primarily men, which is critical to address.",
                "Science, tech and engineering are still mostly male fields, and that gap needs fixing.",
            ],
            ["Debjani Ghosh, a <a", "Debjani Ghosh is a <a"],
            [
                " and Chief Architect of the NITI Frontier Tech Hub, is helping shape how the country prepares for economic and societal development with AI.",
                " and Chief Architect of the NITI Frontier Tech Hub. She is helping shape how the country prepares for economic and social growth with AI.",
            ],
            [
                "As the Bren Professor at Caltech (and previously Senior Director of AI Research at NVIDIA), she invented",
                "She is the Bren Professor at Caltech, and before that she was Senior Director of AI Research at NVIDIA. She invented",
            ],
            ['A <a href="https://www.microsoft.com/en-us/research/people/kalikab/"', 'Kalika Bali is a <a href="https://www.microsoft.com/en-us/research/people/kalikab/"'],
            [
                " and a 2023 TIME100 AI honoree, Kalika Bali has spent two decades on a deceptively simple idea: that language should never be a barrier to technology.",
                " and a 2023 TIME100 AI honoree. She has spent two decades on a simple-sounding idea: language should never be a barrier to technology.",
            ],
            [
                "Her real-time experience in AI, NLP, speech, and language technology has improved human-machine interactions.",
                "Her hands-on work in AI, NLP, speech and language tech has made it easier for people to talk to machines.",
            ],
            ["In addition, her contributions toward multilingual and multicultural AI are extensive, paving the way for", "In addition, she has done a lot for multilingual and multicultural AI, paving the way for"],
            ['A professor at <a href="https://www.cse.iitb.ac.in/~sunita/"', 'Sunita Sarawagi is a professor at <a href="https://www.cse.iitb.ac.in/~sunita/"'],
            [
                " and a leading figure in Indian machine-learning research, Sunita Sarawagi has done foundational work on",
                " and a leading figure in Indian machine-learning research. She has done core work on",
            ],
            [
                "With a string of best-paper awards at AI’s top venues and the Infosys Prize to her name, she has been empowering many AI teams.",
                "She has won a string of best-paper awards at AI’s top venues, and the Infosys Prize. Along the way, she has helped many AI teams grow.",
            ],
            ["A Padma Shri awardee and a distinguished scientist", "Sanghamitra Bandyopadhyay is a Padma Shri awardee and a distinguished scientist"],
            ["</a>, Sanghamitra has also served as Director.", "</a>. She has also served as its Director."],
            [
                "Sanghamitra Bandyopadhyay applies ML algorithms to bioinformatics and medicine to accomplish crucial tasks, such as pattern recognition for disease research.",
                "She applies ML to bioinformatics and medicine for key tasks, such as pattern recognition in disease research.",
            ],
            [
                "Her regular interests in AI, ML, soft and evolutionary computation, data mining, and pattern recognition have helped many fields accelerate their success.",
                "Her work spans AI, ML, soft and evolutionary computing, data mining and pattern recognition. It has helped many fields move faster.",
            ],
            ['A professor at <a href="https://home.iitj.ac.in/~richa/"', 'Richa Singh is a professor at <a href="https://home.iitj.ac.in/~richa/"'],
            [" and an IAPR Fellow, Richa Singh works on pattern recognition", " and an IAPR Fellow. She works on pattern recognition"],
            [
                "As biometric AI spreads across India, her research on making these systems accurate and unbiased is exactly the kind of work that makes AI models trustworthy.",
                "Biometric AI is spreading across India. So her research on making these systems accurate and unbiased is exactly the work that makes AI models trustworthy.",
            ],
            [
                "In 2026, she is serving as the CEO and CTO of Nirmai Health Analytix. With 30+ years of experience in IT innovation, she deploys thermalytix technology with AI and thermal imaging for radiation-free, affordable breast cancer screening for women of all ages.",
                "In 2026, she is the CEO and CTO of NIRAMAI Health Analytix. She has 30+ years of experience in IT innovation. Her team deploys Thermalytix, which pairs AI with thermal imaging. It offers women of all ages low-cost breast cancer screening without radiation.",
            ],
            ["Now, FDA-cleared and used across hundreds of hospitals.", "It is now FDA-cleared and used across hundreds of hospitals."],
            [
                "One of India's most recognized AI entrepreneurs, Ashwini Asokan, co-founded",
                "Ashwini Asokan is one of India's most recognized AI entrepreneurs. She co-founded",
            ],
            [
                "brought computer vision to retail and has grown into an enterprise AI orchestration platform across Fortune 500 companies. It’s a deep-tech AI product company in Chennai, redefining computing visions in the age of AI.",
                "first brought computer vision to retail. It has since grown into an enterprise AI orchestration platform across Fortune 500 companies. Mad Street Den is a deep-tech AI product company in Chennai, rethinking computer vision for the AI age.",
            ],
            ["As Senior Vice President &amp; MD of HP India and", "Ipsita Dasgupta is Senior Vice President &amp; MD of HP India and"],
            ["</a>, Ipsita Dasgupta sits where AI meets the real economy.", "</a>. In short, she sits where AI meets the real economy."],
            [
                "are not just coming out of their zone but are creating a milestone, inspiring many women who aspire to work in the technology field.",
                "are not just stepping out of their comfort zone. They are setting milestones that inspire many women who want to work in tech.",
            ],
            [
                "Thus, encouraging women to learn new age technology like AI and ML or any other technology (GenAI and Agentic models), so women can lead the future of AI.",
                "Thus, we should encourage women to learn new tech like AI and ML, including GenAI and agentic models, so they can lead the future of AI.",
            ],
            ["Generative AI &amp; Agentic AI Master Program</a>.", "Generative AI &amp; Agentic AI Master Program</a> (Learnbay + IIT Patna + IBM)."],
            ["Some famous women are -", "Some famous names are:"],
            // readability, 10 Dec 2026 pass: plainer words and a few more splits, same facts
            ["However, only 14% of the total group holds a premium corporate position in India’s tech sector.", "However, only 14% of them hold a top corporate role in India’s tech sector."],
            ["Women leading data and AI in India today are empowering top tech firms,", "Women leading data and AI in India today are helping top tech firms,"],
            ["When I'm talking about top tech firms, it does not mean they are only in IT.", "By top tech firms, I do not mean only IT."],
            ["But they are in R&amp;D, Data Analytics, Artificial Intelligence, Machine learning,", "They are also in R&amp;D, Data Analytics, AI, Machine learning,"],
            ["Indeed, women in India’s rapidly evolving AI field are bringing transformations for many.", "Indeed, women in India’s fast-changing AI field are bringing big changes for many."],
            ["Although a few women make careers in AI, their success stories inspire many.", "Only a few women make careers in AI, but their success stories inspire many."],
            ["In AI specifically, women hold a quarter of unique roles with a smaller share of leadership.", "In AI, women hold a quarter of unique roles, but a smaller share of leadership."],
            ["found a 64% gender disparity in AI leadership", "found a 64% gender gap in AI leadership"],
            ["This AI model applies weather models, such as FourCastNet, that are now used in India to forecast rainfalls and other weather conditions.", "This AI model applies weather models, such as FourCastNet, that India now uses to forecast rainfall and other weather."],
            ["As the first woman to lead NASSCOM (2018-2024) and with 28+ years of leadership experience, Debjani empowers India’s AI space.", "She was the first woman to lead NASSCOM (2018-2024), and she has 28+ years of leadership experience. With that record, Debjani lifts India’s AI space."],
            ["She's been a consistent voice for human-centric AI", "She's been a steady voice for human-centric AI"],
            ["Her work has helped take foundational AI training to thousands of medium and small-scale enterprises across dozens of Indian cities.", "Her work has helped take basic AI training to thousands of small and mid-size firms across dozens of Indian cities."],
            ["She has empowered many small businesses with successful AI adoption", "She has helped many small businesses with successful AI adoption"],
            ["Women with such career visions can opt for", "Women with such career goals can opt for"],
            ["As of 2026 reports, women in India hold around 29% of entry-level positions and 14% of C-suite roles.", "As per 2026 reports, women in India hold around 29% of entry-level roles and 14% of C-suite roles."],
            ["But still, there is a tiny percentage of <strong>women in artificial intelligence</strong> leadership.", "But still, <strong>women in artificial intelligence</strong> hold only a tiny share of leadership roles."],
            ["says that 22% of technical departments are women,", "says that 22% of tech teams are women,"],
            ["</a> after losing close family members to late-stage breast cancer.", "</a>. She did so after losing close family members to late-stage breast cancer."],
        ],
    });
    return {
        ...r,
        // the intro paragraph ran over 60 words: split at a sentence break (same words, same order)
        blocks: splitPara(r.blocks, "Only a few women make careers in AI"),
        modified: "2026-12-10T00:00:00+05:30",
        related: ["ai-jobs-in-india", "top-generative-ai-skills-to-get-hired", "top-ai-trends"],
        leads: {
            program: "GenAI and Agentic AI Master Program",
            compared: 1,
            heroTitle: "Planning your own path into AI?",
            emiLead: "A counsellor calls you with the fee broken down in full and a no-cost EMI plan from ₹7,999 a month.",
            roi: {
                submit: "Get My AI Salary & ROI",
                intent: "ai-salary-roi",
                formLocation: "blog_women_in_ai_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI salary band for your experience and the course ROI.",
                title: "Get your AI salary band and course ROI",
            },
        },
    };
}
