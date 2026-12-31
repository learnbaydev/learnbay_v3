import { cn } from "@/v3/lib/utils";
/**
 * A title that never breaks inside a hyphenated word: "The Loan Officer's Co-Pilot" goes to a second line before "Co-Pilot",
 * not in the middle of it (client, 30 Dec 2026: 'the wor[d] "Pilot" looks detached from the title'). The text itself is
 * unchanged, for search and copying. Words too long for a phone line are left alone.
 */
export function KeepWords({ children, className }) {
    // the words between two hyphenated ones stay one piece of text, so the HTML does not grow per word
    const out = [];
    let run = "";
    for (const w of children.split(/(\s+)/)) {
        if (/[^\s-]-[^\s-]/.test(w) && w.length <= 22) {
            if (run)
                out.push(run);
            run = "";
            out.push(
            // important: section-fit.css and why-contrast.css set text-wrap on spans, which would allow the break again
            <span key={out.length} className={cn("whitespace-nowrap!", className)}>
          {w}
        </span>);
        }
        else
            run += w;
    }
    if (run)
        out.push(run);
    return out;
}
