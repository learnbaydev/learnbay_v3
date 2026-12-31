import { responsive } from "./responsive";
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, CircleCheck, CircleX, Download, FileText, Layers, MapPin, Target, TrendingUp, Wallet } from "@/v3/components/icons";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { CtaCounsel, Dot } from "@/v3/components/v9/cta";
import { LiteYouTube } from "./lite-youtube";
import { ScatterChart } from "@/v3/components/article/scatter-chart";
import { DemoDialogButton } from "./lead/skill-gap-cta";
import { SkillGapMeter } from "@/v3/components/location/skill-gap-meter";
import { AI_ROI_FORM, COMPARE_FORM, DEMO_FORM, EMI_FORM, SKILL_GAP_FORM } from "@/v3/content/articles/pilot/blog-forms";
import { DemoForm } from "./lead/demo-form";

const H = ({ html, as: Tag = "div", className }) => (<Tag className={className} dangerouslySetInnerHTML={{ __html: html }}/>);

/** a lead form, asked about the article's own program (the GenAI defaults when the article sets none) */
const forProgram = (f, ctx) => ctx.leads ? { ...f, program: ctx.leads.program, ...(ctx.leads.noMode ? { noMode: 1 } : {}) } : f;
/** the salary & ROI form, worded for the article's program */
function roiForm(ctx) {
    const r = ctx.leads?.roi;
    if (!r)
        return AI_ROI_FORM;
    return { ...forProgram(AI_ROI_FORM, ctx), submit: r.submit, intent: r.intent, formLocation: r.formLocation, done: { ...AI_ROI_FORM.done, body: r.doneBody } };
}

