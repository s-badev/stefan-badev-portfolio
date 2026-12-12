# 💼 Stefan Badev — AI, Automation & Full-Stack Portfolio

**Live site:** https://stefan-badev-portfolio.netlify.app/

[![Explore the projects](https://img.shields.io/badge/Portfolio-13%20Projects-183858?style=for-the-badge)](#-project-showcase)
[![English CV](https://img.shields.io/badge/CV-English%20PDF-9E772A?style=for-the-badge)](public/cv/stefan-badev-cv-en.pdf)

[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start-FF4154)](https://tanstack.com/start)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![BG / EN](https://img.shields.io/badge/Interface-BG%20%2F%20EN-145E75)](#-highlights)

> **Стефан Бадев · AI интеграции, автоматизации и full-stack разработка.** Двуезично портфолио с 13 проекта: RAG асистент за PDF документи, многоагентен workflow с човешки преглед, n8n и Make автоматизации, уеб приложения и 9 AI сертификата от SoftUni.

**Stefan Badev’s portfolio** shows five featured projects and eight smaller builds across AI integrations, workflow automation and web development, plus nine verifiable SoftUni AI certificates. Where available, projects link to source code, Google Colab notebooks and live demos.

---

## 🖼️ Screenshots

| Overview | More builds |
| --- | --- |
| ![Desktop overview with the profile sidebar, headline and key figures](docs/screenshots/portfolio-desktop.webp) | ![More builds section with project cards](docs/screenshots/projects-desktop.webp) |

### Mobile views

![Bulgarian mobile views of the portfolio overview, featured projects and more builds](docs/screenshots/mobile-gallery.webp)

---

## ✨ Highlights

- **Five featured projects** and **eight more builds** with stacks and links.
- **Run workflow demos** for five projects: simulated walkthroughs with sample data, with no AI calls.
- **Stack and languages** in one block under the key figures.
- **Nine certificates and one honorable mention** with an enlarged view and verification links (`/#cert-1` … `/#cert-10`).
- **English and Bulgarian** content. The language switch remembers the choice in the browser.
- **Desktop sidebar and mobile menu** with an active section indicator on desktop.

## 🧩 Project Showcase

| Project | What it demonstrates | Links |
| --- | --- | --- |
| **PDF AI Assistant** | Document ingestion, OpenAI embeddings, ChromaDB retrieval and grounded answers | [Code](https://github.com/s-badev/pdf-ai-assistant-rag) |
| **AI Career Project Strategist** | A stateful LangGraph workflow with career analysis, project design and human review | [Code](https://github.com/s-badev/ai-career-project-strategist-langgraph) |
| **Daily Quote Image** | An n8n workflow with Gemini text and images, Slack delivery and manual posting | — |
| **Chefo’s Recipes** | A recipe platform with Next.js, Expo, PostgreSQL and role-based access | [Code](https://github.com/s-badev/chefos-recipes-fullstack) · [Demo](https://chefos-recipes.netlify.app) |
| **Na Peykata** | A Bulgarian web app with illustrated characters, voting and quote cards | [Code](https://github.com/s-badev/na-peykata) · [Demo](https://na-peykata.netlify.app/) |
| **Bulgaria through the Year** | A WebGL2 living photograph of Sofia that follows time, season and weather | [Code](https://github.com/s-badev/bulgaria-through-the-year) · [Demo](https://bulgaria-through-the-year.vercel.app) |
| **Chefo Books** | An illustrated book library with a page-flip reader | [Code](https://github.com/s-badev/chefo-books) · [Demo](https://chefo-book.netlify.app) |
| **Chefo — Visual Worlds** | A bilingual photography and AI visual story portfolio | [Code](https://github.com/s-badev/chefo-visual-worlds) · [Demo](https://chefo-visual-worlds.vercel.app) |
| **Sunny Beach & Beyond** | A bilingual coastal travel guide with a map and route builder | [Code](https://github.com/s-badev/sunny-beach-beyond) |
| **BookBuddy** | A personal reading tracker with progress and browser storage | [Code](https://github.com/s-badev/BookBuddy) · [Demo](https://bookbuddy-bg.netlify.app/index.html?demo=1) |
| **Oracul** | A Bulgarian tarot and crystals almanac | [Code](https://github.com/s-badev/oracul-taro) · [Demo](https://oracul-taro.lovable.app/) |
| **Weekly Slack Digest** | A scheduled n8n workflow that turns a week of Slack bot reports into an AI-summarised A4 PDF | — |
| **AI Email Automation — Make** | Email processing with OpenAI, Google Sheets logging and notifications | [Workflow](src/assets/make-workflow.webp) |

Two Zapier coursework automations are mentioned on the page: [inbox alerts](src/assets/zapier-inbox-workflow.webp) and a [product chatbot](src/assets/zapier-vitamin-workflow.webp).

---

## 🧭 Portfolio Sections

| Section | Page anchor | Contents |
| --- | --- | --- |
| Overview | `/#overview` | Headline and key figures |
| Featured | `/#featured` | Five case studies |
| More builds | `/#lab` | Smaller projects and the n8n digest and Make automations |
| Certificates | `/#certificates` | SoftUni AI certificates |
| How I Work | `/#how` | Plan, build with AI, review and test |
| Journey | `/#journey` | Career and learning timelines |
| Contact | `/#contact` | Contact details, profiles and CV |

---

## 🏗️ Architecture

The portfolio uses one server-rendered TanStack Start route. The project entries, section labels and career timeline live in a shared TypeScript data file. Project links open their own repositories, notebooks and demos. The portfolio itself renders the case studies.

| Path | Responsibility |
| --- | --- |
| [`src/routes/index.tsx`](src/routes/index.tsx) | Page composition, language state and page metadata |
| [`src/components/portfolio/`](src/components/portfolio) | Navigation, sections, workflow demos and dialogs |
| [`src/data/content.ts`](src/data/content.ts) | Projects, certificates, timelines, demo steps and translations |
| [`src/routes/__root.tsx`](src/routes/__root.tsx) | HTML shell, shared metadata and error views |
| [`src/server.ts`](src/server.ts) | Server entry and fallback page for rendering errors |
| [`src/styles.css`](src/styles.css) | Design tokens, components and responsive styles |
| [`public/`](public) | CV, portrait, project screenshots, certificates and share image |

## 🧰 Technology Stack

| Layer | Technology |
| --- | --- |
| Application | React 19, TanStack Start, TanStack Router |
| Language and build | TypeScript 5, Vite 8 |
| Styling | Plain CSS design system (Tailwind CSS 4 for error views), IBM Plex Sans and Mono |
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

1. Open `/` and jump from the desktop sidebar to Featured, More builds and Certificates.
2. Switch to **BG**, reload and check that Bulgarian stays selected.
3. Run a workflow demo and enlarge a certificate.
4. On mobile, check the menu and that content appears in a single column.

---

## 👤 Project Information

| Field | Value |
| --- | --- |
| Author | Stefan Badev |
| Focus | LLM integrations, RAG, AI agents, workflow automation and full-stack development |
| GitHub | [@s-badev](https://github.com/s-badev) |
| LinkedIn | [Stefan Badev](https://www.linkedin.com/in/stefan-badev-788460158/) |
| CV | [English PDF](public/cv/stefan-badev-cv-en.pdf) |
