import type { Metadata } from "next";
import Home from "../../Home";
import { getHomepageContent } from "../../utils/homepage-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "DataDen Lab · Demos and experiments",
  description: "Explore DataDen’s interactive demos, themes, and other experiments.",
  alternates: { canonical: "/lab" },
  robots: { index: false, follow: true },
};

export default async function LabPage({ searchParams }: PageProps<"/lab">) {
  const { article } = await searchParams;
  return <Home content={await getHomepageContent(typeof article === "string" ? article : article?.[0])} />;
}
