import { createContext, useContext, type ReactNode } from "react";
import { t, type Lang } from "@/data/content";

export const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  return { lang, setLang, tr: t[lang] };
}

export function LangSwitch() {
  const { lang, setLang, tr } = useLang();
  return (
    <span className="lang" role="group" aria-label={tr.language}>
      {(["en", "bg"] as const).map((l, i) => (
        <span key={l}>
          {i > 0 && <span aria-hidden="true">/ </span>}
          <button type="button" onClick={() => setLang(l)} aria-pressed={lang === l}>
            {l === "en" ? "EN" : "BG"}
          </button>
        </span>
      ))}
    </span>
  );
}

export function ExtLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const { tr } = useLang();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {tr.newTab}</span>
    </a>
  );
}
