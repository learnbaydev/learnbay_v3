


import { FdeV3Hero, phrasesOf } from "@/v3/components/fde-v3/hero";
import { FdeV4PromiseLine } from "./promise-line";
import { ProgramPageV9 } from "@/v3/components/v9/program-page";
import { FdeV4Flagship } from "./flagship";
import { FdeV4Projects } from "./projects";
import { FdeV4Roadmap } from "./roadmap";
import { FdeV4SkillCheck } from "./skill-check";
import { FdeV4CityLinks } from "./city-links";
import { FdeV4Scholarship } from "./scholarship";
import { withInductionInModule1 } from "./syllabus";
import { mentorsPack } from "@/v3/content/people";
import { FdeV4Admission } from "./admission";
import { FdeV4Tools } from "./tools";
import { FdeV4Why } from "./why";
import { FdeV4HeroCamera } from "./hero-camera";
import { FdeV4Compare } from "./compare";
import { stillsOnly } from "./flagship-data";
import { FdeBuildOwn, FdeClientWork, FdeTermRoadmap, FdeProgramFit } from "./accelerator";

/**
 * FDE course page V4 (client, 7 Dec 2026: "create a v4 in which you will use the same content, every section same as
 * v1. Just keep the v3 hero section ... copy and paste all the sections from v1. Every card, everything. Just use the
 * color theme of v3."). V3's hero (with its 3D laptop; no ribbon or course nav), then V1's own page component
 * below the hero, so every V1 section and card is the same code, recoloured by fv4.css (dark and light mix, the
 * client's pick). The lead kit only feeds the V3 hero's proof bar and laptop; V1's sections run without it, as on V1.
 */
/** the hero's highlights; the last one is also the projects section's third count pill */
const HIGHLIGHTS = ["35,000+ learners since 2015", "129%* average salary hike", "400+ hours of live classes", "80+ guided projects"];

