import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

function normalizePageText(paths: string[]): string {
  const combined = paths.map((p) => readFileSync(p, "utf8")).join("\n");
  return combined
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\{" "\}/g, " ")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function countOccurrences(haystack: string, needle: string): number {
  let count = 0;
  let index = 0;
  while (true) {
    const found = haystack.indexOf(needle, index);
    if (found === -1) break;
    count += 1;
    index = found + needle.length;
  }
  return count;
}

const PRIVACY_NEW = [
  "To limit repeated requests, we also keep a coded form of the email address and the time of each data copy request. We remove them after about 24 hours, even if you delete your account sooner.",
  "We use the address you give for an age review or a data copy only for that request and, for data copies, to limit repeated requests.",
  "The cover picture made from your video works like a photo. Anyone with its link can open it.",
  "When you post a video, the app may make and upload a smaller video preview even if you turn off autoplay. When you choose a video for a post, the app starts to upload it, with its sound, to private storage before you tap Post. If you never post it, clean-up can remove it from 24 hours after the upload starts. The exact time varies. Neither video file has a public link.",
  "When you pick a spot to suggest a place or report a hazard, the small map preview also sends that spot’s location to Mapbox.",
  "If you are still signing up, waiting for the age check or age-locked, tap “Delete account” on that screen instead.",
  "A confirmation link expires after 24 hours. An unconfirmed address stays on file until you confirm it, remove it as described below, delete your account or we remove expired unconfirmed addresses during periodic manual clean-up. We remove your saved address if you change it or turn off updates while accepting new Terms.",
  "Your autoplay setting and the amount of data autoplay uses each day stay on your phone.",
  "We record the week of the last recap shown to you and the week of the last one you opened.",
  "We record when you choose “Allow location” in the app. That record does not include your location.",
  "We store when you last read your notifications and whether you’ve seen the guide.",
  "For reports outside Messages, a member of our team removes age evidence from the report text by hand once the report and any review are finished.",
  "Messages are not end-to-end encrypted.",
  "Clean-up empties each message after 365 days.",
  "We delete the copies and the reporter’s note 90 days after the report closes.",
  "Starting with Build 54, the app checks our server at Supabase each time it starts and automatically downloads any available update.",
];

const PRIVACY_OLD = [
  "An age review or a data copy uses the address that you give for that request only.",
  "When you post a video, the app may make and upload a smaller preview even if you turn off autoplay. The video and its preview have no public link.",
  "A confirmation link expires after 24 hours, but an unconfirmed address is not automatically deleted when the link expires; it remains until you confirm it, turn off email updates in Settings, use the unsubscribe link, delete your account, or we remove expired unconfirmed addresses during periodic manual clean-up.",
  "Your autoplay setting and its daily count stay on your phone.",
  "We remove age evidence from retained reports and histories after use.",
  "After a report and any review of it are finished, a member of our team deletes the age evidence from the report text by hand; copies in daily backups stay until those backups expire. Our notes and histories record only the result, not the evidence.",
];

const TERMS_NEW = [
  "If you are still signing up, waiting for the age check or age-locked, tap “Delete account” on that screen instead.",
];

const DELETE_NEW = [
  "If you are still signing up, waiting for the age check or age-locked, tap “Delete account” on that screen. Otherwise, follow steps 2 and 3.",
  "You can also follow the in-app steps above.",
];

const DELETE_OLD = [
  "You can also delete your account in the app: Settings, Account details, Close account, Delete.",
];

describe("legal copy updates (1-15)", () => {
  it("privacy page includes items 1-12 once each and removes OLD sentences", () => {
    const text = normalizePageText(["app/privacy/page.tsx"]);
    for (const sentence of PRIVACY_NEW) {
      assert.equal(countOccurrences(text, sentence), 1, `Expected once in privacy: ${sentence}`);
    }
    for (const sentence of PRIVACY_OLD) {
      assert.equal(countOccurrences(text, sentence), 0, `Expected 0 in privacy: ${sentence}`);
    }
  });

  it("terms page includes item 13 once", () => {
    const text = normalizePageText(["app/terms/page.tsx"]);
    for (const sentence of TERMS_NEW) {
      assert.equal(countOccurrences(text, sentence), 1, `Expected once in terms: ${sentence}`);
    }
  });

  it("delete-account page includes items 14-15 once each and removes OLD sentence", () => {
    const text = normalizePageText([
      "app/delete-account/page.tsx",
      "app/delete-account/DeleteSection.tsx",
    ]);
    for (const sentence of DELETE_NEW) {
      assert.equal(countOccurrences(text, sentence), 1, `Expected once in delete-account: ${sentence}`);
    }
    for (const sentence of DELETE_OLD) {
      assert.equal(countOccurrences(text, sentence), 0, `Expected 0 in delete-account: ${sentence}`);
    }
  });
});

it("credits OpenStreetMap once on each legal page", () => {
  const credit = "Some place names and locations © OpenStreetMap contributors, ODbL 1.0.";
  for (const page of ["terms", "privacy"]) {
    const text = normalizePageText([`app/${page}/page.tsx`]).replace(/ ([,.])/g, "$1");
    assert.equal(countOccurrences(text, credit), 1, page);
  }
});

it("keeps the Safety emergency line, email subjects and help links", () => {
  const path = "app/safety/page.tsx";
  const source = readFileSync(path, "utf8");
  assert.ok(normalizePageText([path]).includes(
    "In Australia, call 000 first if anyone is in immediate danger."
  ));
  for (const href of [
    "tel:000",
    "mailto:info@borkd.app?subject=Safety%20report",
    "mailto:info@borkd.app?subject=Complaint",
    "https://www.esafety.gov.au/report",
    "https://kidshelpline.com.au/",
    "tel:1800551800",
    "https://www.lifeline.org.au/",
    "tel:131114",
  ]) assert.ok(source.includes(`href="${href}"`), href);
});
