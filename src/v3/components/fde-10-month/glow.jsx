"use client";
import { HeroShader } from "@/v3/components/fde-10-month/kit/components/cloud-v2/hero-shader";
import { GLOW_STILL } from "./glow-still";
/**
 * The hero background of the 10-month FDE program: two soft cyan lights on charcoal, bright from the top right and deep from
 * the bottom left, drifting slowly (client, 22 Dec 2026: "option 2", cyan #0DC6FF with charcoal #2C2D32). The same engine as the Cloud, GenAI and Data
 * Science lights (components/cloud-v2/hero-shader.tsx). The light is held down behind the breadcrumb, the name and the
 * lines under it, so white text stays readable.
 * Wider screens start it once the page has loaded; phones show its still frame (./glow-still.ts), so the first screen is
 * quick there.
 */
const FRAGMENT = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes, uCam;
uniform float uTime, uSmall;
uniform vec4 uWords[3];
uniform vec3 uBase, uBright, uLow;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
/* one light: a soft round falloff, r = its reach across and down */
float glow(vec2 p, vec2 at, vec2 r){ vec2 d = (p - at) / r; return exp(-dot(d, d)); }
void main(){
  vec2 uv = gl_FragCoord.xy / uRes; float y = 1. - uv.y, aspect = uRes.x / uRes.y, t = uTime * .22;
  /* the edges of the lights sway, so they never look like plain circles */
  vec2 p = vec2(uv.x, y) + (vec2(noise(vec2(uv.x*1.6, y*1.6) + t*.5), noise(vec2(uv.x*1.6, y*1.6) - t*.42 + 7.)) - .5) * .26;
  p += uCam * vec2(-.012, -.016);
  float small = uSmall;
  float bright = glow(p, vec2(1. + .05*sin(t*.9), -.04 + .06*sin(t*.7 + 1.)), vec2(mix(.46, .74, small), mix(.66, .42, small)) * (1. + .1*sin(t*.8)));
  float low = glow(p, vec2(-.03 + .05*sin(t*.75 + 2.), .86 + .07*sin(t*.6)), vec2(mix(.33, .66, small), mix(.44, .34, small)) * (1. + .12*sin(t*.65 + 3.)));
  /* behind the words the light is held down, easing out far round them so no edge shows */
  float hold = 1.;
  for (int i = 0; i < 3; i++) { vec4 b = uWords[i];
    vec2 d = max(abs(vec2(uv.x, y) - b.xy) - b.zw * vec2(.8, 1.), 0.) * vec2(mix(aspect * .75, .55, small), 1.) / mix(.27, .13, small);
    hold *= 1. - (i == 1 ? .62 : .42) * exp(-dot(d, d)); }
  vec3 col = uBase + (uBright - uBase) * bright * hold + (uLow - uBase) * low * hold;
  /* a grain too fine to see, so the slow falloff never shows bands */
  col += (hash(gl_FragCoord.xy + fract(uTime)*61.) - .5) * .012;
  gl_FragColor = vec4(col, 1.); }`;
const UNIFORMS = {
    uBase: [0.082, 0.086, 0.102],
    uBright: [0.051, 0.776, 1.0],
    uLow: [0.02, 0.42, 0.58],
};
export function Glow() {
    return <HeroShader fragment={FRAGMENT} uniforms={UNIFORMS} light still={GLOW_STILL}/>;
}
