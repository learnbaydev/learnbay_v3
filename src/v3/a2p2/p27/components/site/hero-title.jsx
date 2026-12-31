/**
 * A course page's H1 in set lines: two on laptops and desktops (client, 15 Dec 2026). On phones and tablets the name wraps
 * by itself into balanced lines at the shared hero size (client, 21 Dec 2026; app/hero-h1.css). The words are always V1's
 * H1. Styles: .gv2-title and .gv2-h1-line in components/genai-v2/genai-v2.css.
 */
/** `lines` apply only while they still say exactly what the H1 says; a changed H1 wraps by itself. `keep`: words that never
 *  part at a line end ("Agentic AI") */
export function TitleLines({ h1, lines, keep }) {
    const whole = (t) => (keep ? t.replace(keep, (w) => w.replaceAll(" ", "\u00a0")) : t);
    if (lines.join(" ") !== h1)
        return whole(h1);
    return lines.map((line, i) => (<span key={line} className="gv2-h1-line">
      {whole(line)}
      {i < lines.length - 1 ? " " : null}
    </span>));
}