export function FdeV4Page({ data, kit, collab, copy }) {
    const highlights = copy?.highlights ?? HIGHLIGHTS;
    const promise = copy?.promise ?? `${data.hero.points[1]}.`;
    return (<>
      {/* no EMI ribbon or course-sections bar on V4 (client, 7 Dec 2026: "remove this section from v4"), so the
            pinned hero and laptop sit right under the site header (--fv3-top) */}
      <div className="fv4">
        {/* the hero photo's 3D camera move (client, 9 Dec 2026) */}
        <FdeV4HeroCamera />
        <ProgramPageV9 
    // no "Find the FDE Course in Your City" section on V4 (client, 7 Dec 2026: "Remove these sections from the website v4")
    // Induction & Orientation folded into Module 1, no tab of its own (client, 9 Dec 2026), so the modules count from 01
    data={{ ...data, explore: undefined, syllabus: { ...data.syllabus, modules: withInductionInModule1(data.syllabus.modules) } }} syllabusFrom={1} 
    // the client's mentor pack (9 Dec 2026), one at the start of each mentor row
    mentorsAdd={mentorsPack} 
    // Disha M. works at Learnbay (client, 9 Dec 2026: "Show Learnbay"); the pills show the company only
    mentorsFix={{ "Disha M.": { company: "Learnbay" } }} 
    // the comparison, balanced, its ticks and red crosses popping in as it scrolls into view (client, 9 Dec 2026)
    compare={data.comparison.rows.length ? <FdeV4Compare data={data.comparison}/> : null} collab={collab} noStory 
    // the partner marks and highlights sit here, out of the hero (client, 8 Dec 2026: "Move attachment 2 to why learnbay section")
    why={<>
              <FdeV4Why collab={collab} highlights={highlights} copy={copy?.why} fold={copy?.phoneCompact}/>
              {copy?.accelerator ? (<>
                  <FdeProgramFit c={copy.accelerator.program}/>
                  <FdeTermRoadmap c={copy.accelerator.roadmap}/>
                </>) : null}
            </>} tools={<FdeV4Tools {...copy?.tools} fold={copy?.phoneCompact}/>} feeSwipe={copy?.phoneCompact} 
    // projects as a term-filtered tab list, detail card and console (client, 8 Dec 2026: their reference layout),
    // from the same lead-kit briefs as V1's slides; the band CTA is V1's brochure button
    // the six flagship capstones as their own section, directly above the industry projects (client, 8 Dec 2026, and
    // their file "FDE Track 6 Flagship Industry Projects": "placed directly above the current Industry Projects")
    projects={<>
            {copy?.accelerator ? <FdeClientWork c={copy.accelerator.client}/> : null}
            <FdeV4Flagship program={data.interest} programTitle={data.breadcrumb[data.breadcrumb.length - 1].label} {...copy?.flagship} projects={stillsOnly(copy?.flagship)}/>
            {copy?.accelerator ? <FdeBuildOwn c={copy.accelerator.own}/> : null}
            <FdeV4Projects 
        // project counts as on the FDE city pages and blogs (client, 9 Dec 2026: "80+ guided projects" with 8 capstone
        // and client-scenario projects, no 20 / 14 / 12 counts; 14 Dec 2026: "Yes, fix counts"). The 20 brief cards
        // stay as examples; the shared kit is unchanged for the GenAI pages
        projects={{
                ...(copy?.projects?.kit ?? kit.projects),
                h2: copy?.projects?.h2 ?? "Industry Projects: 80+ Guided Projects, 8 Capstone and Client-Scenario Projects",
                lede: copy?.projects?.lede ?? kit.projects.lede,
            }} own={copy?.projects?.own} 
        // the Capstone tab holds the six flagship projects (client, 8 Dec 2026: "1 of 6 capstones"); V4 only, the kit's
        // note is unchanged for the other pages
        note={copy?.projects?.note ?? data.projects.note?.replace("1 of 5 capstones", "1 of 6 flagship capstones").replace("12 term projects for everyone", "Term projects for everyone")} swap={copy?.projects?.swap} guided={highlights[3]} counts={copy?.projects?.counts ?? [
                { value: "80+", label: "guided projects" },
                { value: "8", label: "capstone and client-scenario projects" },
            ]} program={data.interest} programTitle={data.breadcrumb[data.breadcrumb.length - 1].label}/>
            </>} 
    // the FDE city page's skills (client's reference), from Software Developer (content/skill-jump.ts fde-v4)
    skillJumpKit={{ ...kit, skillJump: "fde-v4" }} 
    // the skill-gap build follows the graphic up the screen, not one flick (client, 8 Dec 2026)
    skillJumpTravel 
    // the client's own roadmap board in place of SkillJump (8 Dec 2026: their file "Forward Deployed Engineer
    // Roadmap", the "Skills roadmap from the syllabus" board); the skill-gap button stays under it
    // with the skill-gap check right under the road (client, 8 Dec 2026: "build the skill gap part exactly below the
    // road"; then "make both the cards as a single card"): the road and the skill-gap ask in one card, the button the
    // only thing to click. It carries the skill-gap button itself
    skillJumpArt={<FdeV4SkillCheck form={kit.skillGapForm} {...copy?.skillCheck}>
              <FdeV4Roadmap {...copy?.roadmap}/>
            </FdeV4SkillCheck>} skillJumpOwnCta 
    // the promise line after the roadmap card, out of the hero (client, 8 Dec 2026: "Swipe these two sections")
    afterSkillJump={<FdeV4PromiseLine line={promise} phrases={phrasesOf(promise)}/>} 
    // on-page SEO (client, 8 Dec 2026: "Fix heading order"): modules as H3 under the syllabus H2, label lines as text
    outline 
    // every syllabus module in view at once, no scrolling inside the list (client, 9 Dec 2026)
    syllabusFull 
    // phones: every syllabus module starts closed (client, 9 Dec 2026: the phone version)
    syllabusPhoneFold 
    // the scholarship card with its inline eligibility form beside the fee card, the Live Online / Hybrid table under
    // them, as on the Bangalore AI page (client, 9 Dec 2026: "add scholarship ... just like ... Bangalore city
    // pages"; then "arrange it in the way that you have done in the ai bangalore page")
    feeSide={<FdeV4Scholarship form={kit.scholarshipForm}/>} feeTitle={copy?.feeTitle} 
    // city links row under the fee section (client, 8 Dec 2026: "City links row"), from the page data's own list
    feeExtra={data.explore ? <FdeV4CityLinks items={data.explore.cities.items}/> : null} 
    // the three admission steps as flip cards, one per scroll, left to right (client, 8 Dec 2026)
    admissionSteps={<FdeV4Admission steps={data.admission.steps}/>} hero={<div className="fv3 [--fv3-top:4.5rem]">
              <FdeV3Hero data={data} kit={kit} // H1 with the short term people search for (client, 8 Dec 2026: "H1 adds (FDE)")
         title={copy?.title ?? "Forward Deployed Engineer (FDE) Course"} phrased lineApart intro={copy?.intro ?? "Software developers who want to scope, build and deploy AI inside real client systems, with 80+ guided projects along with placement support."} ctaFirst={false}/>
            </div>}/>
      </div>
    </>);
}
