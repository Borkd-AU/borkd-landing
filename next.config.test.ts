import { test } from "node:test";
import assert from "node:assert/strict";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match.js";
import nextConfig from "./next.config.ts";

type HeaderRule = Awaited<ReturnType<NonNullable<typeof nextConfig.headers>>>[number];

function toLowerKeyMap(headers: Array<{ key: string; value: string }>) {
  const map = new Map<string, string>();
  for (const h of headers) {
    const key = h.key.toLowerCase();
    assert.equal(map.has(key), false, `duplicate header key in same rule: ${h.key}`);
    map.set(key, h.value);
  }
  return map;
}

// Match every rule in order and let the last matching value win, mirroring Next.js.
function mergeHeadersForPath(rules: HeaderRule[], pathname: string) {
  const merged = new Map<string, string>();
  for (const rule of rules) {
    assert.equal(rule.has, undefined, `unexpected conditional 'has' in header rule: ${rule.source}`);
    assert.equal(rule.missing, undefined, `unexpected conditional 'missing' in header rule: ${rule.source}`);
    if (!getPathMatch(rule.source)(pathname)) continue;
    for (const [key, value] of toLowerKeyMap(rule.headers)) {
      merged.set(key, value);
    }
  }
  return merged;
}

test("일반 경로는 모든 일치 규칙을 순서대로 합쳤을 때 기본 보안 header 세 가지를 유지합니다", async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  for (const pathname of ["/", "/privacy", "/terms", "/contact", "/delete-account"]) {
    const merged = mergeHeadersForPath(rules, pathname);
    assert.equal(merged.get("x-content-type-options"), "nosniff", pathname);
    assert.equal(merged.get("referrer-policy"), "strict-origin-when-cross-origin", pathname);
    assert.equal(merged.get("content-security-policy"), "frame-ancestors 'none'", pathname);
  }
});

test("소식 email 경로는 모든 일치 규칙을 합쳤을 때 no-referrer 등 더 엄한 값을 유지합니다", async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  const cspValues = new Set<string>();

  for (const rule of rules) {
    const map = toLowerKeyMap(rule.headers);
    const csp = map.get("content-security-policy");
    if (csp !== undefined) cspValues.add(csp);
  }
  assert.deepEqual([...cspValues], ["frame-ancestors 'none'"]);

  for (const pathname of ["/email-updates/confirm", "/email-updates/unsubscribe"]) {
    const merged = mergeHeadersForPath(rules, pathname);
    assert.equal(merged.get("x-content-type-options"), "nosniff", pathname);
    assert.equal(merged.get("referrer-policy"), "no-referrer", pathname);
    assert.equal(merged.get("x-robots-tag"), "noindex, nofollow", pathname);
    assert.equal(merged.get("cache-control"), "no-store", pathname);
    assert.equal(merged.get("content-security-policy"), "frame-ancestors 'none'", pathname);
  }
});

test("계정 삭제 코드 발송 API 경로는 모든 일치 규칙을 합쳤을 때 no-referrer를 유지합니다", async () => {
  const rules = (await nextConfig.headers?.()) ?? [];
  const merged = mergeHeadersForPath(rules, "/api/delete-account/send-code");
  assert.equal(merged.get("x-content-type-options"), "nosniff");
  assert.equal(merged.get("referrer-policy"), "no-referrer");
  assert.equal(merged.get("content-security-policy"), "frame-ancestors 'none'");
});
