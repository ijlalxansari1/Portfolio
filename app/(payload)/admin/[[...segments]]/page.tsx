import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import type { Metadata } from "next";
import config, { payloadConfigured } from "../../../../payload.config";
import { getCMS } from "../../../../cms/content";
import { importMap } from "../importMap";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<Record<string, string | string[]>>;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  if (!payloadConfigured) return { title: "DataDen CMS" };
  return generatePageMetadata({ config, params, searchParams });
}

export default async function Page({ params, searchParams }: Props) {
  if (!payloadConfigured) return <main><h1>DataDen CMS</h1><p>Configure the CMS database and secret to continue.</p></main>;
  const cms = await getCMS();
  if (!(await cms.count({ collection: "administrators" })).totalDocs) {
    return <main style={{ padding: "2rem" }}><h1>DataDen CMS</h1><p>Create the first administrator using the CMS setup command.</p></main>;
  }
  return RootPage({ config, importMap, params, searchParams });
}
