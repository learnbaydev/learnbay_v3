// the site-wide hero H1 size and compact sections (src/app/globals.css on the main working copy); this branch's other pages
// keep their own look, so only this page loads them
import { CloudV2Hero } from "@/v3/components/fde-10-month/kit/components/cloud-v2/hero";
import { FdeV2BuildOwn, FdeV2ClientWork, FdeV2Path, FdeV2Program } from "@/v3/components/fde-10-month/kit/components/fde-v4/accelerator";
import { FdeV4Admission } from "@/v3/components/fde-10-month/kit/components/fde-v4/admission";
import { FdeV4Compare } from "@/v3/components/fde-10-month/kit/components/fde-v4/compare";
import { FdeV4Flagship } from "@/v3/components/fde-10-month/kit/components/fde-v4/flagship";
import { FdeV4Projects } from "@/v3/components/fde-10-month/kit/components/fde-v4/projects";
import { FdeV4PromiseLine } from "@/v3/components/fde-v4/promise-line";
import { FdeV4Roadmap } from "@/v3/components/fde-10-month/kit/components/fde-v4/roadmap";
import { FdeV4SkillCheck } from "@/v3/components/fde-10-month/kit/components/fde-v4/skill-check";
import { withInductionInModule1 } from "@/v3/components/fde-v4/syllabus";
import { FdeV4Tools } from "@/v3/components/fde-10-month/kit/components/fde-v4/tools";
import { FdeV4Why } from "@/v3/components/fde-10-month/kit/components/fde-v4/why";
import { phrasesOf } from "@/v3/components/fde-10-month/kit/components/fde-v3/hero";
import { ProgramPageV9 } from "@/v3/components/fde-10-month/kit/components/v9/program-page";
import { stripCta } from "@/v3/components/fde-10-month/kit/components/v9/strip-cta";
import { mentorsPack } from "@/v3/components/fde-10-month/kit/content/people";
import { FDE10_ACCELERATOR } from "@/v3/content/programs/fde-10-month/accelerator";
import { FDE10_CAPSTONE_PROOFS, FDE10_CAPSTONES } from "@/v3/content/programs/fde-10-month/capstones";
import { FDE10_NAME, FDE10_PATH, fde10Program } from "@/v3/content/programs/fde-10-month/program";
import { FDE10_PROJECTS } from "@/v3/content/programs/fde-10-month/projects";
import { FDE10_FEE, FDE10_HIGHLIGHTS, FDE10_SKILLS, FDE10_WHY } from "@/v3/content/programs/fde-10-month/sections";
import { FDE10_TOOLS } from "@/v3/content/programs/fde-10-month/tools";
import { FDE_LEAD_KIT } from "@/v3/content/programs/fde-lead-kit";
import { reviewsByName } from "@/v3/components/fde-10-month/kit/content/reviews-pages";
import { FeeCovers } from "./fee-covers";
import { Glow } from "./glow";
/**
 * The 10-month FDE program (client, 22 Dec 2026: "new FDE page that is for 10 month program ... follow the same design style
 * as the FDE pages, but keep in mind the fix that we've done in the domain pages ... the background image will be different,
 * and the color too"). The FDE course page's sections, in its order and its components, with this program's own words from
 * its brochure (content/programs/fde-10-month), cyan on charcoal (./fde-10-month.css) and its own hero light (./glow.tsx).
 */
