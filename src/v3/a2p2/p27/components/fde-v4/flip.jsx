import { cn } from "@/v3/lib/utils";
/**
 * The cards of Why, Who, right fit and admission. They used to be two-sided and turned over on scroll (8 Dec 2026). The
 * client took the turn out (29 Dec 2026: "the card flip animation make the user experience [worse], we need to fix that, its
 * also effecting the performance of the web page"): dark covers hid the content until the reader had scrolled far enough,
 * and every card kept two 3D faces on the graphics card and followed the scroll with script.
 *
 * Now the content is there from the start. On wide screens each set eases up a little as it enters (fv4.css, .fv4-rise):
 * the browser's own scroll animation on opacity and transform, no script, one face. It is done before the set is half in
 * view. Older browsers, phones and reduced motion: the cards are simply there.
 * `front`, the old cover, is still accepted so the pages need no change; it is not drawn.
 */
export function FlipGroup({ as: Tag = "ul", className, children }) {
    return <Tag className={className}>{children}</Tag>;
}
export function FlipCard({ as: Tag = "li", className, back, faceClassName }) {
    return (<Tag className={cn("fv4-rise", className)}>
      <div className={cn("fv4-flip-back grid h-full", faceClassName)}>{back}</div>
    </Tag>);
}
