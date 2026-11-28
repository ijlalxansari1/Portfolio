import type { NextRequest } from "next/server";
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from "@payloadcms/next/routes";
import config, { payloadConfigured } from "../../../../payload.config";

type Context = { params: Promise<{ slug: string[] }> };
type Handler = (request: NextRequest, context: Context) => Promise<Response>;

function available(handler: Handler): Handler {
  return async (request, context) => {
    if (!payloadConfigured) return Response.json({ error: "CMS is unavailable" }, { status: 503 });
    const { slug } = await context.params;
    if (slug[0] === "administrators" && slug[1] === "first-register") {
      return Response.json({ error: "Create the first administrator from the CLI" }, { status: 403 });
    }
    return handler(request, context);
  };
}

export const GET = available(REST_GET(config));
export const POST = available(REST_POST(config));
export const DELETE = available(REST_DELETE(config));
export const PATCH = available(REST_PATCH(config));
export const PUT = available(REST_PUT(config));
export const OPTIONS = available(REST_OPTIONS(config));
