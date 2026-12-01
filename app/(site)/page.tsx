import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PortfolioHome } from "../components/portfolio/PortfolioHome";
import { EmailLink, JsonLd, PortfolioShell, ResumeLink } from "../components/portfolio/Shell";
import { getArticles, getBackground, getCaseStudies, getMaintenance } from "../utils/portfolio-content";
import { DEFAULT_HOME_SEO, PROFILE, SITE_NAME, SITE_OWNER, SITE_URL, pageMetadata, personId, websiteId } from "../utils/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    ...pageMetadata(DEFAULT_HOME_SEO.title, DEFAULT_HOME_SEO.description, "/"),
    ...(await getMaintenance() ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function Page({ searchParams }: PageProps<"/">) {
  if (await getMaintenance()) return <PortfolioShell home>
    <div className="pf-wrap pf-detail"><header className="pf-detail-header">
      <h1>{SITE_OWNER}</h1><p className="pf-intro">DataDen is temporarily unavailable.</p>
      <div className="pf-actions"><ResumeLink /><EmailLink /></div>
    </header></div>
  </PortfolioShell>;

  const [{ article }, articles, background, projects] = await Promise.all([
    searchParams, getArticles(), getBackground(), getCaseStudies(),
  ]);
  if (typeof article === "string" && /^\d+$/.test(article)) {
    const entry = articles.find((post) => post.id === Number(article));
    if (entry) redirect("/writing/" + entry.slug);
  }

  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person", "@id": personId, name: SITE_OWNER, jobTitle: "Data Engineer",
          url: SITE_URL + "/", image: SITE_URL + "/proof/ijlal-portrait.webp",
          sameAs: [PROFILE.github, PROFILE.linkedin],
        },
        {
          "@type": "WebSite", "@id": websiteId, url: SITE_URL + "/", name: SITE_NAME,
          alternateName: "Ijlal Ansari Portfolio", publisher: { "@id": personId },
        },
        {
          "@type": "ProfilePage", url: SITE_URL + "/", mainEntity: { "@id": personId },
          isPartOf: { "@id": websiteId },
        },
      ],
    }} />
    <PortfolioHome background={background} articles={articles} projects={projects} />
  </>;
}
