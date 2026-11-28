"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Award, BriefcaseBusiness, ChevronDown, Cloud, Code2, Database, Download,
  FileSpreadsheet, Github, GraduationCap, Layers, Linkedin, Mail, Menu, Table2, Terminal, Workflow, X,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import type { HomepageContent } from "../(site)/page";
import { storage } from "../utils/storage";
import { trackEvent } from "./AnalyticsTracker";
import { WhatsappIcon } from "./icons/SocialIcons";

const ThemeBuddy = dynamic(() => import("./ThemeBuddy"), { ssr: false });
const Skills = dynamic(() => import("./Skills"), { loading: PortfolioLoading });
const Services = dynamic(() => import("./Services"), { loading: PortfolioLoading });
const DemosHub = dynamic(() => import("./DemosHub"), { loading: PortfolioLoading });
const LanguageSkills = dynamic(() => import("./LanguageSkills"), { loading: PortfolioLoading });
const Blog = dynamic(() => import("./Blog"), { loading: PortfolioLoading });
const Contact = dynamic(() => import("./Contact"), { loading: PortfolioLoading });

const github = "https://github.com/ijlalxansari1";
const linkedin = "https://linkedin.com/in/ijlal-ansari-56b0371b0";
const whatsapp = "https://wa.me/923371880807";
const email = "ansariijlal90@gmail.com";
const resume = "/ijlalansari.pdf";

const copy = {
  en: {
    home: "Home", work: "Work", experience: "Experience", skills: "Skills", contact: "Contact", faqNav: "FAQ", more: "More",
    opening: "Open to data engineering roles", role: "Data Engineer",
    intro: "I build data pipelines, validate datasets, and automate reporting with Python and SQL.",
    projects: "Selected projects", viewWork: "View projects", resume: "Download résumé",
    allProjects: "More projects", source: "Source code", demo: "Live demo", repo: "GitHub profile",
    noProjects: "See my GitHub profile for current work.",
    education: "Education", degree: "BS in Software Engineering", credentials: "Certifications",
    verify: "Verify", tools: "Tools and platforms", engineering: "Data engineering",
    analytics: "Analytics", cloud: "Cloud and delivery", skillDetails: "Full tool stack",
    contactTitle: "Let’s talk data.", contactText: "Hiring for a data engineering role? I’d like to hear what your team is building.",
    email: "Email me", form: "Send a message", services: "Services", demos: "Interactive demos",
    writing: "Writing", beyond: "Beyond code", explore: "More from DataDen", terminal: "Terminal",
    menu: "Menu", skip: "Skip to content", loading: "Loading…", faq: "Frequently asked questions",
    faqResume: "Where can I download your résumé?",
    faqPipeline: "Which project shows an end-to-end ETL pipeline?",
    faqPipelineAnswer: "Champions League ETL takes player statistics from the raw dataset through cleaning and into PostgreSQL.",
    faqContact: "How can I contact you about a role?",
    faqContactAnswer: "Email is the quickest way to reach me. You can also message me on LinkedIn.",
  },
  de: {
    home: "Start", work: "Projekte", experience: "Erfahrung", skills: "Kenntnisse", contact: "Kontakt", faqNav: "FAQ", more: "Mehr",
    opening: "Offen für Data-Engineering-Stellen", role: "Data Engineer",
    intro: "Ich entwickle Datenpipelines, prüfe Datensätze und automatisiere Berichte mit Python und SQL.",
    projects: "Ausgewählte Projekte", viewWork: "Projekte ansehen", resume: "Lebenslauf herunterladen",
    allProjects: "Weitere Projekte", source: "Quellcode", demo: "Live-Demo", repo: "GitHub-Profil",
    noProjects: "Aktuelle Projekte finden Sie auf meinem GitHub-Profil.",
    education: "Ausbildung", degree: "Bachelor in Software Engineering", credentials: "Zertifikate",
    verify: "Prüfen", tools: "Tools und Plattformen", engineering: "Data Engineering",
    analytics: "Analytik", cloud: "Cloud und Bereitstellung", skillDetails: "Alle Tools",
    contactTitle: "Sprechen wir über Daten.", contactText: "Suchen Sie Verstärkung im Data Engineering? Ich würde gerne mehr über die Arbeit Ihres Teams erfahren.",
    email: "E-Mail schreiben", form: "Nachricht schreiben", services: "Dienstleistungen", demos: "Interaktive Demos",
    writing: "Artikel", beyond: "Abseits vom Code", explore: "Mehr von DataDen", terminal: "Terminal",
    menu: "Menü", skip: "Zum Inhalt", loading: "Wird geladen…", faq: "Häufig gestellte Fragen",
    faqResume: "Wo kann ich Ihren Lebenslauf herunterladen?",
    faqPipeline: "Welches Projekt zeigt eine vollständige ETL-Pipeline?",
    faqPipelineAnswer: "Champions League ETL bereinigt Spielerstatistiken aus dem Rohdatensatz und lädt sie in PostgreSQL.",
    faqContact: "Wie kann ich Sie wegen einer Stelle kontaktieren?",
    faqContactAnswer: "Am schnellsten erreichen Sie mich per E-Mail. Sie können mir auch auf LinkedIn schreiben.",
  },
};

