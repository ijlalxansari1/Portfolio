import { getCMS } from "../cms/content";
import { payloadConfigured } from "../payload.config";

async function main() {
  const email = process.env.CMS_ADMIN_EMAIL;
  const password = process.env.CMS_ADMIN_PASSWORD;
  if (!payloadConfigured || !email || !password) {
    throw new Error("Set PAYLOAD_DATABASE_URL, PAYLOAD_SECRET, CMS_ADMIN_EMAIL and CMS_ADMIN_PASSWORD.");
  }
  const cms = await getCMS();
  try {
    const existing = await cms.find({ collection: "administrators", where: { email: { equals: email } }, limit: 1 });
    if (existing.totalDocs) {
      console.log("Administrator already exists.");
      return;
    }
    await cms.create({ collection: "administrators", data: { email, password } });
    console.log("Created the Payload administrator.");
  } finally {
    await cms.destroy();
  }
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
