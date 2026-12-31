import { agentTeam, fiveModules, fiveOutcomes, pilotBrief, qualityReview } from "@/v3/a2p2/content/programs/program-2027/data/shared-modules";
/** AI for Managers & Leaders: the projects and modules of its updated 2027 brochure, checked against the raw syllabus (client, 31 Dec 2026). */
export const managersData = {
    name: "AI for Managers & Leaders",
    outcomes: fiveOutcomes("strategy"),
    tools: [],
    terms: fiveModules({
        third: "strategy",
        practice: {
            prompt: "a management prompt",
            find: "Write five everyday questions employees ask, then find the section of the company handbook that answers each one.",
            doc: "company handbook",
            sort: "emails by urgency",
            split: "a weekly report",
            connect: "a task tracker",
            watch: "assistant",
        },
        exercise: "You write, test and improve prompts for everyday management tasks.",
        projects: [
            {
                title: "Company handbook assistant",
                body: "You build a chatbot and give it a company handbook to read. Then you ask it everyday questions, such as \"How much notice do I need to give before resigning?\", and check its answers. A sample handbook is provided.",
                gets: "A working chatbot that answers employees' questions from the handbook and shows the exact section each answer came from.",
                board: { does: ["Give a chatbot a company handbook to read.", "Ask it everyday questions and check its answers."], ask: "How much notice do I need to give before resigning?", note: "Sample handbook provided", gets: "A working chatbot that shows employees the exact handbook section behind each answer." },
                tools: [],
                flow: { title: "What goes in, and what you build", steps: ["Company handbook", "Everyday questions", "Company handbook assistant"] },
            },
            pilotBrief("team"),
            agentTeam("Weekly business summary agent team", "An analyst reads a provided spreadsheet of sample orders, a writer turns it into a weekly business summary, and a reviewer checks it. You approve the final summary.", "A weekly business summary, produced by your own agent team.", ["Analyst", "Writer", "Reviewer"], "You approve the final summary", ["Reads a provided spreadsheet of sample orders", "Turns it into a weekly business summary", "Checks the summary"], "A weekly business summary, produced by your own agent team."),
            qualityReview("company handbook assistant", "handbook assistant"),
        ],
    }),
    optional: null,
    capstones: [],
};
