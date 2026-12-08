import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CertificateViewer } from "@/components/portfolio/Dialogs";
import { LangContext } from "@/components/portfolio/lang";
import { MobileHeader, Sidebar } from "@/components/portfolio/Navigation";
import {
  Certificates,
  Contact,
  Featured,
  Hero,
  HowIWork,
  Journey,
  Lab,
} from "@/components/portfolio/Sections";
import { certificates, t, type Lang } from "@/data/content";

const SITE = "https://stefan-badev-portfolio.netlify.app/";
const TITLE = "Stefan Badev | Junior AI & Automation Developer";
const DESC =
  "Junior AI & Automation Developer focused on LLM integrations, RAG, AI agents, workflow automation and full-stack development.";
const OG_IMAGE = `${SITE}og.png`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#13293d" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: SITE },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE }],
  }),
  component: Index,
});

/** Fades blocks in as they scroll into view; everything stays visible without JavaScript. */
function useReveal(lang: Lang) {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>(".reveal")];
    const show = (el: Element) => el.setAttribute("data-in", "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(show);
      return;
    }
    // Mark what is already on screen first, so nothing flashes when hiding starts.
    items.filter((el) => el.getBoundingClientRect().top < window.innerHeight).forEach(show);
    document.documentElement.classList.add("js");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);
}

function Index() {
  const [lang, setLangState] = useState<Lang>("en");
  const [certificate, setCertificate] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "bg" || saved === "en") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };

  // Shareable links: #cert-1 … #cert-10.
  useEffect(() => {
    const open = () => {
      const match = /^#cert-(\d+)$/.exec(window.location.hash);
      const index = match ? Number(match[1]) - 1 : -1;
      if (index >= 0 && index < certificates.length) setCertificate(index);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  useReveal(lang);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <a className="skip" href="#featured">
        {t[lang].skip}
      </a>
      <div className="shell">
        <Sidebar />
        <MobileHeader />
        <main id="content">
          <Hero />
          <Featured />
          <Lab />
          <Certificates onOpen={setCertificate} />
          <HowIWork />
          <Journey />
          <Contact />
        </main>
      </div>
      <CertificateViewer index={certificate} onChange={setCertificate} />
    </LangContext.Provider>
  );
}
