import { FeeCovers } from "@/v3/a2p2/components/fde-10-month/fee-covers";
import { FdeV4Admission } from "@/v3/a2p2/p27/components/fde-v4/admission";
import { FdeV4Compare } from "@/v3/a2p2/p27/components/fde-v4/compare";
import { FdeV4PromiseLine } from "@/v3/a2p2/p27/components/fde-v4/promise-line";
import { FdeV4Roadmap } from "@/v3/a2p2/p27/components/fde-v4/roadmap";
import { FdeV4SkillCheck } from "@/v3/a2p2/p27/components/fde-v4/skill-check";
import { FdeV4Why } from "@/v3/a2p2/p27/components/fde-v4/why";
import { ProgramForm } from "@/v3/a2p2/components/program-form/form";
import { programFormInfo } from "@/v3/a2p2/components/program-form/info";
import { ProgramFormSetup } from "@/v3/a2p2/components/program-form/setup";
import { ProgramPageV9 } from "@/v3/a2p2/p27/components/v9/program-page";
import { stripCta } from "@/v3/a2p2/components/v9/strip-cta";
import { mentorsPack } from "@/v3/a2p2/p27/content/people";
import { FDE_LEAD_KIT } from "@/v3/a2p2/p27/content/programs/fde-lead-kit";
import { programJsonLd, programMetadata } from "@/v3/a2p2/p27/content/programs/json-ld";
import { buildProgram, livePath } from "@/v3/a2p2/content/programs/program-2027/build";
import { reviewsByName } from "@/v3/a2p2/p27/content/reviews-pages";
import { CapstoneBoard } from "@/v3/a2p2/components/program-2027/capstone-board";
import { Program2027Hero } from "@/v3/a2p2/components/program-2027/hero";
import { ProjectBoard } from "@/v3/a2p2/components/program-2027/project-board";
import { BeforeYouJoin, CoLab, Outcomes, Problems, Tools, Tracks } from "@/v3/a2p2/components/program-2027/sections";
import { p27Metadata, SHARE } from "@/v3/a2p2/components/program-2027/seo";
/** indexable, with its own share picture (./seo.ts, client, 31 Dec 2026); canonical to the link the program keeps. A program
    not on the A2P2 list stays out of the index */
export const program2027Metadata = ({ copy, data }) => {
    const m = programMetadata(buildProgram(copy, data));
    return copy.key in SHARE ? p27Metadata(m, copy.key) : { ...m, robots: { index: false, follow: false } };
};
const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });
export function Program2027Page({ copy: c, data: b }) {
    const d = buildProgram(c, b);
    const preset = { program: d.interest, programTitle: c.name };
    return (<>
      {programJsonLd(d).map((o, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)}/>))}
        <div className={`fv4 gv2 p27 p27--${c.key}`}>
          <ProgramFormSetup info={programFormInfo(c, d)}/>
          <ProgramPageV9 data={d} syllabusFrom={1} hero={<Program2027Hero data={d} program={c.key} titleLines={c.titleLines} intro={c.intro} facts={c.facts} pill={c.pill}/>} mentorsAdd={mentorsPack} mentorsFix={{ "Disha M.": { company: "Learnbay" } }} storiesCta={stripCta(c.roadmap.goal, c.name)} storiesSub={d.stories.sub} storiesReviews={reviewsByName(c.reviews)} collab={c.partners} noStory skillJumpKit={{ ...FDE_LEAD_KIT, skillJump: "fde-v4" }} skillJumpTravel skillJumpArt={<FdeV4SkillCheck form={{ ...FDE_LEAD_KIT.skillGapForm, program: c.name }} source={`program:${livePath(c)}`}>
                <FdeV4Roadmap {...c.roadmap}/>
              </FdeV4SkillCheck>} skillJumpOwnCta afterSkillJump={<FdeV4PromiseLine label="What you will do in this program" line={c.promise} phrases={c.promise.match(/[^.]+\./g)?.map((x) => x.trim()) ?? [c.promise]}/>} why={<>
                <Problems copy={c.problems}/>
                <FdeV4Why collab={c.partners} highlights={c.highlights} copy={c.why} fold cta={preset}/>
                <Outcomes copy={c.outcomes} does={b.outcomes} roles={c.roles}/>
                {c.tracks ? <Tracks copy={c.tracks}/> : null}
              </>} projects={<>
                {c.capstones ? <CapstoneBoard copy={c.capstones} capstones={b.capstones} {...preset}/> : null}
                <ProjectBoard copy={c.projects} terms={b.terms} unit={c.unit} {...preset}/>
                <CoLab copy={c.colab} theme={c.theme} {...preset}/>
              </>} compare={<FdeV4Compare data={d.comparison}/>} tools={<Tools copy={c.tools}/>} contactForm={<ProgramForm interest={d.interest} course={c.name} source={`contact:${livePath(c)}`} heading="h3" className="pf-inline"/>} outline syllabusFull syllabusPhoneFold feeTitle="Program Fee" feeSide={<FeeCovers items={c.fee.covers}/>} feeCompare={null} feeCta={c.fee.cta ? c.fee.cta : c.fee.amount.includes("₹") ? "Ask About EMI" : "Ask for the Fee"} noMonthly noCostEmi={/no-cost/i.test(c.fee.emi)} noLoanLine admissionSteps={<>
                <FdeV4Admission steps={d.admission.steps}/>
                <BeforeYouJoin items={c.admission.before}/>
              </>}/>
        </div>
      </>);
}
