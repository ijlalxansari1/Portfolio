import { BarChart3, Database, FileText, GitBranch, MapPin, ShieldCheck, Workflow } from "lucide-react";
import { featuredCases, journey, type CaseStudy } from "../../utils/case-studies";
import type { getBackground, PortfolioArticle } from "../../utils/portfolio-content";
import { PROFILE, SITE_OWNER } from "../../utils/seo";
import { EmailLink, PortfolioShell, ResumeLink, SocialLinks, Tags } from "./Shell";
import { ProjectCard } from "./ProjectEvidence";

const skills = [
  { title: "Pipelines & modeling", icon: Database, tags: ["Python", "SQL", "pandas", "PostgreSQL", "SQLite", "ETL"],
    evidence: "Champions League ETL", href: "/projects/champions-league-etl", fallback: "#projects" },
  { title: "Analytics & reporting", icon: BarChart3, tags: ["Power BI", "Excel", "Jupyter", "Data visualization"],
    evidence: "Internship experience", href: "#experience", fallback: "#writing" },
  { title: "Data quality & governance", icon: ShieldCheck, tags: ["Data validation", "Audit logging", "Git"],
    evidence: "SQL validation checks", href: "/writing/sql-data-quality-checks", fallback: "#writing" },
];

function Hero({ background, projects }: { background: Awaited<ReturnType<typeof getBackground>>; projects: CaseStudy[] }) {
  const internships = background.experience.filter((entry) => /intern/i.test(entry.role)).length;
  const featuredCount = projects.filter((entry) => featuredCases.some((featured) => featured.slug === entry.slug)).length;
  return <>
    <section className="pf-hero pf-wrap" id="about" aria-labelledby="identity">
      <div className="pf-hero-copy">
        <p className="pf-status"><span aria-hidden="true" /> Open to internships and entry-level roles</p>
        <h1 id="identity">{SITE_OWNER} <span>Data Engineer</span></h1>
        <p className="pf-intro">I build Python and SQL pipelines, validate datasets, and automate analytics reporting.</p>
        <p className="pf-availability">Open to data engineering, analytics engineering, and data analyst roles.</p>
        <p className="pf-location"><MapPin size={16} aria-hidden="true" /> {PROFILE.location}</p>
        <div className="pf-actions">
          <a className="pf-button pf-button-primary" href="#projects">View projects</a>
          <ResumeLink />
          <EmailLink className="pf-button pf-button-outline" />
        </div>
        <div className="pf-link-row pf-hero-social"><SocialLinks /></div>
      </div>
      <figure className="pf-portrait">
        <div className="pf-portrait-grid">
          <img src="/proof/ijlal-portrait.webp" width="584" height="730" alt="Portrait of Ijlal Ansari" fetchPriority="high" />
        </div>
        <figcaption><Workflow size={17} aria-hidden="true" /> Extract <span aria-hidden="true">/</span> Transform <span aria-hidden="true">/</span> Load</figcaption>
      </figure>
    </section>
    <div className="pf-wrap">
      <ul className="pf-proof" aria-label="Portfolio highlights" role="list">
        {featuredCount > 0 && <li><Workflow size={20} aria-hidden="true" /><span><strong>{featuredCount}</strong> featured data {featuredCount === 1 ? "project" : "projects"}</span></li>}
        {internships > 0 && <li><BarChart3 size={20} aria-hidden="true" /><span><strong>{internships}</strong> data &amp; BI {internships === 1 ? "internship" : "internships"}</span></li>}
        <li><Database size={20} aria-hidden="true" /><span><strong>Python &amp; SQL</strong> for ETL and reporting</span></li>
      </ul>
    </div>
  </>;
}

