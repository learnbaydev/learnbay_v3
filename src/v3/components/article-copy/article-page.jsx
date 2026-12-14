import { responsive, thumb } from "./responsive";
import { ArrowUpRight, BadgeCheck, Check, ChevronDown, Clock3, MonitorPlay } from "@/v3/components/icons";
import { DemoDialogButton } from "./lead/skill-gap-cta";
import { DEMO_FORM, SIDEBAR_FORM } from "@/v3/content/articles/pilot/blog-forms";
import { DemoForm } from "./lead/demo-form";
import { FloatingActions } from "@/v3/components/site/floating-actions";
import { AutoPopupProgram } from "@/v3/components/site/counselling-provider";
import { RevealHeads } from "@/v3/components/home/reveal-heads";
import { FaqTabs } from "@/v3/components/v9/faq";
import { FormPhotoSplit } from "@/v3/components/v9/contact";
import { CtaCounsel, Dot } from "@/v3/components/v9/cta";
import { formatDate } from "@/v3/components/resources/bits";
import { blogPosts } from "@/v3/content/blogs";
import { resourcesMeta } from "@/v3/content/resources";
import { ratings } from "@/v3/content/company/reviews";
import { ArticleBody } from "./blocks";
import { articleJsonLd, breadcrumbJsonLd, crumbName, ld } from "./json-ld";
import { programFor, relatedCoursePrograms } from "./programs";
import { ReadingProgress, TocRail } from "./toc";
const day = (iso) => iso.slice(0, 10);
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const readLabel = (r) => (r ? `${r.replace(/\s*(minutes?|mins?)\b\.?/i, "").trim()} min read` : null);
/** the reviewer's name, linked to their profile for SEO/E-E-A-T but styled as plain text (client, 9 Dec 2026) */
function ReviewerName({ r }) {
    return r.url ? (<a href={r.url} className="ar-quiet" target="_blank" rel="nofollow noopener noreferrer">
      {r.name}
    </a>) : (<>{r.name}</>);
}

/** a person's round avatar: their real photo when we have one, else their initials */
function Avatar({ name, photo, initials: ini }) {
    if (photo)
        return (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={name} width={96} height={96} decoding="async" className="ar-avatar object-cover"/>);
    return (<span className="ar-avatar" aria-hidden>
      {ini ?? initials(name)}
    </span>);
}

const initials = (name) => name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** H2s for the contents list. Inline-FAQ question H2s are folded under the FAQ heading. */
function tocItems(a) {
    const items = [];
    let inFaq = false;
    for (const b of a.blocks) {
        if (b.type !== "h2")
            continue;
        if (a.faq?.inline && b.id === a.faq.id) {
            items.push({ id: b.id, text: b.toc ?? b.text });
            inFaq = true;
            continue;
        }
        if (inFaq && b.text.endsWith("?"))
            continue;
        inFaq = false;
        items.push({ id: b.id, text: b.toc ?? b.text });
    }
    if (a.faq && !a.faq.inline && a.faq.items.length)
        items.push({ id: a.faq.id, text: a.faq.toc ?? a.faq.heading });
    return items;
}

/** Three related posts from the blog index: the live "related" list first, then the live "next" post, then the same topic. */
function relatedPosts(a, self) {
    const bySlug = new Map(blogPosts.map((p) => [p.slug, p]));
    const out = [];
    const add = (s) => {
        const p = s ? bySlug.get(s) : undefined;
        if (p && p.slug !== a.slug && !out.includes(p))
            out.push(p);
    };
    a.related.forEach(add);
    add(a.next);
    blogPosts.filter((p) => self && p.filter === self.filter).forEach((p) => add(p.slug));
    blogPosts.forEach((p) => add(p.slug));
    return out.slice(0, 3);
}

