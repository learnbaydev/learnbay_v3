import { SKILLSNXT } from "@/v3/components/fde-10-month/kit/content/locations/pilot/bangalore-fde";
import { FDE_LEAD_KIT } from "@/v3/content/programs/fde-lead-kit";
/**
 * The "This could be you!" card in the learner photo strip, as on the city pages (client, 22 Dec 2026: "add this cards in
 * the learners cards just like you have done in the city pages", then "do for all domain pages and all the pages in which
 * we'll work"). `goal` is the page's own next role, the same one its skills roadmap ends on; `program` goes with the lead.
 */
export function stripCta(goal, program) {
    return {
        title: "This could be you!",
        caption: `Your role today → ${goal}, next`,
        button: "Check Your AI Skill Gap",
        form: { ...FDE_LEAD_KIT.skillGapForm, program, formLocation: "program_strip" },
        redirect: SKILLSNXT,
        oneLine: 1,
    };
}
