
/* plot frame (viewBox units): the main area is ordered by fee, lowest left; the lane on the right holds
   programs whose fee is not published. No fee figures are drawn: the x axis is an order, not a scale.
   Each point carries its institute name; labels are placed beside, above or below the point so they
   do not cover another point or label (client, 8 Dec 2026). */
const W = 720;
const H = 304;
const TOP = 22;
const BOT = 262;
const X0 = 40;
const X1 = 500;
const LANE0 = 520;
const LANE1 = 712;
const R = 11;
const FS = 10.5;
const FS_HL = 11.5;

const yAt = (v, max) => BOT - (Math.max(0, Math.min(max, v)) / max) * (BOT - TOP);

/** place lane points in columns so close scores do not sit on top of each other */
function lanePlaces(ys) {
    const cols = [LANE0 + 18, LANE0 + 46, LANE0 + 74];
    const placed = [];
    return ys.map((y) => {
        const x = cols.find((cx) => placed.every((p) => p.x !== cx || Math.abs(p.y - y) >= 2 * R + 2)) ?? cols[placed.length % cols.length];
        placed.push({ x, y });
        return x;
    });
}

/** rough text width for the label font (average glyph width of the UI sans) */
const textW = (s, fs, bold) => s.length * fs * (bold ? 0.6 : 0.55);

const overlap = (a, b) => Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));

/** candidate label spots around a point, nearest first; lane points use one name column (laneX) */
function candidates(cx, cy, r, w, fs, laneX) {
    const h = fs + 3;
    const out = [];
    if (laneX !== undefined) {
        for (const dy of [0, -12, 12, -22, 22, -32, 32]) {
            const y0 = cy + dy - h / 2;
            out.push({ x: laneX, y: cy + dy + fs * 0.35, anchor: "start", box: { x0: laneX, y0, x1: laneX + w, y1: y0 + h } });
        }
        return out;
    }
    const side = (dir, dy) => {
        const x = cx + dir * (r + 5);
        const y0 = cy + dy - h / 2;
        out.push({ x, y: cy + dy + fs * 0.35, anchor: dir === 1 ? "start" : "end", box: { x0: dir === 1 ? x : x - w, y0, x1: dir === 1 ? x + w : x, y1: y0 + h } });
    };
    const vert = (dir) => {
        const base = dir === -1 ? cy - r - 5 : cy + r + 5 + fs * 0.8;
        out.push({ x: cx, y: base, anchor: "middle", box: { x0: cx - w / 2, y0: base - fs * 0.85, x1: cx + w / 2, y1: base + fs * 0.25 } });
    };
    side(1, 0);
    side(-1, 0);
    vert(-1);
    vert(1);
    for (const dy of [-13, 13, -24, 24]) {
        side(1, dy);
        side(-1, dy);
    }
    return out;
}

/** greedy placement: highlighted point first, then the rest top to bottom */
function placeLabels(points) {
    const circles = points.map((p) => {
        const r = p.hl ? R + 3 : R;
        return { n: p.n, x0: p.x - r - 1, y0: p.y - r - 1, x1: p.x + r + 1, y1: p.y + r + 1 };
    });
    const placed = [];
    const out = new Map();
    const lanePts = points.filter((p) => p.lane);
    const laneX = lanePts.length ? Math.max(...lanePts.map((p) => p.x)) + R + 7 : undefined;
    const order = [...points].sort((a, c) => Number(!!c.hl) - Number(!!a.hl) || a.y - c.y || a.x - c.x);
    for (const p of order) {
        const fs = p.hl ? FS_HL : FS;
        const w = textW(p.label, fs, !!p.hl);
        const bounds = p.lane ? { x0: LANE0 + 3, y0: 2, x1: LANE1 - 3, y1: BOT - 2 } : { x0: X0 + 2, y0: 2, x1: X1 + 8, y1: BOT - 2 };
        let best = null;
        let bestScore = Infinity;
        for (const [i, c] of candidates(p.x, p.y, p.hl ? R + 3 : R, w, fs, p.lane ? laneX : undefined).entries()) {
            const b = c.box;
            const outside = Math.max(0, bounds.x0 - b.x0) + Math.max(0, b.x1 - bounds.x1) + Math.max(0, bounds.y0 - b.y0) + Math.max(0, b.y1 - bounds.y1);
            let hit = outside * 40;
            for (const cb of circles)
                if (cb.n !== p.n)
                    hit += overlap(b, cb);
            for (const lb of placed)
                hit += overlap(b, lb) * 2;
            const score = hit * 1000 + i;
            if (score < bestScore) {
                bestScore = score;
                best = c;
            }
        }
        if (best) {
            out.set(p.n, best);
            placed.push(best.box);
        }
    }
    return out;
}

