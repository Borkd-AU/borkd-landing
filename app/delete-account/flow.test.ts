import { test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import { setImmediate as settle } from "node:timers/promises";
import { DeletionFlow, empty } from "./flow.ts";

const number = "+61400000000";
const sent = () => Response.json({ busy: false });
const verified = (expires_in = 3600) => Response.json({
  access_token: "mock-token", refresh_token: "unused", expires_in,
});
const started = () => Response.json({ pending: true }, { status: 202 });
const deleted = () => Response.json({ deleted: true });
const venue = () => Response.json({ error: "Account deletion requires venue ownership review" }, { status: 409 });

function setup(t: TestContext) {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: 1000 });
  const replies: (Response | Promise<Response> | null)[] = [];
  const calls: [string, RequestInit][] = [];
  const history: (typeof empty)[] = [];
  const project = "https://project.invalid";
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push([url, init]);
    if (url === project + "/auth/v1/logout?scope=local") return Response.json({});
    const reply = replies.shift();
    if (!reply) throw Error("offline");
    return reply;
  });
  const flow = new DeletionFlow(project, "sb_publishable_mock", state => history.push(state));
  flow.reset();
  const view = () => history.at(-1)!;
  const tick = (ms: number) => t.mock.timers.tick(ms);
  async function send() {
    replies.push(sent());
    flow.edit("04 00-000-000");
    await flow.send();
    assert.equal(view().step, "code");
  }
  async function confirm(result: Response | Promise<Response> | null, seconds = 3600) {
    replies.push(verified(seconds), result);
    flow.edit("001");
    await flow.confirm();
  }
  return { flow, tick, calls, view, history, replies, send, confirm };
}

test("S1 blank, invalid and canonical numbers, pending and duplicate send", async t => {
  const { flow, replies, calls, view } = setup(t);
  for (const value of ["", "  ", "6140000000", "04(00)000000", "04", "04\t00000000", "+614000000000"]) {
    flow.edit(value);
    await flow.send();
    if (value.trim()) assert.equal(view().notice, "format");
  }
  assert.equal(calls.length, 0);
  for (const value of ["+61 400-000-000", "0400000000", "61400000000"]) {
    flow.edit(value);
    replies.push(sent());
    const pending = flow.send();
    assert.equal(view().pending, "send");
    await flow.send();
    await pending;
    assert.equal(view().phone, number);
    assert.equal(calls.at(-1)![1].body, JSON.stringify({ phone: number }));
    flow.reset(true);
    assert.equal(view().focus, "phone");
  }
  assert.equal(calls.length, 3);
});

test("S1 and S2 send errors, cooldown, resend and cancel discard late answers", async t => {
  const { flow, replies, view, send, tick, calls } = setup(t);
  for (const resend of [false, true]) {
    for (const status of [0, 200, 400, 403, 405, 413, 415, 429, 500, 503]) {
      flow.reset();
      if (resend) { await send(); tick(60000); } else flow.edit(number);
      replies.push(status ? Response.json({ busy: true }, { status }) : null);
      await flow.send();
      assert.equal(view().notice, status === 400 ? "format" : status ? "busy" : "offline");
      assert.equal(view().step, resend && status !== 400 ? "code" : "number");
    }
  }
  flow.reset();
  await send();
  flow.edit("0012");
  const count = calls.length;
  tick(59999);
  await flow.send();
  assert.equal(calls.length, count);
  tick(1);
  replies.push(sent());
  await flow.send();
  assert.equal(view().focus, "resent");
  assert.equal(view().code, "");
  tick(60000);
  replies.push(sent());
  const pending = flow.send();
  flow.reset(true);
  await pending;
  assert.equal(view().phone, "");
  assert.equal(view().step, "number");
});

test("S2 code edits never submit, S3 verify refusals E1, no reply E2, expiry E5", async t => {
  const { flow, send, replies, view, calls } = setup(t);
  await send();
  for (const value of ["123", "00000001", " "]) flow.edit(value);
  await flow.confirm();
  assert.equal(calls.length, 1);
  for (const reply of [Response.json({}, { status: 403 }), new Response("{"), Response.json({}), null]) {
    replies.push(reply);
    flow.edit("001");
    const verifying = flow.confirm();
    assert.equal(view().pending, "verify");
    await flow.confirm();
    await verifying;
    assert.equal(view().notice, reply ? "refused" : "offline");
    assert.equal(view().code, "");
    assert.equal(view().phone, number);
    assert.equal(JSON.parse(String(calls.at(-1)![1].body)).token, "001");
  }
  replies.push(verified(0));
  flow.edit("001");
  await flow.confirm();
  assert.equal(view().notice, "ended");
  assert.equal(view().phone, "");
  assert(!calls.some(([url]) => url.includes("functions")));
});

