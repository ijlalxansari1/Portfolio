import { NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { getStoreData } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";

export async function GET() {
  try {
    if (payloadConfigured) {
      const entries = (await getStoreData("admin-projects"))["admin-projects"] ?? [];
      return NextResponse.json(entries.map((project: Record<string, unknown>) => ({
        ...project, github_url: project.github_url ?? project.githubUrl, demo_url: project.demo_url ?? project.liveUrl,
      })));
    }
    const { rows } = await sql`SELECT * FROM projects ORDER BY id ASC`;
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error reading projects:", error);
    return NextResponse.json({ error: "Failed to read projects" }, { status: 500 });
  }
}
