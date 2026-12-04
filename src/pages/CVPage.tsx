import { useLanguage } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import {
  Download,
  ArrowLeft,
  MapPin,
  Mail,
  Github,
  Linkedin,
  Globe,
  Package,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type Lang = "fr" | "en" | "fon" | "es" | "de" | "yo";
// New CV content is written in French and English; other UI languages fall back to the closest one.
type Text = { fr: string; en: string };
type TextList = { fr: string[]; en: string[] };

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-3 mb-5 break-after-avoid">
    <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
      {children}
    </h2>
    <div className="flex-1 h-px bg-border" />
  </div>
);

const Tag = ({ children }: { children: string }) => (
  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
    {children}
  </span>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-1">
    {items.map((b, j) => (
      <li key={j} className="text-xs text-muted-foreground flex gap-2">
        <span className="text-primary mt-0.5 shrink-0">›</span>
        {b}
      </li>
    ))}
  </ul>
);

const contacts = [
  {
    icon: <Mail className="h-3.5 w-3.5" />,
    label: "eldomoreogbohouili@gmail.com",
    href: "mailto:eldomoreogbohouili@gmail.com",
  },
  {
    icon: <Linkedin className="h-3.5 w-3.5" />,
    label: "linkedin.com/in/gbohouili-eldo-moreo",
    href: "https://www.linkedin.com/in/gbohouili-eldo-moreo",
  },
  {
    icon: <Github className="h-3.5 w-3.5" />,
    label: "github.com/GBOHOUILI",
    href: "https://github.com/GBOHOUILI",
  },
  {
    icon: <Globe className="h-3.5 w-3.5" />,
    label: "gbohouili.github.io/my-portfolio",
    href: "https://gbohouili.github.io/my-portfolio/",
  },
  {
    icon: <Package className="h-3.5 w-3.5" />,
    label: "npmjs.com/package/zero-to-one-ai",
    href: "https://www.npmjs.com/package/zero-to-one-ai",
  },
];

const aiProjects: {
  name: string;
  badge: string;
  href?: string;
  desc: Text;
  bullets: TextList;
  stack: string[];
}[] = [
  {
    name: "Zero-To-One AI",
    badge: "Open source · npm",
    href: "https://github.com/GBOHOUILI/ai-agent",
    desc: {
      fr: "Agent IA en CLI pour développeurs, publié sur npm (licence MIT).",
      en: "AI agent CLI for developers, published on npm (MIT licence).",
    },
    bullets: {
      fr: [
        "7 fournisseurs LLM (Gemini, Groq, Mistral, OpenRouter, Claude, Cohere, Ollama) avec rotation automatique des clés API",
        "Mémoire par projet, lecture du code, détection d'écart roadmap / code",
        "24 commandes : debug, refactor, audit sécurité, git ; mode hors ligne via Ollama",
      ],
      en: [
        "7 LLM providers (Gemini, Groq, Mistral, OpenRouter, Claude, Cohere, Ollama) with automatic API-key rotation",
        "Per-project memory, codebase reading, roadmap-vs-code drift detection",
        "24 commands: debug, refactor, security audit, git; offline mode via Ollama",
      ],
    },
    stack: ["Node.js", "LLM agents", "CLI", "Ollama"],
  },
  {
    name: "Kaya",
    badge: "Voice agent",
    desc: {
      fr: "Assistant vocal IA local qui pilote mes projets de développement.",
      en: "Local voice-controlled AI agent that drives my dev projects.",
    },
    bullets: {
      fr: [
        "Mot d'activation Vosk → transcription faster-whisper → Claude Code headless, repli local Ollama",
        "Serveur MCP écrit à la main : les actions sensibles (push, paiement, suppression) exigent une confirmation vocale",
        "Voix Piper TTS interruptible, panneau GTK, service systemd",
      ],
      en: [
        "Vosk wake word → faster-whisper STT → headless Claude Code, local Ollama fallback",
        "Hand-written MCP server: sensitive actions (push, pay, delete) require spoken confirmation",
        "Interruptible Piper TTS voice, GTK status panel, systemd service",
      ],
    },
    stack: ["Python", "Whisper", "MCP", "Claude Code"],
  },
  {
    name: "Catient (Ça tient ?)",
    badge: "AI SaaS",
    href: "https://catient.zerotoone.bj",
    desc: {
      fr: "Stress-test d'idées business assisté par IA, en production.",
      en: "AI-assisted business-idea stress test, in production.",
    },
    bullets: {
      fr: [
        "Le LLM propose les hypothèses, un moteur déterministe calcule les scénarios : chiffres reproductibles",
        "Analyse complète payante par mobile money (FedaPay), FR / EN",
      ],
      en: [
        "The LLM proposes the assumptions, a deterministic engine computes the scenarios: reproducible numbers",
        "Paid full analysis via mobile money (FedaPay), FR / EN",
      ],
    },
    stack: ["Next.js", "NestJS", "LLM", "FedaPay"],
  },
];

