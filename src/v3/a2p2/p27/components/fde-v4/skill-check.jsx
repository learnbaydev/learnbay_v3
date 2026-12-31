import { DemoForm } from "@/v3/a2p2/components/location/demo-form";
import { SKILLS } from "@/v3/components/fde-v4/roadmap-skills";
/**
 * FDE V4 skill-gap close under the roadmap (client, 8 Dec 2026: "build the skill gap part exactly below the road ...
 * they should take the skill gap test now to understand where they stand"; then "make both the cards as a single
 * card"). The roadmap board and the skill-gap ask share one card. The form is the same skill-gap form as the old popup
 * (formLocation program_skilljump), which leads to the 10-minute test on SkillsNxt; the result breaks down by the six
 * roadmap skills (client confirmed, 8 Dec 2026).
 * Since 9 Dec 2026 a traditional inline form (client: "remove the button and put an inline form there"; then "the form
 * is not looking like inline forms ... they'll miss it that they need to fill it out here. So make a traditional inline
 * form"): the ask, what the test gives and a pointer to the form on the left; the form in its own grey panel on the
 * right, with its own title, stacked fields and a full-width button. Stacked below 1024px.
 * Since 21 Dec 2026 far less text beside the form (client: "too much text here in every page with this section ... make it
 * more visually appealing and less text clutter"). The long question, the paragraph, three ticked points and the pointer
 * said the same few things twice; now a dial says 10 minutes, one short question asks, one line says the rest. The words
 * are the same on every page, so they live here and not in each page's copy.
 */
const WORDS = {
    ai: {
        ready: "AI-ready",
        line: "An online test based on your background. It opens right after you submit.",
        phone: "A 10-minute online test based on your background.",
        panel: "Check Your AI Skill Gap",
    },
    fde: {
        ready: "FDE-ready",
        line: `An online test that scores you on all ${SKILLS.length} skills above. It opens right after you submit.`,
        phone: `A 10-minute online test that scores you on all ${SKILLS.length} FDE skills.`,
        panel: "Check Your FDE Skill Gap",
    },
};
/** `test`: the FDE test scores the six roadmap skills; every other course has the site's shared AI skill gap test, which does
 *  not. `source`: the page the lead came from. */
export function FdeV4SkillCheck({ form, children, test = "ai", source = "program:/artificial-intelligence/forward-deployed-engineer-course" }) {
    const words = WORDS[test];
    return (<div className="fv4g-card">
      {children}
      <div className="fv4g">
        <div className="fv4g-ask">
          {/* a 60-minute dial with 10 minutes lit */}
          <p className="fv4g-dial">
            <svg aria-hidden viewBox="0 0 120 120">
              <circle className="fv4g-ticks" cx="60" cy="60" r="54" pathLength={240}/>
            </svg>
            <svg aria-hidden viewBox="0 0 120 120" className="fv4g-lit">
              <circle className="fv4g-ticks" cx="60" cy="60" r="54" pathLength={240}/>
            </svg>
            <span className="fv4g-ten">10</span> <span className="fv4g-min">minutes</span>
          </p>
          <div className="fv4g-words">
            {/* text, not a heading: it sits under no section heading of its own (on-page SEO, "Fix heading order") */}
            <p className="fv4g-title">How <span className="whitespace-nowrap">{words.ready}</span> are you?</p>
            <p className="fv4g-lede">{words.line}</p>
          </div>
        </div>
        <div className="fv4g-panel">
          {/* the page's own heading for the form (client, 9 Dec 2026: "Check Your FDE Skill Gap"), not the shared kit's */}
          <p className="fv4g-panel-title">{words.panel}</p>
          {/* phones only (client, 9 Dec 2026): the ask is hidden there, and this one line under the form's own heading says
            what the test is (skill-check.css) */}
          <p className="fv4g-panel-lede">{words.phone}</p>
          <DemoForm noMeter f={{ ...form, title: null, lead: undefined, perks: undefined, formLocation: "program_skilljump" }} note={[]} source={source} className="fv4g-form"/>
        </div>
      </div>
    </div>);
}
