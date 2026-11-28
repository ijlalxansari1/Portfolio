import type { NextRequest } from "next/server";
import { getStoreData } from "@/cms/content";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const key = params.get("key");
  const store = await getStoreData(key ?? undefined);
  if (key) return Response.json({ data: store[key] ?? null });
  const data = { ...store };
  if (params.get("all") !== "true") delete data["admin-certs"];
  return Response.json({ data });
}
