import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { visitorToken } from "@/cms/analytics";
import { payloadConfigured } from "@/payload.config";

export async function POST(request: NextRequest) {
  if (!payloadConfigured) return Response.json({ error: "Analytics is unavailable" }, { status: 503 });
  const input = await request.json().catch(() => null);
  if (!input || (input.section !== undefined && (typeof input.section !== "string" || input.section.length > 80))) {
    return Response.json({ error: "Invalid analytics event" }, { status: 400 });
  }
  const visitor = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip");
  try {
    await (await getCMS()).create({ collection: "analytics-events", data: {
      type: input.section ? "section_view" : "page_view",
      section: input.section || undefined,
      visitor: visitor ? visitorToken(visitor) : undefined,
      timestamp: new Date().toISOString(),
    } });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to track analytics" }, { status: 500 });
  }
}
