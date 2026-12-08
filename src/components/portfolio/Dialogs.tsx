import { useEffect, useRef } from "react";
import { certificates, cvPath, links } from "@/data/content";
import { ExtLink, useLang } from "./lang";

/** Opens and closes a native modal dialog from React state. */
function useModal(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return ref;
}

export function RecruiterDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, tr } = useLang();
  const r = tr.recruiter;
  const ref = useModal(open);
  return (
    <dialog
      ref={ref}
      id="recruiter"
      aria-labelledby="rc-title"
      onClose={onClose}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        // Backdrop clicks and in-page links both close the overview.
        if (target === ref.current || target.closest('a[href^="#"]')) ref.current?.close();
      }}
    >
      <div className="rc-head">
        <div>
          <div className="eyebrow">{r.eyebrow}</div>
          <h2 id="rc-title">{r.title}</h2>
          <p>{r.summary}</p>
        </div>
        <button
          className="x"
          type="button"
          aria-label={r.close}
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
      </div>
      <div className="rc-foot">
        <a className="btn solid" href={cvPath} download>
          {r.downloadCv} ↓
        </a>
        <a className="btn" href={`mailto:${links.email}`}>
          {links.email}
        </a>
        <a className="btn" href={links.phoneHref}>
          {links.phoneDisplay}
        </a>
        <ExtLink className="btn" href={links.github}>
          GitHub ↗
        </ExtLink>
        <ExtLink className="btn" href={links.linkedin}>
          LinkedIn ↗
        </ExtLink>
      </div>
      <div className="rc-body">
        <div className="rc-col">
          <div className="rc-block">
            <p className="lbl">{r.role}</p>
            <dl className="kv">
              {r.facts.map(([term, text]) => (
                <Fact key={term} term={term} text={text} />
              ))}
            </dl>
          </div>
          <div className="rc-block">
            <p className="lbl">{r.topTitle}</p>
            <ol className="rc-top3">
              {r.top.map((p) => (
                <li key={p.id}>
                  <div>
                    <b>{p.title}</b>
                    <p>{p.text}</p>
                    <p className="stack">
                      {p.stack.map((s) => (
                        <span key={s}>{s} </span>
                      ))}
                    </p>
                    <p className="l">
                      <a href={`#proj-${p.id}`}>{r.details} ↓</a>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rc-block">
            <p className="lbl">{r.alsoTitle}</p>
            <p className="rc-also">{r.also}</p>
          </div>
        </div>
        <div className="rc-col">
          <div className="rc-block">
            <p className="lbl">{r.stackTitle}</p>
            <dl className="kv">
              {r.stack.map(([term, text]) => (
                <Fact key={term} term={term} text={text} />
              ))}
            </dl>
          </div>
          <div className="rc-block">
            <p className="lbl">{r.certsTitle}</p>
            <ul className="rc-certs">
              {certificates.map((c) => (
                <li key={c.n}>
                  {c.title}
                  <span>{c.shortMonth[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Fact({ term, text }: { term: string; text: string }) {
  return (
    <>
      <dt>{term}</dt>
      <dd>{text}</dd>
    </>
  );
}

export function CertificateViewer({
  index,
  onChange,
}: {
  /** Position in the newest-first list, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const { lang, tr } = useLang();
  const ref = useModal(index !== null);
  const total = certificates.length;
  const c = certificates[index ?? 0]!;
  const go = (step: number) => onChange(((index ?? 0) + step + total) % total);
  return (
    <dialog
      ref={ref}
      id="lightbox"
      aria-labelledby="lb-title"
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div className="lb-top">
        <div className="eyebrow">{tr.certs.viewer}</div>
        <button
          className="x"
          type="button"
          aria-label={tr.certs.close}
          onClick={() => ref.current?.close()}
        >
          ×
        </button>
      </div>
      {index !== null && (
        <div className="lb-stage">
          <h3 id="lb-title">{c.title}</h3>
          <img
            id="lb-img"
            src={`/images/certificates/cert-${c.n}.webp`}
            alt={`${tr.certs.alt} ${c.title}`}
          />
          <p className="lb-line">
            {c.month[lang]} · 6.00 / 6.00 ·{" "}
            <ExtLink href={c.verifyUrl}>{tr.certs.verifyLong} ↗</ExtLink>
          </p>
          <div className="lb-nav">
            <button className="btn" type="button" onClick={() => go(-1)}>
              ← {tr.certs.previous}
            </button>
            <div className="meta">
              {index + 1} / {total}
            </div>
            <button className="btn" type="button" onClick={() => go(1)}>
              {tr.certs.next} →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
