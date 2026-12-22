import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Delete your account — Borkd",
  description: "How to delete your Borkd account in the app and what data may remain.",
  alternates: { canonical: "https://borkd.app/delete-account" },
};

const linkClass = "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

export default function DeleteAccountPage() {
  return (
    <>
      <ReadingShell>
        <main className="bg-background-primary text-content-primary">
          <div className="mx-auto w-full max-w-[820px] px-6 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
            <article className="space-y-10">
              <header className="space-y-3">
                <RevealHeading
                  as="h1"
                  className="leading-tight tracking-tight text-content-brand text-[clamp(32px,5vw,48px)]"
                >
                  Delete your Borkd account
                </RevealHeading>
                <p className="text-sm text-content-secondary">
                  Borkd is developed and operated by Park Bench Labs Pty Ltd (ABN 39 696 477 755)
                  in Sydney, Australia.
                </p>
              </header>

              <section className="space-y-3">
                <SectionHeading>How to delete your account in the app</SectionHeading>
                <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>Open <strong>Borkd</strong> and sign in.</li>
                  <li>Go to <strong>Settings → Account details → Close account</strong>.</li>
                  <li>Tap <strong>Delete</strong> to confirm.</li>
                </ol>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can’t do this while suspended or while a map place is assigned to you.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Uninstalling Borkd or leaving testing does not delete your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If the app says deletion is not finished or not confirmed, you can try again in the app
                  while Close account is available. On the under-16 screen, tap <strong>Try again</strong>{" "}
                  if available. Need help? Email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>
                  . We can’t currently delete your account by email.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>If you cannot sign in or no longer have the app</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  You need the app to delete your account. If you no longer have the app, install Borkd
                  again and sign in with the mobile number registered to your account. If you’re signed
                  out and can’t access that number, you can’t sign back in to delete your account. Need
                  help? Email{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  . We can’t currently delete your account by email.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Data deleted when account deletion completes</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>Your sign-in record and profile, including the mobile number stored there.</li>
                  <li>
                    Your dog profiles, posts, comments, lists,
                    follows, blocks, place suggestions, hazard reports, reports you submitted
                    and consent records.
                  </li>
                </ul>
                <p className="text-base leading-relaxed sm:text-lg">
                  We remove photos, videos and files separately. Some can stay in storage after your account
                  is gone, until clean-up removes them.
                  We cannot confirm removal of an older file that our records do not link to an account.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Operational records we may retain</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    A technical record of the deletion. We keep it after clean-up completes.
                    It contains no mobile number or date of birth.
                  </li>
                  <li>
                    Records tied to your account ID: a record that restricts some photo uploads and new video
                    uploads, and file clean-up records with file paths and links to deleted content. Some of
                    these records stay after deletion finishes.
                  </li>
                  <li>
                    The history of accepted public place edits, operator moderation and review
                    histories, and reports filed by other members.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <SectionHeading>Other data requests</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>
                  {" "}to remove your waitlist email address or request access to or correction of
                  your personal information under the Australian Privacy Principles (Privacy Act
                  1988 (Cth)). You can make these requests without deleting your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  See{" "}
                  <Link href={{ pathname: "/privacy", hash: "account-deletion" }} className={linkClass}>
                    Account deletion in our Privacy Policy
                  </Link>
                  , our <Link href="/terms" className={linkClass}>Terms</Link> or our{" "}
                  <Link href="/contact" className={linkClass}>Contact page</Link>.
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
