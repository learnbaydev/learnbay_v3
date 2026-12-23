// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/cloud-v2/daylight.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { HeroShader } from "@/v3/components/fde-10-month/kit/components/cloud-v2/hero-shader";
const AZURE = { deep: [0.03, 0.24, 0.7], mid: [0.27, 0.6, 0.97], side: [0.2, 0.25, 0.86] };
const SKY = { deep: [0.02, 0.28, 0.68], mid: [0.2, 0.66, 0.97], side: [0.08, 0.4, 0.94] };
const LAGOON = { deep: [0.02, 0.3, 0.62], mid: [0.16, 0.69, 0.9], side: [0.05, 0.46, 0.82] };
const INDIGO = { deep: [0.07, 0.18, 0.72], mid: [0.38, 0.55, 1], side: [0.34, 0.27, 0.92] };
const NIGHT = { base: [0.059, 0.051, 0.169], high: [0.92, 0.89, 1], sun: [1, 0.8, 0.87] };
const VIOLET = { ...NIGHT, deep: [0.24, 0.13, 0.7], mid: [0.53, 0.41, 1], side: [0.36, 0.22, 0.92] };
const ORCHID = { ...NIGHT, deep: [0.32, 0.1, 0.64], mid: [0.68, 0.4, 0.98], side: [0.7, 0.26, 0.8] };
const ULTRAMARINE = { ...NIGHT, deep: [0.13, 0.13, 0.7], mid: [0.4, 0.45, 1], side: [0.42, 0.2, 0.92] };
const LOOKS = {
    masters: { ...AZURE, reach: 0.7, angle: 0.62, seed: [0, 0], warm: 0.55 },
    advanced: { ...SKY, reach: 0.52, angle: 0.5, seed: [3.7, 1.2], warm: 0.5 },
    aws: { ...AZURE, reach: 0.56, angle: 0.72, seed: [8.3, 4.1], warm: 0.9 },
    certification: { ...INDIGO, reach: 0.6, angle: 0.56, seed: [12.6, 2.4], flip: true, warm: 0.45 },
    dba: { ...LAGOON, reach: 0.7, angle: 0.66, seed: [5.2, 9.8], warm: 0.5 },
    itops: { ...SKY, reach: 0.7, angle: 0.44, seed: [15.1, 6.7], flip: true, warm: 0.55 },
    network: { ...LAGOON, reach: 0.7, angle: 0.78, seed: [21.4, 3.3], flip: true, warm: 0.4 },
    qa: { ...INDIGO, reach: 0.6, angle: 0.52, seed: [17.9, 11.5], warm: 0.5 },
    sysadmin: { ...AZURE, reach: 0.7, angle: 0.7, seed: [26.2, 8.6], flip: true, warm: 0.6 },
    program: { ...VIOLET, reach: 0.52, angle: 0.62, seed: [31.2, 5.5], warm: 0.55 },
    developers: { ...ULTRAMARINE, reach: 0.58, angle: 0.5, seed: [35.7, 1.9], warm: 0.45 },
    sde: { ...VIOLET, reach: 0.58, angle: 0.72, seed: [40.3, 9.1], flip: true, warm: 0.5 },
    managers: { ...ORCHID, reach: 0.64, angle: 0.56, seed: [44.8, 3.2], warm: 0.75 },
    cloudops: { ...ULTRAMARINE, reach: 0.58, angle: 0.44, seed: [49.9, 7.7], flip: true, warm: 0.5 },
    datascience: { ...ORCHID, reach: 0.52, angle: 0.66, seed: [53.1, 2.8], flip: true, warm: 0.5 },
    aiengineering: { ...VIOLET, reach: 0.52, angle: 0.5, seed: [58.6, 10.4], warm: 0.7 },
    analytics: { ...ULTRAMARINE, reach: 0.68, angle: 0.78, seed: [63.4, 6.1], warm: 0.6 },
    // the master program's V4: the cloud and DevOps course's light ("in the same as"), held back further for the longer name
    master: { ...ULTRAMARINE, reach: 0.66, angle: 0.44, seed: [68.2, 4.3], flip: true, warm: 0.5 },
};
const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes, uSeed, uCam;
uniform float uTime, uAngle, uFlip, uWarm, uReach, uSoft, uSmall;
uniform vec4 uWords[3];
uniform vec3 uBase, uDeep, uMid, uSide, uHigh, uSun;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float fine(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = rot(.5) * p * 2.03 + 17.; a *= .5; } return v; }
float soft(vec2 p){ float v = 0., a = .6; for (int i = 0; i < 3; i++) { v += a * noise(p); p = rot(.5) * p * 1.9 + 9.; a *= .42; } return v; }
vec3 ramp(float x, vec3 a, vec3 b, vec3 c, vec3 d){
  return x < .34 ? mix(a, b, smoothstep(0., .34, x)) : x < .7 ? mix(b, c, smoothstep(.34, .7, x)) : mix(c, d, smoothstep(.7, 1., x));
}
/* a soft ceiling on the light behind the words: lowest at the breadcrumb and from the headline down, opening up towards the edges
   (a wide, gradual change, so no shape shows) */
