import { CalendarDays } from "@/v3/components/icons";
import { formatDate, kindLabel, nextByKind } from "@/v3/content/locations/batches";

const where = (b) => (b.mode === "Live online" || !b.city ? b.mode : `${b.mode}, ${b.city}`);

/** "Weekday: 15 Jan 2027 · Weekend: 17 Jan 2027" (only the types that have a date). */
export function nextBatchText(batches) {
    const n = nextByKind(batches);
    return ["weekday", "weekend"]
        .filter((k) => n[k])
        .map((k) => `${kindLabel[k]}: ${formatDate(n[k].start)}`)
        .join(" · ");
}

/** "Next batch: 15 Jan" for the hero line. */
export const nextBatchShort = (batches) => (batches[0] ? `Next batch: ${formatDate(batches[0].start, { year: false })}` : null);

/** The next 3 months of batches. */
export function BatchList({ batches }) {
    if (!batches.length)
        return null;
    return (<div className="mt-3 rounded-[1.75rem] bg-white p-6 ring-1 ring-hair sm:p-8">
      <h3 className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em]">
        <CalendarDays aria-hidden strokeWidth={1.9} className="size-5 text-sapphire"/>
        Upcoming batches
      </h3>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map((b) => (<li key={b.start + b.kind + b.mode} className="flex flex-col gap-1 rounded-[1.125rem] bg-canvas p-4">
            <span className="text-[0.8125rem] font-bold tracking-[0.06em] text-sapphire-deep uppercase">{kindLabel[b.kind]} batch</span>
            <span className="text-lg font-extrabold tracking-[-0.02em] tabular-nums">
              <time dateTime={b.start}>{formatDate(b.start, { weekday: true })}</time>
            </span>
            <span className="text-[0.9375rem] text-smoke">
              {where(b)}
              {b.time ? ` · ${b.time}` : ""}
            </span>
          </li>))}
      </ul>
    </div>);
}
