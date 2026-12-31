import { agentTeam, fiveModules, fiveOutcomes, qualityReview } from "@/v3/a2p2/content/programs/program-2027/data/shared-modules";
/** AI for Healthcare Professionals: the projects and modules of its updated 2027 brochure, checked against the raw syllabus (client, 31 Dec 2026). */
export const healthcareData = {
    name: "AI for Healthcare Professionals",
    outcomes: fiveOutcomes("voice"),
    tools: [],
    terms: fiveModules({
        third: "voice",
        practice: {
            prompt: "a clinic admin prompt",
            find: "Write five everyday questions on timings and fees, then find the section of the clinic handbook that answers each one.",
            doc: "clinic handbook",
            call: "an appointment call",
            sort: "patient enquiries by topic",
            split: "an appointment reminder",
            connect: "a booking list",
            watch: "assistant",
        },
        exercise: "You write, test and improve prompts for everyday clinic administration tasks.",
        projects: [
            {
                title: "Clinic patient services assistant",
                body: "You build a chatbot and give it a clinic handbook to read: services, timings, booking rules, fees and insurance. Then you ask it questions, such as \"Is the clinic open on Saturday?\", and check its answers. A sample handbook is provided.",
                gets: "A working chatbot that answers patients' administrative questions and shows its source. It gives no medical advice.",
                board: { does: ["Give a chatbot a clinic handbook to read.", "Ask it questions and check its answers."], ask: "Is the clinic open on Saturday?", note: "Sample handbook provided", gets: "A working chatbot for patients' admin questions, with the source shown. No medical advice." },
                tools: [],
                flow: { title: "What goes in, and what you build", steps: ["Services and timings", "Booking rules", "Fees and insurance", "Clinic patient services assistant"] },
            },
            {
                title: "Clinic appointment voice agent",
                body: "You build an AI agent that people can speak with, as on a phone call. It helps a caller with an appointment and handles administrative requests only. You make test calls, read the transcripts and improve its instructions.",
                gets: "A voice agent for appointment calls, which you can talk to and demonstrate. It gives no medical advice.",
                board: { does: ["Build an AI agent people can speak with, as on a phone call.", "It helps callers with an appointment, administrative requests only."], gets: "A voice agent you can talk to and demonstrate. No medical advice." },
                tools: [],
                flow: { title: "How you build it", steps: ["Write its instructions", "Make test calls", "Read the transcripts", "Improve its instructions"] },
            },
            agentTeam("Appointment reminder agent team", "A schedule analyst lists tomorrow's appointments from a provided spreadsheet of sample bookings, a reminder writer drafts a reminder for each patient, and a reviewer checks each one is correct and has no medical advice. The front desk approves them.", "Tomorrow's patient reminders, ready to send, produced by your own agent team.", ["Schedule analyst", "Reminder writer", "Reviewer"], "The front desk approves the reminders", ["Lists tomorrow's appointments from a provided sample booking sheet", "Drafts a reminder for each patient", "Checks each one is correct, with no medical advice"], "Tomorrow's patient reminders, ready to send."),
            qualityReview("clinic patient services assistant", "clinic assistant"),
        ],
    }),
    optional: null,
    capstones: [],
};
