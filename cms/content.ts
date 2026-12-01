import { cache } from "react";
import { getPayload } from "payload";
import config, { payloadConfigured } from "../payload.config";
import legacyStore from "../app/api/data/admin-store.json";
import { contentCollections, settingsFields } from "./catalog";

export type ContentRecord = Record<string, any>;
export const getCMS = () => getPayload({ config });
const getPublicSettings = cache(async () => (await getCMS()).findGlobal({ slug: "portfolio-settings", depth: 0 }));

const publicKeys = new Set([...Object.keys(settingsFields), ...contentCollections.map(({ key }) => key)]);

export function publicContent(data: ContentRecord) {
  return Object.fromEntries(Object.entries(data).flatMap(([key, value]) => {
    if (!publicKeys.has(key)) return [];
    const visible = Array.isArray(value) ? value.filter((entry) => {
      const status = typeof entry?.status === "string" ? entry.status.toLowerCase() : "";
      return status !== "draft";
    }) : value;
    return [[key, visible]];
  }));
}

export function encodeEntry(catalog: (typeof contentCollections)[number], entry: ContentRecord) {
  return Object.fromEntries(catalog.fields.flatMap((field) => {
    if (!("name" in field) || field.name.endsWith("Upload")) return [];
    let value = field.name === "verificationUrl" ? entry.verificationUrl ?? entry.verification_url : entry[field.name];
    if (field.type === "select" && value === undefined) value = null;
    if (field.type === "array" && field.name === "content" && Array.isArray(value)) {
      value = value.map((item) => typeof item === "string" ? { value: item } : item);
    }
    if (field.type === "text" && field.hasMany && typeof value === "string") {
      value = value.split(",").map((item) => item.trim()).filter(Boolean);
    }
    if (field.type === "text" && !field.hasMany && typeof value === "number") value = String(value);
    return value === undefined ? [] : [[field.name, value]];
  }));
}

function omitInternalArrayIds(value: unknown): unknown {
  if (!Array.isArray(value)) return value;
  return value.map((item) => {
    if (!item || typeof item !== "object") return item;
    const { id, ...fields } = item;
    return fields;
  });
}

export function decodeEntry(catalog: (typeof contentCollections)[number], doc: ContentRecord) {
  const original = doc.legacy ?? {};
  const entry = { ...original };
  if (original.id === undefined && catalog.identity) {
    entry.id = catalog.identity === "number" ? 1_000_000_000 + Number(doc.id) : `cms-${doc.id}`;
  }
  for (const field of catalog.fields) {
    if (!("name" in field) || field.name.endsWith("Upload")) continue;
    const name = field.name;
    let value = doc[name];
    if (field.type === "array") {
      value = name === "content" && Array.isArray(value) ? value.map((row) => row.value) : omitInternalArrayIds(value);
    }
    if (value === null || value === undefined || (Array.isArray(value) && value.length === 0 && original[name] === undefined)) {
      if (original[name] !== undefined && original[name] !== null) entry[name] = undefined;
      continue;
    }
    entry[name] = value;
  }
  for (const field of catalog.media ?? []) {
    const relationship = doc[`${field}Upload`];
    if (field === "gallery" && Array.isArray(relationship) && relationship.length) {
      entry.gallery = [...(entry.gallery ?? []), ...relationship.flatMap((asset) => asset?.url ? [asset.url] : [])];
    } else if (relationship?.url) {
      entry[field] = relationship.url;
    }
  }
  return entry;
}

function cleanSetting(value: any): any {
  if (Array.isArray(value)) return value.map(cleanSetting);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).flatMap(([key, entry]) =>
    entry === null || entry === undefined ? [] : [[key, cleanSetting(entry)]],
  ));
}

export const getStoreData = cache(async (requestedKey?: string): Promise<ContentRecord> => {
  if (!payloadConfigured) return publicContent(legacyStore);
  const cms = await getCMS();
  const settings = await getPublicSettings();
  if (!settings.importedAt) return publicContent(legacyStore);

  const data: ContentRecord = {};
  for (const [key, field] of Object.entries(settingsFields)) {
    if (requestedKey && key !== requestedKey) continue;
    const value = field === "skills" && settings.skills
      ? cleanSetting({ ...settings.skills, tools: omitInternalArrayIds(settings.skills.tools) })
      : cleanSetting(settings[field]);
    if (value !== null && value !== undefined && (typeof value !== "object" || Array.isArray(value) || Object.keys(value).length)) {
      data[key] = value;
    }
  }
  const imported = settings.legacy as { presentKeys?: string[] } | undefined;
  await Promise.all(contentCollections.filter(({ key }) => !requestedKey || key === requestedKey).map(async (catalog) => {
    const { docs } = await cms.find({ collection: catalog.slug, depth: 1, pagination: false });
    if (docs.length || imported?.presentKeys?.includes(catalog.key)) {
      data[catalog.key] = docs.map((doc) => decodeEntry(catalog, doc));
    }
  }));
  return publicContent(data);
});
