import { useEffect, useState } from "react";
import { cvPath, links, sections, type SectionId } from "@/data/content";
import { ExtLink, LangSwitch, useLang } from "./lang";
import { Topo } from "./Topo";

const PORTRAIT = "/images/stefan-badev.webp";
const num = (i: number) => String(i + 1).padStart(2, "0");

function useActiveSection() {
  const [active, setActive] = useState<SectionId>("overview");
  useEffect(() => {
    const spy = () => {
      const line = window.innerHeight * 0.35;
      let current: SectionId = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    spy();
    window.addEventListener("scroll", spy, { passive: true });
    window.addEventListener("resize", spy);
    return () => {
      window.removeEventListener("scroll", spy);
      window.removeEventListener("resize", spy);
    };
  }, []);
  return active;
}

export function Sidebar({ onRecruiter }: { onRecruiter: () => void }) {
  const { tr } = useLang();
  const active = useActiveSection();
  return (
    <aside className="side" aria-label={tr.profileNav}>
      <Topo set="side" className="topo" />
      <div className="loc">{tr.available}</div>
      <div className="id">
        <h1>
          {tr.firstName}
          <br />
          {tr.lastName}
        </h1>
        <img src={PORTRAIT} alt={tr.portraitAlt} width={160} height={201} />
      </div>
      <p className="role">{tr.role}</p>
      <p className="tags">{tr.positioning}</p>
      <p className="blurb">{tr.statement}</p>
      <div className="btn-row">
        <a className="btn paper" href="#featured">
          {tr.viewWork} →
        </a>
        <a className="btn on-navy" href={cvPath} download>
          {tr.downloadCv}
        </a>
        <button className="btn gold" type="button" onClick={onRecruiter}>
          {tr.recruiterMode} <span className="tag">{tr.seconds}</span>
        </button>
      </div>
      <nav aria-label={tr.sectionsNav}>
        {sections.map((id, i) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : undefined}
            aria-current={active === id ? "true" : undefined}
          >
            <i>{num(i)}</i>
            <b />
            {tr.nav[id]}
          </a>
        ))}
      </nav>
      <div className="foot">
        <LangSwitch />
        <span>
          <ExtLink href={links.github}>GitHub ↗</ExtLink>
          <ExtLink href={links.linkedin}>LinkedIn ↗</ExtLink>
        </span>
      </div>
    </aside>
  );
}

/** Sticky bar and intro panel for screens below 1024px. */
export function MobileHeader({ onRecruiter }: { onRecruiter: () => void }) {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="topbar">
        <div className="topbar-row">
          <div className="who">
            {tr.firstName} {tr.lastName}
            <small>{tr.shortRole}</small>
          </div>
          <button className="tb-btn gold" type="button" onClick={onRecruiter}>
            {tr.recruiterShort}
          </button>
          <button
            className="tb-btn"
            type="button"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
              <path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {tr.menu}
          </button>
        </div>
        <nav
          className={open ? "menu-panel open" : "menu-panel"}
          id="menu-panel"
          aria-label={tr.sectionsNav}
        >
          {sections.map((id, i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              <span>{num(i)}</span>
              {tr.nav[id]}
            </a>
          ))}
          <LangSwitch />
        </nav>
      </header>
      <div className="intro-m">
        <Topo set="intro" className="topo" />
        <div className="eyebrow on-dark">{tr.available}</div>
        <div className="top">
          <h1>
            {tr.firstName}
            <br />
            {tr.lastName}
          </h1>
          <img src={PORTRAIT} alt={tr.portraitAlt} width={104} height={130} />
        </div>
        <p className="role">{tr.role}</p>
        <p className="tags">{tr.positioning}</p>
        <div className="btn-row">
          <a className="btn paper" href="#featured">
            {tr.viewWork} ↓
          </a>
          <a className="btn on-navy" href={cvPath} download>
            {tr.downloadCv}
          </a>
          <LangSwitch />
        </div>
      </div>
    </>
  );
}
