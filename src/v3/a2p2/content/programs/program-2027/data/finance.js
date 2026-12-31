import { agentTeam, fiveModules, fiveOutcomes, pilotBrief, qualityReview } from "@/v3/a2p2/content/programs/program-2027/data/shared-modules";
/** AI for Banking and Finance: the projects and modules of its updated 2027 brochure, checked against the raw syllabus (client, 31 Dec 2026). */
export const financeData = {
    name: "AI for Banking and Finance",
    outcomes: fiveOutcomes("strategy"),
    tools: [],
    terms: fiveModules({
        third: "strategy",
        practice: {
            prompt: "a loan prompt",
            find: "Write five everyday loan questions, then find the section of the loan policy that answers each one.",
            doc: "loan policy",
            sort: "loan enquiries by type",
            split: "a loan application check",
            connect: "a loan enquiry sheet",
            watch: "assistant",
        },
        exercise: "You write, test and improve prompts for everyday banking and lending tasks.",
        projects: [
            {
                title: "Loan policy chat assistant",
                body: "You build a chatbot and give it loan policy documents to read. Then you ask it questions, such as \"What documents does a salaried applicant need?\", and check its answers. Sample documents are provided.",
                gets: "A working chatbot that staff can ask about loan rules, with the policy section shown beside every answer.",
                board: { does: ["Give a chatbot loan policy documents to read.", "Ask it questions and check its answers."], ask: "What documents does a salaried applicant need?", note: "Sample documents provided", gets: "A working chatbot for staff, with the policy section shown beside every answer." },
                tools: [],
                flow: { title: "What goes in, and what you build", steps: ["Loan policy documents", "Questions about loan rules", "Loan policy chat assistant"] },
            },
            pilotBrief("banking, finance or insurance team"),
            agentTeam("Underwriter brief agent team", "A document checker confirms a sample loan application is complete, an eligibility analyst works out an estimate from the loan policy, and a compliance reviewer checks the wording. A human underwriter makes the decision.", "A brief for the underwriter, always worded as an estimate, produced by your own agent team.", ["Document checker", "Eligibility analyst", "Compliance reviewer"], "A human underwriter makes the decision", ["Confirms a sample loan application is complete", "Works out an estimate from the loan policy", "Checks the wording"], "A brief for the underwriter, always worded as an estimate."),
            qualityReview("loan policy chat assistant", "loan policy assistant"),
        ],
    }),
    optional: null,
    capstones: [],
};