type Language = keyof typeof copy;

function PortfolioLoading() {
  const { language } = useLanguage();
  return <p role="status">{copy[language].loading}</p>;
}

type Project = {
  id: string | number;
  title: string;
  description?: string;
  tag?: string;
  githubUrl?: string;
  link?: string;
  liveUrl?: string;
  image?: string;
  status?: string;
};
type BackgroundEntry = {
  role?: string;
  title?: string;
  degree?: string;
  company?: string;
  school?: string;
  institution?: string;
  period?: string;
  description?: string;
  desc?: string;
  technologies?: string[] | string;
  status?: string;
};
type Credential = {
  id: string | number;
  title: string;
  issuer?: string;
  date?: string;
  verificationUrl?: string;
  verification_url?: string;
  status?: string;
};

const projectHighlights = [
  {
    key: "ucl-etl-pipeline", title: "Champions League ETL", category: { en: "ETL pipeline", de: "ETL-Pipeline" },
    description: {
      en: "Cleans 2021–22 Champions League player statistics and loads them into PostgreSQL for analysis.",
      de: "Bereinigt Spielerstatistiken der Champions League 2021/22 und lädt sie zur Analyse in PostgreSQL.",
    },
    tools: ["Python", "pandas", "PostgreSQL"],
  },
  {
    key: "bank-etl", title: "Bank ETL", category: { en: "Data integration", de: "Datenintegration" },
    description: {
      en: "Extracts bank market caps, converts them across currencies, and exports the results to CSV and SQLite.",
      de: "Extrahiert den Börsenwert von Banken, rechnet ihn in mehrere Währungen um und exportiert die Ergebnisse als CSV und nach SQLite.",
    },
    tools: ["Python", "pandas", "SQLite"],
  },
  {
    key: "aether", title: "Aether", category: { en: "Data platform", de: "Datenplattform" },
    description: {
      en: "A browser-based workspace for importing, cleaning, and analyzing datasets and building dashboards.",
      de: "Ein browserbasierter Arbeitsbereich zum Importieren, Bereinigen und Analysieren von Daten sowie zum Erstellen von Dashboards.",
    },
    tools: ["Next.js", "DataOps"],
  },
] as const;

function publicEntries<T extends { status?: string }>(entries: T[] | undefined) {
  return Array.isArray(entries) ? entries.filter((entry) => entry && entry.status?.toLowerCase() !== "draft") : [];
}

function externalUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function useAdminValue<T>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const update = (event: Event) => {
      const change = (event as CustomEvent<{ keys?: string[]; data?: Record<string, T> }>).detail;
      if (change?.keys && !change.keys.includes(key)) return;
      setValue(change?.data?.[key] ?? storage.get(key, initial));
    };
    window.addEventListener("admin-updated", update);
    return () => window.removeEventListener("admin-updated", update);
  }, [initial, key]);
  return value;
}