test("S3 uses the relative lifetime when the phone is two hours ahead and reaches S4 once", async t => {
  const { send, flow, calls, replies, view } = setup(t);
  const serverNow = Date.now() / 1000;
  t.mock.timers.setTime(Date.now() + 2 * 60 * 60 * 1000);
  await send();
  replies.push(Response.json({
    access_token: "mock-token", expires_in: 3600, expires_at: serverNow + 3600,
  }), deleted());
  flow.edit("001");
  await flow.confirm();
  assert.equal(calls.filter(([url]) => url.endsWith("/functions/v1/delete-account")).length, 1);
  assert.equal(view().step, "deleted");
});

test("S3 falls back to the absolute expiry without a relative lifetime", async t => {
  const { send, flow, calls, replies, view } = setup(t);
  await send();
  replies.push(Response.json({ access_token: "mock-token", expires_at: Date.now() / 1000 + 1 }), deleted());
  flow.edit("001");
  await flow.confirm();
  assert.equal(calls.filter(([url]) => url.endsWith("/functions/v1/delete-account")).length, 1);
  assert.equal(view().step, "deleted");
});

test("S3 only exact confirmation is S4, valid 202 is S5, only first venue refusal is S7", async t => {
  const { flow, send, confirm, calls, history } = setup(t);
  for (const result of [null, new Response("{"), Response.json({ deleted: "true" }),
    Response.json({ deleted: false }), Response.json({ pending: "true" }, { status: 202 }),
    ...[201, 202, 401, 409, 503].map(status => Response.json({ deleted: true }, { status })),
    venue(), started(), deleted()]) {
    await send();
    await confirm(result);
    flow.reset();
  }
  const outcomes = history.filter(state => ["venue", "deleted", "started", "uncertain"].includes(state.step));
  assert.deepEqual(outcomes.map(s => s.step), [...Array(10).fill("uncertain"), "venue", "started", "deleted"]);
  assert(!JSON.stringify(history).includes("mock-token"));
  for (const [url, init] of calls) {
    assert.equal(init.credentials, "omit");
    assert.equal(init.redirect, "error");
    assert.equal(init.referrerPolicy, "no-referrer");
    assert(!url.includes("mock-token") && !url.includes(number));
    assert(!JSON.stringify(init).includes("unused"));
    if (url.includes("functions")) assert.equal(init.body, undefined);
    if (url.includes("functions") || url.includes("logout"))
      assert.equal(new Headers(init.headers).get("Authorization"), "Bearer mock-token");
    if (url.includes("logout")) assert(url.endsWith("?scope=local"));
  }
  for (const suffix of ["/api/delete-account/send-code", "/auth/v1/verify", "/functions/v1/delete-account"]) {
    const matched = calls.filter(([url]) => url.endsWith(suffix));
    assert.ok(matched.length > 0, `expected call to ${suffix}`);
    for (const [, init] of matched) assert.equal(init.referrerPolicy, "no-referrer");
  }
});

test("E4 manual spacing, later 409 stays E4, 202 enters S5, failures stay S5, then S4", async t => {
  const { send, confirm, tick, calls, replies, view, flow } = setup(t);
  await send();
  await confirm(null);
  tick(29999);
  await flow.retry();
  assert.equal(calls.length, 3);
  tick(1);
  replies.push(venue(), started(), venue(), null, started(), deleted());
  const pending = flow.retry();
  await flow.retry();
  assert.equal(view().pending, "delete");
  await pending;
  assert.equal(view().step, "uncertain");
  tick(30000);
  await flow.retry();
  for (const step of ["started", "started", "started", "started", "deleted"]) {
    await settle();
    assert.equal(view().step, step);
    tick(30000);
  }
  assert.equal(calls.filter(([url]) => url.includes("/verify")).length, 1);
  assert.equal(calls.filter(([url]) => url.includes("/logout")).length, 1);
});

