import { agentTeam, fiveModules, fiveOutcomes, qualityReview } from "@/v3/a2p2/content/programs/program-2027/data/shared-modules";
/** AI for Marketing Professionals: the projects and modules of its updated 2027 brochure, checked against the raw syllabus (client, 31 Dec 2026). */
export const marketingData = {
    name: "AI for Marketing Professionals",
    outcomes: fiveOutcomes("content"),
    tools: [],
    terms: fiveModules({
        third: "content",
        practice: {
            prompt: "a marketing prompt",
            find: "Write five everyday questions about the brand, then find the section of the brand guidelines that answers each one.",
            doc: "brand guidelines",
            sort: "customer comments by topic",
            split: "the writing of one ad",
            connect: "a campaign calendar",
            watch: "assistant",
        },
        exercise: "You write, test and improve prompts for everyday marketing tasks.",
        projects: [
            {
                title: "Brand and campaign assistant",
                body: "You build a chatbot and give it your brand guidelines and past campaign reports to read. Then you ask it questions, such as \"What tone should we use on social media?\", and check its answers. Sample documents are provided.",
                gets: "A working chatbot that any team member can ask about the brand or past campaigns, with the source shown beside every answer.",
                board: { does: ["Give a chatbot your brand guidelines and reports to read.", "Ask it questions and check its answers."], ask: "What tone should we use on social media?", note: "Sample documents provided", gets: "A working chatbot any team member can ask, with the source beside every answer." },
                tools: [],
                flow: { title: "What goes in, and what you build", steps: ["Brand guidelines", "Past campaign reports", "Brand and campaign assistant"] },
            },
            {
                title: "Festive offer campaign visuals for an online brand",
                body: "You use AI image tools to create one campaign picture in three sizes: a feed post, a story and a banner, all in one matching style. You need no design skills.",
                gets: "A set of three ready-to-post campaign visuals.",
                board: { does: ["Create one campaign picture with AI image tools.", "Make it in three sizes, all in one matching style."], note: "No design skills needed", gets: "A set of three ready-to-post campaign visuals." },
                tools: [],
                flow: { title: "One picture, three sizes, one matching style", steps: ["Feed post", "Story", "Banner", "Ready to post"] },
            },
            agentTeam("Ad-copy agent team", "An audience researcher describes the target customer, a copywriter writes three ad-copy options, and a brand reviewer checks them against the brand guidelines. You approve the result.", "Three ad-copy options that follow the brand rules, produced by your own agent team.", ["Audience researcher", "Copywriter", "Brand reviewer"], "You approve the result", ["Describes the target customer", "Writes three ad-copy options", "Checks them against the brand guidelines"], "Three ad-copy options that follow the brand rules."),
            qualityReview("brand and campaign assistant", "brand assistant"),
        ],
    }),
    optional: null,
    capstones: [],
};
