
export const kindLabel = { weekday: "Weekday", weekend: "Weekend" };

const todayIST = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const addDays = (date, days) => {
    const d = new Date(`${date}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
};

/** "15 Jan 2027", "Fri, 15 Jan 2027" or "15 Jan". */
export function formatDate(date, opts = {}) {
    const { weekday = false, year = true } = opts;
    return new Intl.DateTimeFormat("en-IN", {
        timeZone: "UTC",
        day: "numeric",
        month: "short",
        ...(year ? { year: "numeric" } : {}),
        ...(weekday ? { weekday: "short" } : {}),
    }).format(new Date(`${date}T00:00:00Z`));
}

/** The batches from today up to 3 months ahead, earliest first (re-checked hourly, so dates roll over). */
/** learnbay_v3 port: computed in getStaticProps (revalidate hourly) instead of "use cache". */
export function upcoming(batches) {
    const today = todayIST();
    const until = addDays(today, 92);
    return batches.filter((b) => b.start >= today && b.start <= until).sort((a, b) => a.start.localeCompare(b.start));
}

/** The first upcoming batch of each type. */
export const nextByKind = (batches) => ({
    weekday: batches.find((b) => b.kind === "weekday") ?? null,
    weekend: batches.find((b) => b.kind === "weekend") ?? null,
});
