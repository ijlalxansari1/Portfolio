import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDate } from "../../../components/portfolio/PortfolioHome";
import { Breadcrumb, EmailLink, JsonLd, PortfolioShell } from "../../../components/portfolio/Shell";
import { getArticles, getCaseStudies } from "../../../utils/portfolio-content";
import { SITE_NAME, SITE_OWNER, SITE_URL, pageMetadata, personId, websiteId } from "../../../utils/seo";

export const dynamic = "force-dynamic";

type Props = PageProps<"/writing/[slug]">;

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  const article = (await getArticles()).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params);
  return pageMetadata(article.title + " · " + SITE_NAME, article.excerpt, "/writing/" + article.slug, true);
}

export default async function ArticlePage({ params }: Props) {
  const [article, projects] = await Promise.all([getArticle(params), getCaseStudies()]);
  const path = "/writing/" + article.slug;
  const project = projects.find((entry) => entry.slug === article.related);

  return <PortfolioShell>
    <article className="pf-wrap pf-detail">
      <Breadcrumb section="Writing" title={article.title} path={path} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting",
        mainEntityOfPage: SITE_URL + path, headline: article.title, description: article.excerpt,
        image: SITE_URL + "/og-image.jpg", inLanguage: "en", articleSection: article.tag,
        ...(article.date.length === 10 ? { datePublished: article.date } : {}),
        isPartOf: { "@id": websiteId },
        author: { "@type": "Person", name: article.author, ...(article.author === SITE_OWNER ? { "@id": personId, url: SITE_URL + "/" } : {}) },
      }} />
      <header className="pf-detail-header">
        <p className="pf-kicker">{article.tag}</p>
        <h1>{article.title}</h1>
        <p className="pf-intro">{article.excerpt}</p>
        <p>By {article.author}</p>
        <ArticleDate article={article} />
      </header>
      <div className="pf-prose">
        {article.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {article.code && <figure className="pf-code"><figcaption>Example query</figcaption><pre><code>{article.code}</code></pre></figure>}
        <section className="pf-related">
          <h2>Explore the work</h2>
          <p>{project ? <a href={"/projects/" + project.slug}>Read the {project.title} case study</a> : <a href="/#projects">View featured projects</a>}</p>
          <EmailLink />
        </section>
      </div>
    </article>
  </PortfolioShell>;
}