float hold(float l, vec2 uv, float aspect){
  float y = 1. - uv.y;
  if (uSmall > .5) {
    /* a phone or an upright tablet: the words fill the width, so the light is held down round each block of them (uWords, measured
       by ./hero-shader.tsx) and shines at full strength in the space between, as it does beside them on a wide screen */
    float open = 1., crumb = 1.;
    for (int i = 0; i < 3; i++) {
      vec4 b = uWords[i];
      /* wider sideways than up and down, and with no flat inside, so no box shows */
      vec2 d = max(abs(vec2(uv.x, y) - b.xy) - b.zw, 0.) * vec2(aspect * .5, 1.) / uSoft;
      float away = smoothstep(0., 1., length(d));
      open *= away;
      if (i == 0) crumb = away;
    }
    /* brightest in the corner the beam comes from, as on a wide screen, not a band straight across */
    float from = uFlip > 0. ? uv.x : 1. - uv.x;
    open *= mix(.3, 1., smoothstep(.1, .8, from + (.25 - y) * .5));
    float c = mix(.47, 1.12, open) * mix(.76, 1., crumb);
    return c * (1. - exp(-pow(max(l, 0.), 1.4) * 2.7 / c));
  }
  float wide = smoothstep(1.6, 1.1, aspect);
  float c = mix(.47, 1.12, smoothstep(.62, 1.42, length(vec2((uv.x - .5) / mix(uReach, uReach + .16, wide), (y - .40) / (y < .4 ? .37 : .95)))));
  c *= mix(.44, 1., smoothstep(.55, 2.1, length(vec2((uv.x - .16) / mix(.28, .4, wide), (y - .03) / .11))));
  /* and a little more along the whole breadcrumb, however long it is */
  vec2 b = max(abs(vec2(uv.x, y) - uWords[0].xy) - uWords[0].zw, 0.) * vec2(aspect * .5, 1.) / uSoft;
  c *= mix(.7, 1., smoothstep(0., 1., length(b)));
  return c * (1. - exp(-pow(max(l, 0.), 1.4) * 2.7 / c));
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float y = 1. - uv.y, aspect = uRes.x / uRes.y, w = mix(1., aspect, .72), t = uTime * .06;

  /* the camera: the cursor's lean (uCam) on top of a slow drift of its own, so the view is never still. It turns
     (perspective), slides, rolls a little and breathes in and out */
  vec2 cam = vec2(uCam.x * uFlip, uCam.y) + vec2(sin(uTime * .31) * .4, sin(uTime * .23 + 1.) * .35);
  vec2 p = vec2((uv.x - .5) * uFlip * w, y - .4);
  p *= 1. + cam.x * p.x / w * .26 + cam.y * p.y * .22 - .05 * sin(uTime * .19);
  p += vec2(cam.x * .09, cam.y * .06 + .4);
  float side = p.x / w;

  /* the light streams along the beam: the broad shapes slowly, the brushed texture faster and, being nearer, further
     with the camera; a soft gleam runs through it about every ten seconds */
  vec2 q = rot(uAngle + cam.x * .05) * p;
  vec2 near = q + cam * .07;
  vec2 bend = vec2(soft(q * 1.3 + t + uSeed), soft(q * 1.3 + 7. - t + uSeed));
  float beam = soft(vec2(q.x * .9 + bend.x * .9 - t * .9, q.y * 1.5 + bend.y * .7 - t) + uSeed);
  float l = smoothstep(.24, .80, beam + .36 * (1. - p.y) - .06 - .10 * smoothstep(-.1, .5, side));
  float brush = fine(vec2(near.x * 5. + bend.x * 2. - t * 6., near.y * 30. + bend.y * 5.));
  float hair = fine(vec2(near.x * 11. - t * 16., near.y * 64.));
  float textured = smoothstep(.75, -.75, side * 2.);
  l *= 1. + (brush - .5) * 1.35 * textured + (hair - .5) * .7 * textured;
  l *= smoothstep(-.06, .3, side + .80 - p.y * .72 + .12 * soft(vec2(p.y * 3., 2. + t)));
  float gleam = .5 + .5 * sin(q.x * 2.4 + bend.x * 3. - uTime * .62);
  l *= .86 + .5 * gleam * gleam * gleam;

  vec3 col = ramp(clamp(hold(l * 1.02, uv, aspect), 0., 1.), uBase, uDeep, uMid, uHigh);
  col = mix(col, uSun, uWarm * smoothstep(.5, .95, l * brush * 1.7) * textured * smoothstep(.5, .75, hold(1., uv, aspect)));
  col = mix(col, uSide, .35 * smoothstep(.1, .5, side) * (1. - y));
  /* a trace of grain, so the dark gradients do not band */
  col += (hash(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .02;
  gl_FragColor = vec4(col, 1.);
}`;
const UNIFORMS = Object.fromEntries(Object.entries(LOOKS).map(([course, look]) => [
    course,
    {
        uAngle: [look.angle],
        uReach: [look.reach],
        uSeed: look.seed,
        uFlip: [look.flip ? -1 : 1],
        uWarm: [look.warm],
        uBase: look.base ?? [0.016, 0.082, 0.192],
        uHigh: look.high ?? [0.83, 0.93, 1],
        uSun: look.sun ?? [1, 0.89, 0.74],
        uDeep: look.deep,
        uMid: look.mid,
        uSide: look.side,
    },
]));
/** the five role-based Cloud & DevOps pages, in the hero light's speed mode (./hero-shader.tsx, 22 Dec 2026) */
// and the Advanced Cloud & DevOps Program (client, 22 Dec 2026: "Check all we did for other cloud pages and implement")
// and the AI-Powered Cloud & DevOps Masters page (client, 22 Dec 2026: "make Page speed better - for desktop and mobile")
const LIGHT = ["network", "qa", "dba", "sysadmin", "itops", "advanced", "masters"];
/** `still`: on phones, the picture shown in place of the light (./daylight-stills.ts) */
export function Daylight({ course, still }) {
    return <HeroShader fragment={FRAGMENT} uniforms={UNIFORMS[course]} light={LIGHT.includes(course)} still={still}/>;
}
