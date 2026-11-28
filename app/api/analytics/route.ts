import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { visitorToken } from "@/cms/analytics";
import { verifyAuth } from "@/app/utils/auth";

export async function GET(request: NextRequest) {
  if (!(await verifyAuth(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const cms = await getCMS();
  const [history, events] = await Promise.all([
    cms.findGlobal({ slug: "analytics-summary" }),
    cms.find({ collection: "analytics-events", pagination: false, select: { section: true, visitor: true, timestamp: true } }),
  ]);
  const today = new Date().toISOString().slice(0, 10);
  const sections = new Map<string, number>(Object.entries(history.sections ?? {}).map(([name, value]) => [name, Number(value)]));
  const historicalVisitors = Array.isArray(history.visitors) ? history.visitors.filter((value): value is string => typeof value === "string") : [];
  const visitors = new Set(historicalVisitors.map(visitorToken));
  let todayViews = history.lastReset === today ? history.todayViews ?? 0 : 0;
  for (const event of events.docs) {
    if (event.section) sections.set(event.section, (sections.get(event.section) ?? 0) + 1);
    if (event.visitor) visitors.add(event.visitor);
    if (event.timestamp?.startsWith(today)) todayViews++;
  }

  return Response.json({
    totalViews: (history.totalViews ?? 0) + events.totalDocs,
    uniqueVisitors: Math.max(history.uniqueVisitors ?? 0, historicalVisitors.length) + visitors.size - historicalVisitors.length,
    todayViews,
    popularSections: [...sections].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([section, views]) => ({ section, views })),
  });
}
