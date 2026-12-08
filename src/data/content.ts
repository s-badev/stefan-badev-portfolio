export type Lang = "en" | "bg";
export type Localized = { en: string; bg: string };
type LocalizedList = { en: string[]; bg: string[] };

const same = (s: string): Localized => ({ en: s, bg: s });

export const links = {
  github: "https://github.com/s-badev",
  linkedin: "https://www.linkedin.com/in/stefan-badev-788460158/",
  email: "stefan.badev@yahoo.com",
  phoneDisplay: "+359 884 56 66 06",
  phoneHref: "tel:+359884566606",
};

export const cvPath = "/cv/stefan-badev-cv-en.pdf";

export const sections = [
  "overview",
  "featured",
  "lab",
  "certificates",
  "how",
  "journey",
  "contact",
] as const;
export type SectionId = (typeof sections)[number];

export type FlowId = "pdf" | "career" | "n8n" | "make";

/* ---------- featured projects ---------- */
export type FeaturedProject = {
  id: string;
  title: string;
  kicker: Localized;
  lead: Localized;
  built: LocalizedList;
  stack: string[];
  flow?: FlowId;
  shot?: { src: string; host: string };
  /** "Where it runs" text for projects without a screenshot. */
  runsAt?: Localized;
  /** Step chain for projects without a simulated walkthrough. */
  chain?: LocalizedList;
  chainNote?: Localized;
  colabUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
};

const colabNote: Localized = {
  en: "Interactive Google Colab notebook. An OpenAI API key is required to run it.",
  bg: "Интерактивен Google Colab notebook. За изпълнение е нужен OpenAI API ключ.",
};