function Hero({ a, post }) {
    const kicker = a.eyebrow ?? post?.category ?? "Learnbay Blog";
    const dek = a.standfirst ?? post?.excerpt ?? a.description;
    const pub = day(a.published);
    const mod = day(a.modified);
    const read = readLabel(a.readTime);
    // published / updated / read time, shared by both byline layouts
    const metaLine = (<span className="ar-byline-meta">
      {mod !== pub ? (<>
          <span>
            Published <time dateTime={a.published}>{formatDate(pub)}</time>
          </span>
          <span>
            Updated <time dateTime={a.modified}>{formatDate(mod)}</time>
          </span>
        </>) : (<span>
          Published <time dateTime={a.published}>{formatDate(pub)}</time>
        </span>)}
      {read ? (<span>
          <Clock3 aria-hidden strokeWidth={2}/>
          {read}
        </span>) : null}
    </span>);
    const hl = a.h1Highlight && a.h1.includes(a.h1Highlight) ? a.h1Highlight : null;
    const [before, after] = hl ? [a.h1.slice(0, a.h1.indexOf(hl)), a.h1.slice(a.h1.indexOf(hl) + hl.length)] : [a.h1, ""];
    return (<header className="v9-panel ar-hero">
      <div className="v9-wrap arc-hero">
        <nav aria-label="Breadcrumb" className="ar-crumbs">
          <ol>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/blogs">Blogs</a>
            </li>
            <li aria-current="page">{crumbName(a)}</li>
          </ol>
        </nav>
        <div className="ar-hero-text">
          {a.kicker ? (<p className="ar-kicker">
              <a href={a.kicker.href} className="arc-kicker">
                {a.kicker.label}
              </a>
            </p>) : (<p className="ar-kicker">
            {post ? (<span className="rs-cat" data-f={post.filter}>
                {a.category ?? post.category}
              </span>) : null}
            {kicker !== (a.category ?? post?.category) ? <span>{kicker}</span> : null}
          </p>)}
          <h1 id="ar-h1" className="ar-h1">
            {before}
            {hl ? <span>{hl}</span> : null}
            {after}
          </h1>
          <p className="ar-dek">{dek}</p>
          {a.reviewer ? (
        // two short credits side by side (writer, reviewer); the full bios sit at the end of the article
        <div className="ar-byline ar-byline--duo">
              <span className="ar-credit">
                <Avatar name={a.author.name} photo={a.author.photo} initials={a.author.initials}/>
                <span className="ar-credit-text">
                  <small>Written by</small>
                  {a.author.url ? (<a href={a.author.url} rel="author">
                      {a.author.name}
                    </a>) : (<b>{a.author.name}</b>)}
                </span>
              </span>
              <span className="ar-credit">
                <Avatar name={a.reviewer.name} photo={a.reviewer.photo} initials={a.reviewer.initials}/>
                <span className="ar-credit-text">
                  <small>Reviewed by</small>
                  <b>
                    <ReviewerName r={a.reviewer}/>, {a.reviewer.jobTitle}
                  </b>
                </span>
              </span>
              {metaLine}
            </div>) : (<div className="ar-byline">
              <Avatar name={a.author.name} photo={a.author.photo} initials={a.author.initials}/>
              <span className="ar-byline-who">
                <span>
                  By{" "}
                  {a.author.url ? (<a href={a.author.url} rel="author">
                      {a.author.name}
                    </a>) : (<b>{a.author.name}</b>)}
                </span>
                {a.author.bio ? <small>{a.author.bio}</small> : null}
              </span>
              {metaLine}
            </div>)}
          {a.jump?.length ? (<nav aria-label="Jump to a section" className="arc-jump">
              <span>Jump to</span>
              <ul>
                {a.jump.map((j) => (<li key={j.href}>
                    <a href={j.href}>{j.label}</a>
                  </li>))}
              </ul>
            </nav>) : null}
          {a.disclosure ? <p className="arc-disclosure">{a.disclosure}</p> : null}
        </div>
        {/* desktop: the cover and a demo card beside the text. Phones: neither (the cover is a 1px source
            here and shows after the honest overview; the sticky demo bar does the card's job) */}
        <div className="arc-hero-aside">
          <figure className="ar-cover arc-cover-desk">
            <picture>
              <source media="(max-width: 767.98px)" srcSet={BLANK}/>
              <img src={a.cover.src} alt={a.cover.alt} width={a.cover.width} height={a.cover.height} fetchpriority="high" decoding="async" {...responsive(a.cover.src, "(min-width: 1024px) 34rem, 100vw")}/>
            </picture>
            {a.caption ? <figcaption>{a.caption}</figcaption> : null}
          </figure>
          <div className="arc-hero-card">
            <p className="arc-hero-card-title">{a.leads?.heroTitle ?? `Not sure which of these ${a.leads?.compared ?? 10} fits you?`}</p>
            <p className="arc-hero-card-text">Get the fees, EMI and batch dates for Learnbay’s program on one short call.</p>
            <DemoDialogButton label="Book Live Demo Session" form={{ ...DEMO_FORM, ...(a.leads ? { program: a.leads.program, ...(a.leads.noMode ? { noMode: 1 } : {}) } : {}), title: "Book a Live Demo Session", perks: undefined, lead: "A counsellor calls you with the fees, batch dates and a demo slot.", formLocation: "blog_hero" }} className="arc-btn"/>
          </div>
        </div>
        {a.facts?.length ? (<dl className="ar-facts arc-facts">
            {a.facts.map((f) => (<div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
                {f.href ? <a href={f.href} className="arc-fact-link" aria-label={`${f.value} ${f.label}: go to the section`}/> : null}
              </div>))}
          </dl>) : null}
      </div>
    </header>);
}
const RATED = (() => {
    const r = ratings.platforms.filter((p) => p.rating).map((p) => `${p.rating} on ${p.name}`);
    return r.length > 1 ? `${r.slice(0, -1).join(", ")} and ${r[r.length - 1]}` : r.join("");
})();
function FaqSection({ a }) {
    const faq = a.faq;
    return (<section className="v9-panel ar-faq" aria-labelledby={faq.id}>
      <div className="v9-wrap v9-pad ar-faq-grid">
        <div className="ar-faq-head" data-reveal-head>
          <p className="v9-tag">{faq.items.length} questions</p>
          <h2 id={faq.id} className="v9-h2">
            {faq.heading}
          </h2>
          <div className="ar-faq-card">
            <p>Still deciding? A counsellor can answer the question this article didn’t.</p>
            {/* third-party ratings (E-E-A-T, 10 Dec 2026 final audit), the same platform scores the city pages show */}
            <p className="ar-faq-rated">Learners rate Learnbay {RATED}.</p>
            <CtaCounsel size="sm">Ask a counsellor</CtaCounsel>
          </div>
        </div>
        <FaqTabs idPrefix="ar-faq" groups={[{ id: "all", label: faq.heading, items: faq.items }]}/>
      </div>
    </section>);
}

