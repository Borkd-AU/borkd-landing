import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { ReadingShell } from "@/components/landing/ReadingShell";
import { RevealHeading } from "@/components/landing/RevealHeading";
import { SectionHeading } from "@/components/landing/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy — Borkd",
  description: "How Park Bench Labs Pty Ltd handles personal information on borkd.app and in the Borkd mobile app.",
  alternates: { canonical: "https://borkd.app/privacy" },
};

const linkClass = "text-content-accent underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-border-accent focus-visible:ring-offset-2";

export default function PrivacyPage() {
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
                  Privacy Policy
                </RevealHeading>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Effective date:</strong> 13 December 2026
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Version:</strong> 2026-12-13
                </p>
                <p className="text-sm text-content-secondary">
                  <strong className="font-medium">Policy URL:</strong>{" "}
                  <Link href="/privacy" className={linkClass}>https://borkd.app/privacy</Link>
                </p>
              </header>

              <p className="text-base leading-relaxed sm:text-lg">
                This policy applies to the Borkd website at borkd.app, including the waitlist, and
                the Borkd mobile app on iOS and Android, including pre-release testing where applicable.
                It replaces the notice dated 7 December 2026.
              </p>

              <p className="text-base leading-relaxed sm:text-lg">
                Park Bench Labs Pty Ltd (ABN 39 696 477 755) runs Borkd from Sydney, Australia.
              </p>

              <section className="space-y-3">
                <SectionHeading id="sign-in-and-agreements">1. Sign-in and agreements</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  You sign in with your mobile number and a one-time SMS code sent and checked through
                  Twilio Verify. We store your mobile number with your sign-in record and Borkd profile.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Your device checks whether you are 16 or older. We store only that you passed the age
                  check and when you passed it. Your date of birth is neither sent to us nor stored.
                  If you are under 16, the app blocks sign-up and tries to remove the account. If removal
                  cannot finish, you or your parent or guardian can email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We record the agreement version label and the time you accepted. The app’s{" "}
                  <Link href="/legal/eula" className={linkClass}>/legal/eula</Link>
                  {" "}link opens our <Link href="/terms" className={linkClass}>Terms of Service</Link>.
                  We also record your optional preference to receive Borkd updates. Phone sign-up
                  does not ask for an email address.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="what-you-share">2. What you share</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We store the profile information you provide, including your display name, username and
                  dog details. We also store your posts, pawprints, photos, videos, comments, lists, place
                  suggestions, hazard reports, other reports, follows, blocks and in-app search queries.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Accounts are public unless you turn on Private account in Settings, under Privacy. When you
                  switch to a private account, existing followers can still see your posts, pawprints and
                  public lists in the app. New followers need your approval. With a private account, other
                  members can still see your name, username and profile photo, your dogs’ names and photos,
                  your comments on other people’s posts, and your dogs among those going to events you join.
                  Your profile also shows how many members follow you, how many you follow, and your post and
                  pawprint counts.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Anyone with a photo’s public link can open it without a Borkd account. Making your account
                  private, blocking someone, or having a post hidden does not turn a photo’s link off. Hiding
                  is not deleting. A photo file marked for deletion stays in storage until it is removed
                  during clean-up, and its public link can still work.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  Your blocked-users list can still show accounts you blocked while those accounts are active.
                  We store your account ID with the reports you send. Other members, including the person you
                  reported, are not shown who sent it.
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Dog Care
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  Dog Care is private to your Borkd account and does not appear on your public profile.
                  If you use Dog Care, we store the records you enter for your dogs (vaccines, treatments,
                  vet visits, weight and documents), details (microchip and registration numbers,
                  registration and desexing dates, vet and after-hours vet names and phone numbers,
                  insurer, policy number and claims phone, and emergency contact name and phone),
                  supplies, reminders, and photos or PDF files you upload (up to 10 MB per file).
                  Uploaded Dog Care files are stored privately, and unlinked files are removed during
                  clean-up after 24 hours.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We also store your device timezone and separate notification preferences so reminders
                  and weekly recaps run on your local date. Weekly recaps summarise your recent app
                  activity and upcoming care dates inside the app. Care and recap notifications are sent
                  only if you turn them on, and the notification text does not include reminder details.
                  We also keep combined Dog Care usage counts that do not identify you or include your
                  account ID.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="location-and-hazards">3. Location and hazards</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use the suburb and postcode you provide at sign-up as coarse location. If you grant
                  location permission, the app can use your precise location while you use the app to
                  position the map and find nearby dog-friendly places. We never collect location in the
                  background. If you choose a place for a post or pawprint, we link it to that place.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  A hazard report includes the exact spot you mark. Signed-in members looking at that area can
                  see the active hazard category and location on the map, even if your account is private or
                  you have blocked them. The map shows it without your account name. Any custom text, note
                  or photos on a hazard report are not shown on the map. Members can report a problem with an
                  active hazard warning. A hazard drops out of map results 14 days after submission, or
                  earlier if an operator expires it or suspends the reporter’s account. Expiry does not
                  erase the report record or any attached photos. The record stays until the reporter’s
                  account is deleted.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="diagnostics-analytics-and-notifications">4. Diagnostics, analytics, and notifications</SectionHeading>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li>
                    <strong>Advertising and tracking.</strong> Borkd contains no third-party ads.
                    We do not sell personal information or track you across other companies’ apps or
                    websites. The iOS app declares tracking off, and the Android app does not use the
                    Android Advertising ID.
                  </li>
                  <li>
                    <strong>Error monitoring.</strong> Sentry captures unhandled app errors and a small
                    set of application error codes so we can fix bugs and keep the app reliable. We turn
                    off Sentry’s default collection of personal information, device-level crash reports,
                    performance tracing, profiling and session replays. We strip error messages, URLs,
                    activity trails, attachments and user IDs before sending, and we set
                    Sentry not to record your IP address. Sent diagnostics include app version and build numbers,
                    operating system and version, error locations in the app code, error type and those
                    application error codes.
                  </li>
                  <li>
                    <strong>Product analytics and feature flags.</strong> Statsig receives your account
                    user ID when you are signed in and our app environment, along with standard device
                    and app details and feature usage or in-app interactions.
                    We use this information to measure how features work and roll out updates safely.
                  </li>
                  <li>
                    <strong>Push notifications.</strong> If you enable notifications, we use your device’s
                    push token to send community, app, and optional Dog Care or weekly recap
                    notifications directly through Apple Push Notification service (APNs) on iOS and
                    Firebase Cloud Messaging (FCM) on Android.
                  </li>
                  <li>
                    <strong>App stores and pre-release testing.</strong> Apple, through the App Store
                    and TestFlight, and Google, through Google Play, may collect crash logs, installation
                    diagnostics and feedback under their own privacy policies. We use the platform
                    diagnostics we receive only to fix bugs and improve Borkd.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <SectionHeading id="companies-that-receive-information">5. Companies that receive information</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  We use these service providers to operate Borkd. They process information for the
                  services listed below. We do not share personal information with third parties for
                  advertising or data brokerage.
                </p>
                <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed sm:text-lg">
                  <li><strong>Supabase (Sydney, Australia database region)</strong> stores account, content,
                    photo, search and location data.</li>
                  <li><strong>Twilio (United States)</strong> sends and checks one-time SMS codes through
                    Twilio Verify.</li>
                  <li><strong>Mapbox (United States)</strong> supplies map tiles for the area you view.</li>
                  <li><strong>Google (United States)</strong> provides place photos through Google Places,
                    directions through Google Maps, app distribution through Google Play and push delivery
                    through Firebase Cloud Messaging.</li>
                  <li><strong>Apple (United States)</strong> provides app distribution through the App Store,
                    directions through Apple Maps and push delivery through APNs.</li>
                  <li><strong>Sentry (United States)</strong> handles error diagnostics.</li>
                  <li><strong>Statsig (United States)</strong> provides feature flags and product analytics.</li>
                  <li><strong>Vercel (United States)</strong> hosts the website.</li>
                  <li><strong>Resend (Tokyo, Japan and United States)</strong> handles website waitlist emails
                    and internal place-submission alert emails sent to our team.</li>
                </ul>
                <p className="text-base leading-relaxed sm:text-lg">
                  When Borkd has no photo you can see for a place, the app can use the Google Places ID to
                  request a photo. When you open directions, the app may send the place name, address or
                  coordinates to Google Maps on Android or Apple Maps on iOS.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="account-deletion">6. Account deletion</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  For step-by-step instructions, visit{" "}
                  <Link href="/delete-account" className={linkClass}>https://borkd.app/delete-account</Link>.
                  In the app, go to Settings → Account details → Close account → Delete.
                  Uninstalling Borkd does not delete your account.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  You can also delete your account without reinstalling the app at{" "}
                  <Link href="/delete-account" className={linkClass}>https://borkd.app/delete-account</Link>{" "}
                  by entering your Australian mobile number and confirming a one-time SMS verification code.
                  You cannot self-delete while your account is suspended or while a retained map place is
                  assigned to your account. If you are signed out and cannot access your registered mobile
                  number, you cannot sign in or use the web SMS check to delete your account. Need help?
                  Email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>. We can’t currently
                  delete your account by email.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We expect account deletion to take about 10 minutes from your request, though it can take
                  longer. If your connection drops or you do not see a confirmation, your request may still
                  have reached us and your account may already be deleted or in progress. Try again if
                  available or check back in the app.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  When deletion completes, we remove your sign-in record and profile, including the mobile
                  number stored there, and your dog profiles, Dog Care records, details, supplies, reminders
                  and settings, posts, comments, lists, follows, blocks, place suggestions, hazard reports,
                  reports you submitted and consent records. We remove photos, videos and files (including
                  Dog Care files) separately. Some can stay in storage after your account is gone, until
                  clean-up removes them. We cannot confirm removal of older files that our records do not
                  link to an account.
                </p>
                <h3 className="text-xl tracking-tight text-content-brand sm:text-2xl">
                  Deletion records
                </h3>
                <p className="text-base leading-relaxed sm:text-lg">
                  We may retain a minimal deletion record for clean-up and operational audit, including for
                  under-16 sign-up removals. It contains no mobile number or date of birth. For in-app
                  deletions, your device keeps a private deletion receipt and sends a scrambled (hashed)
                  copy to us so the app can check whether deletion finished for up to 30 days on that
                  device. Once deletion completes, that copy is disconnected from your account ID and
                  deleted after about 31 days. For web deletion SMS requests, we keep a scrambled (hashed)
                  record of your network address and mobile number for up to 1 hour to limit SMS requests,
                  then remove it. We may also keep records tied to your account ID: a record that
                  restricts some photo uploads and new video uploads, and file clean-up records with file
                  paths and links to deleted content. Some of these records stay after deletion finishes. The history of
                  accepted public place edits, operator moderation and review histories, reports filed by
                  other members, and combined Dog Care usage counts with no account ID may remain.
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="website-and-waitlist">7. Website and waitlist</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  When you join the waitlist at borkd.app, we collect your email address to send you waitlist
                  updates. We keep it until you ask us to delete it. When you visit the website, we also
                  collect basic technical information such as your IP address, browser and device type, pages
                  visited, and the date and time of your visit.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We do not currently use non-essential cookies, third-party analytics or advertising trackers
                  on this website.
                </p>
                <p className="text-base leading-relaxed sm:text-lg">
                  We handle personal information in line with the Australian Privacy Principles under the
                  Privacy Act 1988 (Cth). You can write to{" "}
                  <a
                    href="mailto:info@borkd.app"
                    className={linkClass}
                  >
                    info@borkd.app
                  </a>
                  {" "}
                  to ask for access to, correction of, or deletion of your personal information, including
                  removal of your waitlist email address. To delete your Borkd account, use the app or{" "}
                  <Link href="/delete-account" className={linkClass}>https://borkd.app/delete-account</Link>.
                  You can also lodge a
                  complaint with the{" "}
                  <a
                    href="https://www.oaic.gov.au/privacy/your-privacy-rights"
                    className={linkClass}
                  >
                    Office of the Australian Information Commissioner (OAIC)
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-3">
                <SectionHeading id="contact-us">8. Contact us</SectionHeading>
                <p className="text-base leading-relaxed sm:text-lg">
                  For support or privacy requests, email{" "}
                  <a href="mailto:info@borkd.app" className={linkClass}>info@borkd.app</a>.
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
