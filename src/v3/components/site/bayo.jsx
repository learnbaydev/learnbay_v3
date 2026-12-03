/** Learnbay's assistant name. "Bayo": from learnBAY; in Yoruba it also means "joy". */
export const ASSISTANT_NAME = "Bayo";

/**
 * Bayo, the assistant character: the original blue orb with two eyes; it floats gently and blinks.
 * Decorative (aria-hidden); the surrounding button carries the accessible name.
 * Add the class `bayo-trigger` to the parent button to lift the float a touch on hover/focus.
 */
export function Bayo({ size = 46 }) {
    return (<span aria-hidden className="bayo-orb" style={{ width: size, height: size }}>
      <span className="bayo-eye bayo-eye-l"/>
      <span className="bayo-eye bayo-eye-r"/>
    </span>);
}
