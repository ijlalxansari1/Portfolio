import { NextResponse } from "next/server";
import { sql } from "@vercel/postgres";
import { getStoreData } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";

export async function GET() {
  try {
    if (payloadConfigured) return NextResponse.json((await getStoreData("admin-posts"))["admin-posts"] ?? []);
    const { rows } = await sql`SELECT * FROM blogs ORDER BY id ASC`;
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error reading blogs:", error);
    return NextResponse.json({ error: "Failed to read blogs" }, { status: 500 });
  }
}
