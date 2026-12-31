import { noLongDash } from "@/v3/a2p2/p27/components/cloud-v2/classic-to-program";
import { FeeCovers } from "@/v3/a2p2/components/fde-10-month/fee-covers";
import { FdeV4Admission } from "@/v3/a2p2/p27/components/fde-v4/admission";
import { FdeV4Compare } from "@/v3/a2p2/p27/components/fde-v4/compare";
import { FdeV4PromiseLine } from "@/v3/a2p2/p27/components/fde-v4/promise-line";
import { FdeV4Roadmap } from "@/v3/a2p2/p27/components/fde-v4/roadmap";
import { FdeV4Scholarship } from "@/v3/a2p2/p27/components/fde-v4/scholarship";
import { FdeV4SkillCheck } from "@/v3/a2p2/p27/components/fde-v4/skill-check";
import { FdeV4Why } from "@/v3/a2p2/p27/components/fde-v4/why";
import { masterCopy } from "@/v3/a2p2/p27/components/genai-course-v2/copy/genai-and-agentic-ai-master-program";
import { readyCopy, readyData } from "@/v3/a2p2/components/genai-course-v2/ready";
import { Program2027Hero } from "@/v3/a2p2/components/program-2027/hero";
import { ProjectBoard } from "@/v3/a2p2/components/program-2027/project-board";
import { BeforeYouJoin, CoLab, Outcomes, Problems } from "@/v3/a2p2/components/program-2027/sections";
import { ToolCards } from "@/v3/a2p2/components/program-2027/tool-cards";
import { ProgramForm } from "@/v3/a2p2/components/program-form/form";
import { programFormInfo } from "@/v3/a2p2/components/program-form/info";
import { ProgramFormSetup } from "@/v3/a2p2/components/program-form/setup";
import { ProgramPageV9 } from "@/v3/a2p2/p27/components/v9/program-page";
import { stripCta } from "@/v3/a2p2/components/v9/strip-cta";
import { mentorsPack } from "@/v3/a2p2/p27/content/people";
import { FDE_LEAD_KIT } from "@/v3/a2p2/p27/content/programs/fde-lead-kit";
import { buildProgram } from "@/v3/a2p2/content/programs/program-2027/build";
import { genaiMasterCopy as c, GENAI_MASTER } from "@/v3/a2p2/content/programs/program-2027/copy/genai-master";
import { genaiMasterData as b, genaiSpecialisations } from "@/v3/a2p2/content/programs/program-2027/data/genai-master";
import { reviewsByName } from "@/v3/a2p2/p27/content/reviews-pages";
import { Specialisations } from "@/v3/a2p2/components/genai-master-v4/specialisations";
/** typing and grammar slips in the live page's answers; the facts are unchanged */
const SLIPS = [
    [/\bAI CoLab\b/g, "AI Co-Lab"],
    [/\bliable for guiding\b/g, "responsible for guiding"],
    [/\bcareer-enrich perks\b/g, "career perks"],
    [/\bAdvance Gen AI Program\b/g, "Advanced Gen AI Program"],
    [/(^|[.?!] )working professionals\b/g, "$1Working professionals"],
    [/ -\s*$/, ":"],
];
const tidy = (t) => SLIPS.reduce((s, [re, to]) => s.replace(re, to), t);
/** the live page's answers that the new brochure says nothing against, by the group they join; one that is gone stops the build */
const KEPT = {
    course: ["Can I pursue a Generative AI course while having a full-time job or from a different time zone?"],
    payments: ["Can I pay in installments for the GenAI and Agentic AI Master Program?", "Is there any scholarship/discount available for the Gen AI course online?", "What is the refund policy for the GenAI and Agentic AI Master Program at Learnbay?"],
    certifications: ["How do I receive my certificate, and is it a digital or printed certificate?"],
    jobs: ["What\u2019s the eligibility for a job assistance program at Learnbay?", "How many interview calls will I get at Learnbay?", "Can I opt for the Career Services Pro feature?", "Do you offer job assistance services after course completion?", "How long will I get job referrals?"],
};
/** groups the live page keeps whole */
const WHOLE = ["mentorships", "support"];
function faqGroups(live) {
    const old = live.faq.groups.flatMap((g) => g.items);
    const kept = (id) => (KEPT[id] ?? []).map((q) => {
        const hit = old.find((x) => x.q === q);
        if (!hit)
            throw new Error(`GenAI Master V4: the live page has no question "${q}"`);
        return hit;
    });
    const moved = new Set(Object.values(KEPT).flat());
    const say = (g) => ({ ...g, items: g.items.map((x) => ({ ...x, q: tidy(x.q), a: tidy(x.a) })) });
    return [
        ...c.faq.map((g) => ({ ...g, items: [...g.items, ...kept(g.id)] })),
        ...live.faq.groups.filter((g) => WHOLE.includes(g.id)).map((g) => ({ ...g, items: g.items.filter((x) => !moved.has(x.q)) })),
    ].map(say);
}
/** stops the build if IBM or a long dash comes back with new content */
function guard(v) {
    const hit = JSON.stringify(v).match(/.{0,60}(?:\bIBM\b|Watson|[\u2013\u2014]).{0,40}/i);
    if (hit)
        throw new Error(`GenAI Master V4: no IBM and no long dash: ${hit[0]}`);
    return v;
}
/** the page's data, for the page itself and for its metadata and schema (the route's page.tsx): the new brochure, at the address
 *  the program keeps */
