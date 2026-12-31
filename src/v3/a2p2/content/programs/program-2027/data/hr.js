import { agentTeam, fiveModules, fiveOutcomes, qualityReview } from "@/v3/a2p2/content/programs/program-2027/data/shared-modules";
/** AI for HR Professionals: the projects and modules of its updated 2027 brochure, checked against the raw syllabus (client, 31 Dec 2026). */
export const hrData = {
    name: "AI for HR Professionals",
    outcomes: fiveOutcomes("voice"),
    tools: [],
    terms: fiveModules({
        third: "voice",
        practice: {
            prompt: "an HR prompt",
            find: "Write five everyday questions on leave and travel, then find the section of the leave policy that answers each one.",
            doc: "leave policy",
            call: "a first-round screening call",
            sort: "employee emails by topic",
            split: "the shortlisting process",
            connect: "a candidate list",
            watch: "helpdesk",
        },
        exercise: "You write, test and improve prompts for everyday HR tasks.",
        projects: [
            {
                title: "HR policy helpdesk",
                body: "You build a chatbot and give it the leave, travel and reimbursement policies to read. Then you ask it questions, such as \"How many leaves can I carry forward?\", and check its answers. Sample documents are provided.",
                gets: "A working helpdesk chatbot that answers employees' policy questions and shows the policy line each answer came from.",
                board: { does: ["Give a chatbot three HR policies to read.", "Ask it questions and check its answers."], ask: "How many leaves can I carry forward?", note: "Sample documents provided", gets: "A working helpdesk chatbot that shows employees the policy line behind each answer." },
                tools: [],
                flow: { title: "What goes in, and what you build", steps: ["Leave policy", "Travel policy", "Reimbursement policy", "HR policy helpdesk"] },
            },
            {
                title: "Candidate screening voice agent",
                body: "You build an AI agent that people can speak with, as on a phone call. It asks a candidate the first-round screening questions and records the answers. You make test calls, read the transcripts and improve its instructions.",
                gets: "A voice agent that runs first-round screening, which you can talk to and demonstrate.",
                board: { does: ["Build an AI agent people can speak with, as on a phone call.", "It asks a candidate the screening questions and records the answers."], gets: "A first-round screening voice agent you can talk to and demonstrate." },
                tools: [],
                flow: { title: "How you build it", steps: ["Write its instructions", "Make test calls", "Read the transcripts", "Improve its instructions"] },
            },
            agentTeam("Shortlisting agent team", "A resume screener scores sample resumes against the job description, an interview-kit writer prepares questions for each shortlisted candidate, and a fairness reviewer checks that only skills and experience were used. You approve the shortlist.", "A fair shortlist with interview questions for each candidate, produced by your own agent team.", ["Resume screener", "Interview-kit writer", "Fairness reviewer"], "You approve the shortlist", ["Scores sample resumes against the job description", "Prepares questions for each shortlisted candidate", "Checks that only skills and experience were used"], "A fair shortlist, with interview questions for each candidate."),
            qualityReview("HR policy helpdesk", "HR helpdesk"),
        ],
    }),
    optional: null,
    capstones: [],
};
