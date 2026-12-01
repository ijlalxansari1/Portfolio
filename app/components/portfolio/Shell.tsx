import { Database, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, SITE_OWNER, SITE_URL } from "../../utils/seo";
import "./portfolio.css";

const navigation = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["writing", "Writing"],
  ["contact", "Contact"],
];

export function ResumeLink({ className = "pf-button pf-button-outline" }: { className?: string }) {
  return <a className={className} href={PROFILE.resume} download="Ijlal-Ansari-Resume.pdf">
    <Download size={17} aria-hidden="true" /> Download résumé
  </a>;
}

export function EmailLink({ className = "pf-link", address = false }: { className?: string; address?: boolean }) {
  return <a className={className} href={"mailto:" + PROFILE.email}>
    <Mail size={17} aria-hidden="true" /> {address ? PROFILE.email : "Email me"}
  </a>;
}

export function SocialLinks() {
  return <>
    <a className="pf-link" href={PROFILE.github}><Github size={17} aria-hidden="true" /> GitHub</a>
    <a className="pf-link" href={PROFILE.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
  </>;
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="pf-tags" role="list">{items.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function Breadcrumb({ section, title, path }: { section: "Projects" | "Writing"; title: string; path: string }) {
  const anchor = "/#" + section.toLowerCase();
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: section, item: SITE_URL + anchor },
        { "@type": "ListItem", position: 3, name: title, item: SITE_URL + path },
      ],
    }} />
    <nav className="pf-breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a><span aria-hidden="true">/</span>
      <a href={anchor}>{section}</a><span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  </>;
}

export function PortfolioShell({ children, home = false }: { children: React.ReactNode; home?: boolean }) {
  return <div className="pf">
    <a className="pf-skip" href="#main-content">Skip to content</a>
    <header className="pf-header">
      <div className="pf-wrap pf-header-inner">
        <a className="pf-brand" href="/" aria-label="DataDen home">
          <span><Database size={19} aria-hidden="true" /></span> DataDen<span className="pf-brand-dot" aria-hidden="true">.</span>
        </a>
        <nav aria-label="Primary" className="pf-nav">
          {navigation.map(([id, label]) => <a key={id} href={(home ? "#" : "/#") + id}>{label}</a>)}
        </nav>
        <ResumeLink className="pf-button pf-button-outline pf-header-resume" />
      </div>
    </header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="pf-footer">
      <div className="pf-wrap">
        <div className="pf-footer-top">
          <div><a className="pf-footer-name" href="/">{SITE_OWNER}</a><p>Data Engineer</p></div>
          <div className="pf-link-row"><EmailLink address /><SocialLinks /><ResumeLink className="pf-link" /></div>
        </div>
        <div className="pf-footer-base">
          <small>© {new Date().getUTCFullYear()} {SITE_OWNER}</small>
          <div className="pf-link-row"><a href="/lab">DataDen Lab</a><a href="/demos/doomsday">Data quality demo</a></div>
        </div>
      </div>
    </footer>
  </div>;
}
