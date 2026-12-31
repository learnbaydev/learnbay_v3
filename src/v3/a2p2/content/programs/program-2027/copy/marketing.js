import { BookOpen, Briefcase, Code2, FileText, LockKeyhole, Megaphone, MessagesSquare, ScanEye, Sparkles, Users, Video } from "@/v3/a2p2/components/icons";
/**
 * AI for Marketing Professionals. Source of every fact: the client's updated brochure,
 * "5 Learnbay_AI_for_Marketing_Brochure_2027_redesign_v7.pdf" (28 pages; client, 31 Dec 2026), page numbers beside each part.
 * The syllabus and projects are in ../data/marketing.ts.
 * Updated the same day from the client's second set (folder "A2p2"): 16 weeks, IIT Patna, 3 mock interviews and 1 year of job support.
 * Page numbers without a note are the first set's.
 */
export const marketingCopy = {
    key: "marketing",
    interest: "Data Science & AI Courses",
    keeps: "/datascience/marketing-analytics",
    live: "/ai-course-for-marketing-professionals",
    name: "AI for Marketing Professionals",
    unit: "Module",
    // cover
    h1: "AI for Marketing Professionals",
    titleLines: ["AI for Marketing", "Professionals"],
    intro: "Create faster, and keep every campaign on brand",
    facts: "16 weeks, 4 projects, no coding needed",
    meta: {
        title: "AI for Marketing Professionals Course | 16 Weeks, IIT Patna",
        description: "AI course for marketing professionals: 16 weeks live, no coding. Build a brand assistant, campaign visuals and ad-copy AI agents. IIT Patna certified.",
    },
    partners: ["iitPatna"],
    // pp. 6 and 10 to 21; "1:1 doubt sessions" p. 3
    roadmap: {
        from: "Marketing Professional",
        goal: "AI-Ready Marketing Professional",
        duration: "16 weeks",
        heading: "AI skills for marketing, built in 16 weeks",
        skills: ["Marketing Prompts", "Brand Assistants", "Campaign Visuals", "Audience Research", "AI Ad Copy", "Brand AI Checks"],
        terms: ["Module 1", "Module 2", "Module 3", "Module 4", "Module 4", "Module 5"],
        icons: [MessagesSquare, BookOpen, Sparkles, Users, Megaphone, ScanEye],
        steps: ["Live classes", "Marketing projects", "1:1 doubt sessions"],
    },
    // cover
    promise: "You bring in customers. AI helps you create faster.",
    // pp. 3, 5 and 8, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for Marketing Professionals?",
        lead: "AI for Marketing Professionals is Learnbay's 16-week live AI course for marketing professionals with 1+ years of experience, certified with IIT Patna. In 5 modules with 4 projects, you build a brand assistant, campaign visuals and an ad-copy agent team, then score your assistant's answers. No coding is needed.",
        points: [
            { title: "Ask your brand", body: "A chatbot that knows your guidelines." },
            { title: "Create campaigns", body: "A feed post, a story and a banner." },
            { title: "Write ad copy", body: "Three AI agents, and you approve." },
        ],
    },
    // p. 5
    problems: {
        tag: "What you will use it for",
        title: "How You Will Use AI in Marketing Work",
        lede: "Four uses, from brand questions to ad copy, and the project behind each one.",
        items: [
            { problem: "Ask about guidelines and past campaigns, with the source shown.", build: "Brand and campaign assistant" },
            { problem: "Give a feed post, a story and a banner one matching style.", build: "Festive offer campaign visuals for an online brand" },
            { problem: "Get three ad-copy options that follow the brand rules.", build: "Ad-copy agent team" },
            { problem: "Score how often your brand assistant answers correctly.", build: "Quality review of your brand and campaign assistant" },
        ],
    },
    // pp. 3, 5, 8, 12, 14, 15, 22, 26 and 27
    why: {
        tag: "Built around marketing work",
        title: "Why Learn AI for Marketing With Learnbay?",
        lede: "Six reasons to join, from the projects you build to the career support.",
        why: [
            { Icon: Megaphone, title: "Projects from marketing work", body: "Brand questions, campaign visuals and ad copy." },
            { Icon: Code2, title: "No coding needed", body: "You can join without a coding background." },
            { Icon: Video, title: "Four weeks on AI content", body: "Images, audio, video and presentations, made with AI tools." },
            { Icon: Users, title: "100% live classes", body: "Instructor-led, with 1:1 mentorship and doubt sessions." },
            { Icon: LockKeyhole, title: "Responsible use of AI", body: "Copyright, bias, consent for voice cloning and safe use of company data." },
            { Icon: Briefcase, title: "1 year of job support", body: "Plus 3 mock interviews with industry leaders." },
        ],
        whoTitle: "Who Is This Program For?",
        who: [
            { Icon: Sparkles, title: "Campaign teams", body: "Create a feed post, a story and a banner in one matching style." },
            { Icon: FileText, title: "Copywriters", body: "Get three ad-copy options, each checked against the brand guidelines." },
            { Icon: MessagesSquare, title: "Brand teams", body: "Let any team member ask about the brand or past campaigns." },
        ],
        yes: ["You work in marketing", "You want to use AI for brand questions, campaign visuals and ad copy", "You have never written code. None is needed"],
        no: ["You want to learn to code: this program needs no coding", "You only want recorded videos: classes here are 100% live", "You have less than 1 year of experience in marketing"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 8
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "4 projects, built around marketing work"],
    // p. 4; the lines from pp. 11, 13, 16, 19 and 21
    outcomes: {
        title: "Finish Ready to Use AI in Marketing",
        lede: "Five outcomes, one for each module.",
        // the program's own work first, then the brochure's line for the module (data file) under it (client, 31 Dec 2026: "domain wise")
        how: [
            { title: "Write prompts for everyday marketing tasks", terms: "Module 1" },
            { title: "Build an assistant that knows your brand guidelines and past campaigns", terms: "Module 2" },
            { title: "Create a feed post, a story and a banner in one matching style", terms: "Module 3" },
            { title: "Set up three AI agents that research the audience, write ad copy and check the brand rules", terms: "Module 4" },
            { title: "Score your brand assistant's answers, and see which questions it gets wrong", terms: "Module 5" },
        ],
    },
    // p. 22
    placement: {
        h2Before: "Show Your Work, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "A marketing AI portfolio", body: "Your 4 projects in one place, with three campaign visuals ready to post. Use it to grow in your role or to move to a new one.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your marketing experience and new skills.", icon: "resume" },
            { title: "Interview practice", body: "3 mock interviews with industry leaders.", icon: "interview" },
            { title: "1 year of job and placement support", body: "Unlimited job access, interview support and profile review.", icon: "calls" },
        ],
    },
    // p. 8
    projects: {
        title: "4 Projects Built Around Marketing Work",
        lede: "One project in each of Modules 2 to 5. Module 1 has hands-on prompt exercises in class.",
        groups: [{ label: "Projects", terms: [2, 3, 4, 5] }],
    },
    // p. 19
    colab: {
        tag: "Your AI agent team",
        title: "Build an Ad-Copy Team of Three AI Agents",
        line: "In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three.",
        steps: [
            { title: "Audience researcher", body: "Describes the target customer." },
            { title: "Copywriter", body: "Writes three ad-copy options." },
            { title: "Brand reviewer", body: "Checks them against the brand guidelines." },
            { title: "You approve the result", body: "A person stays in control of the final step." },
        ],
        gains: ["Three ad-copy options that follow the brand rules"],
    },
    // p. 9
    theme: {
        tag: "You stay in control",
        title: "AI Drafts the Work. You Approve It.",
        line: "Each project keeps you in charge in its own way.",
        items: [
            { title: "See the source", body: "Your brand assistant shows the source beside every answer.", terms: "Module 2" },
            { title: "Publish responsibly", body: "You judge whether a visual is safe to publish.", terms: "Module 3" },
            { title: "Stay on brand", body: "A brand reviewer checks every option, and you approve the result.", terms: "Module 4" },
            { title: "Measure the answers", body: "A second AI scores every answer your brand assistant gives.", terms: "Module 5" },
        ],
    },
    // p. 7
    tools: {
        title: "AI Tools for Marketing, Module by Module",
        lede: "What you use to build your brand assistant, campaign content and ad-copy agents.",
        groups: [
            { label: "Module 1: Models you compare", items: ["GPT", "Claude", "Gemini", "Llama", "Perplexity"], use: "Compare models, then write prompts for marketing tasks" },
            { label: "Module 2: Your brand assistant", items: ["LangChain", "LangGraph", "LangSmith", "Google Colab", "Hugging Face", "Pinecone", "Groq"], use: "The RAG pipeline behind your brand assistant" },
            { label: "Module 3: Your campaign content", items: ["ChatGPT", "Gemini", "Stable Diffusion tools"], use: "Images, audio, video and presentations" },
            { label: "Module 4: Your ad-copy agents", items: ["No-code agent tool", "CRMs", "Spreadsheets"], use: "An audience researcher, a copywriter and a brand reviewer, connected to the tools you use" },
            { label: "Module 5: Quality and cost", items: ["LangSmith", "BI dashboards"], use: "Logs, metrics, traces, usage and cost, to keep AI like your brand assistant reliable" },
        ],
    },
    // p. 6
    syllabus: { title: "AI for Marketing Syllabus: 16 Weeks, Module by Module", lede: "From prompts for marketing tasks to a brand assistant, generative AI campaign visuals and an ad-copy agent team." },
    // pp. 24 and 27
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["IIT Patna certification, covered by the program fee", "A portfolio of 4 marketing projects to show employers", "A scored report on how often your brand assistant is right"],
        others: [{ title: "IIT Patna Certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." }],
        deck: ["iit"],
    },
    // p. 27
    fee: {
        amount: "₹90,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan.",
        covers: ["Live, instructor-led classes", "5 modules in 16 weeks", "4 marketing projects", "1:1 mentorship and doubt sessions", "Resume and LinkedIn reviews", "3 mock interviews", "1 year of job support", "IIT Patna certification"],
    },
    // p. 26
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your role, your goal, and what you want to improve at work." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "No coding needed", body: "You can join without a coding background." },
            { title: "Plan for 16 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "1:1 mentorship and doubt sessions." },
            { title: "Think of one campaign", body: "The one you most want AI to help with." },
        ],
    },
    // p. 25, then pp. 3, 5, 7, 8, 12, 13, 15, 16, 19, 22, 24, 26 and 27
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Do I need to know coding?", a: "No coding is needed. You can join without a coding background, and you build your AI agents in a no-code tool." },
                { q: "Who can join AI for Marketing Professionals?", a: "It is for marketing professionals with 1+ years of experience who want to use AI in their daily work. We check your background and goal with you before you join." },
                { q: "Which is the best AI course for marketing professionals in India?", a: "Look for live classes, real marketing projects and a recognised certificate. Learnbay's AI for Marketing Professionals gives you all three: 16 weeks of 100% live classes, 4 marketing projects and IIT Patna certification from Vishlesan i-Hub Foundation. No coding is needed." },
                { q: "How are classes taught?", a: "100% live, by an instructor, with 1:1 doubt sessions. Attend a demo class to see one yourself." },
                { q: "How long is the AI for Marketing Professionals course?", a: "16 weeks, in 5 modules. Plan for live classes, plus practice time on your projects." },
                { q: "What is the syllabus?", a: "5 modules: How AI Works and Prompting (weeks 1-2), AI on Your Own Documents (weeks 3-5), AI for Content (weeks 6-9), AI Agents for Your Function (weeks 10-13) and AIOps: Keeping AI Reliable (weeks 14-16). Each module after the first ends with a project." },
                { q: "Is this a marketing analytics course?", a: "No. It teaches you to use AI in your marketing work, with no coding: brand questions, campaign visuals, ad copy and quality checks. Your brand assistant answers from your brand guidelines and past campaign reports. In Module 5 you score its answers." },
                { q: "Which AI tools for marketing will I use?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity, then use ChatGPT, Gemini and Stable Diffusion tools for content. Your brand assistant uses LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq. Your agent team is built in a no-code tool, and you use BI dashboards to see AI usage and cost." },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            items: [
                { q: "What will I actually build?", a: "4 projects, one week each: a brand and campaign assistant, festive offer campaign visuals for an online brand, an ad-copy agent team, and a quality review of your brand assistant. Module 1 has hands-on prompt exercises in class." },
                { q: "Does it cover generative AI and AI agents for marketing?", a: "Yes. In Module 3 you make images, audio, video and presentations with ChatGPT, Gemini and Stable Diffusion tools. In Module 4 you build your first AI agent in a no-code tool, then an ad-copy team of three agents. You approve the result." },
                { q: "Do I need design skills?", a: "No. You use AI image tools to create one campaign picture in three sizes: a feed post, a story and a banner, all in one matching style." },
                { q: "Do I need my own brand documents?", a: "No. Sample documents are provided for the brand and campaign assistant. The program also covers safe use of company data in prompts." },
                { q: "Does the program cover audio, video and presentations?", a: "Yes, in Module 3. It covers text-to-speech, voice cloning, text-to-video generation, and generating and refining a deck from a brief." },
                { q: "How do I know AI content is safe to publish?", a: "Module 3 covers copyright, bias and representation, harm prevention, and consent for voice cloning. You learn to judge whether a visual is safe to publish." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna. You also leave with a portfolio of 4 projects to show employers." },
                { q: "Is there placement support after the course?", a: "Yes. You get 1 year of job and placement support with unlimited job access, interview support and profile review, plus resume and LinkedIn reviews and 3 mock interviews with industry leaders." },
                { q: "What is the fee for AI for Marketing Professionals, and can I pay in EMIs?", a: "The program fee is ₹90,000 + GST. You can pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["Laxmi Pathak", "Tuhin Rana", "Hari Haran", "Pranesh D", "Abhinav", "Ashish Anand", "Mahesh Chavan", "Anand Vaidya"],
    schema: {
        audience: "Marketing professionals with 1+ years of experience",
        prerequisites: "1+ years of experience in marketing. No coding is needed.",
        credential: "IIT Patna certification",
    },
};
