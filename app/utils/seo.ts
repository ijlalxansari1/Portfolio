import type { Metadata } from "next";

export const SITE_URL = "https://dataden.vercel.app";
export const SITE_NAME = "DataDen";
export const SITE_OWNER = "Ijlal Ansari";

export const PROFILE = {
  github: "https://github.com/ijlalxansari1",
  linkedin: "https://linkedin.com/in/ijlal-ansari-56b0371b0",
  email: "northernlad9023@gmail.com",
  location: "Gilgit, Pakistan",
  resume: "/ijlalansari.pdf",
};

export const DEFAULT_HOME_SEO = {
  title: "Ijlal Ansari | Data Engineer | Python, SQL & ETL",
  description: "Ijlal Ansari is a data engineer building Python and SQL ETL pipelines, data-validation workflows, and automated analytics reporting. Explore projects, experience, and writing.",
};

export const personId = `${SITE_URL}/#person`;
export const websiteId = `${SITE_URL}/#website`;

export function pageMetadata(title: string, description: string, path: string, article = false): Metadata {
  const images = [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ijlal Ansari, Data Engineer" }];
  return {
    title: { absolute: title },
    description,
    authors: [{ name: SITE_OWNER, url: SITE_URL }],
    alternates: { canonical: path },
    openGraph: { type: article ? "article" : "website", title, description, url: path, siteName: SITE_NAME, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
