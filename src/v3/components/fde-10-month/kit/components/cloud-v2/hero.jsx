import { ASSET } from "@/v3/lib/asset";
import { Check, ChevronRight, Download, Zap } from "@/v3/components/icons";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { TitleLines } from "@/v3/components/fde-10-month/kit/components/site/hero-title";
import { Dot } from "@/v3/components/v9/cta";
import { FdeV4HeroCamera } from "@/v3/components/fde-v4/hero-camera";
import { newLineFit, pointsFit } from "@/v3/lib/one-line";
import { Daylight } from "@/v3/components/fde-10-month/kit/components/cloud-v2/daylight";
import { DAYLIGHT_STILLS } from "@/v3/components/fde-10-month/kit/components/cloud-v2/daylight-stills";
import { heroH1 } from "@/v3/components/fde-10-month/kit/lib/hero-h1";
/**
 * Cloud & DevOps V2 hero (client, 15 Dec 2026: "make v2 for all the cloud and devops course pages, in that same design
 * [as the FDE course page]"). The GenAI master V2 hero's build (components/genai-v2/hero.tsx, itself FDE V4's centred
 * first screen): breadcrumb, V1's H1 and both points, the "New" line, FDE's two buttons and V1's
 * certification logos, over this course's own moving daylight (./daylight.tsx).
 * The white proof card (Google rating, fee, hiring partners) was removed (client, 15 Dec 2026: "remove from all course
 * pages, it looks clutter").
 */
/** the H1's two lines on laptops and desktops; smaller screens wrap by themselves (client, 15 Dec 2026: "make all heading, of genai, cloud and devOps, and data
    science course pages in 2 line for all the screen size"). The words are V1's H1, unchanged, but for
    "Engineering" on the role-based pages (./without-ibm.ts, 21 Dec 2026); the size is the
    shared one (app/hero-h1.css). */
export const CLOUD_TITLE_LINES = {
    advanced: ["Advanced Cloud &", "DevOps Program"],
    masters: ["AI Powered Cloud and DevOps Engineering", "Masters Certification Program"],
    aws: ["Certificate in AWS", "Cloud Computing & Devops"],
    certification: ["Advanced Cloud Computing &", "DevOps Certification Program"],
    dba: ["Cloud and DevOps Certification", "for Database Administrators"],
    itops: ["Cloud and DevOps Certification", "for IT Support & IT Operations"],
    network: ["Cloud and DevOps Certification", "for Network Professionals"],
    qa: ["Cloud and DevOps Certification", "for Software Test Engineers"],
    sysadmin: ["Cloud and DevOps Certification", "for System Administrators"],
};
/** a hyphenated word ("Startup-Driven") never splits at its hyphen when a point wraps on a phone; inline-block, so the
    balanced lines do not leave "Work on" alone on the first one */
const wholeWords = (t) => t.split(/(\S+-\S+)/).map((w, i) => i % 2 ? (<span key={i} className="inline-block whitespace-nowrap">
        {w}
      </span>) : (w));
/** `titleLines`: where the H1 breaks. Behind it: `light`, the course's moving daylight (./daylight.tsx), `sky`, the
    Data Science courses' green silk (components/ds-v2), or `scene`, the picture layers of the GenAI courses' V2 (components/genai-course-v2) */
