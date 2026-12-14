import { splitPara } from "./best-data-science-course-in-pune";
import { a, cite, h2, h3, p, quick, retargeted, table, ul } from "./kit";
/**
 * /blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics, retargeted to "what is agentic ai" (14,800
 * searches a month in India, Blogs sheet #47). Every published section stays (intro, frameworks, use cases, ethics),
 * after a full "what is agentic AI" guide. Keywords leave out "agentic ai course" (the GenAI program owns it),
 * "agentic ai vs generative ai" (the vs blog) and "agentic ai roadmap" (the learning-path blog).
 * Sources read 9 Dec 2026: Anthropic "Building effective agents" (19 Dec 2024) and the MCP announcement
 * (25 Nov 2024), arXiv ReAct (Yao et al., Oct 2022), McKinsey "The state of AI in 2026", Gartner press release
 * 25 Jun 2025, OWASP Top 10 for LLM Applications 2025.
 * 10 Dec 2026 audit pass: meta cut to 153 characters; the added sections rewritten in shorter, plainer sentences
 * (same facts and sources) so the page reads at Flesch 55+; published text untouched beyond hyphens and "free".
 */
const GENAI = "/blogs/generative-ai-complete-guide";
const VS = "/blogs/agentic-ai-vs-generative-ai";
export function retarget(art) {
    // the published intro (two paragraphs before the first heading) stays at the top, under the new quick answer
    const first = art.blocks.findIndex((b) => b.type === "h2");
    const intro = art.blocks.slice(0, first);
    const rest = art.blocks.slice(first);
    const r = retargeted(art, {
        title: "What Is Agentic AI? Meaning, How It Works, Examples",
        h1: "What Is Agentic AI? Meaning, How It Works, Frameworks and Use Cases",
        description: "What is agentic AI? A plain definition, how AI agents plan, use tools and memory in a loop, real examples, the main frameworks, uses and risks to manage.",
        keywords: "what is agentic ai, agentic ai meaning, agentic ai definition, how does agentic ai work, ai agents, agentic ai examples, agentic ai frameworks, agentic ai architecture, agentic ai use cases, agentic ai risks",
        standfirst: "A plain-English guide to agentic AI: what it is, how agents plan, use tools and remember, real examples, the main frameworks, where it is used, and the risks to manage.",
        lead: [
            quick("Agentic AI is AI that works toward a goal on its own. It plans steps, picks tools such as APIs, acts, checks the result and then adjusts. A language model does the thinking. Software around it adds tools, memory and limits."),
            table(["Question", "Short answer"], [
                ["What it is", "AI that plans and acts toward a goal with limited supervision"],
                ["How it works", "A loop: goal, plan, act with a tool, observe, remember, repeat"],
                ["Built on", `A generative model (LLM) plus tools, memory and guardrails ${cite("agents")}`],
                ["Examples", "Coding agents, research agents, support agents that resolve tickets, data agents"],
                ["Main frameworks", "LangGraph, LangChain, AutoGen, CrewAI, Semantic Kernel; MCP to connect tools"],
                ["Adoption", `40% of large organisations are scaling agents, up from 27% ${cite("mckinsey")}`],
                ["Main risk", `Over 40% of agentic AI projects may be canceled by end-2027 ${cite("gartner")}`],
            ], "Agentic AI at a glance"),
            ...intro,
            h2("Agentic AI Definition: What It Means in Plain Words", "Definition"),
            p("Agentic AI is AI that can act, not just answer. So you give it a goal, and it works out the steps. Then it uses tools to carry them out. It keeps going until the goal is met or a person steps in."),
            p(`Anthropic, which builds the Claude models, draws a useful line here. In workflows, code fixes the path a model follows. In agents, however, the model directs its own steps and tool use ${cite("agents")}.`),
            p("So a chatbot that answers a question is generative AI. But a system that finds a late invoice, checks the ledger and drafts a reminder for your OK is agentic AI."),
            p("An AI agent is one such program that acts on its own. Agentic AI, on the other hand, is the wider approach. It often means a team of agents working toward a larger goal."),
            h2("How Does Agentic AI Work?", "How it works"),
            p("Agentic AI works as a loop. First, the agent reads the goal and makes a plan. Then it acts with a tool and looks at the result. It also keeps what matters in memory. Finally, it repeats until the job is done or a person must approve."),
            h3("1. Goal and context"),
            p("First, the agent starts from a goal and the context it may see. That means the request, documents, system data and its own rules. So clear goals and limits shape most of what it does later."),
            h3("2. Planning and reasoning"),
            p(`Next, the language model breaks the goal into steps and picks the next one. In fact, the ReAct method showed that mixing thinking with actions helps. The actions pull in outside facts, so each next step gets better ${cite("react")}.`),
            h3("3. Tools and actions"),
            p(`Tools are how an agent touches the world. For example, it can use web search, a database query, a code runner or an email API. Also, the Model Context Protocol (MCP) is an open standard that links AI apps to tools and data ${cite("mcp")}.`),
            h3("4. Memory"),
            p("Short-term memory holds the state of the task at hand. Long-term memory, on the other hand, is often a database or vector store. It keeps facts, likes and past results, so the agent does not start from zero each time."),
            h3("5. Feedback and guardrails"),
            p("After each action, the agent checks the result. Then it tries again or changes its plan. Also, guardrails limit what it may do. So risky steps that cannot be undone, such as payments or deletions, wait for a person to approve."),
            table(["Stage", "What happens", "Example: a refund agent"], [
                ["Goal", "Receives the task and limits", "Resolve a customer's refund request under a set amount"],
                ["Plan", "Breaks it into steps", "Verify order, check policy, decide, reply"],
                ["Act", "Calls a tool", "Queries the order database and the returns policy"],
                ["Observe", "Reads the result", "Order delivered 5 days ago; inside the return window"],
                ["Remember", "Stores what matters", "Logs the decision on the customer record"],
                ["Check", "Applies guardrails", "Issues the refund, or asks a human above the limit"],
            ], "The agent loop, step by step"),
            h2("Agentic AI Examples", "Examples"),
            p("Common agentic AI examples are coding agents, research agents and support agents that close tickets end to end. There are also data agents. They answer business questions by pulling and charting the data themselves."),
            ul([
                "<strong>Coding agents:</strong> read the code, write changes and run the tests. Then they open a pull request for a developer to check.",
                "<strong>Research agents:</strong> browse sources, compare them and build a cited report, as in ChatGPT's agent mode.",
                "<strong>Customer service agents:</strong> look up the order, apply the policy, act in the system and then reply.",
                "<strong>IT and security work:</strong> sort alerts, gather logs, open tickets and also suggest the fix.",
                "<strong>Data agents:</strong> turn a business question into SQL, run it, then chart and explain the result.",
                "<strong>Personal helpers:</strong> plan tasks, write emails, book trips and also send reminders.",
            ]),
            p(`Use is real, but uneven. Among large firms, 40% are scaling agents in at least one function. That is up from 27% a year earlier. Smaller firms, however, stay at about 22% ${cite("mckinsey")}.`),
            h2("Agentic AI Frameworks at a Glance", "Frameworks"),
            p("The most used agentic AI frameworks are LangGraph, LangChain, AutoGen, CrewAI and Semantic Kernel. Also, MCP is the open protocol many of them use to plug agents into tools and data."),
            table(["Framework", "From", "Best for"], [
                ["LangGraph", "LangChain", "Stateful, graph-based agents with loops, branches and human checkpoints"],
                ["LangChain", "LangChain", "Chaining LLM calls with retrieval, memory and tools"],
                ["AutoGen", "Microsoft", "Several agents collaborating through conversation"],
                ["CrewAI", "CrewAI", "Role-based teams of agents with delegated tasks"],
                ["Semantic Kernel", "Microsoft", "Adding agents to enterprise applications"],
                ["MCP (protocol)", `Anthropic, open standard ${cite("mcp")}`, "Connecting any agent to tools and data sources"],
            ], "Agentic AI frameworks compared"),
            p("Each framework's core features are covered in the frameworks section further down this guide."),
            h2("Where Is Agentic AI Used?", "Uses"),
            p("Agentic AI is used wherever work runs in many steps across many systems. So you find it in software, customer service, finance, IT, supply chains and hospital admin work."),
            table(["Area", "What agents do"], [
                ["Software engineering", "Write and test code, fix bugs, update dependencies"],
                ["Customer service", "Resolve routine tickets end to end, escalate the rest"],
                ["Banking and finance", "Gather KYC documents, reconcile accounts, draft reports"],
                ["Healthcare administration", "Schedule appointments, follow up with patients, prepare paperwork"],
                ["Retail and e-commerce", "Track inventory, adjust listings, answer shoppers"],
                ["Data and analytics", "Query data, build charts, monitor metrics and flag changes"],
            ], "Agentic AI uses by area"),
            p(`For data teams, see ${a("/blogs/accelerate-data-science-careers-in-agentic-ai", "agentic AI for data scientists")}. Then, to practise, start with ${a("/blogs/agentic-ai-projects-that-get-you-hired", "agentic AI projects")}.`),
            h2("Risks of Agentic AI", "Risks"),
            p(`The biggest risks are wrong actions, hidden instructions, data leaks and cost with no payoff. In fact, Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027 ${cite("gartner")}.`),
            ul([
                `<strong>Excessive agency:</strong> an agent with more rights than its task needs. It is also a risk on the OWASP Top 10 for LLM apps ${cite("owasp")}.`,
                "<strong>Prompt injection:</strong> orders hidden in a web page, email or file that the agent reads and then obeys. So OWASP ranks it first.",
                "<strong>Cost and unclear value:</strong> Gartner says rising costs, unclear value and weak risk controls are why projects get canceled.",
                "<strong>Agent washing:</strong> Gartner thinks only about 130 of the thousands of agentic AI vendors are real. Many just rebrand chatbots or RPA.",
                "<strong>Accountability:</strong> someone must own each choice an agent makes, and also be able to trace it.",
            ]),
            p("The fixes are practical. First, give tools only the access they need. Next, ask a person to approve steps that cannot be undone. Also, log every action and test how often tasks succeed. Finally, try it in a sandbox before going live."),
            h2("Agentic AI vs Generative AI in One Minute", "Vs generative AI"),
            p("Generative AI makes content from a prompt. Agentic AI, by contrast, uses that skill to plan and act toward a goal. So it adds tools, memory and less oversight."),
            p(`Gartner expects that by 2028, at least 15% of day-to-day work choices will be made on their own through agentic AI. That is up from 0% in 2024 ${cite("gartner")}.`),
            p(`So start with ${a(GENAI, "what generative AI is")}, then read the full comparison of ${a(VS, "agentic AI vs generative AI")}.`),
            p("The rest of this guide looks closer at agentic AI's place among AI types, the leading frameworks, use cases and the ethical issues."),
        ],
        body: rest,
        faqAdd: [
            {
                q: "What is an example of agentic AI?",
                a: "A coding agent is one example. It reads the code, writes a fix, runs the tests and then opens a pull request. Also, a support agent that checks an order, applies the refund policy, pays the refund and replies is agentic AI too.",
            },
            {
                q: "Is ChatGPT agentic AI?",
                a: "Standard ChatGPT is generative AI, because it answers prompts. But its agent mode is agentic. It can browse, use tools and finish tasks with many steps for you. So the same model can sit inside a chatbot or inside an agent.",
            },
            {
                q: "How does agentic AI work?",
                a: "It runs a loop. First, the agent reads a goal and plans the steps. Then it acts with a tool, such as search or an API, and looks at the result. It also stores what matters and repeats. Still, guardrails and human checks limit risky actions.",
            },
            {
                q: "What is the difference between AI agents and agentic AI?",
                a: "An AI agent is a single program that works on a task by itself. Agentic AI, however, is the wider approach of building AI that plans and acts. So it often means several agents working together toward a larger goal.",
            },
            {
                q: "What are the risks of agentic AI?",
                a: "The main risks are too much agency, prompt injection, data leaks, unclear payoff and weak ownership. In fact, Gartner predicts over 40% of agentic AI projects will be canceled by the end of 2027. The main reasons are cost, value and weak risk controls.",
            },
        ],
        fix: [
            // final audit (10 Dec 2026): the live intro still says "We are in 2025"
            ["We are in 2025, and Agentic AI has become", "Today, Agentic AI has become"],
            ["Hassle-free support agents via APIs", "Smooth support agents via APIs"],
            ["paving the way for hassle-free LLM development", "paving the way for smooth LLM development"],
            // readability, 10 Dec 2026 pass: same facts, shorter sentences and plainer words
            [
                "Unlike traditional AI systems, Agentic AI has revolutionized the tech industry with future-intelligent systems.",
                "Unlike older AI systems, Agentic AI has changed the tech industry. It brings smart systems built for the future.",
            ],
            [
                "Agentic AI works without human experts as it analyzes the environment, adapts the required behavior, and operates autonomously.",
                "Agentic AI works without human experts. It reads its setting, changes how it acts, and then runs on its own.",
            ],
            [
                "in medical science help plan treatment options, arrange patient follow-ups, and connect with other departments.",
                "in medicine help plan treatment, set up patient follow-ups and link with other departments.",
            ],
            [
                "Agentic AI helps distribute energy channels and balance demand and supply levels in time- and cost-saving ways.",
                "Agentic AI helps share out energy and balance demand and supply. So it saves both time and cost.",
            ],
            ["reflects dynamic systems that can think, operate, and decide automatically.", "shows systems that can think, act and decide on their own."],
            [
                "AutoGPT and BabyAGI are early-level Agentic AI systems with flexible functionalities.",
                "AutoGPT and BabyAGI are early Agentic AI systems with flexible features.",
            ],
            [
                "Agentic AI is the latest creation of artificial intelligence, setting new standards for future intelligent systems.",
                "Agentic AI is the newest step in artificial intelligence. It sets new standards for the smart systems still to come.",
            ],
            [
                "It creates a graph-based architecture, including various steps with logical flows, and manages interdependencies.",
                "It builds a graph of steps with logical flows. It also tracks how each step depends on the others.",
            ],
            [
                "Work automation is viable with Agentic AI, where multiple agents can tackle a project or task with vital changes.",
                "Agentic AI makes it possible to automate work. Here, many agents can take on a project or task and make key changes.",
            ],
            [
                "shows its timely evolution, giving tough competition to Generative AI and Predictive AI.",
                "shows how it has grown over time. So it now gives tough competition to Generative AI and Predictive AI.",
            ],
            ["entails a seamless operating space with no human intervention.", "means a smooth way of working, with no human stepping in."],
            [
                "It embraces cutting-edge methods, proactively tackles industry intricacies, and thrives.",
                "It uses the latest methods, takes on hard industry problems early, and thrives.",
            ],
            [
                "Its ability to automate workflows, perform complex tasks, and decide on crucial matters exhibits a promising future.",
                "It can automate workflows, do complex tasks and decide on key matters. So its future looks bright.",
            ],
            ["reflects the autonomy disparities that make them work differently.", "shows the gaps in autonomy that make them work in different ways."],
            [
                "Agentic AI works as agents, planning tasks, writing emails, booking trips, and sending reminders.",
                "Agentic AI works as agents. They plan tasks, write emails, book trips and send reminders.",
            ],
            ["Predictive AI reflects the crucial disparity in decisiveness.", "Predictive AI shows the key gap in how each one makes decisions."],
            [
                "As the Agentic AI trend continues to grow, learning top-trending frameworks has become crucial for aspiring candidates.",
                "As the Agentic AI trend grows, learning the top frameworks has become key for job seekers.",
            ],
            [
                "GenAI has a limited ability to alter its functionalities, making it less useful for users.",
                "GenAI can change its own features only a little, so it is less useful for users.",
            ],
            ["Microsoft presents an open-source Agentic AI framework termed ‘AutoGen’.", "Microsoft offers an open-source Agentic AI framework called ‘AutoGen’."],
            [
                "The evergreen concern with Agentic AI systems revolves around their misuse, creating ethical concerns for users.",
                "The lasting worry with Agentic AI systems is misuse. So they raise ethical concerns for users.",
            ],
            [
                "unlike classic ChatGPT responses, Agentic AI records your previous prompts and interactions.",
                "unlike classic ChatGPT replies, Agentic AI keeps a record of your past prompts and chats.",
            ],
            [
                "Yet, they operate differently from each other, creating a sense of insightful intelligent systems.",
                "Yet, they work in different ways, and each one feels like a smart, insightful system.",
            ],
            [
                "Indeed, Agentic AI automates typical work practices and handles cases even without human presence.",
                "Indeed, Agentic AI automates common work tasks. It handles cases even when no human is there.",
            ],
            [
                "Gradually, Agentic AI has become more promising than GenAI or predictive AI, creating a sense of urgency for upskilling.",
                "Over time, Agentic AI has become more promising than GenAI or predictive AI. So people now feel the need to upskill fast.",
            ],
            [
                "Indeed, Agentic AI has revamped modern-day businesses, paving the way for an autonomous work culture.",
                "Indeed, Agentic AI has reshaped today's businesses. It paves the way for a work culture that runs on its own.",
            ],
            [
                "Unlike classic AI models, Agentic AI creates a new parameter for autonomous working.",
                "Unlike classic AI models, Agentic AI sets a new bar for working on its own.",
            ],
            [
                "Agentic AI has the autonomy to manage workflows, verify the market trends, and decide further actions.",
                "Agentic AI can manage workflows, check market trends and decide the next steps on its own.",
            ],
            ["ended with its flexibly designed interface.", "ended with its flexible design."],
            [
                "Crew AI is a collaborative Agentic AI platform that gathers multiple agents to complete a project.",
                "Crew AI is a team-based Agentic AI platform. It brings many agents together to finish a project.",
            ],
            [
                "Agentic AI has become the latest version of AI models, navigating the future of modern businesses.",
                "Agentic AI is now the latest kind of AI model. It is steering the future of modern businesses.",
            ],
            [
                "On the contrary, predictive AI lacks these features, with no goal achievement or decision-making.",
                "On the other hand, predictive AI lacks these features. It does not chase goals or make decisions.",
            ],
            [
                "Agentic AI is known for its flexible work settings, offering enticing benefits for users.",
                "Agentic AI stands out for its flexible way of working. So it brings real benefits for users.",
            ],
            [
                "As digital innovation continues to grow, Agentic AI creates a new history.",
                "As digital change keeps growing, Agentic AI is making new history.",
            ],
            [
                "Agentic AI is well-known for its autonomous functions with no human interventions.",
                "Agentic AI stands out because it works on its own, with no human input.",
            ],
            ["Hence, aspirants prefer to join an industry-paced", "So, many learners prefer to join an industry-paced"],
            [
                "The new model has the autonomy to take self-reliant actions, analyze various cases, and decide.",
                "The new model can act on its own, study many cases and then decide.",
            ],
            [
                "The 21st Century’s splendid creation in the form of Agentic AI sets the basis for autonomous work practices and decision-making.",
                "Agentic AI is a great creation of the 21st Century. It sets the base for work and decisions that run on their own.",
            ],
            ["reflect its wider applications across diverse sectors.", "show its wide uses across many sectors."],
            [
                "Conversely, the predictive AI uses past data trends and facts to forecast future actions and provide useful tips.",
                "On the other hand, predictive AI uses past data trends and facts to forecast what comes next. It also gives useful tips.",
            ],
            ["direct you to autonomous work settings with custom-fit solutions.", "point you to work that runs on its own, with custom-fit solutions."],
            [" can be adapted to real-time work settings, unlike GenAI models.", " fit real-time work settings, unlike GenAI models."],
            ["stresses upskilling for overall learning and career progress.", "stresses upskilling for all-round learning and career growth."],
            [
                "Agentic AI itself works as an autonomous assistant to tackle a project.",
                "Agentic AI itself works as an assistant that takes on a project by itself.",
            ],
            ["Pre-built systems to seamlessly integrate with business tools", "Ready-made systems that plug smoothly into business tools"],
            [
                "Also, it's advised that career aspirants eager to build a thriving AI career must master Agentic AI and land exciting jobs.",
                "Also, if you want to build a thriving AI career, you must master Agentic AI. Then you can land exciting jobs.",
            ],
            [
                "Automated agents help firms plan their supply channels, decide routes, and forecast demands.",
                "AI agents help firms plan their supply channels, pick routes and forecast demand.",
            ],
        ],
    });
    // six published paragraphs ran over 60 words: each split at a sentence break (same words, same order)
    let blocks = splitPara(r.blocks, "Unlike older AI systems, Agentic AI has changed");
    blocks = splitPara(blocks, "Yet, the latest buzz spins");
    blocks = splitPara(blocks, "It can automate workflows, do complex tasks");
    blocks = splitPara(blocks, "Agentic AI works without human experts.");
    blocks = splitPara(blocks, "Many web developers, content creators");
    blocks = splitPara(blocks, "The endless use of");
    blocks = splitPara(blocks, "Its <em>IBM and Microsoft");
    return {
        ...r,
        blocks,
        modified: "2026-12-10T00:00:00+05:30",
        related: ["agentic-ai-projects-that-get-you-hired", "top-generative-ai-skills-to-get-hired", "top-ai-trends"],
        leads: {
            program: "GenAI and Agentic AI Master Program",
            compared: 1,
            heroTitle: "Want to build AI agents yourself?",
            emiLead: "A counsellor calls you with the fee broken down in full and a no-cost EMI plan from ₹7,999 a month.",
            roi: {
                submit: "Get My AI Salary & ROI",
                intent: "ai-salary-roi",
                formLocation: "blog_agentic_guide_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI salary band for your experience and the course ROI.",
                title: "Get your AI salary band and course ROI",
            },
        },
    };
}