const experiences: {
  company: string;
  role: Text;
  period: Text;
  bullets: TextList;
}[] = [
  {
    company: "Zero To One",
    role: { fr: "Co-fondateur & CEO", en: "Co-founder & CEO" },
    period: { fr: "2026 — aujourd'hui", en: "2026 — present" },
    bullets: {
      fr: [
        "Direction d'un studio tech & services numériques ; conception et développement de ses produits",
        "Produits : Catient (SaaS IA), SaaS de gestion de restaurants multi-tenant, plateformes clients",
      ],
      en: [
        "Lead a tech & digital-services venture studio; design and build its products",
        "Products: Catient (AI SaaS), multi-tenant restaurant SaaS, client platforms",
      ],
    },
  },
  {
    company: "Freelance",
    role: { fr: "Développeur Full-Stack indépendant", en: "Independent Full-Stack Developer" },
    period: { fr: "2026 — aujourd'hui", en: "2026 — present" },
    bullets: {
      fr: [
        "Seul développeur de FêteEasy (en production) : invitations WhatsApp, contrôle d'accès par QR code",
        "Automatisations n8n / Make et intégrations d'APIs tierces",
      ],
      en: [
        "Sole developer of FêteEasy (in production): WhatsApp invitations, QR-code access control",
        "n8n / Make automations and third-party API integrations",
      ],
    },
  },
  {
    company: "Tech2Work",
    role: { fr: "Développeur Full-Stack", en: "Full-Stack Developer" },
    period: { fr: "Nov. 2025 — Janv. 2026", en: "Nov 2025 — Jan 2026" },
    bullets: {
      fr: [
        "Automatisation de workflows complexes (n8n, Make)",
        "Scripts de scraping et d'extraction de données (Node.js, Python)",
        "Interfaces Nuxt.js, intégration d'APIs REST, outils internes de données",
      ],
      en: [
        "Complex workflow automation (n8n, Make)",
        "Scraping & data extraction scripts (Node.js, Python)",
        "Nuxt.js interfaces, REST API integration, internal data tools",
      ],
    },
  },
  {
    company: "Drwintech-Houehiho",
    role: { fr: "Développeur Full-Stack", en: "Full-Stack Developer" },
    period: { fr: "Juin — Déc. 2025", en: "Jun — Dec 2025" },
    bullets: {
      fr: [
        "Architecture et développement d'APIs REST (Laravel, Node.js, PostgreSQL)",
        "Logique métier, optimisation de bases relationnelles, conception UML",
      ],
      en: [
        "REST API architecture and development (Laravel, Node.js, PostgreSQL)",
        "Business logic, relational database optimisation, UML design",
      ],
    },
  },
  {
    company: "Epitech Bénin · ATUT",
    role: { fr: "Développeur IA / RAG", en: "AI / RAG Developer" },
    period: { fr: "Sept. 2024", en: "Sep 2024" },
    bullets: {
      fr: [
        "TOTON : agent conversationnel RAG pour la plateforme e-services de l'ANIP",
        "Prétraitement des données et fine-tuning du modèle",
      ],
      en: [
        "TOTON: RAG conversational agent for the ANIP e-services platform",
        "Data preprocessing and model fine-tuning",
      ],
    },
  },
];