function RelatedCourses() {
    return (<section className="v9-panel" aria-labelledby="ar-courses">
      <div className="v9-wrap v9-pad">
        <div className="rs-head" data-reveal-head>
          <div>
            <span className="v9-tag">{resourcesMeta.programsKicker}</span>
            <h2 id="ar-courses" className="v9-h2">
              Related Courses
            </h2>
          </div>
          <a className="v9-ghost" href={resourcesMeta.allPrograms}>
            All programs →
          </a>
        </div>
        <ul className="rs-progs">
          {relatedCoursePrograms.map((p) => (<li key={p.href} style={{ display: "flex" }}>
              <a href={p.href} className="rs-prog" style={{ flex: 1 }}>
                <div className="rs-prog-top" style={{ background: p.tile }}>
                  <div className="rs-prog-badges">
                    <span>Live cohort</span>
                    <span>
                      <BadgeCheck aria-hidden style={{ width: "0.875rem", height: "0.875rem" }}/>
                      IBM &amp; Microsoft certified
                    </span>
                  </div>
                  <h3>{p.title}</h3>
                </div>
                <div className="rs-prog-body">
                  <p className="rs-prog-aud">{p.audience}</p>
                  <ul>
                    {p.points.map((pt) => (<li key={pt}>
                        <Check aria-hidden strokeWidth={2.5}/>
                        {pt}
                      </li>))}
                  </ul>
                  <div className="rs-prog-foot">
                    <span>
                      View program
                      <small style={{ display: "block" }}>{p.meta}</small>
                    </span>
                    <Dot />
                  </div>
                </div>
              </a>
            </li>))}
        </ul>
      </div>
    </section>);
}

function RelatedArticles({ posts }) {
    return (<section className="v9-panel" aria-labelledby="ar-next">
      <div className="v9-wrap v9-pad">
        <div className="rs-head" data-reveal-head>
          <div>
            <span className="v9-tag">Keep reading</span>
            <h2 id="ar-next" className="v9-h2">
              Read our next article
            </h2>
          </div>
          <a className="v9-ghost" href="/blogs">
            All guides →
          </a>
        </div>
        <ul className="rs-grid">
          {posts.map((p) => (<li key={p.slug}>
              <a href={`/blogs/${p.slug}`} className="rs-card">
                <div className="rs-card-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image.replace("&#x27;", "%27")} {...thumb(p.image.replace("&#x27;", "%27"))} alt={p.alt || p.title} width={640} height={360} loading="lazy" decoding="async"/>
                </div>
                <div className="rs-card-body">
                  <div className="rs-meta">
                    <span className="rs-cat" data-f={p.filter}>
                      {p.category}
                    </span>
                    {p.read ? <span>{p.read} read</span> : null}
                    <span aria-hidden>·</span>
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt.trim()}</p>
                  <span className="rs-read">
                    Read the guide
                    <span className="rs-go" aria-hidden>
                      <ArrowUpRight strokeWidth={2.25}/>
                    </span>
                  </span>
                </div>
              </a>
            </li>))}
        </ul>
      </div>
    </section>);
}