/** Fee order against a score, server-rendered SVG with named points and a numbered legend */
export function ScatterChart({ b }) {
    const ticks = Array.from({ length: Math.floor(b.yMax / 2) + 1 }, (_, i) => i * 2);
    const lane = b.points.filter((p) => p.x === null);
    const laneY = lane.map((p) => yAt(p.y, b.yMax));
    const laneX = lanePlaces(laneY);
    const pos = new Map();
    b.points.forEach((p) => {
        if (p.x !== null)
            pos.set(p.n, { x: X0 + 16 + p.x * (X1 - X0 - 32), y: yAt(p.y, b.yMax) });
    });
    lane.forEach((p, i) => pos.set(p.n, { x: laneX[i], y: laneY[i] }));
    const labels = placeLabels(b.points.map((p) => ({ n: p.n, label: p.label, hl: p.hl, lane: p.x === null, ...pos.get(p.n) })));
    const order = [...b.points].sort((a, c) => Number(!!c.hl) - Number(!!a.hl) || c.y - a.y);

    return (<figure className="ar-scatter">
      <p className="ar-scatter-title">{b.title}</p>
      <div className="ar-scatter-plot">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${b.title}. ${order.map((p) => `${p.label}: ${p.y} out of ${b.yMax}`).join("; ")}`}>
          {ticks.map((t) => (<g key={t}>
              <line x1={X0} x2={LANE1} y1={yAt(t, b.yMax)} y2={yAt(t, b.yMax)} className="ar-sc-grid"/>
              <text x={X0 - 8} y={yAt(t, b.yMax) + 4} textAnchor="end" className="ar-sc-tick">
                {t}
              </text>
            </g>))}
          <rect x={LANE0} y={TOP - 14} width={LANE1 - LANE0} height={BOT - TOP + 14} rx={8} className="ar-sc-lane"/>
          <line x1={X0} x2={X1} y1={BOT} y2={BOT} className="ar-sc-axis"/>
          <text x={X0} y={BOT + 20} className="ar-sc-axl">
            Lower fee
          </text>
          <text x={X1} y={BOT + 20} textAnchor="end" className="ar-sc-axl">
            Higher fee
          </text>
          <text x={(X0 + X1) / 2} y={BOT + 36} textAnchor="middle" className="ar-sc-axn">
            {b.xLabel}
          </text>
          <text x={(LANE0 + LANE1) / 2} y={BOT + 20} textAnchor="middle" className="ar-sc-axl">
            Fee not published
          </text>
          <text x={12} y={(TOP + BOT) / 2} textAnchor="middle" transform={`rotate(-90 12 ${(TOP + BOT) / 2})`} className="ar-sc-axn">
            {b.yLabel}
          </text>
          {/* lane names sit in one column: a faint leader, drawn under the points, joins each name to its point */}
          {lane.map((p) => {
            const l = labels.get(p.n);
            const at = pos.get(p.n);
            return l && l.box.x0 - (at.x + R) > 4 ? <line key={`k${p.n}`} x1={at.x} y1={at.y} x2={l.box.x0 - 2} y2={(l.box.y0 + l.box.y1) / 2} className="ar-sc-lead"/> : null;
        })}
          {[...b.points]
            .sort((a, c) => Number(!!a.hl) - Number(!!c.hl))
            .map((p) => {
            const at = pos.get(p.n);
            return (<g key={p.n} className="ar-sc-pt" data-hl={p.hl || undefined}>
                  <circle cx={at.x} cy={at.y} r={p.hl ? R + 3 : R}/>
                  <text x={at.x} y={at.y + 4} textAnchor="middle">
                    {p.n}
                  </text>
                </g>);
        })}
          {b.points.map((p) => {
            const l = labels.get(p.n);
            return l ? (<text key={`l${p.n}`} x={l.x} y={l.y} textAnchor={l.anchor} className="ar-sc-name" data-hl={p.hl || undefined}>
                {p.label}
              </text>) : null;
        })}
        </svg>
      </div>
      <ol className="ar-scatter-key">
        {order.map((p) => (<li key={p.n} data-hl={p.hl || undefined}>
            <span aria-hidden>{p.n}</span>
            {p.label}
            <b>{p.y}</b>
          </li>))}
      </ol>
      {b.caption ? <figcaption dangerouslySetInnerHTML={{ __html: b.caption }}/> : null}
    </figure>);
}