export function PortfolioHome({ projects, background, articles }: {
  projects: CaseStudy[];
  background: Awaited<ReturnType<typeof getBackground>>;
  articles: PortfolioArticle[];
}) {
  const featuredSlugs = new Set(featuredCases.map(({ slug }) => slug));
  const featured = projects.filter(({ slug }) => featuredSlugs.has(slug));
  const additional = projects.filter(({ slug }) => !featuredSlugs.has(slug));
  const flagship = featured.find(({ slug }) => slug === "champions-league-etl");
  const selected = articles.slice(0, 3);
  const moreWriting = articles.slice(3);
  return <PortfolioShell home>
    <Hero background={background} projects={projects} />
    <section className="pf-wrap pf-section" id="projects" aria-labelledby="projects-heading">
      <div className="pf-section-head">
        <h2 id="projects-heading">Featured projects</h2>
        <p>Source data, design decisions, and the output each project produced.</p>
      </div>
      {flagship && <ProjectCard project={flagship} lead />}
      <div className="pf-project-grid">
        {featured.filter((project) => project !== flagship).map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      <div className="pf-more-projects">
        {additional.map((project) => <article key={project.slug}>
          <h3><a href={"/projects/" + project.slug}>{project.title}</a></h3><p>{project.summary}</p>
        </article>)}
        <article><h3><a href={journey.url}>Data engineering journey</a></h3><p>{journey.summary}</p></article>
      </div>
    </section>
    <section className="pf-section pf-section-muted" id="experience" aria-labelledby="experience-heading">
      <div className="pf-wrap">
        <span id="whyhireme" aria-hidden="true" />
        <div className="pf-section-head"><h2 id="experience-heading">Experience &amp; impact</h2></div>
        {background.experience.length === 0 && <p><ResumeLink /></p>}
        <div className="pf-experience">
          {background.experience.map((entry) => <article className="pf-job" key={entry.company + entry.role + entry.period}>
            <div>
              <p className="pf-kicker">{entry.company}</p>
              <h3>{entry.role}</h3>
              <p className="pf-meta">{[entry.sector, entry.period].filter(Boolean).join(" · ")}</p>
              <ul className="pf-bullets">{entry.bullets.map((bullet, index) => <li key={index}>{bullet}</li>)}</ul>
              <Tags items={entry.stack} />
            </div>
            {entry.impact && <div className="pf-impact">
              <strong>{entry.impact}</strong><p>{entry.measure}</p>
              <details><summary>How I measured impact</summary><p>{entry.note}</p></details>
            </div>}
          </article>)}
        </div>
      </div>
    </section>
    <section className="pf-wrap pf-section" id="skills" aria-labelledby="skills-heading">
      <div className="pf-section-head"><h2 id="skills-heading">Technical skills</h2></div>
      <div className="pf-card-grid">
        {skills.map(({ title, icon: Icon, tags, evidence, href, fallback }) => {
          const hasEvidence = href.startsWith("/projects/") ? Boolean(flagship) : href !== "#experience" || background.experience.length > 0;
          return <article className="pf-skill" key={title}>
            <span className="pf-icon"><Icon size={21} aria-hidden="true" /></span>
            <h3>{title}</h3><Tags items={tags} />
            {hasEvidence && <a href={href}>{evidence}</a>}
            {!hasEvidence && <a href={fallback}>Related work</a>}
          </article>;
        })}
      </div>
    </section>
    <section className="pf-wrap pf-section pf-section-rule" id="writing" aria-labelledby="writing-heading">
      <span id="blog" aria-hidden="true" />
      <div className="pf-section-head"><h2 id="writing-heading">Selected writing</h2><p>Notes on ETL, data quality, and governance.</p></div>
      <div className="pf-card-grid">
        {selected.map((article) => <article className="pf-writing" key={article.slug}>
          <p className="pf-kicker"><FileText size={16} aria-hidden="true" /> {article.tag}</p>
          <h3><a href={"/writing/" + article.slug}>{article.title}</a></h3>
          <p>{article.excerpt}</p>
          <ArticleDate article={article} />
        </article>)}
      </div>
      {moreWriting.length > 0 && <ul className="pf-other-writing">
        {moreWriting.map((article) => <li key={article.slug}><a href={"/writing/" + article.slug}>{article.title}</a></li>)}
      </ul>}
    </section>
    {(background.education.length > 0 || background.certifications.length > 0) && <section className="pf-section pf-section-muted" id="education" aria-labelledby="education-heading">
      <div className="pf-wrap">
        <div className="pf-section-head"><h2 id="education-heading">Education &amp; certifications</h2></div>
        <div className="pf-education">
          {background.education.map((entry) => <article className="pf-degree" key={entry.degree + entry.school}>
            <p className="pf-kicker">Education</p><h3>{entry.degree}</h3><p>{entry.school}</p><p className="pf-meta">{entry.period}</p>
          </article>)}
          {background.certifications.length > 0 && <div className="pf-credentials">
            {background.certifications.map((entry) => <article key={entry.href}>
              <h3><a href={entry.href} aria-label={"Verify " + entry.title}>{entry.title}</a></h3>
              <p className="pf-meta">{entry.issuer}</p>
            </article>)}
          </div>}
        </div>
      </div>
    </section>}
    <section className="pf-wrap pf-section" id="contact" aria-labelledby="contact-heading">
      <div className="pf-contact">
        <div>
          <p className="pf-kicker"><GitBranch size={17} aria-hidden="true" /> Contact</p>
          <h2 id="contact-heading">Let’s build reliable data systems.</h2>
          <p>I’m open to data engineering, analytics engineering, and data analyst internships or entry-level roles. Email me about roles, collaborations, or questions about my work.</p>
        </div>
        <div>
          <div className="pf-actions"><EmailLink className="pf-button pf-button-primary" /><ResumeLink /></div>
          <div className="pf-link-row pf-contact-links"><SocialLinks /></div>
          <p className="pf-location"><MapPin size={16} aria-hidden="true" /> {PROFILE.location}</p>
        </div>
      </div>
    </section>
  </PortfolioShell>;
}

export function ArticleDate({ article }: { article: PortfolioArticle }) {
  return <p className="pf-meta">
    {article.dateLabel && <><time dateTime={article.date || undefined}>{article.dateLabel}</time> · </>}
    {article.minutes}
  </p>;
}
