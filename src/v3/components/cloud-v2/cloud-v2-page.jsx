import { CalendarCheck, PhoneCall, PlayCircle, UserRound } from "@/v3/components/icons";
import { ProgramPageV9 } from "@/v3/components/v9/program-page";
import { stripCta } from "@/v3/components/v9/strip-cta";
import { phrasesOf } from "@/v3/components/fde-v3/hero";
import { FdeV4Admission } from "@/v3/components/fde-v4/admission";
import { FdeV4Compare } from "@/v3/components/fde-v4/compare";
import { FdeV4Flagship } from "@/v3/components/fde-v4/flagship";
import { stillsOnly } from "@/v3/components/fde-v4/flagship-data";
import { FdeV4Projects } from "@/v3/components/fde-v4/projects";
import { FdeV4PromiseLine } from "@/v3/components/fde-v4/promise-line";
import { FdeV4Roadmap } from "@/v3/components/fde-v4/roadmap";
import { FdeV4Scholarship } from "@/v3/components/fde-v4/scholarship";
import { FdeV4SkillCheck } from "@/v3/components/fde-v4/skill-check";
import { FdeV4Why } from "@/v3/components/fde-v4/why";
import { mentorsNew, mentorsPack } from "@/v3/content/people";
import { FDE_LEAD_KIT } from "@/v3/content/programs/fde-lead-kit";
import { fdeProgram } from "@/v3/content/programs/forward-deployed-engineer-course";
import { reviewsByName } from "@/v3/content/reviews-pages";
import { noLongDash } from "./classic-to-program";
import { CloudCapstones } from "./capstones";
import { CloudCoreProjects } from "./core-projects";
import { courseComparison, courseProjects } from "./course-sections";
import { CLOUD_TITLE_LINES, CloudV2Hero } from "./hero";
import { CloudRoleNow } from "./role-now";
import { CloudV2GuideLinks } from "./guide-links";
import { CloudV2Tools } from "./tools";
import { CloudV2Way } from "./way";

/**
 * Cloud & DevOps course pages V2 (client, 15 Dec 2026: "make v2 for all the cloud and devops course pages, in that same
 * design [as the FDE course page], and make sure to use different background images for all of them ... opecity must be
 * same as teh FDE course page ... use color that justify the cloud and depOPs"; then "follow the same structure,
 * section, style, section arrangement in all those pages, as same as FDE pages").
 *
 * The FDE course page's sections, in its order and its components (as components/genai-v2/genai-v2-page.tsx): hero,
 * skills roadmap with the skill-gap check, promise line, "What is", Why, placement, Real Stories, mentors, flagship
 * projects, industry projects, Learnbay Vs Others, syllabus, tools, certification, fees with the scholarship card,
 * admission, contact, FAQ.
 *
 * What each shows: the course's own data, or copy written from it (./copy). The projects board, the comparison and the
 * tools table read the course's data too (./course-sections.ts, ./tools.tsx). Real Stories is the site's shared alumni
 * section. The five role-based pages show their own four capstones (./capstones.tsx, 21 Dec 2026). PLACEHOLDER on the
 * other courses, as on GenAI V2, until the client sends cloud copy: the six flagship projects only (FDE's).
 * Colours: black, deep navy and cloud blue (./cloud-v2.css); each course has its own hero light (./daylight.tsx).
 */
/** `syllabusPlain`: the client's syllabus form (name, duration, then the lines), on the Masters page only (17 Dec 2026).
 *  `syllabusFrom`: the first module's number, 1 where the modules carry no number of their own (21 Dec 2026).
 *  `fit`: the reference's 22 Dec 2026 build of the five role pages and the Advanced program (shared H1 size, phone still
 *  of the light, four admission steps with their own icons, the two new mentors, the alumni strip's skill-gap card);
 *  left out, the Masters page as before. The new sections (capstones, core projects, "Why now", career guides) show
 *  wherever a page's copy has them. */
/** the reference's skill-gap ask on these pages: a 10-minute dial and one question, for the site's shared AI skill gap test
 *  (which does not score the FDE roadmap's six skills), as its components/fde-v4/skill-check.tsx `test="ai"` */
