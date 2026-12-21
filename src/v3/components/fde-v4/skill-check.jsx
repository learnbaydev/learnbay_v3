import { ArrowRight, Check } from "@/v3/components/icons";
import { DemoForm } from "@/v3/components/location/demo-form";
import { SKILLS } from "./roadmap-skills";
import ready from "@/v3/styles/fde-ready.module.css";

/** the ask as a dial and one question (client's image, 21 Dec 2026): 60 ticks, the test's minutes in blue */
function ReadyAsk({ minutes, title, lede }) {
    return (<div className={ready.ask}>
      <div className={ready.dial}>
        <svg viewBox="0 0 172 172" aria-hidden>
          <circle cx="86" cy="86" r="86" fill="#f1f5ff"/>
          {Array.from({ length: 60 }, (_, i) => (<line key={i} x1="86" y1="4" x2="86" y2="14" transform={`rotate(${i * 6} 86 86)`} stroke={i < minutes ? "#1f4fe0" : "#c3d2f5"} strokeWidth="3"/>))}
        </svg>
        <p className={ready.time}>
          <strong>{minutes}</strong> minutes
        </p>
      </div>
      <p className={ready.title}>
        {/* "FDE-ready" never breaks at its hyphen */}
        {title.split(" ").map((w, i) => (<span key={i}>{i ? " " : ""}<span className={ready.word}>{w}</span></span>))}
      </p>
      <p className={ready.lede}>{lede}</p>
    </div>);
}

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
 */
/** `title` / `lede`: a page's own words for the ask (FDE V7, 9 Dec 2026); default V4's. `source`: the page the lead came from.
 *  `points`, `panelTitle`, `panelLede`: another program's own words for the three points and the form panel (GenAI master
 *  V2/V3, 14 Dec 2026); left out, the FDE wording. */
export function FdeV4SkillCheck({ form, children, title, lede, source = "program:/artificial-intelligence/forward-deployed-engineer-course", points: pointsIn, panelTitle, panelLede, readyAsk }) {
    // what the test is, from the ask's own line and the form's thank-you copy (it opens straight after the form)
    const points = pointsIn ?? ["Takes 10 minutes, online", `Scores you on all ${SKILLS.length} skills above`, "Opens right after you submit"];
    return (<div className={readyAsk ? `fv4g-card ${ready.card}` : "fv4g-card"}>
      {children}
      <div className="fv4g">
        {readyAsk ? <ReadyAsk {...readyAsk}/> : (<div className="fv4g-ask">
          {/* text, not a heading: it sits under no section heading of its own (on-page SEO, "Fix heading order") */}
          <p className="fv4g-title">{title ?? "Check what you need to upskill in to become an FDE, based on your background."}</p>
          <p className="fv4g-lede">{lede ?? `A 10-minute online FDE skill gap test that shows where you stand on each of the ${SKILLS.length} skills above.`}</p>
          <ul className="fv4g-points">
            {points.map((p) => (<li key={p}>
                <span aria-hidden className="fv4g-tick">
                  <Check strokeWidth={2.6} className="size-3.5"/>
                </span>
                {p}
              </li>))}
          </ul>
          <p className="fv4g-hint">
            <span>Fill in your details to start the test</span>
            <ArrowRight aria-hidden strokeWidth={2.2} className="fv4g-hint-arrow size-4"/>
          </p>
        </div>)}
        <div className="fv4g-panel">
          {/* the page's own heading for the form (client, 9 Dec 2026: "Check Your FDE Skill Gap"), not the shared kit's */}
          <p className="fv4g-panel-title">{panelTitle ?? "Check Your FDE Skill Gap"}</p>
          {/* phones only (client, 9 Dec 2026): the ask's title, line and three points are hidden there, and this one line
            under the form's own heading says what the test is (skill-check.css) */}
          <p className="fv4g-panel-lede">{panelLede ?? "A 10-minute online FDE skill gap test that shows where you stand based on your background."}</p>
          <DemoForm noMeter f={{ ...form, title: null, lead: undefined, perks: undefined, formLocation: "program_skilljump" }} note={[]} source={source} className="fv4g-form"/>
        </div>
      </div>
    </div>);
}
