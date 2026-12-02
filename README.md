# 💼 Stefan Badev — AI, Automation & Full-Stack Portfolio

[![Explore the projects](https://img.shields.io/badge/Portfolio-8%20Projects-183858?style=for-the-badge)](#-project-showcase)
[![English CV](https://img.shields.io/badge/CV-English%20PDF-9E772A?style=for-the-badge)](public/cv/stefan-badev-cv-en.pdf)

[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start-FF4154)](https://tanstack.com/start)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![BG / EN](https://img.shields.io/badge/Interface-BG%20%2F%20EN-145E75)](#-highlights)

> **Стефан Бадев · AI интеграции, автоматизации и full-stack разработка.** Двуезично портфолио с осем проекта. В него има RAG асистент за PDF документи, многоагентен workflow с човешки преглед, автоматизации с Make и Zapier и три уеб приложения.

**Stefan Badev’s portfolio** covers eight projects across AI integrations, workflow automation and web development. The case studies explain the problem, how each project works and which tools it uses. Where available, they link to source code, Google Colab notebooks, live demos or workflow screenshots.

---

## 🖼️ Screenshots

| Desktop portfolio | Automation case study |
| --- | --- |
| ![Desktop portfolio with a profile sidebar and the PDF AI Assistant case study](docs/screenshots/portfolio-desktop.webp) | ![Automation Work section showing the Make email workflow](docs/screenshots/automation-desktop.webp) |

<p align="center">
  <img src="docs/screenshots/portfolio-mobile-bg.webp" alt="Bulgarian portfolio on a mobile screen" width="260" /><br />
  <sub>Mobile portfolio in Bulgarian</sub>
</p>

---

## ✨ Highlights

- **Eight projects** with problem statements, workflows, technologies and supporting links or screenshots.
- **English and Bulgarian** content on the same page. The language switch remembers the choice in the browser.
- **Desktop sidebar and mobile layout** with anchor navigation and an active section indicator on desktop.
- **English CV** available to preview or download as a PDF.

## 🧩 Project Showcase

| Project | What it demonstrates | Links |
| --- | --- | --- |
| **PDF AI Assistant** | Document ingestion, OpenAI embeddings, ChromaDB retrieval and answers grounded in PDF content | [Code](https://github.com/s-badev/pdf-ai-assistant-rag) |
| **AI Career Project Strategist** | A stateful LangGraph workflow with career analysis, project design and human review | [Code](https://github.com/s-badev/ai-career-project-strategist-langgraph) |
| **AI Email Automation — Make** | Email processing with OpenAI, structured logging in Google Sheets and notifications in Discord and Telegram | [Workflow](src/assets/make-workflow.webp) |
| **Zapier Inbox Alert Bot** | Gmail-triggered alerts and spreadsheet logging with Zapier | [Workflow](src/assets/zapier-inbox-workflow.webp) |
| **Zapier Vitamin Consultant Chatbot** | A product knowledge base and lead capture using Zapier Tables and Google Sheets | [Workflow](src/assets/zapier-vitamin-workflow.webp) |
| **Chefo’s Recipes** | A recipe platform with Next.js, Expo, PostgreSQL and role-based access | [Code](https://github.com/s-badev/chefos-recipes-fullstack) · [Demo](https://chefos-recipes.netlify.app) |
| **FreshBox** | A demo shop with product search, a cart, checkout and product administration backed by Supabase | [Code](https://github.com/s-badev/FreshBox) · [Demo](https://freshbox-bg.netlify.app) |
| **BookBuddy** | A personal reading tracker with a library, progress and browser storage | [Code](https://github.com/s-badev/BookBuddy) · [Demo](https://bookbuddy-bg.netlify.app/) |

---

## 🧭 Portfolio Sections

| Section | Page anchor | Contents |
| --- | --- | --- |
| AI Projects | `/#ai` | RAG and LangGraph case studies with code and Colab notebooks |
| Web Projects | `/#web` | Recipe platform, demo shop and reading tracker |
| Automation Work | `/#automation` | Make and Zapier workflows with screenshots |
| How I Work | `/#how` | Approach to building, testing and documenting projects |
| Journey | `/#journey` | Professional background and transition into AI development |
| CV | `/#cv` | English CV preview and download |
| Contact | `/#contact` | Contact details and professional profiles |

---

## 🏗️ Architecture

The portfolio uses one server-rendered TanStack Start route. The project entries, section labels and career timeline live in a shared TypeScript data file. Project links open their own repositories, notebooks and demos. The portfolio itself renders the case studies.

| Path | Responsibility |
| --- | --- |
| [`src/routes/index.tsx`](src/routes/index.tsx) | Portfolio layout, sections, language switch and page metadata |
| [`src/data/content.ts`](src/data/content.ts) | Project entries, translations, CV metadata and timeline |
| [`src/routes/__root.tsx`](src/routes/__root.tsx) | HTML shell, shared metadata and error views |
| [`src/server.ts`](src/server.ts) | Server entry and fallback page for rendering errors |
| [`src/styles.css`](src/styles.css) | Design tokens, typography and responsive styles |
| [`public/cv/`](public/cv) and [`src/assets/`](src/assets) | English CV PDF and workflow images |

## 🧰 Technology Stack

| Layer | Technology |
| --- | --- |
| Application | React 19, TanStack Start, TanStack Router |
| Language and build | TypeScript 5, Vite 8 |
| Styling | Tailwind CSS 4, IBM Plex Sans and IBM Plex Mono |
| Server build | Nitro via the Lovable Vite configuration |
| Tooling | Bun lockfile, ESLint, Prettier, Vitest |

---

## 💻 Local Development

Use Node.js 24 LTS and Bun.

```bash
git clone https://github.com/s-badev/stefan-badev-portfolio.git
cd stefan-badev-portfolio
bun install --frozen-lockfile
npm run dev
```

Open the local URL printed by Vite.

```bash
npm run build       # client and server bundles
npm run test        # verifies that / matches the portfolio route
```

The project is connected to Lovable. The [Lovable editor](https://lovable.dev/projects/d08090dc-8216-4d43-a884-90da803e53d2) is available to project collaborators. See [routing conventions](src/routes/README.md) before adding a route.

## 🧪 Quick Test Guide

1. Open `/` and jump from the desktop sidebar to AI Projects, Web Projects and Automation Work.
2. Switch to **БГ**, reload and check that Bulgarian stays selected.
3. Open an AI case study’s code or Colab link and preview or download the English CV.
4. On mobile, check that the profile and case studies appear in a single column.

---

## 👤 Project Information

| Field | Value |
| --- | --- |
| Author | Stefan Badev |
| Focus | LLM integrations, RAG, AI agents, workflow automation and full-stack development |
| GitHub | [@s-badev](https://github.com/s-badev) |
| LinkedIn | [Stefan Badev](https://www.linkedin.com/in/stefan-badev-788460158/) |
| CV | [English PDF](public/cv/stefan-badev-cv-en.pdf) |
