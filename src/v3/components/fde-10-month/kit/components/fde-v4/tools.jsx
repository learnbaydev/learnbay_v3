import { ASSET } from "@/v3/lib/asset";
// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/tools.tsx: this branch's own copy serves its other pages unchanged.
import { SectionHead } from "@/v3/components/v9/cta";
import { TOOL_GROUPS as CITY_TOOL_GROUPS } from "@/v3/components/fde-10-month/kit/content/locations/pilot/bangalore-fde";
import { cn } from "@/v3/lib/utils";
import { PhoneFoldToggle } from "@/v3/components/fde-10-month/kit/components/fde-v4/phone-fold";
/**
 * FDE V4 tools and tech stack (client, 7 Dec 2026: "This section is missing from the V4. Add it."). The grouped
 * tool table from the FDE city page (V5), same groups and tools (every one named in the FDE syllabus), read from
 * the city page's TOOL_GROUPS without changing that file. Sits in V1's tools slot.
 * Light since 8 Dec 2026 (client: "Make the section stack you will learn in white, just like ... city pages. The
 * current black one looks so cluttered"): the city page's ToolStack, one white card with a labelled row per group
 * and light logo chips, in V4's Apple greys. fv4.css no longer lists this section with the dark panels.
 * Later on 8 Dec 2026 (client: "Keep the outer card in dark theme ... and keep the inner card in light theme"): the
 * panel and head are black in fv4.css; this white card is unchanged.
 */
/**
 * Real logos for the tools the city page's list shows as letter tiles (client, 9 Dec 2026: "logos of some tools are
 * missing, use the real logo of the tools, cross check everything before applying"). V4 only, so the shared list in
 * bangalore-fde.ts is unchanged. Each file is the brand's official mark from Simple Icons (react-icons/si 5.7.0) in
 * the brand colour from Simple Icons' data, which cites each brand's own guidelines (Git F03C2E, PostgreSQL 4169E1,
 * MongoDB 47A248, Redis FF4438, Elasticsearch 005571, Neo4j 4581C3, Ollama 000000, Terraform 844FBA, Helm 0F1689,
 * Ray 028CF0, Streamlit FF4B4B, Gradio F97316, Next.js 000000). Ray Serve is part of Ray and carries Ray's mark;
 * pgvector has no mark of its own, so its chip carries PostgreSQL's.
 */
const LOGO = {
    Git: "git",
    "PostgreSQL + pgvector": "postgresql",
    MongoDB: "mongodb",
    Redis: "redis",
    Elasticsearch: "elasticsearch",
    Neo4j: "neo4j",
    Ollama: "ollama",
    Terraform: "terraform",
    Helm: "helm",
    "Ray Serve": "ray",
    Streamlit: "streamlit",
    Gradio: "gradio",
    "Next.js": "nextjs",
};
const logoOf = (t) => t.logo || (LOGO[t.name] ? `${ASSET}/images/tools/${LOGO[t.name]}.svg` : null);
/** `title` / `lede`: a page's own words (FDE copy V2, 18 Dec 2026); `{count}` in either is the number of tools. Left
 *  out, the V4 words stay */
/** `fold`: on phones the first 3 groups show and the rest wait behind a "Show all" row (copy V2, 18 Dec 2026) */
/** `groups`: a page's own tool list (FDE copy V2, 19 Dec 2026: the FDE Accelerator brochure's module tags); left out,
 *  the city page's list stays */
export function FdeV4Tools({ title, lede, fold, groups } = {}) {
    const TOOL_GROUPS = groups ?? CITY_TOOL_GROUPS;
    const count = TOOL_GROUPS.reduce((n, g) => n + g.items.length, 0);
    return (<section aria-labelledby="tools-title" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <SectionHead id="tools-title" tag="Stack you'll use" title={title?.replace("{count}", String(count)) ?? "Tools You Will Use"} lede={lede?.replace("{count}", String(count)) ?? `${count}+ tools and frameworks from the FDE syllabus, from Python and APIs to agents running on Kubernetes and in client clouds.`}/>
        <div className={cn("mt-10 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_1rem_2.5rem_-1.75rem_rgb(0_0_0/0.18)] ring-1 ring-[#e5e5ea]", fold && "pfold")}>
          {TOOL_GROUPS.map((g, i) => (
        // phones (client, 9 Dec 2026: the phone version): the group label above its chips, full width, so no name is cut
        <div key={g.label} className={cn("grid gap-3 border-b border-[#ececf0] px-5 py-5 last:border-b-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center sm:gap-6 sm:px-8", fold && "[&:nth-last-child(2)]:border-b-0", fold && i >= 3 && "pfold-more")}>
              <h3 className="text-[0.75rem] font-bold tracking-[0.08em] text-[#6e6e73] uppercase">{g.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => {
                const logo = logoOf(t);
                return (<li key={t.name} className="inline-flex items-center gap-2.5 rounded-[0.875rem] border border-[#e5e5ea] bg-[#fafafa] py-[0.3125rem] pr-3.5 pl-[0.3125rem] text-[0.875rem] leading-tight font-semibold text-[#1d1d1f] transition-[border-color,background-color,transform] duration-200 hover:-translate-y-px hover:border-[#d2d2d7] hover:bg-white">
                    <span aria-hidden className={cn("inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-[0.5625rem]", logo ? cn("bg-white", !t.fill && "shadow-[inset_0_0_0_1px_#ececf0]") : "bg-[#dfe8ff] text-[0.75rem] font-extrabold tracking-[-0.02em] text-[#1f4fe0]")}>
                      {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={logo} alt="" width={24} height={24} loading="lazy" decoding="async" className={t.fill ? "size-full object-cover" : "size-5 object-contain"}/>) : ((t.mono ?? t.name[0]))}
                    </span>
                    {t.name}
                  </li>);
            })}
              </ul>
            </div>))}
          {fold && TOOL_GROUPS.length > 3 ? (<PhoneFoldToggle label={`Show all ${count} tools`} className="px-5 py-4 text-[0.9375rem] text-[#1f4fe0]"/>) : null}
        </div>
      </div>
    </section>);
}
