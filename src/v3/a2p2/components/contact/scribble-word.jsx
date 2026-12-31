/**
 * A word with a hand-drawn orange loop around it (reference 34). The loop draws in once
 * (.v9-scribble in v9.css) and is static under reduced motion.
 */
export function ScribbleWord({ children }) {
    return (<span className="relative mx-[0.12em] inline-block whitespace-nowrap">
      <span className="relative z-[1]">{children}</span>
      <svg aria-hidden className="v9-scribble pointer-events-none absolute top-[-12%] left-[-10%] h-[124%] w-[120%] overflow-visible" viewBox="0 0 200 80" preserveAspectRatio="none" fill="none">
        <path pathLength={1} d="M152 11C112 1 44 3 16 25-4 42 20 70 92 72c70 2 104-15 98-37-5-19-48-29-96-25" stroke="#FF5B1F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
      </svg>
    </span>);
}
