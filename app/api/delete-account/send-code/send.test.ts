import { test } from "node:test";
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { createHmac } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import { send } from "./send.ts";

const origin = "https://site.invalid";
const project = "https://project.invalid";
const env = {
  VERCEL: "1", DELETE_SITE_ORIGIN: origin, DELETE_SUPABASE_URL: project,
  DELETE_HASH_SECRET: "mock-secret", DELETE_PUBLIC_KEY: "sb_publishable_mock",
  DELETE_SEND_CAPABILITY: "mock-capability",
};
const phone = "+61400000000";
const body = JSON.stringify({ phone });
const ip = "192.0.2.1";

function request(data = body, address = ip, method = "POST", query = "") {
  return new Request(origin + "/api/delete-account/send-code" + query, {
    method, body: data, headers: {
      origin, "content-type": "application/json", "x-vercel-forwarded-for": address,
      cookie: "ignored", authorization: "ignored", "x-forwarded-for": ip,
    },
  });
}

test("empty rejection before counting", async t => {
  const network = t.mock.method(globalThis, "fetch", () => { throw Error(); });
  const badOrigin = request();
  badOrigin.headers.set("origin", origin + ".invalid");
  const missing = request();
  missing.headers.delete("origin");
  const type = request();
  type.headers.set("content-type", "text/plain");
  const big = request();
  big.headers.set("content-length", "257");
  const cases: [Request, number][] = [
    [request(body, ip, "OPTIONS"), 405], [request(body, ip, "PUT"), 405],
    [badOrigin, 403], [missing, 403], [type, 415], [big, 413],
    [request("é".repeat(129)), 413], [request(body, ip, "POST", "?x"), 400],
  ];
  for (const value of ["", "{", "null", "[]", '{"phone":4}', '{"phone":"other","phone":"+61400000000"}', JSON.stringify({ phone, create_user: true }),
    ...["0400000000", phone + " ", phone + "1", phone.slice(1), "+614００００００００"].map(phone => JSON.stringify({ phone }))])
    cases.push([request(value), 400]);
  for (const [input, status] of cases) {
    const response = await send(input, env);
    assert.equal(response.status, status);
    assert.equal(await response.text(), "");
    assert(!response.headers.has("access-control-allow-origin"));
  }
  assert.equal(network.mock.callCount(), 0);
  t.diagnostic(cases.length + " invalid requests");
});

type Case = {
  name: string; rpc?: string; auth?: number; address?: string; config?: Partial<typeof env>;
};
const cases: Case[] = [
  ...[200, 422, 401, 403, 429, 503, 201, 0, -1].map(auth => ({ name: "auth " + auth, auth })),
  ...["silent", "busy", "unknown", "broken", "failed", "timeout", "late commit"].map(rpc => ({ name: rpc, rpc })),
  ...["", "invalid", ip + ", " + ip, "fe80::1%en0"].map((address, i) => ({ name: "invalid IP " + i, address })),
  ...Object.keys(env).map(key => ({ name: "missing " + key, config: { [key]: undefined } })),
  ...["::ffff:192.0.2.1", "::FFFF:c000:201", "2001:db8::1", "2001:0db8:0:0:ffff::2", "2001:db8:0:1::1"]
    .map((address, i) => ({ name: "alias " + i, address, auth: 200 })),
];

