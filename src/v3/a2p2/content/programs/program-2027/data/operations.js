import { agentTeam, fiveModules, fiveOutcomes, pilotBrief, qualityReview } from "@/v3/a2p2/content/programs/program-2027/data/shared-modules";
/** AI for Manufacturing & Supply Chain: the projects and modules of its updated 2027 brochure, checked against the raw syllabus (client, 31 Dec 2026). */
export const operationsData = {
    name: "AI for Manufacturing & Supply Chain",
    outcomes: fiveOutcomes("strategy"),
    tools: [],
    terms: fiveModules({
        third: "strategy",
        practice: {
            prompt: "an operations prompt",
            find: "Write five everyday questions on machines and safety, then find the section of the operating procedure that answers each one.",
            doc: "operating procedure",
            sort: "supplier emails by topic",
            split: "a purchase request",
            connect: "a stock list",
            watch: "assistant",
        },
        exercise: "You write, test and improve prompts for everyday operations and purchasing tasks.",
        projects: [
            {
                title: "SOP and maintenance assistant",
                body: "You build a chatbot and give it operating procedures, a machine maintenance manual and safety rules to read. Then you ask it questions, such as \"What checks are needed before starting the machine?\", and check its answers. Sample documents are provided.",
                gets: "A working chatbot that operators can ask about procedures and safety, with the source shown beside every answer.",
                board: { does: ["Give a chatbot procedures, a manual and safety rules to read.", "Ask it questions and check its answers."], ask: "What checks are needed before starting the machine?", note: "Sample documents provided", gets: "A working chatbot operators can ask, with the source beside every answer." },
                tools: [],
                flow: { title: "What goes in, and what you build", steps: ["Operating procedures", "Machine maintenance manual", "Safety rules", "SOP and maintenance assistant"] },
            },
            pilotBrief("plant or supply chain team"),
            agentTeam("Purchase request agent team", "A stock analyst reads a provided spreadsheet of sample stock records and finds items that have fallen below their reorder level, a supplier comparer picks the best supplier on price and delivery time, and a purchase-request writer prepares the request. A manager approves it.", "A purchase request ready for approval, produced by your own agent team.", ["Stock analyst", "Supplier comparer", "Purchase-request writer"], "A manager approves it", ["Finds items below their reorder level in a provided sample stock sheet", "Picks the best supplier on price and delivery time", "Prepares the request"], "A purchase request, ready for approval."),
            qualityReview("SOP and maintenance assistant", "SOP assistant"),
        ],
    }),
    optional: null,
    capstones: [],
};