/** the main FDE page's heading, with this program's name in the pill above it (client, 22 Dec 2026: "write heading like this") */
const TITLE_LINES = ["Forward Deployed", "Engineer (FDE) Course"];
const BADGE = "Career Transition Program";
/** one short punch line (client, 22 Dec 2026: "reduce the content"); live online classes are in the facts, the FAQ and the comparison */
const INTRO = "From zero coding to building real AI, in 10 months.";
const PROMISE = "Learn to code. Learn AI in depth. Become a Forward Deployed Engineer.";
/** this page's own eight: people who came from outside coding or changed careers first; mixed stars and platforms */
const REVIEWS = ["Jithin Jyodish", "Riya Tayal", "Rakesh D", "Zeeshan Mohiyuddin", "Vishal S", "Paul Anand", "Rahul Sharma", "Manish K"];
/** the photo strip opens with learners who changed fields: civil, testing, stock, accounts, design and administration */
const LEARNERS_FIRST = ["vijay-koneri", "haneesh-t-k", "rekha-janardhan-reddy", "monalisa-behera", "khush-narula", "sherin-n-john"];
/** the five electives only: VaaniOS is a Term 2 client project, shown with the other three above */
const CAPSTONES = FDE10_CAPSTONES.filter((p) => p.short !== "Voice agent");
/** "Phase 1" and "Weeks 5-7" stay whole where a module's dates take two lines */
const wholeDates = (t) => t.replace(/\b(Phase|Term|Weeks?) (?=\d)/g, "$1\u00a0");
export function Fde10MonthPage() {
    const d = fde10Program;
    const c = FDE10_ACCELERATOR;
    const preset = { program: d.interest, programTitle: FDE10_NAME };
    return (<div className="fv4 gv2 fdx">
      <ProgramPageV9 
    // Induction opens Module F1, no tab of its own, as on the FDE page
    data={{ ...d, syllabus: { ...d.syllabus, modules: withInductionInModule1(d.syllabus.modules).map((m) => ({ ...m, duration: wholeDates(m.duration) })) } }} syllabusFrom={1} hero={<CloudV2Hero data={d} titleLines={TITLE_LINES} sky={<Glow />} intro={INTRO} badge={BADGE}/>} mentorsAdd={mentorsPack} mentorsFix={{ "Disha M.": { company: "Learnbay" } }} storiesCta={stripCta(FDE10_SKILLS.goal, FDE10_NAME)} storiesSub={d.stories.sub} storiesReviews={reviewsByName(REVIEWS)} storiesLead={LEARNERS_FIRST} compare={<FdeV4Compare data={d.comparison} neutral tag="Two ways in"/>} collab={["microsoft"]} noStory why={<>
            <FdeV4Why collab={["microsoft"]} highlights={FDE10_HIGHLIGHTS} copy={{ ...FDE10_WHY, tag: "Built for career changers" }} fold/>
            <FdeV2Program c={c.program}/>
            <FdeV2Path c={c.roadmap}/>
          </>} projects={<>
            <FdeV2ClientWork c={c.client}/>
            <FdeV4Flagship {...preset} projects={CAPSTONES} imageOnly proofs={FDE10_CAPSTONE_PROOFS} tag="Industry capstones" title="Your Capstone: Pick One of 5 Industries" lede="In Term 5 you choose one industry and build its capstone, from the client's brief to a live defence in the Client Room."/>
            <FdeV2BuildOwn c={c.own}/>
            <FdeV4Projects own projects={FDE10_PROJECTS} counts={FDE10_PROJECTS.summary.map(({ value, label }) => ({ value, label }))} note="" {...preset}/>
          </>} tools={<FdeV4Tools groups={FDE10_TOOLS} title="FDE Tools You'll Work With" lede="From Python in week 1 to the cloud a client runs on, across the modules and the capstones." fold/>} skillJumpKit={{ ...FDE_LEAD_KIT, skillJump: "fde-v4" }} skillJumpTravel skillJumpArt={<FdeV4SkillCheck form={{ ...FDE_LEAD_KIT.skillGapForm, program: FDE10_NAME }} source={`program:${FDE10_PATH}`}>
            <FdeV4Roadmap {...FDE10_SKILLS}/>
          </FdeV4SkillCheck>} skillJumpOwnCta afterSkillJump={<FdeV4PromiseLine line={PROMISE} phrases={PROMISE.match(/[^.]+\./g)?.map((x) => x.trim()) ?? phrasesOf(PROMISE)}/>} outline syllabusFull syllabusPhoneFold feeTitle={d.fee.h2} feeSide={<FeeCovers items={FDE10_FEE.covers}/>} feeCompare={null} feeCta="Ask for the Fee" noMonthly noLoanLine admissionSteps={<FdeV4Admission steps={d.admission.steps}/>}/>
    </div>);
}