function ResumeLink({ children, className }: { children: ReactNode; className: string }) {
  return <a className={className} href={resume} download onClick={() => trackEvent("cv_download")}>
    <Download size={17} aria-hidden="true" />{children}
  </a>;
}

function ExternalLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

const portfolioLinks = [
  { id: "about", label: "home" },
  { id: "projects", label: "work" },
  { id: "experience", label: "experience" },
  { id: "skills", label: "skills" },
  { id: "contact", label: "contact" },
  { id: "faq", label: "faqNav" },
  { id: "more", label: "more" },
] as const;

function PortfolioHeader({ t }: { t: typeof copy.en }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<(typeof portfolioLinks)[number]>(portfolioLinks[0]);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = document.getElementById("main-content");
    const header = headerRef.current;
    if (!main || !header) return;

    const sections = [...portfolioLinks].reverse().flatMap((link) => {
      const section = document.getElementById(link.id);
      return section ? [{ link, section }] : [];
    });
    let frame = 0;

    const update = () => {
      frame = 0;
      const readingLine = header.offsetHeight + 32;
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom ? sections[0] : sections.find(({ section }) => section.getBoundingClientRect().top <= readingLine);
      setActiveSection(current?.link ?? portfolioLinks[0]);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(main);
    resizeObserver.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    update();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={headerRef} className="recruiter-header" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        event.currentTarget.querySelector<HTMLButtonElement>(".recruiter-menu-toggle")?.focus();
      }
    }}>
      <a className="recruiter-skip" href="#main-content">{t.skip}</a>
      <div className="recruiter-wrap recruiter-header-inner">
        <a className="recruiter-brand" href="#about" aria-current={activeSection.id === "about" ? "location" : undefined}
          onClick={() => setMenuOpen(false)}>
          <span className="recruiter-brand-icon"><Database size={18} aria-hidden="true" /></span>
          <span>DataDen</span>
        </a>
        <nav aria-label={t.menu} id="recruiter-navigation" className="recruiter-nav" data-open={menuOpen}>
          {portfolioLinks.slice(1).map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={activeSection.id === id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}>{t[label]}</a>
          ))}
        </nav>
        <div className="recruiter-header-actions">
          <div className="recruiter-theme"><ThemeBuddy /></div>
          <ResumeLink className="recruiter-button recruiter-button-header">{t.resume}</ResumeLink>
          <button type="button" className="recruiter-menu-toggle" aria-label={t.menu} aria-expanded={menuOpen}
            aria-controls="recruiter-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="recruiter-mobile-current" aria-hidden="true">{t[activeSection.label]}</span>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

function PortfolioHero({ content, t }: { content: HomepageContent; t: typeof copy.en }) {
  const hero = useAdminValue("admin-hero", content.hero);
  const availability = useAdminValue("admin-availability", content.availability);
  const status = typeof availability?.status === "string" ? availability.status.trim() : "";
  const open = !status || /^(available|verfügbar)(?:\s|$)/i.test(status);
  const tools = Array.isArray(hero?.techTags) ? hero.techTags.filter((tag: unknown) => typeof tag === "string" && tag.trim()) : [];

  return (
    <section className="recruiter-hero recruiter-wrap" id="about" aria-labelledby="portfolio-name">
      <div className="recruiter-hero-copy">
        {open && <p className="recruiter-availability"><span aria-hidden="true" />{t.opening}</p>}
        <h1 id="portfolio-name">Ijlal Ansari</h1>
        <p className="recruiter-role">{t.role}</p>
        <p className="recruiter-intro">{t.intro}</p>
        <div className="recruiter-hero-actions">
          <a className="recruiter-button recruiter-button-primary" href="#projects">{t.viewWork}</a>
          <ResumeLink className="recruiter-button recruiter-button-secondary">{t.resume}</ResumeLink>
        </div>
        <div className="recruiter-socials">
          <ExternalLink href={github}><Github size={17} aria-hidden="true" />GitHub</ExternalLink>
          <ExternalLink href={linkedin}><Linkedin size={17} aria-hidden="true" />LinkedIn</ExternalLink>
          <a href={`mailto:${email}`}><Mail size={17} aria-hidden="true" />Email</a>
          <ExternalLink href={whatsapp}><span aria-hidden="true"><WhatsappIcon size={17} /></span>WhatsApp</ExternalLink>
        </div>
      </div>
      <div className="recruiter-portrait">
        <div className="recruiter-portrait-frame">
          <Image src="/profile-portrait.webp" alt="Ijlal Ansari" fill sizes="(max-width: 700px) 90vw, 410px"
            preload unoptimized />
        </div>
      </div>
      {tools.length > 0 && <ul className="recruiter-stack-strip" aria-label={t.tools}>
        {[...new Set<string>(tools)].filter((tool) => tool.toLowerCase() !== "data engineering").slice(0, 7)
          .map((tool) => <li key={tool}>{tool}</li>)}
      </ul>}
    </section>
  );
}

