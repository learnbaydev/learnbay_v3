import { CalendarDays, Clock, Code2, Download, Hammer, Route, Trophy, Wrench } from "@/v3/a2p2/components/icons";
import { FdeV4HeroCamera } from "@/v3/components/fde-v4/hero-camera";
import { CounsellingButton } from "@/v3/a2p2/components/site/counselling-provider";
import { TitleLines } from "@/v3/a2p2/p27/components/site/hero-title";
import { Dot } from "@/v3/a2p2/components/v9/cta";
import { heroH1 } from "@/v3/lib/hero-h1";
import { newLineFit, pointsFit } from "@/v3/lib/one-line";
import { ProgramLight } from "@/v3/a2p2/components/program-2027/light";
/** the icon beside each of the cover's three figures */
const ICONS = [
    [/week|month/i, CalendarDays],
    [/hour/i, Clock],
    [/project/i, Hammer],
    [/tool/i, Wrench],
    [/track|path/i, Route],
    [/capstone/i, Trophy],
    [/coding/i, Code2],
];
/** "8 hands-on projects": breaks before "projects", never at the hyphen */
const whole = (t) => t.split(/(\S+-\S+)/).map((w, i) => i % 2 ? (<span key={i} className="whitespace-nowrap">
        {w}
      </span>) : (w));
/**
 * The ten 2027 pages' first screen (client, 29 Dec 2026: "hero section of all these pages can be more better and place the
 * certification partner in all the pages"). The course hero's name, line and two buttons (components/cloud-v2/hero.tsx) over
 * the program's own light, then one bar along the foot of the screen: the cover's three figures and the certification partners.
 * Phones show the bar too, in two rows. No breadcrumb on any screen (client, 31 Dec 2026); its schema stays (content/programs/
 * json-ld.ts). Styles: ./program-2027.css, "the first screen".
 */
export function Program2027Hero({ data: d, program, titleLines, intro, facts, pill = { mark: "New", text: "Live, instructor-led program" } }) {
    const last = d.breadcrumb.length - 1;
    const preset = { program: d.interest, programTitle: d.breadcrumb[last].label };
    const fit = newLineFit(intro);
    return (<section id="top" aria-labelledby="program-title" className="gv2-hero p27-hero fv3 [--fv3-top:4.5rem] scroll-mt-32 overflow-x-clip pt-6 md:pt-0">
      <FdeV4HeroCamera />
      <ProgramLight program={program}/>
      <span aria-hidden className="p27-hero-glow"/>
      <div className="fv3-wide">
        <div className="gv2-first flex flex-col items-center text-center">
          <div className="p27-hero-main">
            <p className="p27-hero-new fv3-anim-rise">
              <span>{pill.mark}</span>
              {pill.text}
            </p>
            <h1 id="program-title" className={`gv2-title ${heroH1(d.hero.h1, "full")} fv3-anim-rise !mx-auto text-balance [animation-delay:0.06s]`}>
              <TitleLines h1={d.hero.h1} lines={titleLines} keep={/(?:Agentic|Generative) AI|& \w+/g}/>
            </h1>
            {/* phones: one line where it stays readable, else two balanced lines (lib/one-line.ts) */}
            <p style={fit.style} data-fit={fit.className ? "" : undefined} className="p27-hero-line fv3-anim-rise [animation-delay:0.1s]">
              {intro}
            </p>
            <div className="p27-hero-cta v9-dark-ink fv3-anim-rise [animation-delay:0.14s]">
              {/* opens the form in place, as on every course page */}
              <CounsellingButton className="v9-cta fv4-cta-lg justify-between" {...preset}>
                Apply Now
                <Dot />
              </CounsellingButton>
              <CounsellingButton className="v9-ghost fv4-cta-lg" intent="brochure" {...preset}>
                <Download aria-hidden strokeWidth={2.2} className="size-5"/>
                Download Syllabus
              </CounsellingButton>
            </div>
          </div>

          <div className="p27-hero-foot fv3-anim-rise [animation-delay:0.2s]">
            {/* phones: the size at which all three stand side by side, one line each */}
            <ul style={pointsFit([facts.replaceAll(", ", "")])}>
              {facts.split(", ").map((f) => {
            const Icon = ICONS.find(([re]) => re.test(f))?.[1] ?? Trophy;
            return (<li key={f}>
                    <Icon aria-hidden strokeWidth={1.9} className="size-5 shrink-0"/>
                    <span>{whole(`${f.charAt(0).toUpperCase()}${f.slice(1)}`)}</span>
                  </li>);
        })}
            </ul>
            <div className="p27-hero-cert">
              <span>{d.hero.certLabel}</span>
              <div>
                {d.hero.certLogos.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={l.src} src={l.src} alt={l.alt} width={l.width} height={l.height} data-tall={/iit-patna/.test(l.src) || undefined}/>))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);
}