const projects: { name: string; badge: string; href: string; desc: Text; stack: string[] }[] = [
  {
    name: "Mon Compagnon API",
    badge: "API",
    href: "https://github.com/GBOHOUILI/mon_compagnon_api",
    desc: {
      fr: "API de production pour une marketplace d'aide aux seniors : JWT ES256, argon2, chiffrement, rate limiting, stockage S3, OpenAPI.",
      en: "Production-grade API for a senior-care marketplace: ES256 JWT, argon2, encryption, rate limiting, S3 storage, OpenAPI.",
    },
    stack: ["NestJS", "Prisma", "PostgreSQL", "Docker"],
  },
  {
    name: "Restaurant SaaS API",
    badge: "SaaS",
    href: "https://github.com/GBOHOUILI/zero-to-one-resto-api",
    desc: {
      fr: "Backend multi-établissements pour digitaliser les restaurants : abonnements, tunnel WhatsApp, analytics, RLS, scheduler.",
      en: "Multi-establishment backend to digitalise restaurants: subscriptions, WhatsApp funnel, analytics, RLS, scheduler.",
    },
    stack: ["NestJS", "PostgreSQL", "Redis", "Multi-tenant"],
  },
  {
    name: "FêteEasy",
    badge: "Production",
    href: "https://github.com/GBOHOUILI/feteasy",
    desc: {
      fr: "Organisation d'événements : cartes d'invitation personnalisées envoyées sur WhatsApp, contrôle d'accès QR code.",
      en: "Event planning: personalised invitation cards sent on WhatsApp, QR-code access control.",
    },
    stack: ["Next.js", "MongoDB", "NextAuth", "WhatsApp"],
  },
  {
    name: "GDELT Benin Analytics",
    badge: "Data",
    href: "https://github.com/GBOHOUILI/gdelt-benin-events",
    desc: {
      fr: "Pipeline big data sur 10 ans d'actualité mondiale sur le Bénin : BigQuery, scraping, analyse de sentiment, dashboard.",
      en: "Big-data pipeline on 10 years of world news about Benin: BigQuery, scraping, sentiment analysis, dashboard.",
    },
    stack: ["BigQuery", "Python", "Scraping", "Data"],
  },
];

const education: { school: string; degree: Text; year: Text }[] = [
  {
    school: "ESTG",
    degree: {
      fr: "Licence 3 — Systèmes Informatiques et Logiciels",
      en: "Bachelor's (L3) — Software & Information Systems",
    },
    year: { fr: "En cours", en: "In progress" },
  },
  {
    school: "DataCamp × ISHEERO",
    degree: { fr: "Data Science & IA", en: "Data Science & AI" },
    year: { fr: "2026 — aujourd'hui", en: "2026 — present" },
  },
  {
    school: "Simplon Bénin (D-CLIC)",
    degree: { fr: "Développement Web", en: "Web Development" },
    year: { fr: "2025", en: "2025" },
  },
  {
    school: "Africa TechUp Tour (ATUT)",
    degree: { fr: "Data Science & IA", en: "Data Science & AI" },
    year: { fr: "2024", en: "2024" },
  },
  {
    school: "CEG Nokoué",
    degree: { fr: "Baccalauréat série C", en: "Baccalauréat (Maths & Physics)" },
    year: { fr: "2023", en: "2023" },
  },
];

const certifications: { group: Text; items: string }[] = [
  {
    group: { fr: "IA & Machine Learning", en: "AI & Machine Learning" },
    items:
      "Getting started with AI · Linear predictive models · Supervised non-linear models · Unsupervised algorithms · Evaluating ML models · How algorithms work",
  },
  {
    group: { fr: "Data", en: "Data" },
    items:
      "Python libraries for Data Science · Python for data analysis · Cleaning & analysing a dataset · SQL querying · Intermediate SQL · Joining data in SQL",
  },
  {
    group: { fr: "Ingénierie", en: "Engineering" },
    items:
      "Building APIs in Python · REST APIs · Python OOP · Maintainable Python · Testing Python projects · Python data types · Git & GitHub · Command line",
  },
];

