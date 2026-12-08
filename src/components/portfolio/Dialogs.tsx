import { useEffect, useRef } from "react";
import { certificates } from "@/data/content";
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
        <div className="eyebrow">{c.mentionGrade ? tr.certs.viewerMention : tr.certs.viewer}</div>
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
            {c.month[lang]} · {c.mentionGrade ?? "6.00"} / 6.00 ·{" "}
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
