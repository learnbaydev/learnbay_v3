import { a, cite, h2, h3, p, quick, retargeted, table, ul } from "./kit";
/**
 * /blogs/accelerate-data-science-careers-in-agentic-ai, retargeted to "agentic AI for data scientists" (Blogs
 * sheet #19). "What is agentic AI" (the agentic guide owns it), "agentic ai vs gen ai" (the vs blog) and
 * "agentic ai projects" (the agentic projects blog) leave the keywords. Every published section stays.
 * Sources read 9 Dec 2026: McKinsey "The state of AI in 2026" (1,719 respondents, May-Jun 2026), Gartner press
 * release 25 Jun 2025, US BLS Occupational Outlook Handbook (data scientists), Anthropic MCP announcement
 * (Nov 2024), OWASP Top 10 for LLM Applications 2025.
 * 10 Dec 2026 audit pass: meta cut to 149 characters; the added sections rewritten in shorter, plainer sentences
 * (same facts and sources), plus a short "first agent" walk-through and two FAQs built from the same facts, so the
 * page reads at Flesch 55+ with 25%+ transition sentences; published text untouched beyond hyphens and "free".
 */
const AGENTIC = "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics";
const VS = "/blogs/agentic-ai-vs-generative-ai";
const PROJECTS = "/blogs/agentic-ai-projects-that-get-you-hired";
/** 10 Dec 2026 paragraph pass (60-word cap): each marker starts a new paragraph; same words, nothing cut */
const SPLITS = ["So, what will your next step be?", "In the interim, <strong>data science careers</strong>"];
const splitParas = (bs) => bs.flatMap((b) => {
    if (b.type !== "p")
        return [b];
    const cuts = SPLITS.map((m) => b.html.indexOf(m)).filter((i) => i > 0).sort((x, y) => x - y);
    return cuts.length ? [0, ...cuts].map((s, k) => ({ ...b, html: b.html.slice(s, cuts[k]).trim() })) : [b];
});
export function retarget(art) {
    const r = retargeted(art, {
        title: "Agentic AI for Data Scientists: Skills, Uses, Career Path",
        h1: "Agentic AI for Data Scientists: Skills, Use Cases and a Career Path",
        description: "Agentic AI for data scientists: how AI agents change analysis work, the skills to add (LLMs, tools, MLOps, evaluation, governance) and a 5-step path.",
        keywords: "agentic ai for data scientists, agentic ai in data science, data science agents, data science careers, data science career prospects, data science job market, agentic ai jobs, agentic ai frameworks, agentic ai examples, agentic ai solutions",
        standfirst: "See what agentic AI changes in a data scientist's day: which tasks agents take on and which stay human. Then get the skills to add next and a step-by-step path to agentic AI roles.",
        lead: [
            quick("Agentic AI for data scientists means AI agents that pull, clean and study data and then draft reports. Meanwhile, the data scientist sets goals, checks results and owns the decisions. So the skills to add are LLMs, tool calling, MLOps, testing and governance."),
            table(["Question", "Short answer"], [
                ["What changes", "Agents take repetitive steps: querying, cleaning, first-pass analysis, reporting"],
                ["What stays human", "Problem framing, judgement on results, causal thinking, stakeholder decisions"],
                ["Skills to add", "LLMs, tool calling, agent frameworks, MLOps and LLMOps, evaluation, governance"],
                ["Adoption", `40% of large organisations are scaling agents in at least one function ${cite("mckinsey")}`],
                ["Job outlook", `US data scientist jobs projected to grow 35% from 2025 to 2035 ${cite("bls")}`],
            ], "Agentic AI for data scientists: quick facts"),
            h2("What Agentic AI Means for Data Scientists", "What changes"),
            p("Agentic AI turns analysis from a chain of manual steps into a loop you watch over. So agents write the query, run it, test a model and draft the chart. You, on the other hand, decide which question matters and whether the answer holds."),
            p(`If the idea is new to you, first read ${a(AGENTIC, "what agentic AI is")}. In short, it is AI that plans, uses tools and acts toward a goal.`),
            table(["Data science task", "What an agent can do", "What the data scientist still owns"], [
                ["Data access", "Write and run SQL from a plain-English question", "Checking joins, filters and data quality"],
                ["Cleaning and EDA", "Profile columns, flag outliers, draft summary statistics", "Deciding what is an error and what is signal"],
                ["Modelling", "Try baseline models and tune hyperparameters", "Choosing the metric, spotting leakage, validating"],
                ["Reporting", "Draft charts and a written summary", "The story, the caveats and the recommendation"],
                ["Monitoring", "Watch drift and alert on metric changes", "Deciding when to retrain or roll back"],
            ], "How agents split data science work"),
            h3("Why it matters now"),
            p(`Agents are now moving into live use. In fact, 40% of large firms scale AI agents in at least one function. That is up from 27% a year earlier ${cite("mckinsey")}.`),
            p(`Also, in the same McKinsey survey, 32% said their firms chose not to buy at least one software product. Why? Because agentic coding tools let them build it in-house ${cite("mckinsey")}.`),
            p(`Gartner, too, expects agentic AI to make at least 15% of day-to-day work choices on its own by 2028. That is up from 0% in 2024 ${cite("gartner")}. So someone has to build, test and govern those choices.`),
            h2("Agentic AI Skills Data Scientists Need in 2027", "Skills"),
            p("Data scientists already have the hardest part: statistics and judgement. So the new layer is building agents that use data safely. Then you must prove their answers are right."),
            table(["Skill", "Why it matters", "How to practise"], [
                ["LLM fundamentals and prompting", "Agents reason through an LLM", "Compare prompts on a fixed test set"],
                ["Tool calling and APIs", "Agents act through tools", "Give an agent a SQL tool and a chart tool"],
                ["MCP", `An open standard to connect agents to data and tools ${cite("mcp")}`, "Expose a database through an MCP server"],
                ["Agent frameworks", "LangGraph, CrewAI and AutoGen run multi-step work", "Build a two-agent analyst and reviewer"],
                ["Evaluation", "Agents fail quietly", "Score task success, accuracy and cost per run"],
                ["MLOps and LLMOps", "Agents need deployment and monitoring", "Log traces, version prompts, track drift"],
                ["Governance and security", `Prompt injection and excessive agency are on the OWASP LLM Top 10 ${cite("owasp")}`, "Least-privilege access and human approval steps"],
            ], "Agentic AI skills for data scientists"),
            p(`Next, turn these skills into portfolio work with ${a(PROJECTS, "agentic AI projects")}. Then see how agents differ from content tools in ${a(VS, "agentic AI vs generative AI")}.`),
            h2("Agentic AI Use Cases in Data Science", "Use cases"),
            p("Today, the most useful data science agents do narrow jobs that are easy to check. So a person still reviews the output."),
            ul([
                "<strong>SQL analyst agent:</strong> answers business questions from the warehouse, and also shows the query it ran.",
                "<strong>EDA agent:</strong> profiles a new dataset and then writes a first data-quality report.",
                "<strong>Experiment agent:</strong> runs baseline models, logs results and then suggests the next test.",
                "<strong>Monitoring agent:</strong> watches model and business metrics, so it opens a ticket when they drift.",
                "<strong>Reporting agent:</strong> turns a dashboard into a short weekly summary for managers.",
            ]),
            p("Still, each one needs a data scientist to define success, check the numbers and decide what to act on. That is where the career value sits."),
            h2("Your First Data Science Agent in Five Steps", "First agent"),
            p("The best way to learn is to build one small agent end to end. So here is a simple order to follow."),
            ul([
                "<strong>First,</strong> pick one question your team asks every week, such as sales by region.",
                "<strong>Next,</strong> give an agent a SQL tool, so it can query a small sample database.",
                "<strong>Then</strong> add a chart tool and ask it to explain the result in plain words.",
                "<strong>After that,</strong> write ten test questions with known answers, and score each run.",
                "<strong>Finally,</strong> log every query, and also add a human check before anything is shared.",
            ]),
            p("This small build covers tools, testing and governance in one go. So it shows employers the exact skills in the table above. It also gives you a project you can explain in an interview."),
            p("The published guide below covers how agentic AI reshapes data science careers. It also covers the core skills, sector shifts and Learnbay's five-step path."),
        ],
        faqAdd: [
            {
                q: "How do data scientists use agentic AI?",
                a: "They use agents to write and run SQL, clean data, try baseline models, watch metrics and draft reports. But the data scientist still sets the goal and checks the agent's work. So the final decision stays human.",
            },
            {
                q: "Will agentic AI replace data scientists?",
                a: "It is more likely to change the job than remove it. Agents take the repeated steps. But framing the problem, checking results, causal thinking and business decisions stay human. So data scientists who can build and govern agents gain the most.",
            },
            {
                q: "Which agentic AI frameworks should a data scientist learn first?",
                a: "First, use LangGraph or LangChain to build one agent with a SQL tool. Then try CrewAI or AutoGen for work with several agents. Also, learn MCP, so you can link agents to databases and tools in a standard way.",
            },
            {
                q: "Do data scientists need software engineering skills for agentic AI?",
                a: "Some, yes, because agents run as software. So you need clean Python, APIs, version control and basic deployment. Still, testing matters most. In short, you must prove an agent's answers are right before anyone relies on them.",
            },
            {
                q: "What is a good first agentic AI project for a data scientist?",
                a: "Start with a SQL analyst agent. It answers a weekly business question from a small database, and then shows the query it ran. Also, add ten test questions with known answers. So you can show how often it gets them right.",
            },
            {
                q: "Is agentic AI worth learning for data scientists in India?",
                a: "Yes, because firms are moving agents into live work. For example, 40% of large firms now scale agents in at least one function. Yet someone must build, test and govern them. So data scientists with agent skills stand out.",
            },
        ],
        fix: [
            ["to deliver hassle-free customer care services", "to deliver smooth customer care services"],
            // readability, 10 Dec 2026 pass: same facts, shorter sentences and plainer words
            ["Imagine yourself as a data scientist with the expertise to enhance data-driven decisions.", "Imagine you are a data scientist with the skills to make sharp data-driven decisions."],
            ["Agentic AI bridges passive analysis and action, prompting you to consider your next step.", "Agentic AI links passive analysis and action, so it makes you think about your next step."],
            ["Will you feel threatened by the abrupt rise of AI and its integration with firms?", "Will you feel at risk from the sudden rise of AI and its spread across firms?"],
            ["Rather than seeing Agentic AI as a threat, professionals can redefine data science careers to create new value.", "Rather than see Agentic AI as a threat, experts can reshape data science careers to create new value."],
            ["Around 80% of firms think this AI development is a crucial metric for innovation. Currently, the latest industry buzz is around eye-catching", "Around 80% of firms think this AI growth is a key metric for innovation. Today, the latest buzz in the field is around eye-catching"],
            ["Agentic AI is the latest advancement of artificial intelligence.", "Agentic AI is the latest step up in artificial intelligence."],
            ["It is not close to classic AI models used for predefined task completion.", "It is not like classic AI models built to finish fixed tasks."],
            ["frameworks automate tasks and empower firms to tackle intricate matters.", "frameworks automate tasks and help firms tackle hard problems."],
            ["Modern businesses view AI systems as goal-driven weapons", "Today's firms view AI systems as goal-driven weapons"],
            ["work beyond human sight and meet every possible business goal. Yet, its supremacy remains a concern, requiring human intervention.", "work beyond human sight and meet every business goal they can. Yet, their power is still a concern, so people must step in."],
            ["This creates an urgency for data scientists to upgrade their skills and prepare for industry changes.", "So data scientists must quickly upgrade their skills and prepare for changes in the field."],
            ["expects 28.8% growth by 2033, empowering many firms and experts to reach a competitive edge. Yet, the autonomy and precision of agentic systems reshape the roles of data scientists.", "expects 28.8% growth by 2033. This helps many firms and experts reach a competitive edge. Yet, agentic systems now act on their own and with precision, and that reshapes the roles of data scientists."],
            ["Data science duties are beyond handling huge datasets and making precise decisions. Agentic AI trends modernize", "Data science duties go beyond handling huge datasets and making precise decisions. Agentic AI trends update"],
            ["In the interim, data science experts fear getting replaced by AI systems.", "Meanwhile, data science experts fear that AI systems will replace them."],
            ["AI reshapes the age-old data science job outlook, inspiring experts to learn and grow in their careers.", "AI reshapes the age-old data science job outlook, so experts want to learn and grow in their careers."],
            ["The demand for data scientists with unique AI-driven skills is growing across diverse industries. Around 78% of firms use AI tools or systems to handle crucial business functions. Automation-driven changes have affected classic", "Demand for data scientists with rare AI-driven skills is growing across many fields. Around 78% of firms use AI tools or systems to handle key business tasks. Changes driven by automation have hit classic"],
            ["Yet, quality learning of agentic trends can save your career from downfall.", "Yet, good learning on agentic trends can save your career from a fall."],
            ["The rise of AI models with agentic features alters age-old working practices, driving tempting results. It has become a collaborative partner for data science experts from different fields. Data experts can use agentic systems to accelerate tasks and deliver accurate results.", "The rise of AI models with agentic features changes age-old ways of work, and the results are tempting. It has become a team partner for data science experts from many fields. Data experts can use agentic systems to speed up tasks and get accurate results."],
            ["From a career perspective, <strong>Agentic AI jobs</strong> need data-driven skills to operate.", "For your career, note that <strong>Agentic AI jobs</strong> need data-driven skills."],
            ["Experts with AI skills can tackle complex issues and mitigate potential risks.", "Experts with AI skills can tackle complex issues and reduce likely risks."],
            ["AI models can operate in diverse fields, driving compelling results.", "AI models can work in many fields and drive strong results."],
            ["are chatbots, automated vehicles, and real-time monitoring systems. Data science experts in related fields must master agentic tools to operate.", "are chatbots, self-driving cars, and real-time monitoring systems. So data science experts in these fields must master agentic tools to keep up."],
            ["This shows the role of quality learning for long-term career growth and stability. Working professionals must also invest in AI skills to build a digitally-driven future.", "This shows why good learning matters for long-term career growth and stability. So working professionals must also invest in AI skills to build a digital future."],
            ["Data experts from diverse domains must upskill to address the challenges posed by agentic advancements. Hence, data experts must learn AI models, agentic functions, governing practices, and APIs, as the reliance on", "Data experts from all fields must upskill to meet the new tests that agentic AI brings. So data experts must learn AI models, agentic functions, governing practices, and APIs. That is because the reliance on"],
            ["Data scientists must grasp foundational knowledge of Agentic tools and techniques.", "Data scientists must grasp the basics of Agentic tools and methods."],
            ["These models operate with diverse teams to fulfill business needs.", "These models work with mixed teams to meet business needs."],
            ["Experts can learn these concepts in real time to tackle tough issues.", "Experts can learn these ideas in real time to tackle tough issues."],
            ["Constant learning of agentic systems and their operations can help experts grow. Data science experts can enroll in the Agentic AI courses to gain essential skills and stay ahead of the curve.", "Constant learning of agentic systems and how they work can help experts grow. So data science experts can enroll in the Agentic AI courses to gain key skills and stay ahead of the curve."],
            ["The recent <strong>Agentic AI jobs</strong> prefer hiring certified data experts who can work in automated environments. Experts can learn LangChain, CrewAI, and related tools to understand crucial workflows.", "Recent <strong>Agentic AI jobs</strong> prefer to hire certified data experts who can work in automated settings. Experts can learn LangChain, CrewAI, and related tools to grasp key workflows."],
            ["MLOps empowers data experts to develop specialized skills beyond model deployment.", "MLOps helps data experts build deeper skills beyond model deployment."],
            ["MLOps skills allow data experts to confront Agentic systems and thrive.", "MLOps skills let data experts take on Agentic systems and thrive."],
            ["Data scientists must adhere to AI governing principles to lead ethical careers.", "Data scientists must follow AI governing rules to lead ethical careers."],
            ["trend inspires data experts to follow the governing principles to stay competitive.", "trend pushes data experts to follow these rules to stay ahead."],
            ["Data science experts must follow and develop ethical values to confront industry practices. Experts following compliance can reduce bias and conduct audits to achieve better results. AI-driven governing practices empower data experts to refine core skills and stay ahead of the career race.", "Data science experts must follow and build ethical values to face the practices of their field. Experts who follow compliance rules can reduce bias and run audits to get better results. AI-driven governing practices help data experts refine core skills and stay ahead in the career race."],
            ["Data scientists must develop crucial skills to confront the challenges posed by agentic trends and evolution. Data experts with promising skills can deal with real-world agents and perform better. Mastery of API integration and system modelling can help experts optimize system performance.", "Data scientists must build key skills to face the challenges of agentic trends and their growth. Data experts with strong skills can deal with real-world agents and do better work. Mastery of API integration and system modelling can help experts tune how systems perform."],
            ["Experts can also work to optimize costs and increase yields for faster growth. Data science experts with proven skills can explore alluring job offers with enriched gains.", "Experts can also work to cut costs and raise yields for faster growth. Data science experts with proven skills can explore tempting job offers with rich gains."],
            ["Indeed, the rise of agentic systems has redefined the data science roles in diverse sectors. Data experts find alluring options to upgrade their skills and thrive in their domains. Yet, constant learning can help data scientists land tempting", "Indeed, the rise of agentic systems has reshaped data science roles in many sectors. Data experts find good ways to upgrade their skills and thrive in their fields. Yet, constant learning can help data scientists land tempting"],
            ["with premium perks.", "with top perks."],
            ["Indeed, AI modernizes commercial operations to a great extent. In the interim, data science experts fear the presence of agentic models in diverse sectors. Hence, the", "Indeed, AI updates business work to a great extent. Meanwhile, data science experts fear agentic models across many sectors. So the"],
            ["and beyond prefers hiring AI-skilled experts. It empowers firms to stand out from competitors.", "and beyond prefers to hire AI-skilled experts. This helps firms stand out from rivals."],
            ["the global healthcare sector will surpass $120 million in revenue", "the global healthcare sector will pass $120 million in revenue"],
            ["It modernizes care delivery with precision.", "So AI makes care delivery more modern and precise."],
            ["AI’s agentic features personalize pediatric healthcare solutions, offering integrated services. Medical experts can enhance end-to-end care-giving services cost-effectively.", "AI’s agentic features tailor child healthcare to each patient and join up services. Medical experts can improve end-to-end care at a lower cost."],
            ["<em>Workflow automation with streamlined data handling</em>", "<em>Workflow automation with smooth data handling</em>"],
            ["suggest a rapid growth of Agentic AI in the BFSI sector, encouraging automation. Over 90% of Indian banks use AI for various functions, driving competitive gains.", "suggest fast growth of Agentic AI in the BFSI sector, which boosts automation. Over 90% of Indian banks use AI for many tasks, and this drives competitive gains."],
            ["help banks combat risks, optimize funding, and adopt proactive financing tactics.", "help banks fight risks, improve funding, and adopt proactive finance tactics."],
            ["SBI aims to enhance employees’ productivity via AI-driven solutions.", "SBI aims to boost staff output with AI-driven solutions."],
            ["will settle customer accounts, handle massive data, and optimize processes.", "will settle customer accounts, handle huge data, and improve processes."],
            ["Automated stock control and personalized services are trending in the retail industry. Hence, agentic features in retail bring major operational changes, driving strategic gains.", "Automated stock control and tailored services are trending in retail. So agentic features bring major changes to how retail runs, with strategic gains."],
            ["unveils promising Agentic AI tools to upgrade its selling and marketing operations. Independent sellers can use these AI tools to improve their sales margins and expand their ad campaigns for greater reach.", "unveils promising Agentic AI tools to upgrade its selling and marketing work. Independent sellers can use these AI tools to improve their sales margins. They can also grow their ad campaigns for greater reach."],
            ["<em>Tailored user experiences in different situations and time intervals</em>", "<em>Tailored user experiences in different settings and at different times</em>"],
            ["The cloud and SaaS market is considering using AI to reimagine its business models.", "The cloud and SaaS market is weighing the use of AI to rethink its business models."],
            ["the Agentic AI market is growing, and the cloud sector has maintained its 60.38% share in 2024. SaaS operations rely on agentic systems to refine key functions and drive exciting gains.", "the Agentic AI market is growing. Also, the cloud sector held its 60.38% share in 2024. SaaS firms rely on agentic systems to refine key tasks and drive exciting gains."],
            ["adopt agentic tools to strengthen their positions. These companies use", "adopt agentic tools to grow stronger. These firms use"],
            ["<em>A new era of automated working patterns across organizations</em>", "<em>A new era of automated work patterns across firms</em>"],
            ["<em>Introduction of dynamic and self-regulated mechanisms with enhanced efficiency</em>", "<em>New dynamic, self-regulated systems that work faster and better</em>"],
            ["<em>Removal of repetitive tasks and driving resilient decision-making practices</em>", "<em>Cutting out repeat tasks and driving strong, resilient decision-making</em>"],
            ["<em>Scalable operating results with refined interactions</em>", "<em>Results that scale, with refined interactions</em>"],
            ["If you’re a data scientist willing to redefine your career in the Agentic AI era, upskilling is the ultimate solution. In short, data science experts must upskill and reskill to stay aligned with the latest trends.", "Are you a data scientist who wants to reshape your career in the Agentic AI era? Then upskilling is the best answer. In short, data science experts must upskill and reskill to keep up with the latest trends."],
            ["need to evolve with the times to grab alluring job offers.", "need to change with the times to grab tempting job offers."],
            ["This career acceleration guide will focus on learning essentials to keep you ahead of the curve. Continuous learning can help data scientists keep up with the latest trends.", "This guide to speed up your career will focus on the learning basics that keep you ahead of the curve. Steady learning can help data scientists keep up with the latest trends."],
            ["helps experts build foundations. The course offers deeper insights into basic GenAI and Agentic AI tools and concepts. Experts can develop a basic knowledge of GenAI trends.", "helps experts build a base. The course gives deeper insight into basic GenAI and Agentic AI tools and ideas. Experts can gain a basic grasp of GenAI trends."],
            ["inspire experts to strengthen their foundations. Learning with Learnbay can help you refine your core domain skills and optimize your performance in the AI era. You will learn LLM basics and master prompt engineering, vital to tackle AI models.", "inspire experts to build a strong base. Learning with Learnbay can help you refine your core domain skills and do better work in the AI era. You will learn LLM basics and master prompt engineering, which is vital to tackle AI models."],
            ["inspires experts to update their skills and stay aligned with industry trends. Modern business solutions rely on multi-agent systems to automate workflows. Data experts can apply open-source tools to tackle such AI systems and complete crucial tasks.", "inspires experts to update their skills and keep up with trends in the field. Today, business solutions rely on multi-agent systems to automate workflows. Data experts can use open-source tools to handle such AI systems and finish key tasks."],
            ["Data scientists can learn Agentic systems and other GenAI models to conquer career success.", "Data scientists can learn Agentic systems and other GenAI models to win career success."],
            ["to understand their uses and enhance performance. Learning empowers you to face agentic models and build an unbeatable career.", "to learn their uses and boost results. Learning helps you face agentic models and build a career that is hard to beat."],
            ["Data science professionals from diverse domains can refine their skills to lead the AI era.", "Data science experts from many fields can refine their skills to lead the AI era."],
            ["empower tech and non-tech experts to excel in their domain. Experts can specialize in their chosen industry to fulfill their career goals.", "help tech and non-tech experts excel in their field. Experts can focus on their chosen industry to meet their career goals."],
            ["Data professionals can choose ideal domains to continue upskilling and enrich their skills. Experts can learn key skills to match their career goals and grab alluring job offers. Also, data experts can explore many exciting job prospects in their prior domain or switch as per their goals.", "Data experts can choose the right field to keep upskilling and grow their skills. Experts can learn key skills to match their career goals and grab tempting job offers. Also, data experts can explore many exciting jobs in their past field, or switch as per their goals."],
            ["can be promising for data experts, driving potential offers.", "can pay off for data experts and bring job offers."],
            ["to boost their career values. Real-time learning helps experts design more attractive portfolios and increase their chances of being selected for jobs.", "to boost their career value. Real-time learning helps experts build stronger portfolios and raise their odds of getting hired."],
            ["Learnbay’s constant career support via placement programs further helps you land your dream job. Learners can refine their skills, clear doubts, update their CVs and career profiles, and land promising Agentic AI jobs. Also, data experts can sharpen their skills via mock interviews and grab exciting offers.", "Learnbay’s steady career support through placement programs also helps you land your dream job. Learners can refine their skills, clear doubts, update their CVs and career profiles, and land strong Agentic AI jobs. Also, data experts can sharpen their skills in mock interviews and grab exciting offers."],
            ["Data science experts can supercharge their careers with basic and advanced agentic skills. Learnbay provides global validation of your skills, helping you land ideal roles. Learnbay offers a recognized platform to learn crucial concepts amid the buzz of", "Data science experts can boost their careers with basic and advanced agentic skills. Learnbay gives global proof of your skills, which helps you land ideal roles. Learnbay offers a known platform to learn key concepts amid the buzz of"],
            ["Data learners can display their skills via", "Data learners can show their skills with"],
            ["Indeed, the rapid growth of agentic models is transforming several businesses globally. Businesses and professionals adopt ways to upgrade their positions and reach a competitive edge.", "Indeed, the fast growth of agentic models is changing many businesses around the world. So firms and professionals look for ways to upgrade their positions and reach a competitive edge."],
            ["Yet, you must understand that Agentic AI is not here to replace you", "Yet, you must know that Agentic AI is not here to replace you"],
            ["Data scientists must upgrade their skills to confront the agentic era and thrive. Learnbay’s industry-focused data science programs with Gen AI and Agentic AI modules are here to help you. Join your ideal course", "Data scientists must upgrade their skills to face the agentic era and thrive. Learnbay’s job-focused data science programs with Gen AI and Agentic AI modules are here to help you. So join your ideal course"],
            ["Yes. Modern digital space works with agentic tools and trends, creating an urgency for upskilling.", "Yes. Today's digital space runs on agentic tools and trends, so upskilling is urgent."],
            ["Quality upskilling can also help data scientists grab lucrative Agentic AI jobs.", "Good upskilling can also help data scientists grab well-paid Agentic AI jobs."],
            ["Data experts can master the latest industry trends, earn certificates, build portfolios, and work on projects to thrive. Indeed, valuable career roles are less likely to get replaced if you learn.", "Data experts can master the latest trends in their field, earn certificates, build portfolios, and work on projects to thrive. Indeed, valued career roles are less likely to get replaced if you learn."],
            ["Data scientists eager to succeed in 2026 must develop the skills according to the latest trends.", "Data scientists who want to succeed in 2026 must build skills that match the latest trends."],
        ],
    });
    return {
        ...r,
        blocks: splitParas(r.blocks),
        modified: "2026-12-10T00:00:00+05:30",
        related: ["top-generative-ai-skills-to-get-hired", "master-tech-layoffs-survival-skills", "will-ai-replace-data-scientists"],
        leads: {
            program: "Data Science and AI Master Program",
            compared: 1,
            heroTitle: "Want to add agentic AI to your data science skills?",
            emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan that fits your budget.",
            roi: {
                submit: "Get My Data Science Salary & ROI",
                intent: "ds-salary-roi",
                formLocation: "blog_agentic_ds_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
                title: "Get your data science salary band and course ROI",
            },
        },
    };
}
