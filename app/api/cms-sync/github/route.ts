import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { verifyAuth } from "@/app/utils/auth";

interface Repository {
  id: number;
  name: string;
  description?: string;
  language?: string;
  html_url: string;
  homepage?: string;
  fork?: boolean;
}

const normalizeTitle = (title?: string | null) => (title ?? "").toLowerCase().replace(/[-_\s]/g, "");
const placeholderImage = "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800";

export async function POST(request: NextRequest) {
  if (!(await verifyAuth(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const cms = await getCMS();
  const settings = await cms.findGlobal({ slug: "portfolio-settings" });
  const username = settings.githubUsername?.trim();
  if (!username) return Response.json({ error: "Set your GitHub username in Portfolio Settings first." }, { status: 400 });

  try {
    const github = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(7000),
      cache: "no-store",
    });
    if (!github.ok) return Response.json({ error: "GitHub could not load the repositories." }, { status: 502 });
    const repos: Repository[] = await github.json();
    const { docs } = await cms.find({ collection: "projects", pagination: false, select: { title: true, githubUrl: true } });
    const titles = new Set(docs.map(({ title }) => normalizeTitle(title)));
    const urls = new Set(docs.map(({ githubUrl }) => githubUrl?.toLowerCase()));
    let imported = 0;
    for (const repo of repos) {
      const title = normalizeTitle(repo.name);
      const url = repo.html_url?.toLowerCase();
      if (!title || !url || repo.fork || titles.has(title) || urls.has(url)) continue;
      const migrationKey = `github-project:${repo.id}`;
      try {
        await cms.create({
          collection: "projects",
          data: {
            title: repo.name.replace(/[-_]/g, " "),
            description: repo.description || "Imported from GitHub",
            status: "Draft",
            tag: repo.language || "GitHub",
            githubUrl: repo.html_url,
            liveUrl: repo.homepage || "",
            image: placeholderImage,
            position: -Date.now(),
            migrationKey,
          },
        });
        imported++;
      } catch (error) {
        const duplicate = await cms.count({ collection: "projects", where: { migrationKey: { equals: migrationKey } } });
        if (!duplicate.totalDocs) throw error;
      }
      titles.add(title);
      urls.add(url);
    }
    return Response.json({ imported });
  } catch {
    return Response.json({ error: "GitHub sync failed." }, { status: 502 });
  }
}
