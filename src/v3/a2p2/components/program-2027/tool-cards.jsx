import { asset } from "@/v3/a2p2/lib/asset";
import { BarChart3, Bot, Database, Mic, Network, Table2, Users, Volume2, Wrench } from "@/v3/a2p2/components/icons";
import { SectionHead } from "@/v3/a2p2/components/v9/cta";
import { logoOf } from "@/v3/a2p2/components/program-2027/marks";
/** the brochures' kinds of tool that are not one product, so they have no logo */
const KINDS = [
    [/agent/i, Bot],
    [/CRM/, Users],
    [/spreadsheet/i, Table2],
    [/dashboard/i, BarChart3],
    [/^Speech-to-text/i, Mic],
    [/^Text-to-speech/i, Volume2],
    [/^SQL$/, Database],
    [/^REST APIs$/, Network],
];
/** laptops, 12 columns: two cards a row, the one with more tools wider; five groups end in a row of three */
function spans(n) {
    if (n.length < 2)
        return n.map(() => 12);
    if (n.length === 3)
        return [1, 2, 3].every((x) => n.includes(x)) ? n.map((x) => x + 2) : [4, 4, 4];
    const [a, b] = n;
    return [...(a === b ? [6, 6] : a < b ? [5, 7] : [7, 5]), ...spans(n.slice(2))];
}
/**
 * The brochure's tools, module by module (client, 31 Dec 2026: "make this tool section looks more better ... apply the tools
 * from the brochures"): a card per module in a soft shade of its own, as the Why cards above, and every tool on a white tile
 * with its real logo large and its name under it. Styles: ./tool-cards.css
 */
export function ToolCards({ tag, title, lede, groups }) {
    const wide = spans(groups.map((g) => g.items.length));
    return (<section aria-labelledby="tools-title" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <SectionHead id="tools-title" tag={tag} title={title} lede={lede}/>
        <ul className="ptc mt-8">
          {groups.map((g, i) => (<li key={g.title} className="ptc-card" style={{ "--span": wide[i] }}>
              <div className="ptc-head">
                <h3>{g.title}</h3>
                <span>{g.step}</span>
              </div>
              <p>{g.use}</p>
              <ul aria-label={`${g.step} tools`} className="ptc-tools">
                {g.items.map((t) => {
                const logo = logoOf(t);
                const Icon = KINDS.find(([re]) => re.test(t))?.[1] ?? Wrench;
                return (<li key={t}>
                      {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(`/images/tools/${logo}`)} alt="" width={36} height={36} loading="lazy" decoding="async"/>) : (<Icon aria-hidden strokeWidth={1.7}/>)}
                      <span>{t}</span>
                    </li>);
            })}
              </ul>
            </li>))}
        </ul>
      </div>
    </section>);
}
