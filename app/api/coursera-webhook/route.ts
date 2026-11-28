import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";

export async function POST(request: NextRequest) {
  const key = process.env.COURSERA_WEBHOOK_SECRET;
  if (!key || !payloadConfigured) return Response.json({ error: "Webhook is not configured" }, { status: 503 });
  const expected = Buffer.from(`Bearer ${key}`);
  const received = Buffer.from(request.headers.get("authorization") ?? "");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const input = await request.json().catch(() => null);
  if (typeof input?.title !== "string" || !input.title.trim() || typeof input.issuer !== "string" || !input.issuer.trim()) {
    return Response.json({ error: "Title and issuer are required" }, { status: 400 });
  }

  const optionalText = (value: unknown) => typeof value === "string" ? value : "";
  const cms = await getCMS();
  const certification = await cms.create({
    collection: "certifications",
    data: {
      title: input.title, issuer: input.issuer, date: optionalText(input.date) || new Date().toISOString().slice(0, 10),
      credentialId: optionalText(input.credentialId), image: optionalText(input.image),
      verificationUrl: optionalText(input.verificationUrl), status: "Active", position: -Date.now(),
    },
  });
  return Response.json({ success: true, certification });
}