export function genaiMasterV4Data(live) {
    const base = buildProgram(c, b);
    return guard({
        ...base,
        slug: GENAI_MASTER.slice(1),
        breadcrumb: [...base.breadcrumb.slice(0, -1), { label: c.name, href: GENAI_MASTER }],
        answer: { ...c.answer, more: { label: "Read the full guide: generative AI explained", href: "/blogs/generative-ai-complete-guide" } },
        comparison: { ...base.comparison, rows: base.comparison.rows.map((r) => ({ feature: r.feature.replace("Specializations", "Specialisations"), ours: r.feature === "Capstone" ? "Choose one of three for your industry" : r.ours, others: r.others.replace("specialization", "specialisation") })) },
        // the Live Online / Hybrid table under the fee card reads its subscription row from here
        overview: { ...base.overview, stats: base.overview.stats.map((x, i) => (i === 2 ? { value: "3 Years", label: "Flexible Subscription" } : x)) },
        syllabus: {
            ...base.syllabus,
            // Term 7: a learner takes one of its five parts
            modules: base.syllabus.modules.map((m, i) => (b.terms[i]?.n === 7 ? { ...m, count: "1 specialisation of 5, 1 project" } : m)),
        },
        fee: { ...base.fee, emiTiles: [6, 9, 12].map((n) => `${n}-month no-cost EMI`) },
        faq: { ...base.faq, groups: faqGroups(noLongDash(readyData(live))) },
    });
}
/**
 * GenAI & Agentic AI Master Program V4: the 2027 pages' sections, order and parts (../program-2027/program-2027-page.tsx), with
 * every word from the client's updated brochure (31 Dec 2026: "use that and update the content of the page according to this").
 * Its five specialisations, each with its roles, topics and three capstones, stand in the capstones' place (./specialisations.tsx).
 */
export function GenaiMasterV4Page({ d }) {
    const { stories } = readyCopy(masterCopy, "master");
    const preset = { program: d.interest, programTitle: c.name };
    return (<div className={`fv4 gv2 p27 p27--${c.key}`}>
      <ProgramFormSetup info={programFormInfo(c, d)}/>
      <ProgramPageV9 data={d} syllabusFrom={1} hero={<Program2027Hero data={d} program={c.key} titleLines={c.titleLines} intro={c.intro} facts={c.facts} pill={c.pill}/>} mentorsAdd={mentorsPack} mentorsFix={{ "Disha M.": { company: "Learnbay" } }} storiesCta={stripCta(c.roadmap.goal, c.name)} storiesSub={d.stories.sub} storiesReviews={reviewsByName(c.reviews)} storiesLead={stories?.lead} storiesExclude={stories?.exclude} collab={c.partners} noStory skillJumpKit={{ ...FDE_LEAD_KIT, skillJump: "fde-v4" }} skillJumpTravel skillJumpArt={<FdeV4SkillCheck form={{ ...FDE_LEAD_KIT.skillGapForm, program: c.name }} source={`program:${GENAI_MASTER}`}>
            <FdeV4Roadmap {...c.roadmap}/>
          </FdeV4SkillCheck>} skillJumpOwnCta afterSkillJump={<FdeV4PromiseLine label="What you will do in this program" line={c.promise} phrases={c.promise.match(/[^.]+\./g).map((x) => x.trim())}/>} why={<>
            <Problems copy={c.problems}/>
            <FdeV4Why collab={c.partners} highlights={c.highlights} copy={c.why} fold cta={preset}/>
            <Outcomes copy={c.outcomes} does={b.outcomes}/>
          </>} projects={<>
            <Specialisations items={genaiSpecialisations} capstones={b.capstones} {...preset}/>
            <ProjectBoard copy={c.projects} terms={b.terms} {...preset}/>
            <CoLab copy={c.colab} theme={c.theme} {...preset}/>
          </>} compare={<FdeV4Compare data={d.comparison}/>} tools={<ToolCards tag="Tools you will work with" title={c.tools.title} lede={c.tools.lede} groups={c.tools.groups.map((g) => {
                const [step, title] = g.label.split(": ");
                return { step, title, use: g.use, items: g.items };
            })}/>} contactForm={<ProgramForm interest={d.interest} course={c.name} source={`contact:${GENAI_MASTER}`} heading="h3" className="pf-inline"/>} outline syllabusFull syllabusPhoneFold feeTitle="Program Fee" feeSide={<FeeCovers items={c.fee.covers}/>} feeSwipe feeCta={c.fee.cta} noMonthly noCostEmi feeExtra={<div className="gmv4-scholarship">
            <FdeV4Scholarship form={{ ...FDE_LEAD_KIT.scholarshipForm, program: c.name }} source={`program:${GENAI_MASTER}`}/>
          </div>} admissionSteps={<>
            <FdeV4Admission steps={d.admission.steps}/>
            <BeforeYouJoin items={c.admission.before}/>
          </>}/>
    </div>);
}
