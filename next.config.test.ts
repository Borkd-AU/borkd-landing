import { test } from "node:test";
import assert from "node:assert/strict";
import nextConfig from "./next.config.ts";

function toLowerKeyMap(headers: Array<{ key: string; value: string }>) {
  const map = new Map<string, string>();
  for (const h of headers) {
    const key = h.key.toLowerCase();
    assert.equal(map.has(key), false, `duplicate header key in same rule: ${h.key}`);
    map.set(key, h.value);
  }
  return map;
}

test("모든 경로 규칙에 세 보안 header가 있고 경로별 규칙보다 앞에 있습니다", async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  const allPathsIndex = rules.findIndex((r) => r.source === "/:path*");
  assert.notEqual(allPathsIndex, -1, "expected /:path* header rule");

  const deleteIndex = rules.findIndex((r) => r.source === "/delete-account");
  const emailIndex = rules.findIndex((r) => r.source === "/email-updates/:path*");
  assert.notEqual(deleteIndex, -1, "expected /delete-account header rule");
  assert.notEqual(emailIndex, -1, "expected /email-updates/:path* header rule");
  assert.ok(allPathsIndex < deleteIndex, "/:path* must precede /delete-account");
  assert.ok(allPathsIndex < emailIndex, "/:path* must precede /email-updates/:path*");

  const allPaths = toLowerKeyMap(rules[allPathsIndex].headers);
  assert.equal(allPaths.get("x-content-type-options"), "nosniff");
  assert.equal(allPaths.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(allPaths.get("content-security-policy"), "frame-ancestors 'none'");
});

test("소식 email 경로는 no-referrer 등 더 엄한 값을 유지하고 서로 다른 CSP가 겹치지 않습니다", async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  const cspValues = new Set<string>();

  for (const rule of rules) {
    const map = toLowerKeyMap(rule.headers);
    const csp = map.get("content-security-policy");
    if (csp !== undefined) cspValues.add(csp);
  }
  assert.deepEqual([...cspValues], ["frame-ancestors 'none'"]);

  const allPathsRule = rules.find((r) => r.source === "/:path*");
  const deleteRule = rules.find((r) => r.source === "/delete-account");
  const emailRule = rules.find((r) => r.source === "/email-updates/:path*");
  assert.ok(allPathsRule && deleteRule && emailRule);

  assert.deepEqual(deleteRule.headers, [
    { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  ]);

  const emailMap = toLowerKeyMap(emailRule.headers);
  assert.equal(emailMap.get("referrer-policy"), "no-referrer");
  assert.equal(emailMap.get("x-robots-tag"), "noindex, nofollow");
  assert.equal(emailMap.get("cache-control"), "no-store");
  assert.equal(emailMap.get("content-security-policy"), "frame-ancestors 'none'");

  // Next.js last-match-wins merge check for /email-updates/*
  const merged = new Map<string, string>();
  for (const rule of [allPathsRule, emailRule]) {
    for (const h of rule.headers) merged.set(h.key.toLowerCase(), h.value);
  }
  assert.equal(merged.get("x-content-type-options"), "nosniff");
  assert.equal(merged.get("referrer-policy"), "no-referrer");
  assert.equal(merged.get("content-security-policy"), "frame-ancestors 'none'");
});

test("계정 삭제 코드 발송 API 경로는 no-referrer를 유지합니다", async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  const allPathsIndex = rules.findIndex((r) => r.source === "/:path*");
  const sendCodeIndex = rules.findIndex((r) => r.source === "/api/delete-account/send-code");
  assert.notEqual(allPathsIndex, -1, "expected /:path* header rule");
  assert.notEqual(sendCodeIndex, -1, "expected /api/delete-account/send-code header rule");
  assert.ok(allPathsIndex < sendCodeIndex, "/:path* must precede /api/delete-account/send-code");

  const merged = new Map<string, string>();
  for (const rule of [rules[allPathsIndex], rules[sendCodeIndex]]) {
    for (const h of rule.headers) merged.set(h.key.toLowerCase(), h.value);
  }
  assert.equal(merged.get("x-content-type-options"), "nosniff");
  assert.equal(merged.get("referrer-policy"), "no-referrer");
  assert.equal(merged.get("content-security-policy"), "frame-ancestors 'none'");
});
