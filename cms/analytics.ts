import { createHmac } from "node:crypto";

export function visitorToken(value: string) {
  return createHmac("sha256", process.env.PAYLOAD_SECRET ?? "").update(value).digest("hex");
}
