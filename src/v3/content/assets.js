import { ASSET } from "@/v3/lib/asset";
/** Tiny asset helpers, safe to import from client components without pulling in page content. */
const F = `${ASSET}/images/figma`;
export const fig = (name) => `${F}/${name}`;
