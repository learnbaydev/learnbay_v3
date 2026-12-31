import { cn } from "@/v3/lib/utils";
import { MarqueeClones } from "@/v3/a2p2/p27/components/ui/marquee-clones";
export function Marquee({ className, reverse = false, pauseOnHover = false, children, vertical = false, repeat = 4, lean = false, ...props }) {
    const serverCopies = lean ? 1 : repeat;
    return (<div {...props} className={cn("group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]", {
            "flex-row": !vertical,
            "flex-col": vertical,
        }, className)}>
      {Array(serverCopies)
            .fill(0)
            .map((_, i) => (<div key={i} aria-hidden={i > 0 ? true : undefined} inert={(i > 0 ? true : undefined) ? "" : undefined} className={cn("marquee-track flex shrink-0 justify-around gap-(--gap)", {
                "motion-reduce:hidden": i > 0,
                "animate-marquee flex-row": !vertical,
                "animate-marquee-vertical flex-col": vertical,
                "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]": pauseOnHover,
                "[animation-direction:reverse]": reverse,
            })}>
            {children}
          </div>))}
      {lean && repeat > 1 ? <MarqueeClones count={repeat - 1}/> : null}
    </div>);
}
