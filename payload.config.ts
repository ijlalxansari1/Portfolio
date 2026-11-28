import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import { portfolioCollections, portfolioSettings } from "./cms/catalog";
import { activity, administrator, analyticsEvents, analyticsSummary, media, messages } from "./cms/operations";

const projectDir = path.dirname(fileURLToPath(import.meta.url));
const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

export const payloadConfigured = Boolean(process.env.PAYLOAD_DATABASE_URL && process.env.PAYLOAD_SECRET);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || "",
  routes: { admin: "/admin", api: "/api/cms" },
  admin: {
    user: administrator.slug,
    avatar: "default",
    importMap: { baseDir: projectDir, importMapFile: path.join(projectDir, "app", "(payload)", "admin", "importMap.js") },
    meta: { titleSuffix: " | DataDen CMS" },
    components: {
      graphics: {
        Icon: "/cms/ui/Brand#DataDenIcon",
        Logo: "/cms/ui/Brand#DataDenLogo",
      },
      views: { dashboard: { Component: "/cms/ui/Dashboard#Dashboard" } },
    },
  },
  collections: [administrator, media, ...portfolioCollections, messages, activity, analyticsEvents],
  globals: [portfolioSettings, analyticsSummary],
  db: postgresAdapter({
    pool: { connectionString: process.env.PAYLOAD_DATABASE_URL ?? "postgres://127.0.0.1:1/unconfigured", max: 6, connectionTimeoutMillis: 5000 },
    migrationDir: path.join(projectDir, "cms", "migrations"),
    push: false,
    disableCreateDatabase: true,
  }),
  plugins: [vercelBlobStorage({ collections: { media: true }, token: blobToken, alwaysInsertFields: true })],
  graphQL: { disable: true },
  typescript: { outputFile: path.join(projectDir, "cms", "payload-types.ts") },
});
