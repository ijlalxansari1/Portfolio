import type { NextRequest } from "next/server";
import { verifyAuth } from "@/app/utils/auth";
import { getStoreData } from "@/cms/content";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!(await verifyAuth(request))) {
    return Response.json({ error: "Unauthorized" }, { status: 401, headers });
  }

  const content = await getStoreData();
  const sortedContent = Object.fromEntries(Object.keys(content).sort().map((key) => [key, content[key]]));
  return new Response(JSON.stringify(sortedContent, null, 2) + "\n", {
    headers: {
      ...headers,
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="dataden-site-content.json"',
    },
  });
}