for (const stage of ["first", "manual", "auto"]) {
  test("expiry during " + stage + " keeps outstanding classification and ends eligibility", async t => {
    const { send, confirm, tick, view, calls, flow, replies } = setup(t);
    await send();
    const late = Promise.withResolvers<Response>();
    let pending;
    if (stage === "first") pending = confirm(late.promise, 1);
    else {
      await confirm(stage === "manual" ? null : started(), 31);
      replies.push(late.promise);
      tick(30000);
      if (stage === "manual") pending = flow.retry();
    }
    await settle();
    assert.equal(view().pending, "delete");
    tick(1000);
    assert.equal(view().eligible, false);
    late.resolve(stage === "first" ? deleted() : venue());
    await pending;
    await settle();
    assert.equal(view().step, stage === "first" ? "deleted" : stage === "manual" ? "uncertain" : "started");
    const count = calls.length;
    tick(600000);
    await flow.retry();
    assert.equal(calls.length, count);
  });
}

test("clock jump, ten minute cap, exit and history reset", async t => {
  const { send, confirm, tick, flow, replies, calls, view } = setup(t);
  await send();
  await confirm(null);
  t.mock.timers.setTime(Date.now() + 600000);
  flow.schedule();
  assert.equal(view().eligible, false);
  flow.reset();
  await send();
  await confirm(started(), 5);
  tick(5000);
  assert.equal(view().step, "started");
  assert.equal(view().eligible, false);
  flow.reset();
  await send();
  replies.push(verified());
  flow.edit("03");
  const pending = flow.confirm();
  flow.reset();
  await pending;
  tick(600000);
  assert.equal(view().step, "number");
  assert.equal(view().phone, "");
  assert.equal(calls.filter(([url]) => url.includes("/logout")).length, 3);
  assert.equal(calls.filter(([url]) => url.includes("functions")).length, 2);
});

test("wait a full minute after the send reply before resending", async t => {
  const { flow, replies, calls, tick, view } = setup(t);
  const delayed = Promise.withResolvers<Response>();
  replies.push(delayed.promise, sent());
  flow.edit(number);
  const pending = flow.send();
  tick(5000);
  delayed.resolve(sent());
  await pending;
  tick(59999);
  await flow.send();
  assert.equal(calls.length, 1);
  tick(1);
  assert.equal(view().resendReady, true);
  await flow.send();
  assert.equal(calls.length, 2);
});

for (const reason of ["exit", "expiry"]) {
  test(reason + " defers local logout until the dispatched delete settles", async t => {
    const { flow, calls, send, confirm, tick, view } = setup(t);
    await send();
    const late = Promise.withResolvers<Response>();
    const pending = confirm(late.promise, 1);
    await settle();
    if (reason === "exit") flow.reset();
    else tick(1000);
    assert.equal(calls.length, 3);
    assert.ok(!view().eligible);
    late.resolve(deleted());
    await pending;
    assert.equal(calls.length, 4);
    assert.ok(calls[3][0].endsWith("/logout?scope=local"));
    assert.equal(view().step, reason === "exit" ? "number" : "deleted");
  });
}

test("lost reply followed by 401 stays uncertain", async t => {
  const { flow, send, confirm, tick, replies, view } = setup(t);
  await send();
  await confirm(null);
  tick(30000);
  replies.push(Response.json({ deleted: true }, { status: 401 }));
  await flow.retry();
  assert.equal(view().step, "uncertain");
});

test("all routes forbid framing while preserving the deletion and email-updates rules", async () => {
  const config = (await import("../../next.config.ts")).default;
  const rules = (await config.headers?.()) ?? [];
  const framingRules = rules.filter((rule) =>
    rule.headers.some((h) => h.key === "Content-Security-Policy" && h.value.includes("frame-ancestors")),
  );
  assert.deepEqual(
    framingRules.map((r) => r.source),
    ["/:path*", "/delete-account", "/email-updates/:path*"],
  );
  const deleteRule = rules.find((r) => r.source === "/delete-account");
  assert.deepEqual(deleteRule, {
    source: "/delete-account",
    headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'none'" }],
  });
});
