import { test } from "node:test";
import assert from "node:assert/strict";
import { setImmediate as settle } from "node:timers/promises";
import {
  EmailUpdatesFlow,
  parseFragmentToken,
  type EmailUpdatesMode,
  type EmailUpdatesView,
} from "./flow.ts";
import { isPublicSupabaseKey, resolvePublicSupabaseConfig } from "./config.ts";

const VALID_TOKEN = "0123456789abcdef".repeat(4);
const PROJECT_URL = "https://project.invalid";
const PUBLISHABLE_KEY = "sb_publishable_mock_key";

function makeJwt(role: string) {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({ role })).toString("base64url");
  return `${header}.${payload}.signature`;
}

function createHarness(
  mode: EmailUpdatesMode,
  replies: Array<Response | Promise<Response> | Error>,
  opts?: { url?: string; key?: string },
) {
  const calls: Array<{ url: string; init: RequestInit | undefined }> = [];
  const history: EmailUpdatesView[] = [];
  let scrubbed = 0;

  const mockFetch: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init });
    const next = replies.shift();
    if (!next) throw new Error("unexpected fetch");
    if (next instanceof Error) throw next;
    return next;
  };

  const flow = new EmailUpdatesFlow(
    mode,
    opts?.url ?? PROJECT_URL,
    opts?.key ?? PUBLISHABLE_KEY,
    (view) => history.push(view),
    mockFetch,
  );

  return {
    flow,
    calls,
    history,
    get scrubbed() {
      return scrubbed;
    },
    init(hash: string) {
      flow.init(hash, () => {
        scrubbed++;
      });
    },
    view() {
      return history.at(-1)!;
    },
  };
}

test("parseFragmentToken accepts only a single 64-character lowercase hex token", () => {
  assert.equal(parseFragmentToken(`#token=${VALID_TOKEN}`), VALID_TOKEN);
  assert.equal(parseFragmentToken(`token=${VALID_TOKEN}`), VALID_TOKEN);
  assert.equal(parseFragmentToken(`#token=${VALID_TOKEN}&extra=1`), VALID_TOKEN);

  for (const bad of [
    "",
    "#",
    "#foo=bar",
    "#token=",
    `#token=${VALID_TOKEN.slice(0, 63)}`,
    `#token=${VALID_TOKEN}a`,
    `#token=${VALID_TOKEN.toUpperCase()}`,
    `#token=${"g".repeat(64)}`,
    `#token=${VALID_TOKEN}&token=${VALID_TOKEN}`,
  ]) {
    assert.equal(parseFragmentToken(bad), null, `expected invalid: ${bad}`);
  }
});

test("init scrubs address bar, never calls RPC on mount, and survives StrictMode double-init", async () => {
  const h = createHarness("confirm", []);
  h.init(`#token=${VALID_TOKEN}`);
  assert.equal(h.scrubbed, 1);
  assert.equal(h.view().step, "ready");
  assert.equal(h.calls.length, 0);

  // StrictMode re-runs mount effect after the hash was already cleared.
  h.init("");
  assert.equal(h.view().step, "ready");
  assert.equal(h.calls.length, 0);
  assert.equal(JSON.stringify(h.history).includes(VALID_TOKEN), false);
});

test("missing or malformed token enters invalid state and never sends a request", async () => {
  for (const hash of ["", "#token=short", `#token=${VALID_TOKEN.toUpperCase()}`]) {
    const h = createHarness("confirm", []);
    h.init(hash);
    assert.equal(h.view().step, "invalid");
    await h.flow.submit();
    assert.equal(h.calls.length, 0);
  }
});

test("confirm submits POST confirm_email_updates only on click with strict fetch options", async () => {
  const h = createHarness("confirm", [
    Response.json({ status: "confirmed" }),
  ]);
  h.init(`#token=${VALID_TOKEN}`);
  assert.equal(h.calls.length, 0);

  await h.flow.submit();
  assert.equal(h.calls.length, 1);
  const [{ url, init }] = h.calls;
  assert.equal(url, `${PROJECT_URL}/rest/v1/rpc/confirm_email_updates`);
  assert.equal(init?.method, "POST");
  assert.equal(init?.credentials, "omit");
  assert.equal(init?.redirect, "error");
  assert.equal(init?.cache, "no-store");
  assert.equal(init?.referrerPolicy, "no-referrer");
  assert.equal(init?.body, JSON.stringify({ p_token: VALID_TOKEN }));
  assert.equal(new Headers(init?.headers).get("apikey"), PUBLISHABLE_KEY);
  assert.equal(h.view().step, "confirmed");
  assert.equal(JSON.stringify(h.history).includes(VALID_TOKEN), false);

  // Token cleared after terminal confirmed state; subsequent submit is a no-op.
  await h.flow.submit();
  assert.equal(h.calls.length, 1);
});

test("confirm handles invalid RPC response and clears token", async () => {
  const h = createHarness("confirm", [Response.json({ status: "invalid" })]);
  h.init(`#token=${VALID_TOKEN}`);
  await h.flow.submit();
  assert.equal(h.view().step, "invalid");
  await h.flow.submit();
  assert.equal(h.calls.length, 1);
});

