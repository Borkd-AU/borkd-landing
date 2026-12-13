import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Delete your account — Borkd",
  description: "How to delete your Borkd account and associated data in the app or by request.",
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
                  Uninstalling Borkd or leaving testing does not delete your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  If the app says deletion is unfinished, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>
                  . We’ll check the cause, carry out photo clean-up and tell you when you can
                  retry. On the under-16 screen, tap <strong>Try again</strong> to retry.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Request deletion by email if you cannot sign in</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  If you cannot sign in or no longer have the app, send an account deletion request to{" "}
                  <a
                    href="mailto:info@borkd.app?subject=Borkd%20%E2%80%94%20Account%20deletion%20request"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  . Include the mobile number registered on your Borkd account and your username
                  if you know it.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We verify that you own the account before acting on your request. Sending a
                  message alone does not start deletion. Once we verify ownership, we’ll help
                  you complete deletion and confirm the outcome by email.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Data deleted when account deletion completes</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>Your sign-in record and mobile number.</li>
                  <li>
                    Your Borkd profile, dog profiles, posts, pawprints, photos, comments, lists,
                    follows, blocks, place suggestions, hazard reports, reports you submitted
                    and consent records.
                  </li>
                </ul>
                <p className="text-base leading-relaxed sm:text-lg">
                  A photo file marked for deletion stays in storage until clean-up removes it.
                  We cannot confirm removal of an older file that our records do not link to an account.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading>Operational records we may retain</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    A minimal deletion record while clean-up completes and for operational audit.
                    It contains no mobile number or date of birth.
                  </li>
                  <li>
                    A record tied to your account ID that blocks new uploads and photo clean-up
                    queue records while deletion finishes.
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
