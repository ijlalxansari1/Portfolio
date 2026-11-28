import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";
import { verifyAuth } from "@/app/utils/auth";

export async function GET(request: NextRequest) {
  if (!(await verifyAuth(request))) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const { docs } = await (await getCMS()).find({ collection: "messages", pagination: false, sort: "-date" });
  return Response.json(docs.map(({ legacyId, ...message }) => ({ ...message, service_type: message.serviceType })));
}

export async function POST(request: NextRequest) {
  if (!payloadConfigured) return Response.json({ error: "The contact inbox is unavailable" }, { status: 503 });
  const input = await request.json().catch(() => null);
  const name = typeof input?.name === "string" ? input.name.trim() : "";
  const email = typeof input?.email === "string" ? input.email.trim() : "";
  const message = typeof input?.message === "string" ? input.message.trim() : "";
  const serviceType = typeof input?.serviceType === "string" ? input.serviceType.trim() : "";
  if (!name || name.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320 ||
      !message || message.length > 20000 || serviceType.length > 300) {
    return Response.json({ error: "Invalid name, email, subject or message" }, { status: 400 });
  }

  try {
    const saved = await (await getCMS()).create({
      collection: "messages",
      data: { name, email, message, serviceType: serviceType || "Not specified", date: new Date().toISOString(), status: "unread" },
    });
    return Response.json({ success: true, email: { ...saved, service_type: saved.serviceType } });
  } catch {
    return Response.json({ error: "Failed to save message" }, { status: 500 });
  }
}
