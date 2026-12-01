import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, JsonLd, PortfolioShell, Tags } from "../../../components/portfolio/Shell";
import { BankSample, ProjectLinks, ScorersChart, UclDataModel } from "../../../components/portfolio/ProjectEvidence";
import { getArticles, getCaseStudies } from "../../../utils/portfolio-content";
import { SITE_OWNER, SITE_URL, pageMetadata, personId } from "../../../utils/seo";

export const dynamic = "force-dynamic";

type Props = PageProps<"/projects/[slug]">;

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = (await getCaseStudies()).find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  return pageMetadata(project.title + " · " + SITE_OWNER, project.summary, "/projects/" + project.slug, true);
}

export default async function ProjectPage({ params }: Props) {
  const [project, articles] = await Promise.all([getProject(params), getArticles()]);
  const path = "/projects/" + project.slug;
  const related = articles.filter((article) => article.related === project.slug).slice(0, 2);
  const image = project.preview;

  return <PortfolioShell>
    <article className="pf-wrap pf-detail">
      <Breadcrumb section="Projects" title={project.title} path={path} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CreativeWork", name: project.title,
        description: project.summary, url: SITE_URL + path, creator: { "@id": personId, name: SITE_OWNER },
        ...(image ? { image: SITE_URL + image.src } : {}),
        sameAs: project.repository,
      }} />
      <header className="pf-detail-header">
        <p className="pf-kicker">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="pf-intro">{project.summary}</p>
        <Tags items={project.stack} />
        <ProjectLinks project={project} />
        {project.metrics.length > 0 && <ul className="pf-metrics" role="list">
          {project.metrics.map(({ value, label }) => <li key={label}><strong>{value}</strong> {label}</li>)}
        </ul>}
      </header>
      <figure className="pf-architecture">
        <figcaption>How it works</figcaption>
        <ol aria-label="Workflow stages" role="list">
          {project.flow.map(({ title, detail }) => <li key={title}><strong>{title}</strong><span>{detail}</span></li>)}
        </ol>
      </figure>
      <div className="pf-detail-grid">
        <div className="pf-prose">
          {project.sections.map(({ title, body }) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
          {related.length > 0 && <section className="pf-related">
            <h2>Related writing</h2>
            {related.map((article) => <p key={article.slug}><a href={"/writing/" + article.slug}>{article.title}</a></p>)}
          </section>}
        </div>
        <aside className="pf-proof-column" aria-label="Project evidence">
          {project.slug === "champions-league-etl" && <><ScorersChart /><UclDataModel /></>}
          {project.slug === "bank-etl" && <BankSample />}
          {image && <figure className="pf-content-image">
            <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
            <figcaption>{image.caption}</figcaption>
          </figure>}
          {project.sample && <figure className="pf-code">
            <figcaption>{project.sample.label}</figcaption>
            <pre><code>{project.sample.code}</code></pre>
          </figure>}
          {project.evidence.length > 0 && <section className="pf-source-links">
            <h2>Project files</h2>
            <ul>{project.evidence.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </section>}
        </aside>
      </div>
    </article>
  </PortfolioShell>;
}
