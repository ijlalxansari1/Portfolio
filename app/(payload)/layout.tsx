import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { ServerFunctionClient } from "payload";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import "@payloadcms/next/css";
import "./admin.css";
import config, { payloadConfigured } from "../../payload.config";
import { importMap } from "./admin/importMap";

export const metadata: Metadata = {
  title: "DataDen CMS",
  robots: { index: false, follow: false },
};

const serverFunction: ServerFunctionClient = async (args) => {
  "use server";
  return handleServerFunctions({ ...args, config, importMap });
};

export default function PayloadLayout({ children }: { children: ReactNode }) {
  if (!payloadConfigured) {
    return <html lang="en"><body>{children}</body></html>;
  }
  return <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>{children}</RootLayout>;
}