test("committed grants only, shared five-second deadline, exact forwards and aggregate logs", async t => {
  const local = new AsyncLocalStorage<{
    item: Case; calls: [string, RequestInit][]; logs: unknown[][]; start: number; abort?: number;
  }>();
  t.mock.method(console, "info", (...args: unknown[]) => local.getStore()!.logs.push(args));
  t.mock.method(globalThis, "fetch", async (path: string, init: RequestInit) => {
    const context = local.getStore()!;
    context.calls.push([path, init]);
    const { rpc, auth } = context.item;
    function hang() {
      return new Promise((_, reject) => init.signal!.addEventListener("abort", () => {
        context.abort = performance.now() - context.start;
        reject(Error("mock timeout"));
      }));
    }
    if (path.includes("/rpc/")) {
      if (rpc === "failed") return Response.json("allow", { status: 503 });
      if (rpc === "broken") return new Response("{");
      if (rpc === "timeout") return hang();
      if (rpc === "late commit") {
        await wait(1200);
        return Response.json("allow");
      }
      return Response.json(rpc ?? "allow");
    }
    if (auth === -1) return hang();
    if (!auth) throw Error("lost");
    return Response.json({}, { status: auth });
  });

  const hashes = new Map<string, string>();
  const common = { apikey: env.DELETE_PUBLIC_KEY, "Content-Type": "application/json" };
  const digest = (tag: string, value: Buffer | string) =>
    createHmac("sha256", env.DELETE_HASH_SECRET).update(tag).update(value).digest("hex");
  const samples = await Promise.all([...cases, ...cases, ...cases].map(item =>
    local.run({ item, calls: [], logs: [], start: performance.now() }, async () => {
      const state = local.getStore()!;
      const response = await send(request(body.padEnd(256), item.address), { ...env, ...item.config });
      const elapsed = performance.now() - state.start;
      const granted = item.auth !== undefined;
      const busy = !granted && item.rpc !== "silent";
      assert.equal(response.status, 200);
      assert.equal(await response.text(), busy ? '{"busy":true }' : '{"busy":false}', item.name);
      assert.equal(response.headers.get("cache-control"), "no-store");
      assert.equal(response.headers.get("x-frame-options"), "DENY");
      assert.equal(response.headers.get("referrer-policy"), "no-referrer");
      assert.equal(response.headers.get("x-robots-tag"), "noindex");
      assert.equal(state.calls.length, granted ? 2 : item.rpc ? 1 : 0, item.name);
      for (const [path, init] of state.calls) {
        assert.equal(init.method, "POST");
        assert.equal(init.redirect, "error");
        const data = JSON.parse(String(init.body));
        if (path === project + "/rest/v1/rpc/reserve_web_send") {
          assert.deepEqual(init.headers, { ...common, "x-send-capability": env.DELETE_SEND_CAPABILITY });
          assert.deepEqual(data, { phone_hash: digest("phone:", phone), ip_hash: data.ip_hash });
          assert.match(data.ip_hash, /^[a-f0-9]{64}$/);
          hashes.set(item.name, data.ip_hash);
        } else {
          assert.equal(path, project + "/auth/v1/otp");
          assert.deepEqual(init.headers, common);
          assert.deepEqual(data, { phone, channel: "sms", create_user: false });
        }
      }
      assert.deepEqual(state.logs, busy ? [["busy"]] : !granted ? [] :
        [[item.auth === 200 || item.auth === 422 ? "normal" : "fault"]]);
      if (item.rpc === "timeout" || item.auth === -1)
        assert(Math.abs(state.abort! - (granted ? 4000 : 1000)) < 250);
      assert(elapsed >= 5000 && elapsed < 5500);
      return { elapsed, headers: [...response.headers] };
    })));
  for (const sample of samples) assert.deepEqual(sample.headers, samples[0].headers);
  for (const label of ["auth 200", "alias 0", "alias 1"])
    assert.equal(hashes.get(label), digest("ip:", Buffer.from([192, 0, 2, 1])));
  assert.equal(hashes.get("alias 2"), hashes.get("alias 3"));
  assert.notEqual(hashes.get("alias 2"), hashes.get("alias 4"));
  const times = samples.map(s => s.elapsed).sort((a, b) => a - b);
  t.diagnostic(samples.length + " samples, min/median/max ms " +
    [times[0], times[Math.floor(times.length / 2)], times.at(-1)!].map(x => x.toFixed(2)).join("/"));
});
