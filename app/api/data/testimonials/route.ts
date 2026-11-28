import { getStoreData } from "@/cms/content";
import legacyTestimonials from "../testimonials.json";

export async function GET() {
  const current = await getStoreData("admin-testimonials");
  return Response.json(current["admin-testimonials"] ?? legacyTestimonials);
}
