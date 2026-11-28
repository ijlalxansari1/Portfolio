# DataDen CMS

The existing `/admin` URL and Ctrl+Shift+A shortcut open Payload. Collections are grouped by portfolio, background, technical profile, and operations. Existing publishing statuses and most recent changes remain available in the editor. New or existing uploads can be selected in a media field while existing URL fields remain editable. The Projects collection can sync public GitHub repositories as drafts using the username in Portfolio Settings.

## Set up an environment

Use a Node version supported by the repository's `engines` field. Set these environment variables where Next.js and the CMS scripts run.

| Variable | Purpose |
| --- | --- |
| `PAYLOAD_DATABASE_URL` | PostgreSQL URL for the Payload database. Use a separate database from the legacy tables. |
| `PAYLOAD_SECRET` | Long randomly generated secret for Payload authentication. |
| `CMS_ADMIN_EMAIL` and `CMS_ADMIN_PASSWORD` | Credentials passed to the first-administrator script. The app does not need them at runtime. |
| `LEGACY_DATABASE_URL` | Optional read-only connection to the old Postgres inbox during the one-time import. |
| `LEGACY_CONTENT_FILE` | Optional path to a newer export of the existing admin JSON. The checked-in snapshot is the default. |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob storage for new media on Vercel. Local media is stored in the ignored `.local/payload-media` directory. |
| `COURSERA_WEBHOOK_SECRET` | Optional secret for the certificate webhook. Configure its caller to send it as an Authorization bearer token. |

```sh
npm ci
npm run cms:migrate
npm run cms:import
npm run cms:admin
npm run dev
```

The import copies the saved portfolio content, existing article defaults, inbox, and historical activity in one database transaction. It skips already imported databases. Keep a backup of both the old Postgres inbox and any legacy JSON snapshot before cutover. Set `LEGACY_DATABASE_URL` before the first import when there are inbox rows in the old database.

The import retains legacy IDs, ordering, text, and existing media URLs. It uses one editable verification URL for certifications and retains the previous alias in the legacy data. Public content reads switch to Payload once the import completes. Drafts and private records stay out of the public compatibility endpoint. The old admin login and reset routes are retired. Create each needed administrator in Payload using the administrator script or the authenticated Administrators collection.

Use **Export site content** on the dashboard to download the published CMS feed as JSON. It contains the existing content keys, fields, IDs, and media URLs. Treat it as a published content snapshot. A full backup also requires the database and stored media.

Run migrations and the import explicitly before releasing the application. The production build does not alter the database. For production uploads, configure Vercel Blob before uploading. Password-reset delivery requires a production email adapter.
