import { getStoreData } from "../../cms/content";
import { getPublishedServices } from "./services";

function savedEntries(value: unknown) {
  return Array.isArray(value) ? value : undefined;
}

function publicEntries(value: unknown) {
  return savedEntries(value)?.filter((entry) => entry && entry.status !== "Draft");
}

export async function getHomepageContent(article?: string) {
  const store = await getStoreData();
  const articleId = article ? Number.parseInt(article, 10) : NaN;
  return {
    article: Number.isSafeInteger(articleId) ? articleId : null,
    maintenanceMode: Boolean(store["admin-config"]?.maintenanceMode),
    hero: store["admin-hero"],
    availability: store["admin-availability"],
    experience: publicEntries(store["admin-experience"]),
    education: publicEntries(store["admin-education"]),
    milestones: savedEntries(store["admin-milestones"]),
    services: getPublishedServices(store["admin-services-jr"], "en"),
    demos: publicEntries(store["admin-demos"]),
    coreStack: publicEntries(store["admin-core-stack"]),
    cloudPlatforms: publicEntries(store["admin-cloud-platforms"]),
    projects: publicEntries(store["admin-projects"]),
    languages: publicEntries(store["admin-languages"]),
    movies: publicEntries(store["admin-movies"]),
    books: publicEntries(store["admin-books"]),
    certifications: publicEntries(store["admin-certs"]),
    posts: publicEntries(store["admin-posts"]),
  };
}

export type HomepageContent = Awaited<ReturnType<typeof getHomepageContent>>;
