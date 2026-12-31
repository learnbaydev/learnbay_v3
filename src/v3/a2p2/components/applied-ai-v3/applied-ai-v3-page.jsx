import { FeeCovers } from "@/v3/a2p2/components/fde-10-month/fee-covers";
import { FdeV4Admission } from "@/v3/a2p2/p27/components/fde-v4/admission";
import { FdeV4Compare } from "@/v3/a2p2/p27/components/fde-v4/compare";
import { FdeV4PromiseLine } from "@/v3/a2p2/p27/components/fde-v4/promise-line";
import { FdeV4Roadmap } from "@/v3/a2p2/p27/components/fde-v4/roadmap";
import { FdeV4SkillCheck } from "@/v3/a2p2/p27/components/fde-v4/skill-check";
import { FdeV4Why } from "@/v3/a2p2/p27/components/fde-v4/why";
import { Program2027Hero } from "@/v3/a2p2/components/program-2027/hero";
import { ProjectBoard } from "@/v3/a2p2/components/program-2027/project-board";
import { BeforeYouJoin, CoLab, Outcomes } from "@/v3/a2p2/components/program-2027/sections";
import { ProgramForm } from "@/v3/a2p2/components/program-form/form";
import { programFormInfo } from "@/v3/a2p2/components/program-form/info";
import { ProgramFormSetup } from "@/v3/a2p2/components/program-form/setup";
import { ProgramPageV9 } from "@/v3/a2p2/p27/components/v9/program-page";
import { stripCta } from "@/v3/a2p2/components/v9/strip-cta";
import { mentorsPack } from "@/v3/a2p2/p27/content/people";
import { FDE_LEAD_KIT } from "@/v3/a2p2/p27/content/programs/fde-lead-kit";
import { buildProgram, weeksOf } from "@/v3/a2p2/content/programs/program-2027/build";
import { appliedAiComparison, appliedAiCopy as c, appliedAiTools, APPLIED_AI_V3 } from "@/v3/a2p2/content/programs/program-2027/copy/applied-ai";
import { appliedAiBoard, appliedAiData as b, appliedAiTerms, appliedAiTracks } from "@/v3/a2p2/content/programs/program-2027/data/applied-ai";
import { pageReviews } from "@/v3/a2p2/p27/content/reviews-pages";
import { LogoTools } from "@/v3/a2p2/components/applied-ai-v3/tools";
import { Tracks } from "@/v3/a2p2/components/applied-ai-v3/tracks";
/**
 * The page's data, for the page itself and for its metadata and schema (the route's page.tsx). What buildProgram cannot know:
 * week 21 is both Term 7 and the start of the capstone, so the length is the brochure's 24 weeks and not the sum of the terms;
 * the breadcrumb leads to the live link; and a term ends in its project by track.
 */
export function appliedAiV3Program() {
    const base = buildProgram(c, b);
    return {
        ...base,
        slug: APPLIED_AI_V3.slice(1),
        breadcrumb: [...base.breadcrumb.slice(0, -1), { label: c.name, href: c.keeps }],
        hero: { ...base.hero, facts: base.hero.facts.map((f) => (f.label === "Duration" ? { ...f, value: "24 weeks" } : f)) },
        comparison: appliedAiComparison,
        syllabus: {
            ...base.syllabus,
            modules: appliedAiTerms.map((t) => ({
                title: `Term ${t.n} - ${t.title}`,
                duration: weeksOf(t.weeks),
                subtitle: t.line,
                count: t.count,
                chapters: [...t.modules.map((m) => ({ title: m.title, topics: m.topics })), t.close],
            })),
        },
        fee: { ...base.fee, emiTiles: [3, 6, 9].map((n) => `${n}-month no-cost EMI`) },
        admission: { ...base.admission, h2: "Admission Process", steps: c.admission.steps.map(({ title }) => ({ title })), cta: "Request a Demo Class" },
        // the schedule gives the brochure's 24 weeks too (buildProgram adds up the terms: 25, as week 21 is in two of them)
        jsonLd: { ...base.jsonLd, alternateName: ["Applied AI Practitioner Program"], workload: "P24W", schedule: { repeatFrequency: "Weekly", repeatCount: 24 }, modes: ["Online", "Blended"] },
    };
}
/**
 * AI Practitioner Master Certification: V3 of the Applied AI Practitioner Program page, in the 2027 pages' design (client, 30 Dec
 * 2026) with the client's updated brochure of 31 Dec 2026. The same sections, order and parts as
 * ../program-2027/program-2027-page.tsx, in this program's violet and its opposite on the colour wheel, lime. Its six career
 * tracks, each with its projects and its capstone, stand in the capstones' place (./tracks.tsx), and the project board shows how
 * the projects add up.
 */
export function AppliedAiV3Page({ d }) {
    const preset = { program: d.interest, programTitle: c.name };
    return (<div className={`fv4 gv2 p27 p27--${c.key}`}>
      <ProgramFormSetup info={programFormInfo(c, d)}/>
      <ProgramPageV9 data={d} syllabusFrom={1} hero={<Program2027Hero data={d} program={c.key} titleLines={c.titleLines} intro={c.intro} facts={c.facts} pill={c.pill}/>} mentorsAdd={mentorsPack} mentorsFix={{ "Disha M.": { company: "Learnbay" } }} storiesCta={stripCta(c.roadmap.goal, c.name)} storiesSub={d.stories.sub} storiesReviews={pageReviews("applied-ai-practitioner-program")} collab={c.partners} noStory skillJumpKit={{ ...FDE_LEAD_KIT, skillJump: "fde-v4" }} skillJumpTravel skillJumpArt={<FdeV4SkillCheck form={{ ...FDE_LEAD_KIT.skillGapForm, program: c.name }} source={`program:${APPLIED_AI_V3}`}>
            <FdeV4Roadmap {...c.roadmap}/>
          </FdeV4SkillCheck>} skillJumpOwnCta afterSkillJump={<FdeV4PromiseLine label="What you will do in this program" line={c.promise} phrases={c.promise.match(/[^.]+\./g).map((x) => x.trim())}/>} why={<>
            <FdeV4Why collab={c.partners} highlights={c.highlights} copy={c.why} fold cta={preset}/>
            <Outcomes copy={c.outcomes} does={b.outcomes} roles={c.roles}/>
          </>} projects={<>
            <Tracks tracks={appliedAiTracks} {...preset}/>
            <ProjectBoard copy={c.projects} terms={appliedAiBoard} {...preset}/>
            <CoLab copy={c.colab} {...preset}/>
          </>} compare={<FdeV4Compare data={d.comparison}/>} tools={<LogoTools copy={appliedAiTools}/>} contactForm={<ProgramForm interest={d.interest} course={c.name} source={`contact:${APPLIED_AI_V3}`} heading="h3" className="pf-inline"/>} outline syllabusFull syllabusPhoneFold feeTitle="AI Practitioner Program Fee" feeSide={<FeeCovers items={c.fee.covers} title="What you get"/>} feeCompare={null} feeCta={c.fee.cta} noMonthly noCostEmi noLoanLine admissionSteps={<>
            <FdeV4Admission steps={d.admission.steps}/>
            <BeforeYouJoin items={c.admission.before}/>
          </>}/>
    </div>);
}
