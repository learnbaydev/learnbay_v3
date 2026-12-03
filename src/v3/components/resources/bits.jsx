/** Shared orange ↗ circle from the v9 CTA helpers. */
export { Dot } from "@/v3/components/v9/cta";

const fmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** "2026-11-17" → "17 Nov 2026" (fixed locale and zone, so server and client agree). */
export function formatDate(iso) {
    return fmt.format(new Date(`${iso}T00:00:00Z`));
}
