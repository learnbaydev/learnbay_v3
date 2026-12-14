import { FormPhotoSplit } from "@/v3/components/v9/contact";
import { ClassicHero } from "@/v3/components/program-classic/hero";
import * as X from "@/v3/components/program-classic/sections";
/**
 * Classic program page (live DataScienceCourse template and one-off program layouts): the program
 * hero, then each live section in live order, then contact via the shared one-step form.
 */
export function ClassicProgramPage({ d }) {
    const ctx = { program: d.interest, programTitle: d.breadcrumb[d.breadcrumb.length - 1].label };
    return (<>
      <ClassicHero d={d}/>
      {d.sections.map((s, i) => (<Section key={i} s={s} c={{ ...ctx, i }}/>))}
      <section id="contact" aria-label="Talk to our team" className="v9-panel bg-pale-blue!">
        <div className="v9-wrap v9-pad">
          <FormPhotoSplit program={d.interest} title="Talk to our team directly" lead="Contact us and our academic counsellor will get in touch with you shortly" headingLevel="h3" source={d.path}/>
        </div>
      </section>
    </>);
}
function Section({ s, c }) {
    switch (s.kind) {
        case "stats":
            return <X.StatsSection s={s} c={c}/>;
        case "roles":
            return <X.RolesSection s={s}/>;
        case "highlights":
            return <X.HighlightsSection s={s} c={c}/>;
        case "why":
            return <X.WhySection s={s} c={c}/>;
        case "stories":
            return <X.StoriesSection s={s} c={c}/>;
        case "ratings":
            return <X.RatingsSection s={s} c={c}/>;
        case "testimonials":
            return <X.TestimonialsSection s={s} c={c}/>;
        case "whoFor":
            return <X.WhoForSection s={s} c={c}/>;
        case "projectLab":
            return <X.ProjectLabSection s={s} c={c}/>;
        case "careerPro":
            return <X.CareerProSection s={s} c={c}/>;
        case "counsel":
            return <X.CounselSection s={s} c={c}/>;
        case "journey":
            return <X.JourneySection s={s} c={c}/>;
        case "syllabus":
            return <X.SyllabusSection s={s} c={c}/>;
        case "tools":
            return <X.ToolsSection s={s} c={c}/>;
        case "certificates":
            return <X.CertificatesSection s={s} c={c}/>;
        case "fee":
            return <X.FeeSection s={s} c={c}/>;
        case "mentors":
            return <X.MentorsSection s={s} c={c}/>;
        case "careerTabs":
            return <X.CareerTabsSection s={s} c={c}/>;
        case "placementCell":
            return <X.PlacementCellSection s={s} c={c}/>;
        case "projects":
            return <X.ProjectsSection s={s} c={c}/>;
        case "faq":
            return <X.FaqSection s={s} c={c}/>;
        case "prose":
            return <X.ProseSection s={s} c={c}/>;
        case "cards":
            return <X.CardsSection s={s} c={c}/>;
        case "toolGroups":
            return <X.ToolGroupsSection s={s} c={c}/>;
        case "list":
            return <X.ListSection s={s} c={c}/>;
    }
}
