import path from "node:path";
import type { CollectionConfig, GlobalConfig } from "payload";
import { adminOnly } from "./catalog";

export const administrator: CollectionConfig = {
  slug: "administrators",
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000 },
  admin: { group: "Site", useAsTitle: "email" },
  access: { admin: ({ req }) => req.user?.collection === "administrators", create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [{ name: "name", type: "text" }],
};

export const media: CollectionConfig = {
  slug: "media",
  admin: { group: "Portfolio", useAsTitle: "filename" },
  access: {
    read: () => true,
    create: (args) => (process.env.VERCEL !== "1" || Boolean(process.env.BLOB_READ_WRITE_TOKEN)) && adminOnly(args),
    update: (args) => (process.env.VERCEL !== "1" || Boolean(process.env.BLOB_READ_WRITE_TOKEN)) && adminOnly(args),
    delete: adminOnly,
  },
  upload: {
    staticDir: path.resolve(".local/payload-media"),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "audio/mpeg", "audio/mp4", "audio/ogg", "audio/wav"],
  },
  fields: [{ name: "alt", type: "text" }],
};

export const messages: CollectionConfig = {
  slug: "messages",
  admin: { group: "Operations", useAsTitle: "name", defaultColumns: ["name", "email", "serviceType", "date", "status"] },
  defaultSort: "-date",
  access: { create: adminOnly, read: adminOnly, update: adminOnly, delete: adminOnly },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "email", type: "email", required: true },
    { name: "serviceType", type: "text" },
    { name: "message", type: "textarea", required: true },
    { name: "date", type: "date", admin: { date: { pickerAppearance: "dayAndTime" } } },
    { name: "status", type: "select", options: ["unread", "read"], defaultValue: "unread" },
    { name: "legacyId", type: "text", unique: true, admin: { hidden: true } },
  ],
};

export const activity: CollectionConfig = {
  slug: "activity",
  admin: { group: "Operations", useAsTitle: "action", defaultColumns: ["timestamp", "action", "type"] },
  defaultSort: "-timestamp",
  access: { create: () => false, read: adminOnly, update: () => false, delete: () => false },
  fields: [
    { name: "timestamp", type: "date" },
    { name: "action", type: "text" },
    { name: "type", type: "text" },
    { name: "legacyId", type: "text", unique: true, admin: { hidden: true } },
  ],
};

export const analyticsEvents: CollectionConfig = {
  slug: "analytics-events",
  admin: { group: "Operations", useAsTitle: "type", defaultColumns: ["type", "section", "timestamp"] },
  defaultSort: "-timestamp",
  access: { create: () => false, read: adminOnly, update: () => false, delete: () => false },
  fields: [
    { name: "type", type: "text", required: true },
    { name: "section", type: "text" },
    { name: "visitor", type: "text", admin: { hidden: true } },
    { name: "metadata", type: "json" },
    { name: "timestamp", type: "date", index: true },
  ],
};

export const analyticsSummary: GlobalConfig = {
  slug: "analytics-summary",
  label: "Historical Analytics",
  admin: { group: "Operations" },
  access: { read: adminOnly, update: () => false },
  fields: [
    ...["totalViews", "uniqueVisitors", "todayViews"].map((name) => ({ name, type: "number", admin: { readOnly: true } }) as const),
    { name: "lastReset", type: "text", admin: { readOnly: true } },
    { name: "sections", type: "json", admin: { readOnly: true } },
    { name: "visitors", type: "json", admin: { hidden: true } },
  ],
};
