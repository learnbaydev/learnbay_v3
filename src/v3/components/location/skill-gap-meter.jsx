/**
 * AI skill-gap graphic for the skill-gap forms and strips: concept E, "refined chain" (picked by the
 * client, 3 Dec 2026), in black and white with red for the gap only (client, 3 Dec 2026): you (a light
 * grey circle with a line person) and an AI role (a light grey circle with a line chip), joined by two
 * ink chain links and a longer dashed red link between them: the missing link, i.e. your AI skill gap. The dashes
 * march slowly (still for prefers-reduced-motion). Pure SVG + CSS.
 * Kept under its old name so every form that showed the old meter shows this.
 */
export function SkillGapMeter({ className }) {
    return (<figure className={`sgb ${className ?? ""}`} aria-label="Your AI skill gap: the missing link between your role today and an AI role">
      <svg viewBox="0 0 300 84" aria-hidden className="sgb-svg">
        {/* you */}
        <circle cx="36" cy="42" r="30" fill="#f1f1ee"/>
        <circle cx="36" cy="35" r="7.5" fill="none" stroke="#111114" strokeWidth="2"/>
        <path d="M22.5 57c1.4-7.4 6.6-11.4 13.5-11.4S48.1 49.6 49.5 57" fill="none" stroke="#111114" strokeWidth="2" strokeLinecap="round"/>

        {/* the chain: two quiet links and the missing one, dashed, between them */}
        <rect x="74" y="35" width="48" height="14" rx="7" fill="none" stroke="#111114" strokeWidth="2.25"/>
        <rect className="sgb-gap" x="112" y="35" width="76" height="14" rx="7" fill="#fff" stroke="#e5352b" strokeWidth="2.25" strokeDasharray="6 5" strokeLinecap="round"/>
        <rect x="178" y="35" width="48" height="14" rx="7" fill="none" stroke="#111114" strokeWidth="2.25"/>

        {/* the AI role */}
        <circle cx="264" cy="42" r="30" fill="#f1f1ee"/>
        <g stroke="#111114" strokeWidth="2" strokeLinecap="round">
          {[35, 42, 49].map((y) => (<g key={y}>
              <line x1="246" y1={y} x2="250" y2={y}/>
              <line x1="278" y1={y} x2="282" y2={y}/>
            </g>))}
          {[257, 264, 271].map((x) => (<g key={x}>
              <line x1={x} y1="24" x2={x} y2="28"/>
              <line x1={x} y1="56" x2={x} y2="60"/>
            </g>))}
        </g>
        <rect x="250" y="28" width="28" height="28" rx="6" fill="#fff" stroke="#111114" strokeWidth="2"/>
        <text x="264" y="46.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111114" fontFamily="inherit">
          AI
        </text>
      </svg>
      <figcaption className="sgb-cap">
        <span>You today</span>
        <span className="sgb-mid">Your AI skill gap</span>
        <span>AI role</span>
      </figcaption>
    </figure>);
}
