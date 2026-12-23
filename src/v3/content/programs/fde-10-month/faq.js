/**
 * FDE 10-month page (FDE Career Transition Program): the FAQ. Every fact is the brochure's (68 pages); the pages each
 * group follows are noted beside it. Direct answer first, 40-60 words each. The fee and EMI answers carry no figures,
 * because the brochure's fee is still to be confirmed (p. 67).
 */
export const FDE10_FAQ = {
    h2: "FDE Career Transition Program FAQs",
    sub: "Clear answers on the role, the program and how to join.",
    groups: [
        {
            // pp. 3-5, 9
            id: "role",
            label: "The FDE Role",
            items: [
                {
                    q: "What is an FDE, in plain words?",
                    a: "FDE stands for Forward Deployed AI Engineer: the engineer who makes AI work in a business. An FDE works at the client's side, on the client's problem and in the client's systems. \"Forward deployed\" means the AI runs inside those systems, not on the engineer's laptop. The role is half engineer, half consultant.",
                },
                {
                    q: "What would I do every day as a forward deployed engineer?",
                    a: "An FDE solves a client's business problem with AI. Say a bank's call centre can't keep up with callers. The FDE listens to the team, agrees the goal, builds a voice bot that answers from the bank's own documents, makes it safe, runs it in the bank's cloud and hands it over.",
                },
                {
                    q: "I am new to tech: how is an FDE different from a software engineer?",
                    a: "A software engineer builds features from a ticket, works with their own product team, and succeeds when the code is shipped. A forward deployed AI engineer solves a client's business problem with AI and works with the client's team and its leaders. Success means the AI runs in the client's business, and it helps.",
                },
                {
                    q: "What skills does a forward deployed engineer need?",
                    a: "Four skill areas: software engineering (Python, Git, SQL and APIs), AI engineering (large language models, AI agents and voice AI), system design and deployment (running AI in the client's own cloud), and client skills (finding the real problem, agreeing what to build, presenting and handing over). You need none of them to start this program.",
                },
                {
                    q: "Is FDE a good career to switch into in India?",
                    a: "Yes. FDE job postings in India rose 19x (Indeed India via PTI, October 2026). Overall, FDE job postings rose by more than 1,000% in January to August 2026 against a year earlier, compared with 13% for all tech jobs (Lightcast via Fortune, September 2026).",
                },
                {
                    q: "How do I become a forward deployed engineer from scratch?",
                    a: "Learn in this order: coding, then AI, then client work. Start with Python, Git, SQL and APIs. Move on to generative AI, AI agents and system design. Then learn to run AI in a client's cloud, present it and hand it over. This program follows that path, with a project at every stage.",
                },
                {
                    q: "Can a non-coder become a forward deployed engineer?",
                    a: "Yes, by learning to code first. An FDE writes and ships code at a client's side, so the path starts with programming. This program is built for that: Phase 1 teaches Python and software basics from zero, the full FDE track follows, and 6 weeks of client delivery close the program. No coding background is needed to join.",
                },
                {
                    q: "Can a fresher become a forward deployed engineer?",
                    a: "Yes, and this is the program for it. Fresh graduates can join without knowing how to code. The first 4 months teach coding, AI basics and system design. The full FDE track follows, with client projects every term and practice for each interview round, so you finish with work to show an employer.",
                },
            ],
        },
        {
            // pp. 5-8, 12-15, 23-24, 26-57
            id: "course",
            label: "Course-Related",
            items: [
                {
                    q: "What is the FDE Career Transition Program?",
                    a: "It is Learnbay's live online program for people who are new to coding and want to become a Forward Deployed AI Engineer. You learn to code, then learn AI in depth, then build AI for clients. It has 22 modules, 35 projects and placement support, and you finish with a certification with Microsoft.",
                },
                {
                    q: "How long is the FDE Career Transition Program?",
                    a: "10 months of live modules, plus 6 weeks of client delivery: 49 weeks in all. The foundations (Phase 1) run for weeks 1-17, and the 16 modules of the FDE track for weeks 18-43. You are ready for FDE and AI engineer interviews in week 43, and you complete the program in week 49.",
                },
                {
                    q: "Why does the program take 10 months?",
                    a: "Because the FDE track assumes you can already code, and you may be starting from zero. The first 4 months build your foundations, so you are ready when the track begins. The next 6 months are the same FDE track that working engineers take. Client delivery then adds 6 weeks.",
                },
                {
                    q: "What is Phase 1?",
                    a: "Phase 1 is your foundations: 6 modules over weeks 1-17. You learn Python from zero, software engineering, machine learning, generative AI, AI agents, and system design with cloud basics. You build 12 foundation projects. By the end you can write Python, build a secure API, build AI apps and agents, and sketch a system design.",
                },
                {
                    q: "What is Phase 2?",
                    a: "Phase 2 is the FDE track, in five terms. Terms 1 to 4 have 16 modules: production-grade Python and apps, generative AI and voice AI, AI agents, then running AI safely in a company's own cloud. Each of these terms ends with a client project. Term 5 is client delivery, with no new theory.",
                },
                {
                    q: "What is the roadmap, week by week?",
                    a: "Weeks 1-17: Foundations. Weeks 18-23: FDE Essentials, with the DeskPilot project. Weeks 24-29: Generative AI, with VaaniOS. Weeks 30-35: Agentic AI, with ShelfSense. Weeks 36-43: Deploy and Enterprise AI, with CareScribe. Weeks 44-49: Client Delivery, with your industry elective, capstone, AI Co-Lab and your own project.",
                },
                {
                    q: "What tools and technologies will I learn?",
                    a: "You start with Python, SQL, Git, FastAPI and Docker. Then you work with OpenAI, Claude, Gemini and Llama models, and build AI agents with LangGraph and MCP (a standard way for agents to reach tools). Along the way you use Qdrant, Whisper, vLLM and Kubernetes, and deploy on AWS Bedrock, Azure AI Foundry and Google Vertex AI.",
                },
                {
                    q: "Will I run my own AI model, or only call a ready-made one?",
                    a: "You run your own. You set up an open-source model on a cloud GPU, a powerful rented server on AWS, Azure or Google Cloud. You train it on the client's data, serve it through an API and build the client's product on it, with safety checks and monitoring on top.",
                },
                {
                    q: "Will I learn AI system design?",
                    a: "Yes, in two modules. The first covers the foundations: load balancing, caching, queues and cloud basics. The second covers AI systems: planning GPU capacity, keeping answers fast and handling failures. You then defend a full design for an enterprise AI assistant to a CTO panel, and practise the AI system design interview round.",
                },
                {
                    q: "How are classes taught?",
                    a: "Live, by an instructor, not through recorded videos. Classes run every week, and you practise what you learn by building projects in every module. You get 1:1 doubt clearing and a project mentor, so you don't learn alone. To see the teaching for yourself, sit in a live demo class before you join.",
                },
                {
                    q: "Is the program online or in a classroom?",
                    a: "It is live online, in weekday or weekend batches. Your client presentations are online too: you present in the Client Room, a mock client meeting on Learnbay's Project Practice Portal. Learnbay's head office is in Bengaluru, and your Program Advisor can answer any question about the batches by phone.",
                },
                {
                    q: "Can I manage the program with my job?",
                    a: "Yes, if you can give it steady time every week for 10 months. There are weekday and weekend batches, so you can pick the one that suits your work. Plan for live classes every week, plus practice time on your projects. Talk through your schedule with your Program Advisor before you join.",
                },
                {
                    q: "What is the optional DSA module?",
                    a: "DSA and Problem Solving is an optional 8-week module that prepares you for coding rounds, which many product companies still start with. DSA means data structures and algorithms. It runs on weekends, and you can take it alongside Phase 2 or after the program. Your Program Advisor helps you plan it.",
                },
                {
                    q: "Which industry electives can I choose?",
                    a: "One of five: BFSI (banking, financial services and insurance), Retail and E-commerce, SaaS and Software, Healthcare, or Manufacturing. You learn that industry's data, rules and workflows in weeks 44-45, and your capstone is set in it. You can also add modules in DSA, analytics, vision or DevOps.",
                },
                {
                    q: "What is the Entrepreneurship & Consultative Track?",
                    a: "It is a track for people who want to start up or consult. On the founder path you find a problem, test your idea with real users and launch a first version. On the consultant path you scope a client's AI need, write the proposal, deliver the work and show the return in numbers.",
                },
                {
                    q: "How is this program different from a typical AI course?",
                    a: "You start from zero and finish with AI that a client has signed off. In this program you:",
                    list: [
                        "Learn Python first, then build real systems",
                        "Design AI systems and defend them to a CTO panel",
                        "Run your own AI model on a cloud GPU",
                        "Present your work to a client panel in the Client Room",
                    ],
                },
            ],
        },
        {
            // pp. 9-11, 65-66
            id: "eligibility",
            label: "Eligibility and Admission",
            items: [
                {
                    q: "Can I join with no coding background?",
                    a: "Yes. No coding is needed to start. You write your first line of Python in week 1, and by the end of the first module you can clean data and call an AI model from your own code. The FDE track begins only in week 18, after 17 weeks of foundations.",
                },
                {
                    q: "Is this program right for me?",
                    a: "It fits you if you are new to coding or have written only a little, want a career building AI rather than just using it, and can give it steady time every week. Not sure? Your Program Advisor checks your background and your goal with you, and tells you which program fits.",
                },
                {
                    q: "Which backgrounds is the program built for?",
                    a: "Six: fresh graduates, engineers from other branches such as mechanical or civil, people in support and operations, manual testers, analysts, and people restarting a career after a break. Testers move from testing software to building AI, for example, and analysts add coding and AI to the data skills they already have.",
                },
                {
                    q: "Do I need a computer science degree?",
                    a: "No. Fresh graduates can join with any degree, and the program is also built for engineers from other branches: mechanical, civil, electrical and ECE. Phase 1 teaches Python and software basics from zero. Before you join, your Program Advisor checks that the program fits your background and your goal.",
                },
                {
                    q: "How is this different from the 6-month FDE Accelerator?",
                    a: "The starting point is different. This program starts with Python from zero. The FDE Accelerator is for software engineers with 3+ years of experience, so it skips the 4 months of foundations and has a test and an interview for admission. Both teach the same 16 FDE modules and end with 6 weeks of client delivery.",
                },
                {
                    q: "Which should I choose: this program, the FDE Accelerator or GenAI for SDE?",
                    a: "Choose this program if you want to become an FDE and are new to coding. Choose the FDE Accelerator if you want the same role and have written production code for 3+ years. Choose GenAI for SDE if you want to add GenAI skills to the software you build in your current role.",
                },
                {
                    q: "What are the admission steps, and is there a test?",
                    a: "There are three steps, and no test. First, attend a demo class and see how it is taught. Second, talk to your Program Advisor about your background, your goal and which program fits you. Third, get your offer and block your seat in the next Career Transition cohort.",
                },
            ],
        },
        {
            // p. 67
            id: "payments",
            label: "Payments",
            items: [
                {
                    q: "What is the fee, and what does it cover?",
                    a: "Ask your Program Advisor for the current fee; GST is added to it. One fee covers the live classes, 1:1 doubt clearing, a project mentor, all 35 projects, AI Co-Lab, the Client Room, 5+ mock interviews and the certification with Microsoft. Ask about the optional DSA module separately.",
                },
                {
                    q: "Can I pay the fee in EMIs?",
                    a: "Yes. You can pay the full fee at once, or in no-cost EMIs, which split it into monthly payments. Your Program Advisor shares the current EMI plans and answers your questions on a call. You can see a demo class and check your fit first, then block your seat.",
                },
            ],
        },
        {
            // pp. 16-22, 25, 56-62
            id: "projects",
            label: "Projects and AI Co-Lab",
            items: [
                {
                    q: "What will I actually build?",
                    a: "You start with small Python programs and finish with AI systems a client can run. On the way you build a support app with AI answers, a voice agent for a bank, agents that run store operations and a clinical notes assistant. You end with a capstone in your chosen industry and a product of your own.",
                },
                {
                    q: "What are the 35 projects?",
                    a: "12 foundation projects, 4 client projects, 1 capstone, 2 for AI Co-Lab and your own idea, and 16 module builds, one in every FDE track module. From the FDE track on, every project goes end to end: you discover the problem, scope it, build, deploy, monitor and hand over.",
                },
                {
                    q: "Are the client projects for real companies?",
                    a: "The four client projects are realistic scenarios written for the program. Each gives you a business problem, a deadline, a client who signs off and a twist halfway, such as a new login system. For work with a real company, AI Co-Lab gives your team a live brief from a partner AI startup.",
                },
                {
                    q: "What is the capstone project?",
                    a: "One complete system for the industry you choose, such as a claims triage agent for an insurer or a maintenance agent for a factory. You get an unseen brief in week 45, pass a design review, then build and test. The requirements change in week 48, and you defend your work live in week 49.",
                },
                {
                    q: "What is the Client Room?",
                    a: "It is a mock client meeting where you present your work. You demo it live, not with slides, while a panel asks about cost, risk and data. You defend your choices, then hand over a guide and the results. You are scored on the problem, design, testing, security, demo and handover.",
                },
                {
                    q: "What is AI Co-Lab?",
                    a: "AI Co-Lab puts you in a small team working on a real problem for a partner AI startup. You agree the plan with the founders, build with mentors, deploy the solution and present it to the client. It runs in weeks 44-48, alongside your capstone, and gives you a client deployment to talk about in interviews.",
                },
                {
                    q: "Can I bring my own project?",
                    a: "Yes. With Bring Your Own Project (BYOP), you build a problem from work or an idea of your own, with mentors. You pick the idea in Phase 1, scope it in Term 1, add your data in Term 2, make it act in Term 3, ship it in Term 4 and present it in weeks 44-49.",
                },
            ],
        },
        {
            // p. 63
            id: "certifications",
            label: "Certifications",
            items: [
                {
                    q: "Which certificates will I receive?",
                    a: "You receive three kinds of certificate as you complete your work:",
                    list: [
                        "Program certification in collaboration with Microsoft, when you complete the program",
                        "Project certificates, for the projects you complete each term",
                        "The AI Co-Lab dual certificate, endorsed by the startup you build for",
                    ],
                },
            ],
        },
        {
            // pp. 13, 58-62, 64
            id: "jobs",
            label: "Job Assistance",
            items: [
                {
                    q: "Does the program come with placement support?",
                    a: "Yes. You get dedicated placement support: an ATS-ready resume (ATS is the software that screens resumes), a portfolio written up for recruiters, 5+ mock interviews with industry experts and interview calls from partner companies. You also show 35 projects on GitHub. Learnbay learners work at 350+ companies.",
                },
                {
                    q: "How does the program prepare a beginner for FDE interviews?",
                    a: "Four: coding, AI system design, a client scenario and a project deep-dive. In the client scenario you run a discovery conversation live, and in the deep-dive you walk through what you shipped. You prepare for every round, one by one, and the optional DSA module helps with the coding round.",
                },
                {
                    q: "Which job roles does the program prepare me for?",
                    a: "Forward Deployed AI Engineer is the main one. Depending on the capstone you choose, you also prepare for related roles: AI Engineer, Applied AI Engineer, AI Solutions Engineer or AI Solutions Architect. The healthcare capstone, for example, prepares you for Forward Deployed AI Engineer and AI Solutions Architect roles.",
                },
            ],
        },
        {
            // pp. 21-23, 66
            id: "mentorships",
            label: "Mentorships",
            items: [
                {
                    q: "Do I get a mentor and help with my doubts?",
                    a: "Yes. You have a project mentor and 1:1 doubt clearing all the way through. Mentors also guide the product you bring, and in AI Co-Lab the founders and experts review your work. On the Entrepreneurship & Consultative Track, product mentors help you shape your idea, and pitch reviews help you sharpen it.",
                },
            ],
        },
        {
            // pp. 65-66
            id: "support",
            label: "Support",
            items: [
                {
                    q: "Can I attend a demo class before I join?",
                    a: "Yes, it is the first step of admission. You sit in a live class, see how it is taught and then decide. Call your Program Advisor to book it. Use the call to ask about your background, the batches, the projects and the fee, so you have your answers before you choose.",
                },
            ],
        },
    ],
};
