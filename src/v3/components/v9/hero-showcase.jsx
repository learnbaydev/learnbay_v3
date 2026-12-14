import { NeuralWisps } from "@/v3/components/v9/neural-wisps";
import { OrbitInflow } from "@/v3/components/v9/orbit-inflow";
import { GeoCore } from "@/v3/components/v9/geo-core";
import { cn } from "@/v3/lib/utils";
const ART_SPOTS = [{ x: 2, y: 20 }, { x: -2, y: 52 }, { x: 10, y: 80 }, { x: 66, y: 4 }, { x: 74, y: 84 }, { x: 34, y: 92 }];
/**
 * Program hero visual: the track portrait with the orbit streams flowing into it, plus floating
 * syllabus chips that drift with the 3D parallax layer (the GenAI hero, per track).
 */
export function HeroShowcase({ show, priority }) {
    const spots = ART_SPOTS;
    return (<div className="v9-art relative mx-auto aspect-[5/4] w-full max-w-[34rem] sm:aspect-square lg:mr-0 lg:ml-auto">
      <div className="v9-art-portrait absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={show.art.src} srcSet={show.art.srcSet} sizes={show.art.sizes ?? "(min-width: 1024px) 38rem, 100vw"} alt={show.art.alt} width={1440} height={1440} fetchpriority={priority ? "high" : "auto"} className="v9-breathe absolute inset-0 size-full object-cover object-[55%_22%] [mask-image:radial-gradient(closest-side_at_58%_46%,#000_62%,transparent_100%)] sm:object-contain"/>
      </div>
      <div className="v9-art-wisps absolute inset-0">
        {show.geo ? (<GeoCore center={show.geo.center} r={show.geo.r} outer={show.geo.outer} face={show.geo.face} mask={show.mask} className="pointer-events-none absolute -top-[14%] -left-[14%] h-[128%] w-[128%]"/>) : show.art.orbit ? (<OrbitInflow orbit={show.art.orbit} target={{ x: show.art.emitter?.x ?? 0.5, y: (show.art.emitter?.y ?? 0.3) + 0.06 }} code={show.code} dark={show.dark} mask={show.mask} 
        // bleeds 14% past the art box on every side (ORBIT_BLEED) so the rings are never cropped
        className="pointer-events-none absolute -top-[14%] -left-[14%] h-[128%] w-[128%]"/>) : (<NeuralWisps emitter={show.art.emitter} className="pointer-events-none absolute inset-0 size-full"/>)}
        {show.deploy ? (
        // FDE: the work itself, as a tiny pipeline card; the active step walks Scope -> Build -> Deploy
        <div aria-hidden className="v9-bob v9-deploy-card absolute right-[1%] bottom-[7%] z-10 w-[min(14rem,46%)] rounded-2xl bg-white/92 p-3 shadow-[var(--shadow-v9-chip)] ring-1 ring-black/5 backdrop-blur max-sm:hidden" style={{ "--d": "-2s" }}>
            <p className="flex items-center justify-between gap-2 text-[0.6875rem] font-semibold text-smoke">
              {show.deploy.title}
              <span className="inline-flex items-center gap-1 text-[#15803d]">
                <span className="size-1.5 animate-pulse rounded-full bg-[#16a34a]"/>
                Deploying
              </span>
            </p>
            <ol className="v9-deploy mt-2 flex items-center gap-1">
              {show.deploy.steps.map((st, i) => (<li key={st} className="flex flex-1 items-center gap-1" style={{ "--i": i }}>
                  <span className="v9-deploy-step flex-1 rounded-full px-2 py-1 text-center text-[0.6875rem] font-semibold">{st}</span>
                  {i < show.deploy.steps.length - 1 ? <span className="h-px w-1.5 shrink-0 bg-hair"/> : null}
                </li>))}
            </ol>
          </div>) : null}
        {show.chips.map((c, i) => {
            const spot = spots[i % spots.length];
            return (<span key={c} aria-hidden className={cn("v9-chip v9-bob absolute z-10 gap-1.5! px-3! py-1.5! text-[0.75rem]! font-semibold whitespace-nowrap sm:text-[0.8125rem]!", 
                // phones: the card below overlaps the bottom edge, so low chips stay hidden
                (i >= 4 || spot.y >= 75) && "max-sm:hidden")} style={{ ...(spot.r != null ? { right: `${spot.r}%` } : { left: `${spot.x}%` }), top: `${spot.y}%`, "--d": `${-i * 1.3}s` }}>
              <span className={cn("size-1.5 rounded-full", i % 3 === 1 ? "bg-flame" : "bg-sapphire")}/>
              {c}
            </span>);
        })}
      </div>
    </div>);
}