/** `badge`: the program's name in a white pill above the H1 (10-month FDE program, 22 Dec 2026); left out, no pill */
/** `intro`: one line under the H1 with the page's search terms, as FDE's hero intro (Cloud masters V3, 18 Dec 2026) */
export function CloudV2Hero({ data: d, titleLines, light, sky, scene, intro, badge }) {
    const preset = { program: d.interest, programTitle: d.breadcrumb[d.breadcrumb.length - 1].label };
    return (<section id="top" aria-labelledby="program-title" className="gv2-hero fv3 [--fv3-top:4.5rem] scroll-mt-32 overflow-x-clip pt-6 pb-10 sm:pb-14">
      <FdeV4HeroCamera />
      {light ? <Daylight course={light} still={DAYLIGHT_STILLS[light]}/> : sky}
      {scene ? (<>
          <span aria-hidden className="cv2-scene">
            {scene}
          </span>
          <span aria-hidden className="gv2-aurora">
            <span />
            <span />
            <span />
          </span>
        </>) : null}
      <div className="fv3-wide">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-[0.75rem] text-[#d2dcea]">
            {d.breadcrumb.map((b, i) => (<li key={b.href} className="flex items-center gap-1">
                {i > 0 ? <ChevronRight aria-hidden strokeWidth={2} className="size-3"/> : null}
                {i < d.breadcrumb.length - 1 ? (<a href={b.href} className="inline-flex min-h-8 items-center hover:text-white">
                    {b.label}
                  </a>) : (<span aria-current="page" className="text-white">
                    {b.label}
                  </span>)}
              </li>))}
          </ol>
        </nav>

        <div className="gv2-first flex flex-col items-center text-center">
          {/* the pill is part of the H1 (search, 22 Dec 2026): the heading reads "Career Transition Program Forward Deployed
            Engineer (FDE) Course", this page's own, while the pill keeps its look and the 1.5rem (1.75rem from 640px) gap */}
          <h1 id="program-title" className={`gv2-title ${heroH1(d.hero.h1, "full")} fv3-anim-rise !mx-auto ${badge ? "!mt-0" : "!mt-2"} text-balance [animation-delay:0.08s]`}>
            {badge ? (<span className="ct-badge !mx-auto !mb-6 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 font-sans text-[0.75rem] leading-none font-bold tracking-[0.08em] text-[#16171b] uppercase sm:!mb-7 sm:px-5 sm:py-2.5 sm:text-[0.875rem]">
                <Zap aria-hidden strokeWidth={2.2} className="size-4 shrink-0 fill-current text-(--gv2-badge,#1f4fe0)"/>
                {badge}
                {/* a space for readers and search: "Program Forward", not "ProgramForward" */}
                <span className="sr-only"> </span>
              </span>) : null}
            <TitleLines h1={d.hero.h1} lines={titleLines}/>
          </h1>
          {intro ? (
        // FDE's hero intro size: 3 lines on phones from 360px to 430px wide, then one size up from tablets
        <p className="fv3-anim-rise !mx-auto !mt-5 md:!mt-(--hero-h1-gap) max-w-[46rem] text-balance text-[clamp(0.8125rem,3.85vw,1.0625rem)] leading-snug font-medium text-[#e6eef8] [animation-delay:0.12s] sm:text-[1.1875rem]">{intro}</p>) : null}
          {/* with an intro line the first fold follows FDE's (client, 18 Dec 2026: "Cloud 1st fold is too cluttered"): H1,
            the line, the New line and the buttons; the points' facts are in the New line and the Why cards */}
          {d.hero.points.length && !intro ? (<ul style={pointsFit(d.hero.points)} className="pt-fit hero-points fv3-anim-rise !mt-7 md:!mt-(--hero-h1-gap) flex flex-col items-start gap-2.5 self-center [animation-delay:0.16s] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-7">
              {d.hero.points.map((p) => (<li key={p} className="flex items-start gap-2.5 text-left text-[1.0625rem] leading-snug font-semibold text-white sm:items-center sm:text-[1.1875rem]">
                  <span aria-hidden className="gv2-tick mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full sm:mt-0">
                    <Check strokeWidth={3} className="size-3.5"/>
                  </span>
                  <span>{wholeWords(p)}</span>
                </li>))}
            </ul>) : null}
          {d.hero.tagline ? (<p style={newLineFit(d.hero.tagline).style} className={`${newLineFit(d.hero.tagline).className ?? ""} hero-new fv3-anim-rise !mt-6 inline-flex items-center gap-2.5 text-left text-[0.875rem] text-[#e6eef8] [animation-delay:0.22s]`}>
              <span className="rounded-full bg-[#ff9f0a] px-2 py-0.5 text-[0.75rem] font-semibold text-[#1d1d1f]">New</span>
              {d.hero.tagline}
            </p>) : null}
          {/* FDE V4's two hero buttons: Apply Now filled (this page's cloud blue, ./cloud-v2.css), Download Syllabus outlined */}
          <div className="v9-dark-ink fv3-anim-rise !mt-9 flex w-full flex-col gap-3 [animation-delay:0.24s] sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            {/* opens the form in place, as on the FDE page (client, 15 Dec 2026: "form will pop up. don't divert it on the other pages") */}
            <CounsellingButton className="v9-cta fv4-cta-lg justify-between" {...preset}>
              Apply Now
              <Dot />
            </CounsellingButton>
            <CounsellingButton className="v9-ghost fv4-cta-lg" intent="brochure" {...preset}>
              <Download aria-hidden strokeWidth={2.2} className="size-5"/>
              Download Syllabus
            </CounsellingButton>
          </div>
          {d.hero.certLogos.length ? (
        // with an intro line, phones skip the certificate strip (the partner marks are in the Why section, as on FDE)
        <div className={`fv3-anim-rise !mt-9 flex flex-col items-center [animation-delay:0.32s] ${intro ? "max-sm:!hidden" : ""}`}>
              <span className="block text-[0.875rem] text-[#e6eef8]">{d.hero.certLabel}</span>
              <div className="mt-3 flex w-fit max-w-full flex-wrap items-center justify-center gap-x-6 gap-y-4 rounded-2xl bg-white px-5 py-3.5">
                {d.hero.certLogos.map((l) => /aws-tools/.test(l.src) ? (
            // the AWS file has empty space round its mark (the mark is 58% x 64% of it), so it looked half IBM's
            // size (client, 15 Dec 2026: "make both the logo same size"): shown through a window on the mark alone
            <span key={l.src} className="relative block h-[2.125rem] w-[3.625rem] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.src} alt={l.alt} width={l.width} height={l.height} className="absolute -top-[0.727rem] -left-[1.168rem] h-[3.32rem] w-[6.241rem] max-w-none"/>
                    </span>) : /iit-patna/i.test(l.src) ? (
            // the client's own IIT Patna logo, as on the FDE and Applied AI pages; the small Figma mark is unreadable
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.src} src={`${ASSET}/images/iit-patna-vishlesan-logo.webp`} alt={l.alt} width={632} height={172} className="h-9 w-auto"/>) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.src} src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-7 w-auto"/>))}
              </div>
            </div>) : null}
        </div>
      </div>
    </section>);
}
