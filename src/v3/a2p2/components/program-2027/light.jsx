"use client";
import { DAYLIGHT_FRAGMENT } from "@/v3/a2p2/p27/components/cloud-v2/daylight";
import { HeroShader } from "@/v3/a2p2/p27/components/cloud-v2/hero-shader";
import { STILLS } from "@/v3/a2p2/components/program-2027/stills";
import { THEMES } from "@/v3/a2p2/components/program-2027/themes";
/**
 * On phones the shared light is held down round the breadcrumb and the name, and shines in the gap between them, which
 * draws a bright band across the screen. Here the change is wider and gentler, so it reads as one glow, as on desktop.
 * (Each replace finds the first match, which is the phone branch of the shader.)
 */
const FRAGMENT = DAYLIGHT_FRAGMENT
    .replace("vec2(aspect * .5, 1.) / uSoft;", "vec2(aspect * .5, 1.) / (uSoft * 1.9);")
    .replace("float c = mix(.47, 1.12, open) * mix(.76, 1., crumb);", "float c = mix(.49, 1.12, sqrt(open)) * mix(.7, 1., crumb);");
/** The GenAI V3 pages' moving light in the program's own brochure colours, in the Cloud & DevOps domain pages' speed mode: it
 *  starts once the page has loaded, and phones show its still picture (./stills.ts). */
export function ProgramLight({ program }) {
    return <HeroShader fragment={FRAGMENT} uniforms={THEMES[program].light} light still={STILLS[program]}/>;
}
