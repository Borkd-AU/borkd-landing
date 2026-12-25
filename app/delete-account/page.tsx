import type { Metadata } from "next";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { connection } from "next/server";
import { DeleteSection } from "./DeleteSection";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Delete your account — Borkd",
  description: "How to delete your Borkd account and associated data.",
  alternates: { canonical: "https://borkd.app/delete-account" },
};

const linkClass = "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

export default async function DeleteAccountPage() {
  await connection();
  const key = process.env.DELETE_PUBLIC_KEY ?? "";
  return (
    <>
      <ReadingShell>
        <main className="bg-background-primary text-content-primary">
          <div className="mx-auto w-full max-w-[820px] px-6 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
            <article className="space-y-10">
              <header className="space-y-3">
                <h1
                  className="leading-tight tracking-tight text-content-brand text-[clamp(32px,5vw,48px)]"
                >
                  Delete your Borkd account
                </h1>
                <p className="text-sm text-content-secondary">
                  Borkd is developed and operated by Park Bench Labs Pty Ltd (ABN 39 696 477 755)
                  in Sydney, Australia.
                </p>
              </header>

              <section className="space-y-3">
                <SectionHeading>How to delete your account in the app</SectionHeading>
                <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    Open <strong>Borkd</strong> and sign in. If you are still signing up, waiting
                    for the age check or age-locked, tap “Delete account” on that screen. Otherwise,
                    follow steps 2 and 3.
                  </li>
                  <li>Go to <strong>Settings → Account details → Close account</strong>.</li>
                  <li>Tap <strong>Delete</strong> to confirm.</li>
                </ol>
                <p className="text-base leading-relaxed sm:text-lg">
                  While waiting or age-locked, you can request deletion in the app or, with an
                  Australian mobile number, on the web form. Other suspensions or an assigned
                  retained map place can prevent self-deletion.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Uninstalling Borkd or leaving testing does not delete your account.
                  If the connection drops, check the result before trying again.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If the app says deletion is not finished or not confirmed, you can try again in the app
                  while Close account is available. Need help? Email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>
                  . We cannot delete your account by email.
                </p>
              </section>

              <DeleteSection
                url={process.env.DELETE_SUPABASE_URL ?? ""}
                publicKey={key.startsWith("sb_publishable_") ? key : ""}
              />

              <section className="space-y-3">
                <SectionHeading>Data deleted when account deletion completes</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    Your sign-in record and profile, including the mobile number stored there, and
                    your optional email-updates address and subscription record.
                  </li>
                  <li>
                    Your dog profiles, Dog Care records, details, supplies, reminders and settings,
                    posts, comments, lists, follows, blocks, place suggestions, hazard reports,
                    answers on hazard warnings, reports you submitted and consent records.
                  </li>
                </ul>
                <p className="text-base leading-relaxed sm:text-lg">
                  We remove photos, video previews, videos and other files (including Dog Care files)
                  separately. Some can stay in storage after your account is gone until clean-up
                  removes them. Scheduled clean-up deletes the preview first, then the video. We
                  cannot confirm removal of older files that our records do not link to an account.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Records that may remain after deletion</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    A technical record of the deletion, including when an age lock ends in deletion.
                    We keep it after clean-up completes. It contains no mobile number or date of birth.
                  </li>
                  <li>
                    Your device can check the result of an in-app deletion for up to 30 days after
                    the request. If deletion is still pending, the app checks automatically for the
                    first 30 minutes while open. After that, it checks when you reopen it on the same
                    phone, even if your session has expired. These checks stop if you uninstall the
                    app, sign out yourself or sign in to another account. We unlink the server’s
                    receipt hash from your account when deletion completes. It expires 31 calendar
                    days after it was created, using UTC dates.
                  </li>
                  <li>
                    For web SMS requests, we use hashed network addresses and phone numbers to limit
                    requests over a one-hour window. Scheduled clean-up removes expired entries.
                  </li>
                  <li>
                    Records tied to your account ID: a record that restricts some photo uploads and new video
                    uploads, and file clean-up records with file paths and links to deleted content. Some of
                    these records stay after deletion finishes.
                  </li>
                  <li>
                    The history of accepted public place edits, operator moderation and review
                    histories, reports filed by other members, and combined Dog Care usage counts
                    and hazard answer totals with no account ID.
                  </li>
                  <li>
                    Records of used partner offers, without your account ID.
                  </li>
                  <li>
                    Copies of database records can stay in backups for about a week after deletion.
                    These backups do not include photos or videos.
                  </li>
                  <li>
                    When you delete your account, our deletion system does not ask Twilio, Resend,
                    Statsig or Sentry to delete data. Each keeps what it received for its own
                    retention period. This can include your mobile number at Twilio, your email
                    address at Resend if you requested email updates or a data copy, usage events at
                    Statsig from test builds before Build 47, which may include your account ID, and
                    filtered error reports at Sentry.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <SectionHeading>Other data requests</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  To delete a file without closing your account, open Profile, select Dog care and
                  open Documents. Open the file, choose Delete file and confirm. Deleting the last
                  file in a document also deletes that document. Storage clean-up may take longer.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  To remove your optional app email-updates address without closing your account,
                  turn off email updates in the app under Settings or use the unsubscribe link in
                  the confirmation email or any update email.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>
                  {" "}to remove an earlier waitlist email address or request access to or correction of
                  your personal information under the Australian Privacy Principles (Privacy Act
                  1988 (Cth)). You can make these requests without deleting your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  See{" "}
                  <a href="/privacy#account-deletion" className={linkClass}>
                    Account deletion in our Privacy Policy
                  </a>
                  , our <a href="/terms" className={linkClass}>Terms</a> or our{" "}
                  <a href="/contact" className={linkClass}>Contact page</a>.
                </p>
              </section>
            </article>
          </div>
        </main>
      </ReadingShell>
      <SiteFooter />
    </>
  );
}
