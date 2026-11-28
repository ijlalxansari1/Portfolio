import type { NextRequest } from "next/server";
import { getCMS } from "@/cms/content";
import { payloadConfigured } from "@/payload.config";

export async function verifyAuth(request: NextRequest): Promise<boolean> {
  if (!payloadConfigured) return false;
  try {
    const { user } = await (await getCMS()).auth({ headers: request.headers });
    return user?.collection === "administrators";
  } catch {
    return false;
  }
}
