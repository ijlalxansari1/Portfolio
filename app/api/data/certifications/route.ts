import { NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { getStoreData } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";

export async function GET() {
  try {
    if (payloadConfigured) {
      const entries = (await getStoreData("admin-certs"))["admin-certs"] ?? [];
      return NextResponse.json(entries.map((cert: Record<string, unknown>) => ({
        ...cert, credential_url: cert.credential_url ?? cert.verificationUrl ?? cert.verification_url,
      })));
    }
    const { rows } = await sql`SELECT * FROM certifications ORDER BY id ASC`;
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error reading certifications:", error);
    return NextResponse.json({ error: "Failed to read certifications" }, { status: 500 });
  }
}