function ProjectArt({ project, kind }: { project: Project; kind?: string }) {
  if (project.image?.startsWith("/api/cms/media/") ||
      (project.image && /^https:\/\/[^/]+\.public\.blob\.vercel-storage\.com\//.test(project.image))) {
    return <div className="recruiter-project-art recruiter-art-ucl" aria-hidden="true">
      <Image src={project.image} alt="" fill sizes="(max-width: 700px) 90vw, 390px" />
    </div>;
  }
  if (kind === "aether") {
    return <div className="recruiter-project-art recruiter-art-aether" aria-hidden="true">
      <Image src="/projects/aether-preview.png" alt="" fill sizes="(max-width: 700px) 90vw, 390px" />
    </div>;
  }
  if (kind === "ucl-etl-pipeline" || kind === "bank-etl") {
    return <div className={`recruiter-project-art ${kind === "bank-etl" ? "recruiter-art-bank" : "recruiter-art-ucl"}`} aria-hidden="true">
      <div className="recruiter-pipeline">
        <span>{kind === "bank-etl" ? <FileSpreadsheet /> : <Table2 />}</span>
        <i />
        <span><Workflow /></span>
        <i />
        <span><Database /></span>
      </div>
    </div>;
  }
  return <div className="recruiter-project-art recruiter-art-ucl" aria-hidden="true">
    {project.image?.startsWith("/") && !project.image.startsWith("//")
      ? <Image src={project.image} alt="" fill sizes="(max-width: 700px) 90vw, 390px" />
      : <Code2 size={36} />}
  </div>;
}

function ProjectCard({ project, language, highlight }: {
  project: Project; language: Language; highlight?: (typeof projectHighlights)[number];
}) {
  const t = copy[language];
  const sourceUrl = externalUrl(project.githubUrl || project.link);
  const demoUrl = externalUrl(project.liveUrl);
  const title = highlight && ["ucl etl pipeline", "aether project", "bank etl"].includes(project.title?.toLowerCase())
    ? highlight.title : project.title;
  const description = project.description === "Imported from GitHub" ||
    project.description === "A temporal data system forging free will from the sacred timeline. Built for glorious purpose, better data architecture, and something greater. For All Time. Always."
    ? highlight?.description[language] : project.description || highlight?.description[language];
  return (
    <article className="recruiter-project">
      <ProjectArt project={project} kind={highlight?.key} />
      <div className="recruiter-project-body">
        <p className="recruiter-project-category">{highlight?.category[language] ?? project.tag}</p>
        <h3>{title}</h3>
        <p className="recruiter-project-description">{description}</p>
        {highlight && <ul className="recruiter-tags">{highlight.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>}
        {(sourceUrl || demoUrl) && <div className="recruiter-project-links">
          {sourceUrl && <ExternalLink href={sourceUrl}><Github size={17} aria-hidden="true" />{t.source}<span className="sr-only"> · {title}</span></ExternalLink>}
          {demoUrl && <ExternalLink href={demoUrl}>{t.demo}<span className="sr-only"> · {title}</span></ExternalLink>}
        </div>}
      </div>
    </article>
  );
}

function PortfolioProjects({ initial, language }: { initial: HomepageContent["projects"]; language: Language }) {
  const t = copy[language];
  const projects = publicEntries<Project>(useAdminValue("admin-projects", initial));
  const selected = projectHighlights.flatMap((highlight) => {
    const project = projects.find((entry) =>
      entry.githubUrl?.split("/").filter(Boolean).at(-1)?.toLowerCase().replaceAll("_", "-") === highlight.key);
    return project ? [{ project, highlight }] : [];
  });
  const featured = selected.length ? selected.map(({ project }) => project) : projects.slice(0, 3);
  const remaining = projects.filter((project) => !featured.includes(project));
  return (
    <section className="recruiter-section recruiter-work" id="projects" aria-labelledby="projects-heading">
      <div className="recruiter-wrap">
        <div className="recruiter-section-head">
          <h2 id="projects-heading">{t.projects}</h2>
          <ExternalLink className="recruiter-text-link" href={github}><Github size={17} aria-hidden="true" />{t.repo}</ExternalLink>
        </div>
        {featured.length > 0 ? <div className="recruiter-project-grid">
          {featured.map((project) => <ProjectCard key={project.id} project={project} language={language}
            highlight={selected.find((entry) => entry.project === project)?.highlight} />)}
        </div> : <p className="recruiter-empty">{t.noProjects}</p>}
        {remaining.length > 0 && <PortfolioDetails title={t.allProjects}>
          <div className="recruiter-project-grid">
            {remaining.map((project) => <ProjectCard key={project.id} project={project} language={language} />)}
          </div>
        </PortfolioDetails>}
      </div>
    </section>
  );
}

function PortfolioExperience({ content, language }: { content: HomepageContent; language: Language }) {
  const t = copy[language];
  const experience = publicEntries<BackgroundEntry>(useAdminValue("admin-experience", content.experience));
  const education = publicEntries<BackgroundEntry>(useAdminValue("admin-education", content.education));
  const credentials = publicEntries<Credential>(useAdminValue("admin-certs", content.certifications));
  const monthFormat = new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" });
  const degrees = education.length || content.education ? education : [
    { degree: t.degree, school: "Karakoram International University", period: "2021 – 2025" },
  ];

  return (
    <section className="recruiter-section recruiter-wrap" id="experience" aria-labelledby="experience-heading">
      <div className="recruiter-section-head">
        <h2 id="experience-heading">{t.experience}</h2>
        <ResumeLink className="recruiter-text-link">{t.resume}</ResumeLink>
      </div>
      <div className="recruiter-experience-grid">
        <div id="resume" className="recruiter-experience-list">
          {experience.slice().reverse().map((entry, index) => {
            const role = entry.role || entry.title;
            const title = role?.toLowerCase() === "data managment intern" ? "Data Management Intern"
              : role?.toLowerCase() === "business intelligence intern" ? "Business Intelligence Intern" : role;
            const description = (entry.description || entry.desc || "").split("\n").map((line) => line.replace(/^[-•–]\s+/, "").trim()).filter(Boolean);
            const tools = Array.isArray(entry.technologies) ? entry.technologies : entry.technologies?.split(",").map((tool) => tool.trim());

            return <article className="recruiter-job" key={`${entry.company}-${entry.period}-${index}`}>
              <span className="recruiter-detail-icon"><BriefcaseBusiness size={19} aria-hidden="true" /></span>
              <div>
                <header>
                  <div><h3>{title}</h3><p>{entry.company}</p></div>
                  <span className="recruiter-period">{entry.period?.replace(/\b(sep|jan|jul|aug)\b/gi, (month) => month[0].toUpperCase() + month.slice(1).toLowerCase())}</span>
                </header>
                {description.length > 0 && <ul className="recruiter-job-bullets">{description.map((line) => <li key={line}>{line}</li>)}</ul>}
                {tools?.length ? <ul className="recruiter-tags">{tools.filter(Boolean).map((tool) =>
                  <li key={tool}>{tool.toLowerCase() === "sql" ? "SQL" : tool}</li>)}</ul> : null}
              </div>
            </article>;
          })}
        </div>
        <aside className="recruiter-qualifications">
          {degrees.length > 0 && <div>
            <h3><GraduationCap size={21} aria-hidden="true" />{t.education}</h3>
            {degrees.map((degree, index) => <div className="recruiter-degree" key={index}>
              <strong>{degree.degree || degree.title}</strong>
              <p>{degree.school || degree.institution}</p>
              <p className="recruiter-period">{degree.period}</p>
              {(degree.description || degree.desc) && <p>{degree.description || degree.desc}</p>}
            </div>)}
          </div>}
          {credentials.length > 0 && <div id="certifications">
            <h3><Award size={21} aria-hidden="true" />{t.credentials}</h3>
            <ul className="recruiter-credentials">
              {credentials.map((credential) => {
                const url = externalUrl(credential.verificationUrl || credential.verification_url);
                const date = credential.date ? new Date(credential.date) : null;
                return <li key={credential.id}>
                  <div><strong>{credential.title}</strong><p>{[credential.issuer?.replace(/\s+,/g, ","), date && !Number.isNaN(date.getTime()) && monthFormat.format(date)].filter(Boolean).join(" · ")}</p></div>
                  {url && <ExternalLink href={url}>{t.verify}<span className="sr-only"> · {credential.title}</span></ExternalLink>}
                </li>;
              })}
            </ul>
          </div>}
        </aside>
      </div>
    </section>
  );
}

function PortfolioDetails({ id, title, children, open, defer = false }: {
  id?: string; title: string; children: ReactNode; open?: boolean; defer?: boolean;
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const [hasOpened, setHasOpened] = useState(Boolean(open));

  useEffect(() => {
    if (defer && detailsRef.current?.open) setHasOpened(true);
  }, [defer]);

  return <details ref={detailsRef} className="recruiter-details" id={id} open={open} suppressHydrationWarning onToggle={(event) => {
    if (defer && event.currentTarget.open) setHasOpened(true);
  }}>
    <summary>{title}<ChevronDown size={19} aria-hidden="true" /></summary>
    <div className="recruiter-details-body">
      {!defer || hasOpened || open ? children : <PortfolioLoading />}
    </div>
  </details>;
}

function PortfolioFaq({ t }: { t: typeof copy.en }) {
  return <section className="recruiter-section recruiter-wrap recruiter-faq" id="faq" aria-labelledby="faq-heading">
    <h2 id="faq-heading">{t.faq}</h2>
    <PortfolioDetails title={t.faqResume}>
      <ResumeLink className="recruiter-text-link">{t.resume}</ResumeLink>
    </PortfolioDetails>
    <PortfolioDetails title={t.faqPipeline}>
      <p>{t.faqPipelineAnswer}</p>
      <a className="recruiter-text-link" href="#projects">{t.viewWork}</a>
    </PortfolioDetails>
    <PortfolioDetails title={t.faqContact}>
      <p>{t.faqContactAnswer}</p>
      <a className="recruiter-text-link" href={`mailto:${email}`}>{email}</a>
    </PortfolioDetails>
  </section>;
}

export default function RecruiterPortfolio({ content, onOpenTerminal }: {
  content: HomepageContent;
  onOpenTerminal: () => void;
}) {
  const { language } = useLanguage();
  const t = copy[language];

  useEffect(() => {
    const revealHash = () => {
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id === "whyhireme" ? "experience" : id);
      const disclosure = target?.closest("details");
      if (disclosure && !disclosure.open) {
        disclosure.open = true;
        target?.scrollIntoView();
      } else if (id === "whyhireme") {
        target?.scrollIntoView();
      }
    };
    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => window.removeEventListener("hashchange", revealHash);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.entered = "true";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll("#main-content > .recruiter-section").forEach((section) => {
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="recruiter-portfolio" lang={language}>
      <PortfolioHeader t={t} />
      <main id="main-content" tabIndex={-1}>
        <PortfolioHero content={content} t={t} />
        <PortfolioProjects initial={content.projects} language={language} />
        <PortfolioExperience content={content} language={language} />
        <section className="recruiter-section recruiter-skills" id="skills" aria-labelledby="skills-heading">
          <div className="recruiter-wrap">
            <h2 id="skills-heading">{t.tools}</h2>
            <div className="recruiter-skill-grid">
              {[
                { name: t.engineering, icon: Workflow, tools: ["Python", "SQL", "PostgreSQL", "Dagster", "dbt"] },
                { name: t.analytics, icon: Layers, tools: ["Power BI", "Excel", "Jupyter"] },
                { name: t.cloud, icon: Cloud, tools: ["AWS", "Docker", "Git", "FastAPI"] },
              ].map(({ name, icon: Icon, tools }) => <article className="recruiter-skill" key={name}>
                <span className="recruiter-detail-icon"><Icon size={21} aria-hidden="true" /></span>
                <h3>{name}</h3>
                <ul className="recruiter-tags">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              </article>)}
            </div>
            <PortfolioDetails title={t.skillDetails} defer>
              <Skills initialCoreStack={content.coreStack} initialCloudPlatforms={content.cloudPlatforms} animateOnReveal={false} />
            </PortfolioDetails>
          </div>
        </section>
        <section className="recruiter-section recruiter-wrap" id="contact" aria-labelledby="contact-heading">
          <div className="recruiter-contact">
            <div><h2 id="contact-heading">{t.contactTitle}</h2><p>{t.contactText}</p></div>
            <div className="recruiter-contact-actions">
              <a className="recruiter-button recruiter-button-primary" href={`mailto:${email}`}><Mail size={18} aria-hidden="true" />{t.email}</a>
              <ExternalLink className="recruiter-button recruiter-button-secondary" href={linkedin}><Linkedin size={17} aria-hidden="true" />LinkedIn</ExternalLink>
              <ExternalLink className="recruiter-button recruiter-button-secondary" href={whatsapp}><span aria-hidden="true"><WhatsappIcon size={17} /></span>WhatsApp</ExternalLink>
            </div>
          </div>
          <PortfolioDetails title={t.form} defer><Contact /></PortfolioDetails>
        </section>
        <PortfolioFaq t={t} />
        <section className="recruiter-section recruiter-explore" id="more" aria-labelledby="explore-heading">
          <div className="recruiter-wrap">
            <h2 id="explore-heading">{t.explore}</h2>
            <PortfolioDetails id="services" title={t.services} defer>
              <Services initialServices={content.services} animateOnReveal={false} />
            </PortfolioDetails>
            <PortfolioDetails id="demo" title={t.demos} defer><DemosHub initialDemos={content.demos} /></PortfolioDetails>
            <PortfolioDetails id="blog" title={t.writing} open={content.article !== null || undefined}>
              <Blog initialPosts={content.posts} initialArticle={content.article} />
            </PortfolioDetails>
            <PortfolioDetails id="languages" title={t.beyond} defer>
              <LanguageSkills initialLanguages={content.languages} initialMovies={content.movies} initialBooks={content.books} />
            </PortfolioDetails>
          </div>
        </section>
      </main>
      <footer className="recruiter-footer recruiter-wrap">
        <a className="recruiter-brand" href="#about"><span className="recruiter-brand-icon"><Database size={18} aria-hidden="true" /></span>DataDen</a>
        <div className="recruiter-socials">
          <ExternalLink href={github}><Github size={17} aria-hidden="true" />GitHub</ExternalLink>
          <ExternalLink href={linkedin}><Linkedin size={17} aria-hidden="true" />LinkedIn</ExternalLink>
          <button type="button" onClick={onOpenTerminal}><Terminal size={17} aria-hidden="true" />{t.terminal}</button>
        </div>
      </footer>
    </div>
  );
}
