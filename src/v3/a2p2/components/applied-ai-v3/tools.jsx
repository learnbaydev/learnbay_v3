import { ToolCards } from "@/v3/a2p2/components/program-2027/tool-cards";
/** The brochure's tools by term, in the module programs' tool cards (components/program-2027/tool-cards.tsx). Its copy keeps the
 *  term in the line under the name: "Term 1: one prompt, compared across models". */
export function LogoTools({ copy: c }) {
    return (<ToolCards tag="Tools you will work with" title={c.title} lede={c.lede} groups={c.groups.map((g) => {
            const [, step, use] = g.use.match(/^(Term \d+): (.+)$/) ?? [];
            if (!step)
                throw new Error(`Applied AI tools: no term in "${g.use}"`);
            return { step, title: g.label, use: use.charAt(0).toUpperCase() + use.slice(1), items: g.items.map((t) => t.name) };
        })}/>);
}
