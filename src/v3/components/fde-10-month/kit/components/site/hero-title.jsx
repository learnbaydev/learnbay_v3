// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/site/hero-title.tsx: this branch's own copy serves its other pages unchanged.
/**
 * A course page's H1 in set lines: two on laptops and desktops (client, 15 Dec 2026). On phones and tablets the name wraps
 * by itself into balanced lines at the shared hero size (client, 21 Dec 2026; app/hero-h1.css). The words are always V1's
 * H1. Styles: .gv2-title and .gv2-h1-line in components/genai-v2/genai-v2.css.
 */
/** `lines` apply only while they still say exactly what the H1 says; a changed H1 wraps by itself */
export function TitleLines({ h1, lines }) {
    if (lines.join(" ") !== h1)
        return h1;
    return lines.map((line, i) => (<span key={line} className="gv2-h1-line">
      {i < lines.length - 1 ? `${line} ` : line}
    </span>));
}
