import { Fragment, type ReactNode } from "react";
import {
  career,
  certificates,
  cvPath,
  digestCard,
  featured,
  lab,
  learning,
  links,
  makeCard,
  sections,
  type FeaturedProject,
  type JourneyItem,
  type LabProject,
  type SectionId,
} from "@/data/content";
import { FlowBox } from "./FlowBox";
import { ExtLink, useLang } from "./lang";
import { Topo } from "./Topo";

const pad = (n: number) => String(n).padStart(2, "0");

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: SectionId;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  const n = pad(sections.indexOf(id) + 1);
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="inner">
          <header className="sec-head reveal">
            <div className="eyebrow">
              <em>{n}</em>
              <span className="rule" />
              <span className="rule" />
              {eyebrow}
            </div>
            <h2 id={`${id}-h`}>{title}</h2>
            {intro && <p>{intro}</p>}
            <span className="ghost" aria-hidden="true">
              {n}
            </span>
          </header>
          {children}
        </div>
      </div>
    </section>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <p className="stack">
      {items.map((s) => (
        <span key={s}>{s} </span>
      ))}
    </p>
  );
}

export function Hero() {
  const { tr } = useLang();
  const h = tr.hero;
  return (
    <section className="hero" id="overview" aria-labelledby="overview-h">
      <div className="wrap">
        <div className="inner">
          <Topo set="hero" className="hero-topo" />
          <div className="eyebrow reveal">
            <span className="rule" />
            01 · {tr.nav.overview}
          </div>
          <h2 className="reveal" id="overview-h">
            {h.before}
            <mark>{h.mark}</mark>
            {h.after}
          </h2>
          <p className="sub reveal">{h.sub}</p>
          <div className="btn-row reveal">
            <a className="btn solid" href="#featured">
              {h.seeWork} →
            </a>
            <a className="btn" href={cvPath} download>
              {h.cvPdf} ↓
            </a>
          </div>
          <div className="proof reveal" role="list">
            {h.proof.map((p) => (
              <div key={p.value} role="listitem">
                <b>{p.value}</b>
                <span>{p.label}</span>
                <small>{p.note}</small>
              </div>
            ))}
          </div>
          <div className="skills reveal">
            <h3 className="lbl">{h.stackTitle}</h3>
            <dl className="kv">
              {h.stack.map(([term, text]) => (
                <Fragment key={term}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </Fragment>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Project({ p, index }: { p: FeaturedProject; index: number }) {
  const { lang, tr } = useLang();
  const hasLinks = p.colabUrl || p.liveUrl || p.githubUrl;
  return (
    <article className="project" id={`proj-${p.id}`}>
      <div className="p-head reveal">
        <div className="p-num">
          {pad(index + 1)}
          <sup>/{pad(featured.length)}</sup>
        </div>
        <div>
          <div className="p-kicker">{p.kicker[lang]}</div>
          <h3 className="p-title">{p.title}</h3>
          <p className="p-lead">{p.lead[lang]}</p>
        </div>
      </div>
      {p.flow && <FlowBox key={lang} id={p.flow} />}
      {p.shot && (
        <div className="media reveal">
          <figure className="f-desk">
            <div className="f-bar">{p.shot.host}</div>
            <img
              src={p.shot.src}
              alt={`${tr.screenshotOf} ${p.shot.host}`}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      )}
      <div className="p-body reveal">
        <div>
          <p className="lbl">{tr.built}</p>
          <ul className="built">
            {p.built[lang].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="p-split">
          <div>
            {p.chain ? (
              <>
                <p className="lbl">{tr.howItWorks}</p>
                <p className="flow">
                  {p.chain[lang].map((step, i) => (
                    <span key={step}>
                      {i > 0 && <i> → </i>}
                      {step}
                    </span>
                  ))}
                </p>
                {p.chainNote && <p className="how-note">{p.chainNote[lang]}</p>}
              </>
            ) : (
              <>
                <p className="lbl">{tr.runsAt}</p>
                <p className="how-note">{p.runsAt?.[lang]}</p>
              </>
            )}
          </div>
          <div>
            <p className="lbl">{tr.stack}</p>
            <Stack items={p.stack} />
            {hasLinks && (
              <div className="links spaced">
                {p.colabUrl && (
                  <ExtLink className="btn solid" href={p.colabUrl}>
                    {tr.openColab} ↗
                  </ExtLink>
                )}
                {p.liveUrl && (
                  <ExtLink className="btn solid" href={p.liveUrl}>
                    {tr.liveDemo} ↗
                  </ExtLink>
                )}
                {p.githubUrl && (
                  <ExtLink className="btn" href={p.githubUrl}>
                    {tr.viewCode} ↗
                  </ExtLink>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Featured() {
  const { tr } = useLang();
  return (
    <Section id="featured" {...tr.featured}>
      {featured.map((p, i) => (
        <Project key={p.id} p={p} index={i} />
      ))}
    </Section>
  );
}

function Card({ p }: { p: LabProject }) {
  const { lang, tr } = useLang();
  return (
    <article className="card reveal" id={`lab-${p.id}`}>
      <div className="thumb">
        <span className="url">{p.liveUrl ? new URL(p.liveUrl).host : tr.lab.noLiveHost}</span>
        <img
          className="d"
          src={p.image}
          alt={`${tr.screenshotOf} ${p.title}`}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="cbody">
        <div className="tagrow">
          <span className="tag">{tr.lab.tags[p.tag]}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.description[lang]}</p>
        <Stack items={p.stack} />
        {!p.liveUrl && <p className="note">{tr.lab.noLiveNote}</p>}
        <div className="links">
          {p.liveUrl && (
            <ExtLink className="btn solid" href={p.liveUrl}>
              {tr.liveDemo} ↗
            </ExtLink>
          )}
          <ExtLink className="btn" href={p.githubUrl}>
            {tr.viewCode} ↗
          </ExtLink>
        </div>
      </div>
    </article>
  );
}

export function Lab() {
  const { lang, tr } = useLang();
  return (
    <Section id="lab" eyebrow={tr.lab.eyebrow} title={tr.lab.title} intro={tr.lab.intro}>
      <div className="lab-grid" id="lab-grid">
        {lab.map((p) => (
          <Card key={p.id} p={p} />
        ))}
        <article className="card wide reveal" id="lab-digest">
          <div className="cbody">
            <div className="tagrow">
              <span className="tag">{tr.lab.tags.automation}</span>
            </div>
            <h3>{digestCard.title}</h3>
            <p>{digestCard.description[lang]}</p>
            <FlowBox key={lang} id="digest" />
            <Stack items={digestCard.stack} />
          </div>
        </article>
        <article className="card wide reveal" id="lab-make">
          <div className="cbody">
            <div className="tagrow">
              <span className="tag">{tr.lab.tags.automation}</span>
            </div>
            <h3>{makeCard.title}</h3>
            <p>{makeCard.description[lang]}</p>
            <FlowBox key={lang} id="make" />
            <Stack items={makeCard.stack} />
          </div>
        </article>
      </div>
      <p className="also">{tr.lab.also}</p>
    </Section>
  );
}

export function Certificates({ onOpen }: { onOpen: (index: number) => void }) {
  const { lang, tr } = useLang();
  const c = tr.certs;
  return (
    <Section id="certificates" eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
      <ul className="certlist">
        {certificates.map((item, i) => (
          <li key={item.n} className="reveal">
            <button
              className="cthumb"
              type="button"
              aria-label={`${c.enlarge} ${item.title}`}
              onClick={() => onOpen(i)}
            >
              <img
                src={`/images/certificates/cert-${item.n}-t.webp`}
                alt=""
                width={360}
                height={509}
                loading="lazy"
              />
            </button>
            <div>
              <h3>{item.title}</h3>
              <p className="cmeta">
                {item.month[lang]} · {item.mentionGrade && `${c.mention} · `}
                <b>{item.mentionGrade ?? "6.00"} / 6.00</b>
              </p>
              <p className="ctop">{item.topics[lang]}</p>
              <p className="clinks">
                <ExtLink href={item.verifyUrl}>{c.verify} ↗</ExtLink>
                {item.related && (
                  <a href={`#proj-${item.related.id}`}>
                    {c.related} {item.related.label}
                  </a>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function HowIWork() {
  const { tr } = useLang();
  return (
    <Section id="how" eyebrow={tr.how.eyebrow} title={tr.how.title}>
      <ol className="steps">
        {tr.how.steps.map((step, i) => (
          <li key={i} className="reveal">
            <div className="n">{pad(i + 1)}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Timeline({ title, hint, items }: { title: string; hint: string; items: JourneyItem[] }) {
  const { lang } = useLang();
  return (
    <div className="j-col reveal">
      <h3>
        {title}
        <span>{hint}</span>
      </h3>
      {items.map((j) => (
        <div key={j.title.en} className={j.now ? "j-item now" : "j-item"}>
          <div>
            <time>{j.years[lang]}</time>
            <b>{j.title[lang]}</b>
            <small>{j.note[lang]}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Journey() {
  const { tr } = useLang();
  const j = tr.journey;
  return (
    <Section id="journey" eyebrow={j.eyebrow} title={j.title} intro={j.intro}>
      <div className="journey">
        <Timeline title={j.career} hint={j.work} items={career} />
        <Timeline title={j.learning} hint={j.training} items={learning} />
      </div>
      <p className="j-note">{j.degrees}</p>
    </Section>
  );
}

export function Contact() {
  const { tr } = useLang();
  const c = tr.contact;
  return (
    <Section id="contact" eyebrow={c.eyebrow} title={c.title}>
      <p className="contact-intro">{c.intro}</p>
      <div className="eyebrow contact-label">{c.email}</div>
      <a className="mail" href={`mailto:${links.email}`}>
        {links.email}
      </a>
      <div className="contact-row">
        <div>
          <span>{c.phone}</span>
          <a href={links.phoneHref}>{links.phoneDisplay}</a>
        </div>
        <div>
          <span>GitHub</span>
          <ExtLink href={links.github}>github.com/s-badev ↗</ExtLink>
        </div>
        <div>
          <span>LinkedIn</span>
          <ExtLink href={links.linkedin}>stefan-badev ↗</ExtLink>
        </div>
        <div>
          <span>{c.cv}</span>
          <a href={cvPath} download>
            {c.cvLink} ↓
          </a>
        </div>
      </div>
      <footer>
        <span>{tr.footer}</span>
      </footer>
    </Section>
  );
}
