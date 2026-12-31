import { asset } from "@/v3/a2p2/lib/asset";
/** Tiny asset helpers, safe to import from client components without pulling in page content. */
const F = asset("/images/figma");
export const fig = (name) => `${F}/${name}`;