test("confirm allows retry after network or server error and prevents duplicate in-flight submits", async () => {
  const deferred = Promise.withResolvers<Response>();
  const h = createHarness("confirm", [
    new Error("network down"),
    Response.json({ error: "boom" }, { status: 500 }),
    Response.json({ status: "unexpected" }),
    deferred.promise,
  ]);
  h.init(`#token=${VALID_TOKEN}`);

  await h.flow.submit();
  assert.equal(h.view().step, "error");

  await h.flow.submit();
  assert.equal(h.view().step, "error");

  await h.flow.submit();
  assert.equal(h.view().step, "error");

  const first = h.flow.submit();
  assert.equal(h.view().pending, true);
  // Second click while pending must be ignored.
  await h.flow.submit();
  await settle();
  assert.equal(h.calls.length, 4);

  deferred.resolve(Response.json({ status: "confirmed" }));
  await first;
  assert.equal(h.view().step, "confirmed");
  assert.equal(h.view().pending, false);
});

test("unsubscribe submits POST unsubscribe_email_updates and supports retry before off", async () => {
  const h = createHarness("unsubscribe", [
    new Error("offline"),
    Response.json({ status: "off" }),
  ]);
  h.init(`#token=${VALID_TOKEN}`);
  assert.equal(h.calls.length, 0);

  await h.flow.submit();
  assert.equal(h.view().step, "error");
  assert.equal(h.calls[0].url, `${PROJECT_URL}/rest/v1/rpc/unsubscribe_email_updates`);

  await h.flow.submit();
  assert.equal(h.view().step, "off");
  assert.equal(h.calls.length, 2);
  assert.equal(JSON.stringify(h.history).includes(VALID_TOKEN), false);
});

test("dispose clears token and discards late responses", async () => {
  const deferred = Promise.withResolvers<Response>();
  const h = createHarness("confirm", [deferred.promise]);
  h.init(`#token=${VALID_TOKEN}`);
  const pending = h.flow.submit();
  h.flow.dispose();
  assert.equal(h.view().step, "invalid");
  deferred.resolve(Response.json({ status: "confirmed" }));
  await pending;
  assert.equal(h.view().step, "invalid");
});

test("missing public Supabase config surfaces retryable error without throwing", async () => {
  const h = createHarness("confirm", [], { url: "", key: "" });
  h.init(`#token=${VALID_TOKEN}`);
  await h.flow.submit();
  assert.equal(h.view().step, "error");
  assert.equal(h.calls.length, 0);
});

test("resolvePublicSupabaseConfig accepts publishable and anon keys and rejects secret/service keys", () => {
  const anonJwt = makeJwt("anon");
  const serviceJwt = makeJwt("service_role");

  assert.equal(isPublicSupabaseKey(PUBLISHABLE_KEY), true);
  assert.equal(isPublicSupabaseKey(anonJwt), true);
  assert.equal(isPublicSupabaseKey("sb_secret_nope"), false);
  assert.equal(isPublicSupabaseKey(serviceJwt), false);
  assert.equal(isPublicSupabaseKey("sb_publishable_"), false);
  assert.equal(isPublicSupabaseKey(""), false);

  assert.deepEqual(
    resolvePublicSupabaseConfig({
      DELETE_SUPABASE_URL: "https://example.supabase.co/",
      DELETE_PUBLIC_KEY: PUBLISHABLE_KEY,
    }),
    { url: "https://example.supabase.co", publicKey: PUBLISHABLE_KEY },
  );

  assert.deepEqual(
    resolvePublicSupabaseConfig({
      DELETE_SUPABASE_URL: "https://example.supabase.co",
      DELETE_PUBLIC_KEY: anonJwt,
    }),
    { url: "https://example.supabase.co", publicKey: anonJwt },
  );

  // Never falls back to waitlist SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY.
  assert.deepEqual(
    resolvePublicSupabaseConfig({
      SUPABASE_URL: "https://waitlist.supabase.co",
      SUPABASE_SERVICE_ROLE_KEY: serviceJwt,
    }),
    { url: "", publicKey: "" },
  );

  assert.deepEqual(
    resolvePublicSupabaseConfig({
      DELETE_SUPABASE_URL: "http://insecure.supabase.co",
      DELETE_PUBLIC_KEY: PUBLISHABLE_KEY,
    }),
    { url: "", publicKey: "" },
  );

  assert.deepEqual(
    resolvePublicSupabaseConfig({
      DELETE_SUPABASE_URL: "https://example.supabase.co",
      DELETE_PUBLIC_KEY: serviceJwt,
    }),
    { url: "", publicKey: "" },
  );
});

test("email-updates routes set no-referrer, noindex, no-store and frame-ancestors headers", async () => {
  const config = (await import("../../next.config.ts")).default;
  const rules = (await config.headers?.()) ?? [];
  const emailRule = rules.find((r) => r.source === "/email-updates/:path*");
  assert.ok(emailRule, "expected /email-updates/:path* header rule");
  const map = Object.fromEntries(emailRule.headers.map((h) => [h.key, h.value]));
  assert.equal(map["Referrer-Policy"], "no-referrer");
  assert.equal(map["X-Robots-Tag"], "noindex, nofollow");
  assert.equal(map["Cache-Control"], "no-store");
  assert.equal(map["Content-Security-Policy"], "frame-ancestors 'none'");
});
