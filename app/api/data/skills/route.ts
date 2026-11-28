import { NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { getStoreData } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";

export async function GET() {
  try {
    if (payloadConfigured) return NextResponse.json((await getStoreData("admin-skills"))["admin-skills"]?.tools ?? []);
    const { rows } = await sql`SELECT * FROM skills ORDER BY id ASC`;
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error reading skills:", error);
    return NextResponse.json({ error: "Failed to read skills" }, { status: 500 });
  }
}