function CounselSection({ a, p }) {
    const title = a.finalCta?.title ?? resourcesMeta.counsellorH2;
    const text = a.finalCta?.text ?? resourcesMeta.counsellorBody;
    return (<section id="counselling" className="v9-panel ar-counsel scroll-mt-24" aria-labelledby="ar-counsel-h">
      <div className="v9-wrap v9-pad">
        <div className="ar-counsel-head" data-reveal-head>
          <p className="v9-tag">{resourcesMeta.counsellorKicker}</p>
          <h2 id="ar-counsel-h" className="v9-h2">
            {title}
          </h2>
          <p className="v9-lede">{text}</p>
        </div>
        <FormPhotoSplit program={p.interest} source={`blog:${a.slug}`}/>
      </div>
    </section>);
}

/** /blogs/<slug>: hero, three-column reading layout (contents, body, program), FAQ, related, counselling. */
/** The Bangalore AI blog working copy (-1): the live article plus city-page links and lead blocks, and a mobile sticky demo bar. */
export function ArticleCopyPage({ a }) {
    const post = blogPosts.find((p) => p.slug === a.slug);
    const program = programFor(a);
    const toc = tocItems(a);
    const related = relatedPosts(a, post);
    const showFaq = !!a.faq && !a.faq.inline && a.faq.items.length > 0;

    return (<div className="v9 rs ar">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(articleJsonLd(a))}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(breadcrumbJsonLd(a))}/>
      <ReadingProgress />
      <div id="main">
        <Hero a={a} post={post}/>
        <div className="v9-panel ar-main">
          <div className="v9-wrap ar-grid">
            <aside className="ar-left">{toc.length > 1 ? <TocRail items={toc}/> : null}</aside>
            <article className="ar-article" data-article-body aria-labelledby="ar-h1">
              {toc.length > 1 ? (<details className="ar-toc-m">
                  <summary>
                    <span>
                      In this article <small>{toc.length} sections</small>
                    </span>
                    <ChevronDown aria-hidden strokeWidth={2}/>
                  </summary>
                  <ol>
                    {toc.map((t, i) => (<li key={t.id}>
                        <a href={`#${t.id}`}>
                          <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                          {t.text}
                        </a>
                      </li>))}
                  </ol>
                </details>) : null}
              <AutoPopupProgram program={program.interest}/>
              <ArticleBody blocks={a.blocks} ctx={{ interest: program.interest, programTitle: program.title, slug: a.slug, leads: a.leads }}/>
              <footer className="ar-author">
                <Avatar name={a.author.name} photo={a.author.photo} initials={a.author.initials}/>
                <p>
                  <span className="ar-eyebrow">Written by</span>
                  {a.author.url ? <a href={a.author.url}>{a.author.name}</a> : <b>{a.author.name}</b>}
                  {a.author.bio || a.author.jobTitle ? (<small>{[a.author.jobTitle, a.author.bio].filter(Boolean).join(". ")}</small>) : null}
                </p>
              </footer>
              {a.reviewer ? (<footer className="ar-author">
                  <Avatar name={a.reviewer.name} photo={a.reviewer.photo} initials={a.reviewer.initials}/>
                  <p>
                    <span className="ar-eyebrow">Reviewed by</span>
                    <b>
                      <ReviewerName r={a.reviewer}/>
                    </b>
                    <small>
                      {a.reviewer.jobTitle}. {a.reviewer.bio}
                    </small>
                  </p>
                </footer>) : null}
            </article>
            {/* desktop: a sticky demo form instead of the program card (phones get the sticky demo bar) */}
            <aside className="ar-right" aria-labelledby="arc-side-title">
              <div className="ar-sticky arc-side">
                <p className="arc-side-strip">
                  <MonitorPlay aria-hidden strokeWidth={2}/>
                  Live demo · Online or classroom
                </p>
                <div className="arc-side-body">
                  <p id="arc-side-title" className="arc-side-title">
                    Book a Live Demo Session
                  </p>
                  <p className="arc-side-sub">Get the fees, EMI and batch dates on one call.</p>
                  <DemoForm f={a.leads ? { ...SIDEBAR_FORM, program: a.leads.program } : SIDEBAR_FORM} note={[]} source={`blog:${a.slug}`}/>
                </div>
              </div>
            </aside>
          </div>
        </div>
        {showFaq ? <FaqSection a={a}/> : null}
        {a.layout === "v1" ? <RelatedCourses /> : null}
        <RelatedArticles posts={related}/>
        <CounselSection a={a} p={program}/>
      </div>
      {/* learnbay_v3: the WhatsApp button on every page (client, 3 Dec 2026), the same launcher as the city pages */}
      <FloatingActions sticky={{ label: "Book Live Demo Session" }} whatsapp="https://api.whatsapp.com/send/?phone=%2B916366841343&text&type=phone_number&app_absent=0"/>
      <RevealHeads />
    </div>);
}