export const featured: FeaturedProject[] = [
  {
    id: "pdf-ai-assistant",
    title: "PDF AI Assistant",
    kicker: { en: "RAG-based document question answering", bg: "Отговори по документи с RAG" },
    lead: {
      en: "An assistant that searches PDF documents and answers from the retrieved text, not only from the model's general knowledge.",
      bg: "Асистент, който търси в PDF документи и отговаря от извлечения текст, а не само от общите знания на модела.",
    },
    built: {
      en: [
        "PDF extraction and chunking pipeline",
        "OpenAI embeddings stored in ChromaDB",
        "Similarity retrieval with LLM-generated answers grounded in retrieved context",
        "Multimodal output: text, generated image and audio",
      ],
      bg: [
        "Pipeline за извличане и разделяне (chunking) на PDF текст",
        "OpenAI embeddings, съхранени в ChromaDB",
        "Similarity retrieval и LLM отговори, обосновани с извлечения контекст",
        "Мултимодален изход: текст, генерирано изображение и аудио",
      ],
    },
    stack: [
      "Python",
      "OpenAI API",
      "text-embedding-3-small",
      "ChromaDB",
      "pypdf",
      "gpt-5-nano",
      "gpt-image-1",
      "gpt-4o-mini-tts",
    ],
    flow: "pdf",
    runsAt: colabNote,
    colabUrl:
      "https://colab.research.google.com/drive/1cnDF9h9InMKB7IlpydNnti5adjn1Mnfi?usp=sharing",
    githubUrl: "https://github.com/s-badev/pdf-ai-assistant-rag",
  },
  {
    id: "career-strategist",
    title: "AI Career Project Strategist",
    kicker: { en: "Multi-agent AI workflow", bg: "Мулти-агентен AI workflow" },
    lead: {
      en: "A multi-stage AI workflow that turns career and project input into structured project recommendations, with human review.",
      bg: "Многоетапен AI workflow, който превръща информация за кариера и проекти в структурирани препоръки, с човешки преглед.",
    },
    built: {
      en: [
        "Stateful LangGraph workflow with Career Analyst, Project Architect and Reviewer stages",
        "Human-in-the-loop review before the final response",
        "Structured final output with workflow memory / checkpointing",
      ],
      bg: [
        "Stateful LangGraph workflow с етапи Career Analyst, Project Architect и Reviewer",
        "Human-in-the-loop преглед преди финалния отговор",
        "Структуриран финален резултат с памет / checkpointing на workflow-а",
      ],
    },
    stack: ["Python", "LangGraph", "LangChain", "OpenAI API"],
    flow: "career",
    runsAt: colabNote,
    colabUrl:
      "https://colab.research.google.com/github/s-badev/ai-career-project-strategist-langgraph/blob/main/AI_Career_Project_Strategist_LangGraph_v2.ipynb",
    githubUrl: "https://github.com/s-badev/ai-career-project-strategist-langgraph",
  },
  {
    id: "n8n",
    title: "Daily Quote Image",
    kicker: { en: "n8n automation with LLM steps", bg: "n8n автоматизация с LLM стъпки" },
    lead: {
      en: "A content workflow where the model writes and paints, n8n sets the lettering, and a person decides what gets posted.",
      bg: "Workflow за съдържание: моделът пише и рисува, n8n поставя надписа, а човек решава какво да се публикува.",
    },
    built: {
      en: [
        "A schedule trigger set to 14:00 Europe/Sofia, plus a manual trigger for testing",
        "Gemini writes a short thought and paints one of ten dusk and night scenes",
        "Edit Image steps add the Cyrillic text, so the model never draws the letters",
        "4:5 and 9:16 versions go to Slack; posting is done by hand",
      ],
      bg: [
        "Schedule trigger за 14:00 Europe/Sofia и ръчен trigger за тестове",
        "Gemini пише кратка мисъл и рисува една от десет вечерни и нощни сцени",
        "Edit Image стъпките добавят кирилския текст, така че моделът не рисува букви",
        "Версии 4:5 и 9:16 отиват в Slack; публикуването е ръчно",
      ],
    },
    stack: ["n8n", "Gemini API", "JavaScript (Code nodes)", "Edit Image", "Slack API"],
    flow: "n8n",
    runsAt: {
      en: "A personal 30-node workflow in n8n, built AI-assisted. No public link.",
      bg: "Личен workflow с 30 възела в n8n, изграден с помощта на AI. Без публичен линк.",
    },
  },
  {
    id: "chefos-recipes",
    title: "Chefo's Recipes",
    kicker: { en: "Full-stack recipe platform", bg: "Full-stack платформа за рецепти" },
    lead: {
      en: "A full-stack recipe platform with shared web and mobile architecture, persistent data and role-based access.",
      bg: "Full-stack платформа за рецепти със споделена web и mobile архитектура, постоянни данни и достъп според ролята.",
    },
    built: {
      en: [
        "Next.js web app and Expo / React Native client with shared TypeScript types",
        "Separate database package on Neon PostgreSQL with Drizzle ORM and API routes",
        "Role-based access, favourites and responsive recipe browsing",
      ],
      bg: [
        "Next.js уеб приложение и Expo / React Native клиент със споделени TypeScript типове",
        "Отделен database пакет с Neon PostgreSQL, Drizzle ORM и API routes",
        "Достъп според ролята, любими и responsive разглеждане на рецепти",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Expo",
      "Drizzle ORM",
      "Neon PostgreSQL",
    ],
    shot: { src: "/images/projects/recipes.webp", host: "chefos-recipes.netlify.app" },
    chain: {
      en: ["Next.js / Expo", "API routes", "Drizzle ORM", "Neon PostgreSQL"],
      bg: ["Next.js / Expo", "API routes", "Drizzle ORM", "Neon PostgreSQL"],
    },
    liveUrl: "https://chefos-recipes.netlify.app",
    githubUrl: "https://github.com/s-badev/chefos-recipes-fullstack",
  },
  {
    id: "na-peykata",
    title: "Na Peykata",
    kicker: { en: "Interactive web app · Bulgarian UI", bg: "Интерактивно уеб приложение" },
    lead: {
      en: "A Bulgarian-language web app with twenty illustrated neighbourhood characters, prewritten answers, a three-character council, voting and shareable quote cards.",
      bg: "Уеб приложение на български с двадесет илюстрирани квартални герои, предварително написани отговори, съвет от трима, гласуване и картички за споделяне.",
    },
    built: {
      en: [
        "Twenty illustrated characters, each answering in their own style",
        "108 active questions in 18 categories, plus a dice that picks a question or a character",
        "“Neighbourhood Council”: three answers side by side, with one vote per browser per question",
        "Shareable quote cards rendered with the Canvas API",
      ],
      bg: [
        "Двадесет илюстрирани героя, всеки отговаря в свой стил",
        "108 активни въпроса в 18 категории и зар, който избира въпрос или герой",
        "„Квартален съвет“: три отговора един до друг, с един глас на браузър за въпрос",
        "Картички с цитати за споделяне, генерирани с Canvas API",
      ],
    },
    stack: [
      "React 19",
      "TanStack Start",
      "TypeScript",
      "Tailwind CSS 4",
      "Supabase",
      "Canvas API",
      "Netlify",
    ],
    shot: { src: "/images/projects/peykata.webp", host: "na-peykata.netlify.app" },
    chain: {
      en: ["Question", "Character or Council", "Answer", "Vote / quote card"],
      bg: ["Въпрос", "Герой или съвет", "Отговор", "Глас / картичка"],
    },
    chainNote: {
      en: "Content and votes live in Supabase. Answers are prepared in advance with AI help, so there are no user accounts and no AI model calls at runtime.",
      bg: "Съдържанието и гласовете са в Supabase. Отговорите са подготвени предварително с помощта на AI, затова няма потребителски акаунти и заявки към AI модел по време на работа.",
    },
    liveUrl: "https://na-peykata.netlify.app/",
    githubUrl: "https://github.com/s-badev/na-peykata",
  },
];

/* ---------- more builds ---------- */
export type LabProject = {
  id: string;
  title: string;
  tag: "creative" | "app";
  description: Localized;
  stack: string[];
  image: string;
  liveUrl?: string;
  githubUrl: string;
};

export const lab: LabProject[] = [
  {
    id: "bulgaria",
    title: "Bulgaria through the Year",
    tag: "creative",
    description: {
      en: "A living photograph of Sofia (the National Palace of Culture with Vitosha behind it), rendered in WebGL2 and changing with the real time of day, season and weather.",
      bg: "Жива снимка на София (НДК с Витоша зад него), рендирана с WebGL2, която се променя с реалния час, сезон и време.",
    },
    stack: ["WebGL2", "Web Audio", "Open-Meteo", "Static site"],
    image: "/images/projects/bulgaria.webp",
    liveUrl: "https://bulgaria-through-the-year.vercel.app",
    githubUrl: "https://github.com/s-badev/bulgaria-through-the-year",
  },
  {
    id: "chefo-books",
    title: "Chefo Books",
    tag: "creative",
    description: {
      en: "Illustrated Bulgarian book library with a page-flip reader, chapter illustrations, saved reading progress and PDF downloads. Illustrations are AI-generated.",
      bg: "Илюстрирана българска библиотека с разлистващ се четец, илюстрации към главите, запазен напредък и сваляне в PDF. Илюстрациите са генерирани с AI.",
    },
    stack: ["HTML / CSS / JavaScript", "StPageFlip", "Playwright (PDF export)", "Netlify"],
    image: "/images/projects/books.webp",
    liveUrl: "https://chefo-book.netlify.app",
    githubUrl: "https://github.com/s-badev/chefo-books",
  },
  {
    id: "visual-worlds",
    title: "Chefo — Visual Worlds",
    tag: "creative",
    description: {
      en: "Bilingual (BG/EN) portfolio of travel photography and AI visual stories: 13 albums with 400+ photographs and 64 AI artworks in four collections.",
      bg: "Двуезично (BG/EN) портфолио с пътеписна фотография и AI визуални истории: 13 албума с над 400 снимки и 64 AI творби в четири колекции.",
    },
    stack: ["React", "TypeScript", "Vite", "TanStack Start"],
    image: "/images/projects/vworlds.webp",
    liveUrl: "https://chefo-visual-worlds.vercel.app",
    githubUrl: "https://github.com/s-badev/chefo-visual-worlds",
  },
  {
    id: "sunny-beach",
    title: "Sunny Beach & Beyond",
    tag: "creative",
    description: {
      en: "Bilingual interactive travel guide to Sunny Beach, Nessebar, Sveti Vlas and Elenite, with mood-based suggestions, search, a map and a route builder of up to four stops.",
      bg: "Двуезичен интерактивен пътеводител за Слънчев бряг, Несебър, Свети Влас и Елените с предложения според настроението, търсене, карта и маршрут до четири спирки.",
    },
    stack: ["React 19", "React Router 7", "TypeScript", "Vite", "Tailwind CSS"],
    image: "/images/projects/sunny.webp",
    githubUrl: "https://github.com/s-badev/sunny-beach-beyond",
  },
  {
    id: "bookbuddy",
    title: "BookBuddy",
    tag: "app",
    description: {
      en: "Browser-based personal library and reading tracker with reading logs, statistics, weekly goals, daily streaks, challenges and light / dark / system themes.",
      bg: "Лична библиотека и тракер за четене в браузъра: дневник, статистика, седмични цели, дневни серии, предизвикателства и светла / тъмна / системна тема.",
    },
    stack: ["JavaScript", "HTML", "CSS", "localStorage"],
    image: "/images/projects/bookbuddy.webp",
    liveUrl: "https://bookbuddy-bg.netlify.app/",
    githubUrl: "https://github.com/s-badev/BookBuddy",
  },
  {
    id: "oracul",
    title: "Oracul — Tarot & Crystals",
    tag: "creative",
    description: {
      en: "A Bulgarian almanac with daily picks, tarot spreads and a personal archive kept in the browser.",
      bg: "Български алманах с дневен избор, таро разклади и личен архив, пазен в браузъра.",
    },
    stack: ["React 19", "TanStack Start", "TypeScript"],
    image: "/images/projects/oracul.webp",
    liveUrl: "https://oracul-taro.lovable.app/",
    githubUrl: "https://github.com/s-badev/oracul-taro",
  },
];

export const makeCard = {
  title: "AI Email Automation · Make",
  description: {
    en: "Incoming email goes through an OpenAI step, is logged in Google Sheets and passed to messaging channels.",
    bg: "Входящ имейл минава през OpenAI стъпка, записва се в Google Sheets и се препраща към канали за съобщения.",
  },
  stack: ["Make", "Gmail", "OpenAI", "Google Sheets", "Discord", "Telegram"],
};

/* ---------- simulated walkthroughs (sample data, no AI calls) ---------- */
type Choice = { label: Localized; result: Localized };
export type FlowStep = {
  name: Localized;
  /** "{q}", "{c}" and "{a}" are replaced with the chosen sample question, passage and answer. */
  text: Localized;
  /** A step with choices pauses until a person picks one. */
  choices?: Choice[];
};
export type Flow = {
  questions?: { q: Localized; passage: Localized; answer: Localized }[];
  steps: FlowStep[];
};

export const flows: Record<FlowId, Flow> = {
  pdf: {
    questions: [
      {
        q: { en: "How many days of leave are there?", bg: "Колко дни отпуск има?" },
        passage: {
          en: "Section 4: 20 paid days per year, requested two weeks ahead.",
          bg: "Раздел 4: 20 платени дни годишно, заявени две седмици по-рано.",
        },
        answer: {
          en: "The handbook gives 20 paid days a year. Ask at least two weeks in advance.",
          bg: "Наръчникът дава 20 платени дни годишно. Заяви ги поне две седмици по-рано.",
        },
      },
      {
        q: { en: "Can I work from home?", bg: "Може ли да работя от вкъщи?" },
        passage: {
          en: "Section 7: remote work up to 2 days a week after the first month.",
          bg: "Раздел 7: дистанционна работа до 2 дни седмично след първия месец.",
        },
        answer: {
          en: "Yes, up to two days a week once your first month is over.",
          bg: "Да, до два дни седмично, след като мине първият ти месец.",
        },
      },
      {
        q: { en: "Who approves expenses?", bg: "Кой одобрява разходите?" },
        passage: {
          en: "Section 9: the team lead approves expenses with a receipt.",
          bg: "Раздел 9: тийм лийдът одобрява разходи с касова бележка.",
        },
        answer: {
          en: "Your team lead, and you need to attach the receipt.",
          bg: "Твоят тийм лийд, като приложиш касовата бележка.",
        },
      },
    ],
    steps: [
      { name: { en: "Question", bg: "Въпрос" }, text: same("{q}") },
      {
        name: same("Embedding"),
        text: {
          en: "The question is turned into a vector with text-embedding-3-small.",
          bg: "Въпросът се превръща във вектор с text-embedding-3-small.",
        },
      },
      {
        name: same("ChromaDB"),
        text: {
          en: "Closest passage in sample-handbook.pdf. {c}",
          bg: "Най-близък пасаж в sample-handbook.pdf. {c}",
        },
      },
      { name: same("gpt-5-nano"), text: same("{a}") },
      {
        name: { en: "Speech", bg: "Реч" },
        text: {
          en: "The answer is converted to audio with gpt-4o-mini-tts.",
          bg: "Отговорът се превръща в аудио с gpt-4o-mini-tts.",
        },
      },
    ],
  },
  career: {
    steps: [
      {
        name: same("Career analyst"),
        text: {
          en: "Reads the input: Python and n8n basics, 3 weeks, wants an AI automation role.",
          bg: "Чете входа: основи на Python и n8n, 3 седмици, цели роля в AI автоматизация.",
        },
      },
      {
        name: same("Project architect"),
        text: {
          en: "Proposes a support-ticket triage assistant with retrieval over help articles.",
          bg: "Предлага асистент за сортиране на заявки с търсене в помощни статии.",
        },
      },
      {
        name: same("Reviewer"),
        text: {
          en: "Flags the scope: authentication and a dashboard will not fit in 3 weeks.",
          bg: "Отбелязва обхвата: вход с акаунти и табло няма да се съберат в 3 седмици.",
        },
      },
      {
        name: { en: "Human review", bg: "Човешки преглед" },
        text: { en: "The graph is paused and waits for you.", bg: "Графът е на пауза и чака теб." },
        choices: [
          {
            label: { en: "Approve", bg: "Одобри" },
            result: { en: "Plan approved as proposed.", bg: "Планът е одобрен както е предложен." },
          },
          {
            label: { en: "Ask for a smaller scope", bg: "Поискай по-малък обхват" },
            result: {
              en: "Feedback saved: drop the dashboard, keep triage and retrieval.",
              bg: "Обратната връзка е записана: без табло, остават сортирането и търсенето.",
            },
          },
        ],
      },
      {
        name: { en: "Final plan", bg: "Финален план" },
        text: {
          en: "Writes the final plan using your feedback.",
          bg: "Пише финалния план според обратната ти връзка.",
        },
      },
    ],
  },
  n8n: {
    steps: [
      {
        name: same("14:00 trigger"),
        text: { en: "The scheduled run starts.", bg: "Стартира планираното изпълнение." },
      },
      {
        name: { en: "Gemini: text", bg: "Gemini: текст" },
        text: {
          en: "Draft: “Small steps count when you repeat them.”",
          bg: "Чернова: „Малките стъпки имат значение, когато ги повтаряш.“",
        },
      },
      {
        name: { en: "Gemini: image", bg: "Gemini: картина" },
        text: {
          en: "A dusk scene is generated for the thought.",
          bg: "Генерира се вечерна сцена към мисълта.",
        },
      },
      {
        name: { en: "Add the text", bg: "Надпис" },
        text: {
          en: "n8n sets the lettering on a 4:5 and a 9:16 version.",
          bg: "n8n поставя надписа върху версии 4:5 и 9:16.",
        },
      },
      {
        name: same("Slack"),
        text: {
          en: "Both files are uploaded with a message.",
          bg: "Двата файла се качват със съобщение.",
        },
      },
      {
        name: { en: "Manual posting", bg: "Ръчно публикуване" },
        text: {
          en: "The workflow ends here. You decide.",
          bg: "Workflow-ът свършва тук. Ти решаваш.",
        },
        choices: [
          {
            label: { en: "Post it", bg: "Публикувай" },
            result: {
              en: "Posted by hand. Nothing was automatic.",
              bg: "Публикувано на ръка. Нищо не е автоматично.",
            },
          },
          {
            label: { en: "Skip today", bg: "Пропусни днес" },
            result: {
              en: "Skipped. Nothing was published.",
              bg: "Пропуснато. Нищо не е публикувано.",
            },
          },
        ],
      },
    ],
  },
  make: {
    steps: [
      {
        name: same("Gmail"),
        text: {
          en: "New email: “Can you send me a price for 20 units?”",
          bg: "Нов имейл: „Можете ли да ми пратите цена за 20 броя?“",
        },
      },
      {
        name: same("OpenAI"),
        text: {
          en: "Summary: price request for 20 units.",
          bg: "Резюме: запитване за цена на 20 броя.",
        },
      },
      {
        name: same("Google Sheets"),
        text: {
          en: "Row added with sender, subject and summary.",
          bg: "Добавен ред с подател, тема и резюме.",
        },
      },
      {
        name: same("Discord"),
        text: {
          en: "The module reads a message from the channel.",
          bg: "Модулът чете съобщение от канала.",
        },
      },
      {
        name: same("Telegram"),
        text: { en: "Notification sent with the summary.", bg: "Изпратено известие с резюмето." },
      },
    ],
  },
};

/* ---------- certificates ---------- */
export type Certificate = {
  /** Chronological number; also the image file name. */
  n: number;
  title: string;
  month: Localized;
  shortMonth: Localized;
  topics: Localized;
  verifyUrl: string;
  related?: { id: string; label: string };
};

const cert = (id: number, code: string) =>
  `https://ai.softuni.bg/Certificates/Details/${id}/${code}`;

/** Newest first. */
export const certificates: Certificate[] = [
  {
    n: 9,
    title: "AI Agents and Workflows for Developers",
    month: { en: "April 2026", bg: "април 2026" },
    shortMonth: { en: "Apr 2026", bg: "апр. 2026" },
    topics: same("n8n · LangChain agents · human-in-the-loop · LangGraph multi-agent"),
    verifyUrl: cert(15879, "dc670dda"),
    related: { id: "career-strategist", label: "AI Career Project Strategist" },
  },
  {
    n: 8,
    title: "Full-Stack Apps with AI",
    month: { en: "March 2026", bg: "март 2026" },
    shortMonth: { en: "Mar 2026", bg: "март 2026" },
    topics: same("TypeScript · React · Expo · APIs · Next.js"),
    verifyUrl: cert(16340, "56f0fcd2"),
    related: { id: "chefos-recipes", label: "Chefo's Recipes" },
  },
  {
    n: 7,
    title: "AI Integrations for Developers",
    month: { en: "February 2026", bg: "февруари 2026" },
    shortMonth: { en: "Feb 2026", bg: "февр. 2026" },
    topics: {
      en: "LLM APIs · embeddings and RAG · images and speech · fine-tuning",
      bg: "LLM API · embeddings и RAG · изображения и реч · fine-tuning",
    },
    verifyUrl: cert(15538, "5ec66dcb"),
    related: { id: "pdf-ai-assistant", label: "PDF AI Assistant" },
  },
  {
    n: 6,
    title: "Software Technologies with AI",
    month: { en: "January 2026", bg: "януари 2026" },
    shortMonth: { en: "Jan 2026", bg: "ян. 2026" },
    topics: {
      en: "Git and deployment · HTML and CSS · Supabase · JavaScript apps",
      bg: "Git и deployment · HTML и CSS · Supabase · JavaScript приложения",
    },
    verifyUrl: cert(14694, "0ab7d77a"),
  },
  {
    n: 5,
    title: "AI-Assisted Development",
    month: { en: "January 2026", bg: "януари 2026" },
    shortMonth: { en: "Jan 2026", bg: "ян. 2026" },
    topics: same("GitHub Copilot · Cursor · Augment Code · Claude Code"),
    verifyUrl: cert(14312, "ccd145a5"),
  },
  {
    n: 4,
    title: "AI Automation",
    month: { en: "December 2025", bg: "декември 2025" },
    shortMonth: { en: "Dec 2025", bg: "дек. 2025" },
    topics: {
      en: "AI agents · app connectors · Zapier and Make · n8n",
      bg: "AI агенти · връзки между приложения · Zapier и Make · n8n",
    },
    verifyUrl: cert(12247, "eae774f2"),
    related: { id: "n8n", label: "n8n workflow" },
  },
  {
    n: 3,
    title: "Introduction to Programming with AI",
    month: { en: "October 2025", bg: "октомври 2025" },
    shortMonth: { en: "Oct 2025", bg: "окт. 2025" },
    topics: {
      en: "Logic · functions and data structures · TypeScript · modules",
      bg: "Логика · функции и структури от данни · TypeScript · модули",
    },
    verifyUrl: cert(11711, "a9e0ca5c"),
  },
  {
    n: 2,
    title: "AI Adoption",
    month: { en: "February 2025", bg: "февруари 2025" },
    shortMonth: { en: "Feb 2025", bg: "февр. 2025" },
    topics: {
      en: "Document and data analysis · AI assistants · AI in business · data privacy",
      bg: "Анализ на документи и данни · AI асистенти · AI в бизнеса · защита на данните",
    },
    verifyUrl: cert(5619, "86f30f2c"),
  },
  {
    n: 1,
    title: "Prompt Engineering & AI Tools",
    month: { en: "November 2024", bg: "ноември 2024" },
    shortMonth: { en: "Nov 2024", bg: "ноем. 2024" },
    topics: {
      en: "Prompt engineering · AI for work tasks · image, video and audio generation",
      bg: "Prompt engineering · AI за работни задачи · генериране на изображения, видео и аудио",
    },
    verifyUrl: cert(2415, "6c876d61"),
  },
];

/* ---------- journey ---------- */
export type JourneyItem = { years: Localized; title: Localized; note: Localized; now?: boolean };

export const career: JourneyItem[] = [
  {
    years: same("2008 – 2017"),
    title: { en: "National Library", bg: "Национална библиотека" },
    note: {
      en: "Library Assistant: customer support, catalogue management, digital records.",
      bg: "Библиотечен асистент: работа с читатели, каталози и дигитални записи.",
    },
  },
  {
    years: same("2018 – 2019"),
    title: { en: "Euroland EOOD", bg: "Евроленд ЕООД" },
    note: {
      en: "Technical Assistant: IT administration, user support, troubleshooting.",
      bg: "Технически асистент: IT администрация, помощ на потребители, отстраняване на проблеми.",
    },
  },
  {
    years: same("2020 – 2023"),
    title: same("uTest"),
    note: {
      en: "QA Tester: web and UX/UI testing, REST API checks with Postman, Jira defect tracking.",
      bg: "QA тестер: уеб и UX/UI тестване, проверки на REST API с Postman, дефекти в Jira.",
    },
  },
  {
    years: { en: "2023 – now", bg: "2023 – досега" },
    title: { en: "Independent contractor", bg: "Самостоятелна дейност" },
    note: {
      en: "Renovation and maintenance for private clients: scoping, scheduling and delivery.",
      bg: "Ремонти и поддръжка за частни клиенти: обхват, график и изпълнение.",
    },
  },
  {
    years: { en: "2024 – now", bg: "2024 – досега" },
    title: { en: "AI & automation projects", bg: "AI и автоматизационни проекти" },
    note: {
      en: "Building software in parallel, from automations to full-stack apps.",
      bg: "Паралелно изграждам софтуер: от автоматизации до full-stack приложения.",
    },
    now: true,
  },
];

export const learning: JourneyItem[] = [
  {
    years: same("2019 – 2020"),
    title: { en: "Web Development", bg: "Уеб разработка" },
    note: { en: "Software Academy “Net IT”", bg: "Софтуерна академия „Net IT“" },
  },
  {
    years: same("2020"),
    title: same("Quality Assurance"),
    note: { en: "Skillo Software Academy", bg: "Софтуерна академия Skillo" },
  },
  {
    years: same("2021"),
    title: { en: "Computer Networking Fundamentals", bg: "Основи на компютърните мрежи" },
    note: { en: "Software University", bg: "Софтуерен университет" },
  },
  {
    years: same("2021 – 2022"),
    title: { en: "Linux System Administration", bg: "Linux системна администрация" },
    note: { en: "Software University", bg: "Софтуерен университет" },
  },
  {
    years: same("2022"),
    title: { en: "Programming Basics with Java", bg: "Основи на програмирането с Java" },
    note: { en: "Software University", bg: "Софтуерен университет" },
  },
  {
    years: { en: "Nov 2024 – Apr 2026", bg: "ноем. 2024 – апр. 2026" },
    title: { en: "SoftUni AI courses", bg: "AI курсове в SoftUni" },
    note: {
      en: "Nine courses, each 6.00 / 6.00, from prompt engineering to full-stack apps",
      bg: "Девет курса, всеки с 6.00 / 6.00: от prompt engineering до full-stack приложения",
    },
    now: true,
  },
];

/* ---------- interface copy ---------- */
type Pair = [term: string, text: string];

export const t = {
  en: {
    skip: "Skip to content",
    profileNav: "Profile and navigation",
    sectionsNav: "Sections",
    menu: "Menu",
    language: "Language",
    firstName: "Stefan",
    lastName: "Badev",
    shortRole: "AI & Automation",
    role: "Junior AI & Automation Developer",
    available: "Sofia, Bulgaria · Open to junior roles",
    positioning:
      "LLM Integrations · RAG · AI Agents · Workflow Automation · Full-Stack Development",
    statement:
      "I build practical AI solutions: RAG systems, agentic workflows, automations and web applications.",
    portraitAlt: "Portrait of Stefan Badev",
    viewWork: "View Work",
    downloadCv: "Download CV",
    recruiterMode: "Recruiter Mode",
    recruiterShort: "Recruiter",
    seconds: "60 s",
    nav: {
      overview: "Overview",
      featured: "Featured",
      lab: "More builds",
      certificates: "Certificates",
      how: "How I Work",
      journey: "Journey",
      contact: "Contact",
    },
    hero: {
      before: "I build ",
      mark: "AI workflows",
      after: ", automations and full-stack web apps.",
      sub: "Junior AI & Automation Developer from Sofia. Nine SoftUni AI certificates, projects you can open, and workflow automations in n8n, Make and Zapier.",
      seeWork: "See the work",
      cvPdf: "CV (PDF)",
      proof: [
        { value: "9", label: "SoftUni AI certificates", note: "All 6.00 / 6.00 · verifiable" },
        { value: "7", label: "live sites you can open", note: "Checked Dec 8, 2026" },
        { value: "12", label: "projects shown", note: "5 featured · 7 more" },
        { value: "4", label: "automations", note: "n8n · Make · Zapier ×2" },
      ],
    },
    featured: {
      eyebrow: "Featured work",
      title: "Featured projects",
      intro:
        "Five projects for the roles I am applying for: RAG, a multi-agent workflow, automation and two live apps.",
    },
    lab: {
      eyebrow: "The lab",
      title: "More builds",
      intro: "Smaller and personal projects, plus one more automation.",
      tags: { creative: "Creative", app: "App", automation: "Automation" },
      noLiveHost: "no live link yet",
      noLiveNote: "No live URL yet.",
      also: "Also: two Zapier coursework automations (inbox alerts, product chatbot).",
    },
    built: "What I built",
    runsAt: "Where it runs",
    howItWorks: "How it works",
    stack: "Stack",
    liveDemo: "Live Demo",
    viewCode: "View Code",
    openColab: "Open in Colab",
    newTab: "(opens in a new tab)",
    screenshotOf: "Desktop screenshot of",
    flow: {
      run: "Run workflow",
      running: "Running…",
      again: "Run again",
      note: "Simulated walkthrough with sample data. No live AI calls.",
      stepsLabel: "Workflow steps",
      questionLabel: "Sample question",
      yourTurn: "Your turn: this step needs a person.",
      you: "You",
    },
    certs: {
      eyebrow: "Learning",
      title: "Certificates",
      intro:
        "Nine SoftUni AI courses, November 2024 to April 2026, each completed with 6.00 / 6.00. Every certificate can be checked online.",
      enlarge: "Enlarge certificate:",
      alt: "Certificate:",
      verify: "Verify",
      verifyLong: "Verify on softuni.bg",
      related: "Related:",
      viewer: "SoftUni AI certificate",
      close: "Close preview",
      previous: "Previous",
      next: "Next",
    },
    how: {
      eyebrow: "Process",
      title: "How I Work",
      steps: [
        {
          title: "Plan",
          text: "Define the architecture, logic and data flow before any code is written.",
        },
        {
          title: "Build with AI",
          text: "Implement with Claude Code, Codex, Gemini, Grok and GitHub Copilot.",
        },
        {
          title: "Review & Test",
          text: "Use AI for code review, debugging, testing and QA checks, then validate the result and the final changes myself.",
        },
      ],
    },
    journey: {
      eyebrow: "Career path",
      title: "Journey",
      intro: "Two lines that meet in 2024: what I did for work and what I studied.",
      career: "Career",
      work: "work",
      learning: "Learning",
      training: "training",
      degrees:
        "Degrees: Bachelor’s in Pedagogy; Master’s in Public Relations, Advertising & Applied Communication. Both at Sofia University “St. Kliment Ohridski”.",
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Contact",
      intro: "Open to junior roles in AI integration, automation and full-stack development.",
      email: "Email",
      phone: "Phone",
      cv: "CV",
      cvLink: "English CV (PDF)",
    },
    footer: "Stefan Badev · Sofia, Bulgaria",
    recruiter: {
      eyebrow: "Recruiter mode · 60-second overview",
      title: "Stefan Badev · Junior AI & Automation Developer",
      summary:
        "Open to junior roles in AI integration, automation and full-stack development. Sofia, Bulgaria.",
      close: "Close overview",
      downloadCv: "Download CV (PDF)",
      role: "Role",
      facts: [
        [
          "Target",
          "Junior AI & Automation Developer: LLM integrations, RAG, AI agents, workflow automation, full-stack",
        ],
        ["Languages", "Bulgarian (native), English (B2)"],
        ["Background", "QA testing, IT support and client delivery before software"],
      ] as Pair[],
      topTitle: "Top 3 projects",
      top: [
        {
          id: "pdf-ai-assistant",
          title: "PDF AI Assistant",
          text: "RAG pipeline: PDF → embeddings in ChromaDB → grounded answers, with text, image and audio output.",
          stack: ["Python", "OpenAI API", "ChromaDB"],
        },
        {
          id: "career-strategist",
          title: "AI Career Project Strategist",
          text: "Multi-agent LangGraph workflow with a human-in-the-loop review before the final answer.",
          stack: ["Python", "LangGraph", "LangChain"],
        },
        {
          id: "n8n",
          title: "Daily Quote Image",
          text: "n8n workflow: Gemini text and image, lettering added in n8n, Slack, manual posting.",
          stack: ["n8n", "Gemini", "Slack"],
        },
      ],
      details: "Details",
      alsoTitle: "Also",
      also: "Chefo's Recipes (Next.js, Expo, Neon) · Make and Zapier automations · 7 live sites",
      stackTitle: "Stack",
      stack: [
        [
          "AI & LLM",
          "OpenAI API, RAG, embeddings, ChromaDB, LangGraph, prompt engineering, agents",
        ],
        ["Automation", "n8n, Make, Zapier, webhooks, REST APIs, Google Sheets"],
        ["Dev", "Python, JavaScript, TypeScript, React, Next.js, Tailwind"],
        ["Data", "PostgreSQL, Supabase (Auth, RLS), Neon, Drizzle ORM"],
        ["Tools", "Claude Code, Codex, Copilot, Git, GitHub, Netlify, Vercel"],
      ] as Pair[],
      certsTitle: "SoftUni AI certificates · 9 · all 6.00 / 6.00",
    },
  },
  bg: {
    skip: "Към съдържанието",
    profileNav: "Профил и навигация",
    sectionsNav: "Секции",
    menu: "Меню",
    language: "Език",
    firstName: "Стефан",
    lastName: "Бадев",
    shortRole: "AI и автоматизации",
    role: "Junior AI & Automation Developer",
    available: "София, България · Отворен за junior позиции",
    positioning:
      "LLM интеграции · RAG · AI агенти · Автоматизация на процеси · Full-Stack разработка",
    statement:
      "Разработвам практични AI решения: RAG системи, agentic workflows, автоматизации и уеб приложения.",
    portraitAlt: "Портрет на Стефан Бадев",
    viewWork: "Виж проектите",
    downloadCv: "Изтегли CV",
    recruiterMode: "За рекрутъри",
    recruiterShort: "Рекрутър",
    seconds: "60 сек",
    nav: {
      overview: "Начало",
      featured: "Избрани",
      lab: "Още проекти",
      certificates: "Сертификати",
      how: "Как работя",
      journey: "Път",
      contact: "Контакт",
    },
    hero: {
      before: "Изграждам ",
      mark: "AI workflows",
      after: ", автоматизации и full-stack уеб приложения.",
      sub: "Junior AI & Automation Developer от София. Девет AI сертификата от SoftUni, проекти, които можеш да отвориш, и автоматизации с n8n, Make и Zapier.",
      seeWork: "Виж проектите",
      cvPdf: "CV (PDF)",
      proof: [
        { value: "9", label: "AI сертификата от SoftUni", note: "Всички 6.00 / 6.00 · проверими" },
        { value: "7", label: "живи сайта, които можеш да отвориш", note: "Проверени на 8.12.2026" },
        { value: "12", label: "показани проекта", note: "5 избрани · 7 още" },
        { value: "4", label: "автоматизации", note: "n8n · Make · Zapier ×2" },
      ],
    },
    featured: {
      eyebrow: "Избрани проекти",
      title: "Избрани проекти",
      intro:
        "Пет проекта за позициите, за които кандидатствам: RAG, мулти-агентен workflow, автоматизация и две живи приложения.",
    },
    lab: {
      eyebrow: "Лаборатория",
      title: "Още проекти",
      intro: "По-малки и лични проекти и още една автоматизация.",
      tags: { creative: "Творчески", app: "Приложение", automation: "Автоматизация" },
      noLiveHost: "още няма линк",
      noLiveNote: "Още не е публикуван.",
      also: "Също: две Zapier автоматизации от курс (известия за поща и продуктов чатбот).",
    },
    built: "Какво изградих",
    runsAt: "Къде работи",
    howItWorks: "Как работи",
    stack: "Технологии",
    liveDemo: "Демо",
    viewCode: "Код",
    openColab: "Отвори в Colab",
    newTab: "(отваря се в нов раздел)",
    screenshotOf: "Екран от",
    flow: {
      run: "Пусни workflow-а",
      running: "Изпълнява се…",
      again: "Пусни отново",
      note: "Симулирана демонстрация с примерни данни. Без заявки към AI.",
      stepsLabel: "Стъпки на workflow-а",
      questionLabel: "Примерен въпрос",
      yourTurn: "Твой ред: тази стъпка иска човек.",
      you: "Ти",
    },
    certs: {
      eyebrow: "Обучение",
      title: "Сертификати",
      intro:
        "Девет AI курса в SoftUni от ноември 2024 до април 2026, всеки завършен с 6.00 / 6.00. Всеки сертификат може да се провери онлайн.",
      enlarge: "Увеличи сертификата:",
      alt: "Сертификат:",
      verify: "Провери",
      verifyLong: "Провери в softuni.bg",
      related: "Свързан проект:",
      viewer: "AI сертификат от SoftUni",
      close: "Затвори прегледа",
      previous: "Предишен",
      next: "Следващ",
    },
    how: {
      eyebrow: "Подход",
      title: "Как работя",
      steps: [
        {
          title: "Планирам",
          text: "Определям архитектурата, логиката и потока на данните, преди да се напише код.",
        },
        {
          title: "Изграждам с AI",
          text: "Имплементирам с Claude Code, Codex, Gemini, Grok и GitHub Copilot.",
        },
        {
          title: "Преглеждам и тествам",
          text: "Използвам AI за code review, debugging, testing и QA проверки, после сам валидирам резултата и финалните промени.",
        },
      ],
    },
    journey: {
      eyebrow: "Професионален път",
      title: "Път",
      intro: "Две линии, които се срещат през 2024: какво съм работил и какво съм учил.",
      career: "Работа",
      work: "опит",
      learning: "Обучение",
      training: "курсове",
      degrees:
        "Образование: бакалавър по педагогика; магистър по връзки с обществеността, реклама и приложни комуникации. И двете в Софийския университет „Св. Климент Охридски“.",
    },
    contact: {
      eyebrow: "Връзка",
      title: "Контакт",
      intro:
        "Отворен съм за junior позиции в AI интеграции, автоматизация и full-stack разработка.",
      email: "Имейл",
      phone: "Телефон",
      cv: "CV",
      cvLink: "CV на английски (PDF)",
    },
    footer: "Стефан Бадев · София, България",
    recruiter: {
      eyebrow: "За рекрутъри · преглед за 60 секунди",
      title: "Стефан Бадев · Junior AI & Automation Developer",
      summary:
        "Отворен за junior позиции в AI интеграции, автоматизация и full-stack разработка. София, България.",
      close: "Затвори прегледа",
      downloadCv: "Изтегли CV (PDF)",
      role: "Роля",
      facts: [
        [
          "Цел",
          "Junior AI & Automation Developer: LLM интеграции, RAG, AI агенти, автоматизации, full-stack",
        ],
        ["Езици", "български (роден), английски (B2)"],
        ["Опит преди", "QA тестване, IT поддръжка и работа с клиенти"],
      ] as Pair[],
      topTitle: "Топ 3 проекта",
      top: [
        {
          id: "pdf-ai-assistant",
          title: "PDF AI Assistant",
          text: "RAG pipeline: PDF → embeddings в ChromaDB → обосновани отговори с текст, изображение и аудио.",
          stack: ["Python", "OpenAI API", "ChromaDB"],
        },
        {
          id: "career-strategist",
          title: "AI Career Project Strategist",
          text: "Мулти-агентен LangGraph workflow с човешки преглед преди финалния отговор.",
          stack: ["Python", "LangGraph", "LangChain"],
        },
        {
          id: "n8n",
          title: "Daily Quote Image",
          text: "n8n workflow: текст и картина от Gemini, надпис в n8n, Slack, ръчно публикуване.",
          stack: ["n8n", "Gemini", "Slack"],
        },
      ],
      details: "Виж",
      alsoTitle: "Още",
      also: "Chefo's Recipes (Next.js, Expo, Neon) · Make и Zapier автоматизации · 7 живи сайта",
      stackTitle: "Технологии",
      stack: [
        [
          "AI и LLM",
          "OpenAI API, RAG, embeddings, ChromaDB, LangGraph, prompt engineering, агенти",
        ],
        ["Автоматизация", "n8n, Make, Zapier, webhooks, REST API, Google Sheets"],
        ["Разработка", "Python, JavaScript, TypeScript, React, Next.js, Tailwind"],
        ["Данни", "PostgreSQL, Supabase (Auth, RLS), Neon, Drizzle ORM"],
        ["Инструменти", "Claude Code, Codex, Copilot, Git, GitHub, Netlify, Vercel"],
      ] as Pair[],
      certsTitle: "AI сертификати от SoftUni · 9 · всички 6.00 / 6.00",
    },
  },
};
