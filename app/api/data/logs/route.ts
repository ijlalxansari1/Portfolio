import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { verifyAuth } from "@/app/utils/auth";

export async function GET(request: NextRequest) {
  if (!(await verifyAuth(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { docs } = await (await getCMS()).find({ collection: "activity", pagination: false, sort: "-timestamp" });
  return Response.json({ success: true, logs: docs.map(({ timestamp, action, type }) => ({ timestamp, action, type })) });
}