/** One body block. All copy is live; CTAs that opened a popup on live open the shared counselling dialog. */
function BlockView({ b, ctx, first }) {
    switch (b.type) {
        case "h2":
            return (<h2 id={b.id} className="ar-h2" data-first={first || undefined}>
          {b.text}
        </h2>);
        case "h3":
            return (<h3 id={b.id} className="ar-h3">
          {b.text}
        </h3>);
        case "h4":
            return <h4 className="ar-h4">{b.text}</h4>;
        case "p":
            return <H as="p" html={b.html}/>;
        case "ul":
            return (<ul className="ar-ul">
          {b.items.map((it, i) => (<H key={i} as="li" html={it}/>))}
        </ul>);
        case "ol":
            return (<ol className="ar-ol" start={b.start}>
          {b.items.map((it, i) => (<H key={i} as="li" html={it}/>))}
        </ol>);
        case "table": {
            // 5+ columns (or 4 with 5+ rows): on phones each row becomes a card, cells labelled by their column
            // (see .ar-table[data-cards]); long card lists show 3 cards and a "Show all" toggle, all rows stay in the HTML
            const cards = b.head.length >= 5 || (b.head.length === 4 && b.rows.length > 4);
            const more = cards && b.rows.length > 4;
            return (<figure className="ar-table" data-cols={Math.min(8, Math.max(b.head.length, b.rows[0]?.length ?? 0))} data-cards={cards || undefined} data-more={more || undefined}>
          <div className="ar-table-scroll" tabIndex={0} role="region" aria-label={b.caption ? strip(b.caption) : (b.head.length ? `Table: ${strip(b.head[0])}, ${strip(b.head[1] ?? "")}` : "Table")}>
            <table>
              {b.head.length ? (<thead>
                  <tr>
                    {b.head.map((c, i) => (<th key={i} scope="col" dangerouslySetInnerHTML={{ __html: c }}/>))}
                  </tr>
                </thead>) : null}
              <tbody>
                {b.rows.map((r, i) => (<tr key={i} data-hl={b.highlight?.includes(i) || undefined}>
                    {r.map((c, j) => (<td key={j} data-label={b.head[j] ? strip(b.head[j]) : undefined} dangerouslySetInnerHTML={{ __html: c }}/>))}
                  </tr>))}
              </tbody>
            </table>
          </div>
          {more ? (<label className="arc-more">
              <input type="checkbox" className="arc-more-cb"/>
              <span className="arc-more-closed">Show all {b.rows.length}</span>
              <span className="arc-more-open">Show fewer</span>
            </label>) : null}
          {b.caption ? (b.caption.includes("<a ") ? <figcaption dangerouslySetInnerHTML={{ __html: b.caption }}/> : <figcaption>{b.caption}</figcaption>) : null}
        </figure>);
        }
        case "chips":
            return (<nav className="arc-chips" aria-label={b.label}>
          <p className="arc-chips-label">{b.label}</p>
          <ul>
            {b.items.map((c) => (<li key={c.href}>
                <a href={c.href}>{c.label}</a>
              </li>))}
          </ul>
        </nav>);
        case "linkPanel":
            // related guides and courses (internal links, same tab, dofollow); the label is not a heading
            return (<aside className="arc-links" aria-label={b.label}>
          <p className="arc-links-label">{b.label}</p>
          {b.rows.filter((r) => r.items.length).map((r) => (<nav key={r.title} className="arc-links-row" aria-label={r.title}>
              <p className="arc-links-title">{r.title}</p>
              <ul>
                {r.items.map((l) => (<li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>))}
              </ul>
            </nav>))}
        </aside>);
        case "img":
            return (<figure className="ar-fig">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" decoding="async" {...responsive(b.src)}/>
          {b.caption ? <figcaption>{b.caption}</figcaption> : null}
        </figure>);
        case "quote":
            return <H as="div" className="ar-quote" html={b.html}/>;
        case "hr":
            return <hr className="ar-hr"/>;
        case "video":
            return <LiteYouTube id={b.id} title={b.title} caption={b.caption}/>;
        case "callout":
            return (<aside className="ar-callout">
          {b.title ? <p className="ar-eyebrow">{b.title}</p> : null}
          <H html={b.html}/>
        </aside>);
        case "note":
            return <H as="div" className="ar-note" html={b.html}/>;
        case "takeaways":
            return (<aside className="ar-takeaways" aria-label={b.title}>
          <p className="ar-eyebrow">{b.title}</p>
          <ol>
            {b.items.map((it, i) => (<li key={i}>
                <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <H as="span" html={it}/>
              </li>))}
          </ol>
        </aside>);
        case "checklist":
            return (<ul className="ar-check" data-cols={b.twoCol ? 2 : 1}>
          {b.items.map((it, i) => (<li key={i} data-cross={it.cross || undefined}>
              {it.cross ? <CircleX aria-hidden strokeWidth={2}/> : <CircleCheck aria-hidden strokeWidth={2}/>}
              <span>
                {it.title ? <strong>{it.title} </strong> : null}
                <span dangerouslySetInnerHTML={{ __html: it.html }}/>
              </span>
            </li>))}
        </ul>);
        case "verdict":
            return (<div className="ar-verdict" data-n={b.cells.length}>
          {b.cells.map((c, i) => (<div key={i} data-tone={c.tone}>
              <p className="ar-eyebrow">{c.label}</p>
              <H as="p" html={c.html}/>
            </div>))}
        </div>);
        case "spec":
            return (<dl className="ar-spec">
          {b.items.map((it, i) => (<div key={i}>
              <dt>{it.k}</dt>
              <dd>{it.v}</dd>
            </div>))}
        </dl>);
        case "stats":
            return (<div className="ar-stats" data-cols={b.cols}>
          {b.items.map((s, i) => (<div key={i}>
              <p className="ar-stat-v">{s.value}</p>
              <H as="p" html={s.text}/>
              {s.source ? <H as="p" className="ar-stat-src" html={s.source}/> : null}
            </div>))}
        </div>);
        case "bars":
            return (<div className="ar-bars" data-mixed={b.items.some((r) => r.hl) || undefined}>
          {b.items.map((r, i) => (<div key={i} data-hl={r.hl || undefined}>
              <p>
                <span>{r.label}</span>
                <b>{r.value}</b>
              </p>
              <div role="img" aria-label={`${r.label}: ${r.value}`}>
                <span style={{ transform: `scaleX(${Math.max(0.02, r.pct / 100)})` }}/>
              </div>
            </div>))}
        </div>);
        case "scatter":
            return <ScatterChart b={b}/>;
        case "glossary":
            return (<dl className="ar-gloss">
          {b.items.map((g, i) => (<div key={i}>
              <dt>{g.term}</dt>
              <H as="dd" html={g.html}/>
            </div>))}
        </dl>);
        case "lineup":
            return (<div className="ar-lineup">
          {b.pills.length ? (<p className="ar-lineup-pills">
              {b.pills.map((p) => (<span key={p}>{p}</span>))}
            </p>) : null}
          <ul>
            {b.cards.map((c) => (<li key={c.href}>
                <a href={c.href} className="ar-lcard">
                  <span className="ar-lcard-top" style={{ ["--acc"]: c.accent ?? "#1f4fe0" }}>
                    <span className="ar-lcard-cohort">{c.cohort}</span>
                    <span className="ar-lcard-name">{c.name}</span>
                    <span className="ar-lcard-cert">{c.certified}</span>
                  </span>
                  <span className="ar-lcard-body">
                    <span className="ar-lcard-meta">{c.meta}</span>
                    <span className="ar-lcard-pitch">{c.pitch}</span>
                    {c.points.length ? (<span className="ar-lcard-points">
                        {c.points.map((pt) => (<span key={pt}>
                            <Check aria-hidden strokeWidth={2.5}/>
                            {pt}
                          </span>))}
                      </span>) : null}
                    <span className="ar-lcard-cta">
                      {c.cta}
                      <ArrowUpRight aria-hidden strokeWidth={2.25}/>
                    </span>
                  </span>
                </a>
              </li>))}
          </ul>
          {b.stats.length ? (<dl className="ar-lineup-stats">
              {b.stats.map((s) => (<div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>))}
            </dl>) : null}
        </div>);
        case "topPick":
            return (<aside className="ar-pick arc-pick" aria-label={b.badge}>
          <div className="arc-pick-top">
            <p className="arc-pick-badge">{b.badge}</p>
            {b.rating ? (<p className="arc-pick-rating">
                <span aria-hidden>★</span>
                {b.rating}
              </p>) : null}
          </div>
          <p className="ar-pick-title">{b.title}</p>
          {b.html ? <H as="p" className="ar-pick-text" html={b.html}/> : null}
          {b.points.length ? (<ul className="arc-pick-points">
              {b.points.map((p) => (<li key={p}>
                  <Check aria-hidden strokeWidth={2.75}/>
                  {p}
                </li>))}
            </ul>) : null}
          <div className="arc-pick-actions">
            {b.primary ? (<DemoDialogButton label={b.primary} form={{ ...forProgram(DEMO_FORM, ctx), title: "Book a Live Demo Session", perks: undefined, lead: "A counsellor calls you with the fees, batch dates and a demo slot.", formLocation: "blog_toppick" }} className="arc-btn"/>) : null}
            {b.secondary ? (<a href={b.secondary.href} className="arc-ghost">
                {b.secondary.label}
                <ArrowRight aria-hidden strokeWidth={2.25}/>
              </a>) : null}
            {b.download ? (<CounsellingButton intent="brochure" program={ctx.interest} programTitle={ctx.programTitle} className="arc-ghost arc-ghost--dl">
                <Download aria-hidden strokeWidth={2.25}/>
                {b.download}
              </CounsellingButton>) : null}
          </div>
        </aside>);
        case "band":
            return (<aside className="ar-band" aria-label={b.label}>
          <p className="ar-band-label">{b.label}</p>
          <p className="ar-band-title">
            {b.title}
            {b.accent ? <span> {b.accent}</span> : null}
          </p>
          {b.text ? <p className="ar-band-text">{b.text}</p> : null}
          {b.tags.length ? (<ul className="ar-band-tags">
              {b.tags.map((t) => (<li key={t}>{t}</li>))}
            </ul>) : null}
          {b.stats.length ? (<dl className="ar-band-stats">
              {b.stats.map((s) => (<div key={s.value + s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>))}
            </dl>) : null}
          <div className="ar-actions">
            {b.links.map((l) => (<a key={l.href} href={l.href} className="v9-cta v9-cta--sm ar-cta-light">
                {l.label}
                <Dot />
              </a>))}
            {b.buttons.map((t) => (<CtaCounsel key={t} size="sm" className="ar-cta-ghost" program={ctx.interest} programTitle={b.title}>
                {t}
              </CtaCounsel>))}
          </div>
        </aside>);
        case "strip":
            return (<aside className="ar-strip">
          <span className="ar-strip-ico" aria-hidden>
            <Layers strokeWidth={2}/>
          </span>
          <div>
            <p className="ar-strip-title">{b.title}</p>
            <p>{b.text}</p>
          </div>
          <CtaCounsel size="sm" program={ctx.interest}>
            {b.cta}
          </CtaCounsel>
        </aside>);
        /* lead blocks (Bangalore AI blog copy): the same skill-gap and demo forms as the city page,
           tagged blog_skillgap / blog_demo so blog leads are counted on their own */
        case "mobileCover":
            return (<figure className="ar-fig arc-mcover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* phones only, near the top: not lazy (it can be the mobile LCP) */}
          <img src={b.src} alt={b.alt} width={b.width} height={b.height} decoding="async" {...responsive(b.src, "100vw")}/>
        </figure>);
        case "overview":
            return (<aside className="arc-ov" aria-labelledby="arc-ov-title">
          <div className="arc-ov-head">
            <p id="arc-ov-title" className="arc-ov-title">
              {b.title}
            </p>
            <p className="arc-ov-sub">{b.sub}</p>
          </div>
          <div className="arc-ov-feat">
            <div className="arc-ov-feat-top">
              <span className="arc-ov-badge">
                {b.featured.need}
              </span>
              <span className="arc-ov-rank">#1 in this guide</span>
            </div>
            <a href={b.featured.href} className="arc-ov-feat-name">
              {b.featured.name}
            </a>
            <p className="arc-ov-feat-why">{b.featured.why}</p>
            <ul className="arc-ov-facts">
              {b.featured.facts.map((f) => (<li key={f}>
                  <Check aria-hidden strokeWidth={2.75}/>
                  {f}
                </li>))}
            </ul>
            {b.featured.logos.length ? (<div className="arc-ov-logos">
              <span>In collaboration with</span>
              <ul>
                {b.featured.logos.map((l) => (<li key={l.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" decoding="async"/>
                  </li>))}
              </ul>
            </div>) : null}
            <div className="arc-ov-feat-cta">
              <DemoDialogButton label={b.featured.cta} form={{ ...forProgram(DEMO_FORM, ctx), title: "Book a Live Demo Session", perks: undefined, lead: "A counsellor calls you with the fees, batch dates and a demo slot.", formLocation: "blog_overview" }} className="arc-btn"/>
              <a href={b.featured.href} className="arc-ov-more">
                Read the full review
                <ArrowRight aria-hidden strokeWidth={2.25}/>
              </a>
            </div>
          </div>
          <p className="arc-ov-label arc-ov-label--alt">Also worth a look</p>
          <ol className="arc-ov-picks">
            {b.picks.map((p) => (<li key={p.name}>
                <span className="arc-ov-need">{p.need}</span>
                <a href={p.href} className="arc-ov-name">
                  {p.name}
                  <ArrowRight aria-hidden strokeWidth={2.25}/>
                </a>
                <span className="arc-ov-why">{p.why}</span>
              </li>))}
          </ol>
          <p className="arc-ov-label">What we found</p>
          <ul className="arc-ov-found">
            {b.found.map((f) => (<li key={f}>
                <Check aria-hidden strokeWidth={2.75}/>
                {f}
              </li>))}
          </ul>
          <H as="p" className="arc-ov-foot" html={b.foot}/>
        </aside>);
        case "roiForm":
            return (
            // the title is a <p>, not a heading, so the article's heading outline stays exactly as live
            <aside className="arc-roi" aria-labelledby="arc-roi-title">
          <div className="arc-roi-hook">
            <p className="arc-roi-eyebrow">
              <TrendingUp aria-hidden strokeWidth={2.25}/>
              {b.eyebrow}
            </p>
            <p id="arc-roi-title" className="arc-roi-title">
              {b.title}
            </p>
            <dl className="arc-roi-stats">
              {b.stats.map((s) => (<div key={s.value}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>))}
            </dl>
            <p className="arc-roi-src">
              Source: <a href={b.source.href}>{b.source.text}</a>
            </p>
          </div>
          <div className="arc-roi-form">
            <div className="arc-roi-fhead">
              <span aria-hidden className="arc-roi-fico">
                <FileText strokeWidth={2}/>
              </span>
              <div>
                <p className="arc-roi-ftitle">{ctx.leads?.roi.title ?? "Get your salary band & course ROI"}</p>
                <p className="arc-roi-fsub">A counsellor calls you back</p>
              </div>
            </div>
            <DemoForm f={roiForm(ctx)} note={[]} source={`blog:${ctx.slug}`}/>
          </div>
        </aside>);
        case "skillGapCta":
            return (<aside className="arc-lead arc-lead--gap">
          <div aria-hidden className="arc-lead-meter">
            <SkillGapMeter />
          </div>
          <div className="arc-lead-text">
            <p className="arc-lead-title">{b.title}</p>
            <p>{b.text}</p>
          </div>
          <DemoDialogButton label={b.cta} form={{ ...forProgram(SKILL_GAP_FORM, ctx), formLocation: b.formLocation ?? "blog_skillgap" }} className="arc-btn"/>
        </aside>);
        case "demoCta":
            return (<aside className="arc-lead" data-lead={b.lead}>
          <span aria-hidden className="arc-lead-ico">
            {b.lead === "compare" ? <Target strokeWidth={2}/> : b.lead === "emi" ? <Wallet strokeWidth={2}/> : <CalendarCheck strokeWidth={2}/>}
          </span>
          <div className="arc-lead-text">
            <p className="arc-lead-title">{b.title}</p>
            <p>{b.text}</p>
            {b.points?.length ? (<ul className="arc-city-points">
                {b.points.map((p) => (<li key={p}>
                    <Check aria-hidden strokeWidth={2.5}/>
                    {p}
                  </li>))}
              </ul>) : null}
          </div>
          <DemoDialogButton label={b.cta} form={b.lead === "compare"
                    ? forProgram(COMPARE_FORM, ctx)
                    : b.lead === "emi"
                        ? { ...forProgram(EMI_FORM, ctx), ...(ctx.leads ? { lead: ctx.leads.emiLead } : {}) }
                        : { ...forProgram(DEMO_FORM, ctx), title: "Book a Live Demo Session", perks: undefined, lead: "A counsellor calls you with the fees, batch dates and a demo slot.", formLocation: b.formLocation ?? "blog_demo" }} className="arc-btn"/>
        </aside>);
        case "cityCta":
            return (<aside className="arc-city">
          <span aria-hidden className="arc-lead-ico">
            <MapPin strokeWidth={2}/>
          </span>
          <div className="arc-lead-text">
            <p className="arc-lead-title">{b.title}</p>
            <p>{b.text}</p>
            {b.points.length ? (<ul className="arc-city-points">
                {b.points.map((p) => (<li key={p}>
                    <Check aria-hidden strokeWidth={2.5}/>
                    {p}
                  </li>))}
              </ul>) : null}
          </div>
          <a href={b.href} className="arc-btn arc-btn--ghost">
            {b.cta}
            <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 rotate-45"/>
          </a>
        </aside>);
        case "report":
            return (<aside className="ar-report">
          <span className="ar-report-ico" aria-hidden>
            <FileText strokeWidth={1.75}/>
            <b>{b.kind}</b>
          </span>
          <div>
            <p className="ar-strip-title">{b.title}</p>
            <p>{b.text}</p>
          </div>
          <CtaCounsel size="sm" intent="brochure" program={ctx.interest} programTitle={ctx.programTitle}>
            {b.cta}
          </CtaCounsel>
        </aside>);
    }
}

function strip(html) {
    return html.replace(/<[^>]+>/g, "").trim();
}

export function ArticleBody({ blocks, ctx }) {
    return (<div className="ar-prose">
      {blocks.map((b, i) => (<BlockView key={i} b={b} ctx={ctx} first={i === 0}/>))}
    </div>);
}
