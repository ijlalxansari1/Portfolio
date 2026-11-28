import { createLocalReq } from "payload";
import { Pool } from "pg";
import { readFile } from "node:fs/promises";
import { contentCollections, settingsFields } from "../cms/catalog";
import { encodeEntry, getCMS, type ContentRecord } from "../cms/content";
import legacyStore from "../app/api/data/admin-store.json";
import legacyMessages from "../app/api/data/emails.json";
import legacyActivity from "../app/api/data/logs.json";
import legacyAnalytics from "../app/api/data/analytics.json";
import { defaultArticles } from "../app/utils/defaultArticles";
import { payloadConfigured } from "../payload.config";

async function inboxSnapshot(store: ContentRecord) {
  const local = [...(store["admin-submissions"] ?? []), ...legacyMessages];
  if (!process.env.LEGACY_DATABASE_URL) return local;
  const legacy = new Pool({ connectionString: process.env.LEGACY_DATABASE_URL, max: 1, connectionTimeoutMillis: 5000 });
  try {
    const { rows } = await legacy.query("SELECT * FROM emails ORDER BY id");
    const ids = new Set(rows.map((row) => String(row.id)));
    return [...rows, ...local.filter((row) => !ids.has(String(row.id)))];
  } finally {
    await legacy.end();
  }
}

async function main() {
  if (!payloadConfigured) throw new Error("Set PAYLOAD_DATABASE_URL and PAYLOAD_SECRET before importing.");
  const cms = await getCMS();
  try {
    const previous = await cms.findGlobal({ slug: "portfolio-settings" });
    if (previous.importedAt) {
      console.log("Legacy content is already imported.");
      return;
    }
    const snapshot: ContentRecord = process.env.LEGACY_CONTENT_FILE
      ? JSON.parse(await readFile(process.env.LEGACY_CONTENT_FILE, "utf8"))
      : legacyStore;
    const store: ContentRecord = {
      ...snapshot,
      "admin-posts": snapshot["admin-posts"] ?? defaultArticles,
      "admin-education": snapshot["admin-education"] ?? [
        { degree: "BS in Software Engineering", school: "Karakoram International University", period: "2021 – 2025" },
      ],
    };
    const inbox = await inboxSnapshot(store);
    const transactionID = await cms.db.beginTransaction();
    if (transactionID === null) throw new Error("The CMS database did not start an import transaction.");
    const req = await createLocalReq({}, cms);
    req.transactionID = transactionID;

    try {
      let imported = 0;
      for (const catalog of contentCollections) {
        const records = store[catalog.key];
        if (!Array.isArray(records)) continue;
        for (const [position, entry] of records.entries()) {
          await cms.create({
            collection: catalog.slug,
            req,
            data: {
              ...encodeEntry(catalog, entry),
              migrationKey: `${catalog.key}:${position}`,
              position: position * 10,
              legacy: entry,
            },
          });
          imported++;
        }
      }

      const importedMessages = new Set<string>();
      for (const [position, message] of inbox.entries()) {
        if (!message.name || !message.email || !message.message) continue;
        const messageKey = JSON.stringify([message.id, message.email, message.message]);
        if (importedMessages.has(messageKey)) continue;
        importedMessages.add(messageKey);
        const markedRead = (store["admin-read-messages"] ?? []).includes(message.id);
        await cms.create({ collection: "messages", req, data: {
          name: message.name,
          email: message.email,
          message: message.message,
          serviceType: message.serviceType ?? message.service_type ?? message.subject ?? "Not specified",
          date: message.date ?? message.timestamp,
          status: markedRead || message.status === "read" ? "read" : "unread",
          legacyId: `${String(message.id ?? "message")}:${position}`,
        } });
      }
      for (const [position, log] of legacyActivity.entries()) {
        await cms.create({ collection: "activity", req, data: { ...log, legacyId: String(position) } });
      }
      for (const event of store["admin-analytics"] ?? []) {
        if (!event?.type || !event.timestamp) continue;
        await cms.create({ collection: "analytics-events", req, data: {
          type: event.type, timestamp: event.timestamp, metadata: event.metadata,
          section: event.metadata?.section,
        } });
      }
      await cms.updateGlobal({ slug: "analytics-summary", data: legacyAnalytics, req });
      const settings = Object.fromEntries(Object.entries(settingsFields).flatMap(([key, field]) =>
        store[key] === undefined ? [] : [[field, store[key]]],
      ));
      await cms.updateGlobal({
        slug: "portfolio-settings",
        req,
        data: { ...settings, importedAt: new Date().toISOString(), legacy: { presentKeys: Object.keys(store) } },
      });
      await cms.db.commitTransaction(transactionID);
      console.log(`Imported ${imported} content records, the inbox, and historical activity.`);
    } catch (error) {
      await cms.db.rollbackTransaction(transactionID);
      throw error;
    }
  } finally {
    await cms.destroy();
  }
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