const CVContent = () => {
  const { t, language, setLanguage } = useLanguage();
  const cv = t.cv;
  const lang = language as Lang;
  const pick = <T,>(d: { fr: T; en: T }): T => (lang === "fr" || lang === "fon" ? d.fr : d.en);

  const languages = [
    { code: "fr", flag: "🇫🇷", label: "FR" },
    { code: "en", flag: "🇬🇧", label: "EN" },
    { code: "fon", flag: "🇧🇯", label: "FON" },
    { code: "es", flag: "🇪🇸", label: "ES" },
    { code: "de", flag: "🇩🇪", label: "DE" },
    { code: "yo", flag: "🇳🇬", label: "YO" },
  ];

  const skills = [
    {
      label: cv.ai,
      items: ["LLM agents", "RAG", "MCP", "Claude", "Gemini", "Mistral", "Groq", "Ollama", "Whisper", "scikit-learn"],
    },
    {
      label: cv.backend,
      items: ["NestJS", "Node.js", "TypeScript", "Python", "FastAPI", "Laravel", "REST APIs"],
    },
    {
      label: cv.databases,
      items: ["PostgreSQL", "Prisma", "MySQL", "MongoDB", "Redis", "Supabase", "BigQuery"],
    },
    {
      label: cv.saas,
      items: ["Multi-tenancy", "RLS", "JWT / OAuth", "Docker", "CI/CD", "Linux"],
    },
    {
      label: cv.automation,
      items: ["n8n", "Make", "WhatsApp API", "Webhooks", "Puppeteer", "Playwright"],
    },
    {
      label: cv.frontend,
      items: ["React", "Next.js", "Nuxt.js", "Tailwind"],
    },
  ];

  return (
    <div className="min-h-screen bg-background pt-20 print:pt-0">
      {/* Top bar */}
      <div className="cv-toolbar sticky top-16 z-40 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {t.nav.home}
          </Link>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-1">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code as Lang)}
                  className={`text-xs px-2 py-1 rounded transition-colors font-mono ${language === l.code ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground"}`}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </div>
          {/* The browser's print-to-PDF keeps real text and links, so ATS parsers can read the result. */}
          <Button
            size="sm"
            className="bg-gradient-to-r from-primary to-accent text-white text-xs gap-1.5"
            onClick={() => window.print()}
          >
            <Download className="h-3.5 w-3.5" />
            {cv.download}
          </Button>
        </div>
      </div>

      <div className="cv-sheet max-w-5xl mx-auto px-6 py-10">
        {/* HEADER */}
        <motion.header {...fadeUp(0)} className="mb-10 pb-8 border-b border-border">
          <div className="grid md:grid-cols-[1fr_auto] gap-6 items-start">
            <div className="flex items-start gap-6">
              <img
                src={`${import.meta.env.BASE_URL}me2.jpeg`}
                alt="Merveil Eldo-Moréo GBOHOUILI"
                className="w-24 h-24 md:w-28 md:h-28 rounded-xl object-cover border-2 border-primary/30 shadow-md shrink-0"
              />
              <div>
                <p className="text-xs font-mono tracking-[0.2em] uppercase text-primary mb-2">
                  {cv.role}
                </p>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                  Merveil{" "}
                  <span className="whitespace-nowrap bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Eldo-Moréo
                  </span>
                  <span className="block">GBOHOUILI</span>
                </h1>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xl border-l-2 border-primary/40 pl-3">
                  {cv.tagline}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-2 min-w-[220px]">
              {contacts.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="text-primary">{c.icon}</span>
                  <span>{c.label}</span>
                </a>
              ))}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span>Abomey-Calavi, Bénin · Remote (UTC+1)</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {cv.available}
              </div>
            </div>
          </div>
        </motion.header>

        <div className="grid md:grid-cols-[1fr_260px] gap-10">
          {/* MAIN COLUMN */}
          <div className="space-y-8">
            {/* AI ENGINEERING */}
            <motion.section {...fadeUp(0.05)}>
              <SectionTitle>{cv.aiEngineering}</SectionTitle>
              <div className="space-y-3">
                {aiProjects.map((p) => (
                  <article
                    key={p.name}
                    className="border border-border hover:border-primary/30 transition-colors rounded-lg p-4 bg-card break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{p.name}</span>
                      <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                        {p.badge}
                      </span>
                      {p.href && (
                        <a
                          href={p.href}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-auto text-[10px] font-mono text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                        >
                          {p.href.replace(/^https:\/\/(www\.)?/, "")}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-foreground/80 mb-2">{pick(p.desc)}</p>
                    <Bullets items={pick(p.bullets)} />
                    <div className="flex flex-wrap gap-1 mt-3">
                      {p.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </motion.section>

            {/* EXPERIENCE */}
            <motion.section {...fadeUp(0.1)}>
              <SectionTitle>{cv.experience}</SectionTitle>
              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div
                    key={exp.company}
                    className="relative pl-4 border-l border-border hover:border-primary/40 transition-colors break-inside-avoid"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="font-semibold text-sm">{exp.company}</span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {pick(exp.period)}
                      </span>
                    </div>
                    <div className="text-xs text-primary font-medium mb-2">{pick(exp.role)}</div>
                    <Bullets items={pick(exp.bullets)} />
                  </div>
                ))}
              </div>
            </motion.section>

            {/* PROJECTS */}
            <motion.section {...fadeUp(0.2)}>
              <SectionTitle>{cv.projects}</SectionTitle>
              <div className="grid sm:grid-cols-2 gap-3">
                {projects.map((p) => (
                  <a
                    key={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block border border-border hover:border-primary/30 transition-colors rounded-lg p-4 bg-card break-inside-avoid"
                  >
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                      {p.badge}
                    </span>
                    <div className="font-semibold text-sm mt-1 mb-1">{p.name}</div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">{pick(p.desc)}</p>
                    <div className="flex flex-wrap gap-1">
                      {p.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </motion.section>

            {/* EDUCATION */}
            <motion.section {...fadeUp(0.3)}>
              <SectionTitle>{cv.education}</SectionTitle>
              <div className="space-y-3">
                {education.map((e) => (
                  <div key={e.school} className="flex justify-between items-start text-sm break-inside-avoid">
                    <div>
                      <div className="font-medium text-sm">{e.school}</div>
                      <div className="text-xs text-muted-foreground">{pick(e.degree)}</div>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground shrink-0 ml-4">
                      {pick(e.year)}
                    </span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* SIDEBAR COLUMN */}
          <div className="space-y-7">
            <motion.section {...fadeUp(0.15)}>
              <SectionTitle>{cv.skills}</SectionTitle>
              {skills.map((group) => (
                <div key={group.label} className="mb-4 break-inside-avoid">
                  <p className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {group.items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </motion.section>

            <motion.section {...fadeUp(0.25)}>
              <SectionTitle>{cv.languages}</SectionTitle>
              {[
                { lang: "Français", level: cv.fluent },
                { lang: "English", level: cv.technical },
                { lang: "Fon", level: cv.native },
              ].map((l) => (
                <div key={l.lang} className="flex justify-between items-center text-sm mb-2">
                  <span className="text-sm">{l.lang}</span>
                  <span className="text-xs text-muted-foreground italic">{l.level}</span>
                </div>
              ))}
            </motion.section>

            <motion.section {...fadeUp(0.35)}>
              <SectionTitle>{cv.certifications} · 23</SectionTitle>
              <p className="text-[10px] font-mono text-muted-foreground mb-3">OpenClassrooms · DataCamp</p>
              {certifications.map((c) => (
                <div key={c.group.en} className="mb-3 break-inside-avoid">
                  <p className="text-[9px] font-mono uppercase tracking-widest text-primary mb-1">
                    {pick(c.group)}
                  </p>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{c.items}</p>
                </div>
              ))}
            </motion.section>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          @page { size: A4; margin: 12mm; }
          nav, .cv-toolbar { display: none !important; }
          html, body { background: #fff !important; }
          /* Force light tokens on paper even when the site is in dark mode. */
          :root, .dark {
            --background: 0 0% 100%;
            --foreground: 220 15% 15%;
            --card: 0 0% 100%;
            --primary: 160 84% 30%;
            --muted-foreground: 220 10% 35%;
            --border: 220 15% 85%;
          }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          html { font-size: 14px; }
          /* Gradient-clipped text renders as a smudge in Chromium's PDF output. */
          .cv-sheet .bg-clip-text { background: none !important; color: hsl(var(--primary)) !important; }
          .cv-sheet h1 { font-size: 2rem; line-height: 1.15; }
          .cv-sheet header { margin-bottom: 1.25rem; padding-bottom: 1.25rem; }
          .cv-sheet header img { width: 5.5rem; height: 5.5rem; }
          .cv-sheet .space-y-8 > * + * { margin-top: 1.5rem; }
          .cv-sheet .space-y-6 > * + * { margin-top: 1rem; }
          .cv-sheet { max-width: none; padding: 0; }
          .cv-sheet .grid { display: grid; grid-template-columns: 1fr 200px; }
          .cv-sheet header .grid { grid-template-columns: 1fr auto; }
          .cv-sheet .sm\\:grid-cols-2 { grid-template-columns: 1fr 1fr; }
          .cv-sheet [style] { opacity: 1 !important; transform: none !important; }
          .animate-pulse { animation: none; }
        }
      `}</style>
    </div>
  );
};

const CVPage = () => (
  <ThemeProvider>
    <LanguageProvider>
      <CVContent />
    </LanguageProvider>
  </ThemeProvider>
);

export default CVPage;
