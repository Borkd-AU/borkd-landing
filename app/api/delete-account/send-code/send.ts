import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { setTimeout as wait } from "node:timers/promises";

const headers = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex",
  "X-Frame-Options": "DENY",
  "Content-Type": "application/json",
};

function reject(status: number) {
  return new Response(null, { status, headers });
}

async function readPhone(request: Request) {
  if (Number(request.headers.get("content-length")) > 256) return 413;
  const reader = request.body?.getReader();
  if (!reader) return 400;
  const bytes = new Uint8Array(256);
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (value.length > bytes.length - size) {
        void reader.cancel().catch(() => {});
        return 413;
      }
      bytes.set(value, size);
      size += value.length;
    }
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size));
    // Neither the sole field name nor the phone can contain a comma.
    if (text.includes(",")) return 400;
    const data = JSON.parse(text);
    if (typeof data?.phone === "string" && /^\+614[0-9]{8}$/.test(data.phone) &&
        Object.keys(data).length === 1) return data.phone;
  } catch {
    // Never log a body or parse exception.
  }
  return 400;
}

function address(ip: string) {
  if (isIP(ip) === 4) return Buffer.from(ip.split(".").map(Number));
  if (isIP(ip) !== 6 || ip.includes("%")) return null;

  // URL also converts dotted IPv4 tails to hex words.
  const [prefix, suffix] = new URL("https://[" + ip + "]").hostname.slice(1, -1).split("::");
  const left = prefix ? prefix.split(":") : [];
  const right = suffix ? suffix.split(":") : [];
  const words = [...left, ...Array(8 - left.length - right.length).fill("0"), ...right];
  const bytes = Buffer.alloc(16);
  words.forEach((word, i) => bytes.writeUInt16BE(parseInt(word, 16), i * 2));
  return bytes.subarray(0, 12).toString("hex") === "00000000000000000000ffff"
    ? bytes.subarray(12)
    : bytes.subarray(0, 8);
}

export async function send(request: Request, env: Record<string, string | undefined>) {
  const start = performance.now();
  const remaining = (ms: number) => start + ms - performance.now();
  const { DELETE_SITE_ORIGIN: origin, DELETE_SUPABASE_URL: url, DELETE_PUBLIC_KEY: key,
    DELETE_HASH_SECRET: secret, DELETE_SEND_CAPABILITY: capability } = env;
  if (request.method !== "POST") return reject(405);
  if (origin && (!origin.startsWith("https://") || request.headers.get("origin") !== origin)) return reject(403);
  if (request.url.includes("?")) return reject(400);
  if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get("content-type") ?? "")) return reject(415);
  const phone = await readPhone(request);
  if (typeof phone === "number") return reject(phone);

  async function reserve(phone: string) {
    const ip = address(request.headers.get("x-vercel-forwarded-for") ?? "");
    if (!ip || env.VERCEL !== "1" || !origin || new URL(origin).origin !== origin ||
        !url?.startsWith("https://") || new URL(url).origin !== url ||
        !key?.startsWith("sb_publishable_") || !secret || !capability || remaining(1000) <= 0) return "busy";

    const hash = (type: string, value: string | Buffer) =>
      createHmac("sha256", secret).update(type).update(value).digest("hex");
    const response = await fetch(url + "/rest/v1/rpc/reserve_web_send", {
      method: "POST", redirect: "error", cache: "no-store",
      signal: AbortSignal.timeout(Math.max(0, Math.floor(remaining(1000)))),
      headers: { apikey: key, "Content-Type": "application/json", "x-send-capability": capability },
      body: JSON.stringify({ ip_hash: hash("ip:", ip), phone_hash: hash("phone:", phone) }),
    });
    if (response.status !== 200) return "busy";
    const result = await response.json();
    if (remaining(1000) <= 0) return "busy";
    if (result === "silent") return "silent";
    return result === "allow" ? "allow" : "busy";
  }

  const decision = await reserve(phone).catch(() => "busy");
  if (decision === "busy") console.info("busy");
  if (decision === "allow") {
    let normal = false;
    try {
      const result = await fetch(url + "/auth/v1/otp", {
        method: "POST", redirect: "error", cache: "no-store",
        signal: AbortSignal.timeout(Math.max(0, Math.floor(remaining(4000)))),
        headers: { apikey: key!, "Content-Type": "application/json" },
        body: JSON.stringify({ phone, channel: "sms", create_user: false }),
      });
      normal = result.status === 200 || result.status === 422;
      void result.body?.cancel().catch(() => {});
    } catch {
      // A lost response still consumes the reservation.
    }
    console.info(normal ? "normal" : "fault");
  }
  while (remaining(5000) > 0) await wait(Math.ceil(remaining(5000)));
  return new Response(decision === "busy" ? '{"busy":true }' : '{"busy":false}', { headers });
}