const AI_READY = {
    readyAsk: { minutes: 10, title: "How AI-ready are you?", lede: "An online test based on your background. It opens right after you submit." },
    panelTitle: "Check Your AI Skill Gap",
    panelLede: "A 10-minute online test based on your background.",
};
export function CloudV2Page({ data: raw, copy, source, syllabusPlain, syllabusFrom, fit }) {
    // V1's live text has en dashes (e.g. in syllabus titles); V2 shows a normal hyphen, the client's no-long-dash rule
    const data = noLongDash(raw);
    const title = data.breadcrumb[data.breadcrumb.length - 1].label;
    // the FDE forms, but the lead names this page's own program
    const kit = {
        ...FDE_LEAD_KIT,
        skillGapForm: { ...FDE_LEAD_KIT.skillGapForm, program: title },
        scholarshipForm: { ...FDE_LEAD_KIT.scholarshipForm, program: title },
    };
    const line = copy.promise ?? data.hero.points[1];
    const promise = line ? `${line.replace(/\.$/, "")}.` : null;
    const comparison = courseComparison(data);
    const guided = copy.highlights[3];
    // the partner marks in Why: only the partners this course's own hero certifies with
    const alts = data.hero.certLogos.map((l) => l.alt.toLowerCase());
    const collab = ["ibm", "microsoft"].filter((m) => alts.some((a) => a.includes(m)));
    const four = fit && data.admission.steps.length === 4;
    return (<div className={`fv4 gv2 cv2 cv2--${copy.image}`}>
      <ProgramPageV9 data={{
            ...data,
            answer: data.answer ?? copy.answer,
            explore: undefined,
            stories: data.stories.h2 ? data.stories : fdeProgram.stories,
            comparison,
            fee: copy.emiDetail ? { ...data.fee, emiDetail: copy.emiDetail } : data.fee,
        }} hero={<CloudV2Hero data={data} titleLines={copy.titleLines ?? CLOUD_TITLE_LINES[copy.image]} light={copy.image} intro={copy.intro} fit={fit}/>} feeTitle={copy.feeTitle} feeExtra={copy.guides ? <CloudV2GuideLinks items={copy.guides}/> : undefined} mentorsAdd={fit ? [...mentorsPack, ...mentorsNew] : mentorsPack} mentorsFix={{ "Disha M.": { company: "Learnbay" } }} compare={<FdeV4Compare data={comparison}/>} collab={collab} noStory why={<>
            <FdeV4Why collab={collab} highlights={copy.highlights} copy={copy.why} fold={copy.phoneCompact}/>
            {copy.way ? <CloudV2Way copy={copy.way}/> : null}
          </>} tools={<CloudV2Tools data={data} {...copy.tools} fold={copy.phoneCompact}/>} feeSwipe={copy.phoneCompact} storiesReviews={copy.stories?.reviews ? reviewsByName(copy.stories.reviews) : undefined} storiesLead={copy.stories?.lead} storiesExclude={copy.stories?.exclude} storiesCta={fit ? stripCta(copy.roadmap.goal, title) : undefined} afterAnswer={copy.now ? <CloudRoleNow copy={copy.now}/> : null} projects={<>
            {copy.capstones ? (<CloudCapstones set={copy.capstones} program={data.interest} programTitle={title}/>) : (<FdeV4Flagship program={data.interest} programTitle={title} {...copy.flagship} projects={stillsOnly(copy.flagship)}/>)}
            {copy.capstones && copy.industry ? (<CloudCoreProjects projects={copy.industry} note={data.projects.note} program={data.interest} programTitle={title} board={copy.projectBoard}/>) : (<FdeV4Projects own projects={copy.industry ?? courseProjects(data, guided)} counts={copy.projectCounts ?? [{ value: guided.split(" ")[0], label: guided.split(" ").slice(1).join(" ") }]} note={data.projects.note} program={data.interest} programTitle={title}/>)}
          </>} skillJumpKit={{ ...kit, skillJump: "fde-v4" }} skillJumpTravel skillJumpArt={<FdeV4SkillCheck form={kit.skillGapForm} source={source} {...(fit ? AI_READY : null)} {...copy.skillCheck}>
            <FdeV4Roadmap {...copy.roadmap}/>
          </FdeV4SkillCheck>} skillJumpOwnCta afterSkillJump={promise ? <FdeV4PromiseLine line={promise} phrases={phrasesOf(promise)}/> : null} outline syllabusFull syllabusPhoneFold syllabusPlain={syllabusPlain} syllabusFrom={syllabusFrom}
    // the two classic courses' FAQ calls the monthly figure an installment, not a no-cost EMI
    monthlyLabel="Installments of" feeSide={<FdeV4Scholarship form={kit.scholarshipForm} source={source}/>} admissionTag={four ? "Four simple steps" : undefined} admissionSteps={<FdeV4Admission steps={data.admission.steps} icons={four ? [PlayCircle, PhoneCall, UserRound, CalendarCheck] : undefined}/>}/>
    </div>);
}
