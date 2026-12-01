import type { MetadataRoute } from "next";
import { getArticles, getCaseStudies, getMaintenance } from "./utils/portfolio-content";
import { SITE_URL } from "./utils/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [maintenance, projects, articles] = await Promise.all([getMaintenance(), getCaseStudies(), getArticles()]);
  return [
    ...(!maintenance ? [{ url: SITE_URL + "/" }] : []),
    ...projects.map(({ slug }) => ({ url: SITE_URL + "/projects/" + slug })),
    ...articles.map(({ slug }) => ({ url: SITE_URL + "/writing/" + slug })),
    { url: SITE_URL + "/demos/doomsday" },
  ];
}
